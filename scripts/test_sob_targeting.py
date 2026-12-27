#!/usr/bin/env python3
"""Tests for hero prep-phase modes and start-of-battle targeting metadata."""

from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

import jsonschema
from referencing import Registry, Resource

ROOT = Path(__file__).resolve().parent.parent
SCHEMA_DIR = ROOT / "data" / "schema"
HEROES_DIR = ROOT / "data" / "heroes"
MIX_TARGETING_PATH = ROOT / "site" / "data" / "mix-targeting.json"

sys.path.insert(0, str(Path(__file__).resolve().parent))

VALID_SELECTORS = {
    "rearmost_enemy",
    "frontmost_enemy",
    "nearest_enemy",
    "farthest_enemy",
    "mirrored_enemy",
    "all_enemies",
    "all_allies",
    "all_units",
    "self",
    "frontmost_ally",
    "rearmost_ally",
    "farthest_ally",
    "adjacent_allies",
    "ally_behind",
    "ally_in_front",
    "linked_ally",
    "enemy_cluster",
}
VALID_BADGES = {
    "swap",
    "cc",
    "debuff",
    "buff",
    "shield",
    "damage",
    "heal",
    "mark",
    "link",
    "summon",
    "immunity",
}
VALID_TONES = {"ally", "enemy", "special"}
VALID_TILE_ZONES = {
    "mirrored_tile",
    "adjacent_ring",
    "front_cone",
    "behind_tiles",
    "row",
    "column",
    "whole_map",
}

GOLDEN_SOB_HEROES = {
    "dunlingr",
    "reinier",
    "vala",
    "silvina",
    "eironn",
    "lily-may",
    "phraesto",
    "twins",
    "thoran",
    "sonja",
    "rowan",
    "lyca",
    "sherlock-holmes",
    "bonnie",
    "scarlita",
}


def _load_registry() -> tuple[Registry, dict[str, dict]]:
    registry = Registry()
    schemas: dict[str, dict] = {}
    for path in SCHEMA_DIR.glob("*.json"):
        doc = json.loads(path.read_text(encoding="utf-8"))
        schemas[path.name] = doc
        registry = registry.with_resource(
            doc.get("$id") or path.name,
            Resource.from_contents(doc),
        )
    return registry, schemas


class SobTargetingTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.registry, cls.schemas = _load_registry()
        cls.ai_validator = jsonschema.Draft202012Validator(
            cls.schemas["hero_ai.schema.json"],
            registry=cls.registry,
        )
        cls.mix_validator = jsonschema.Draft202012Validator(
            cls.schemas["mix_targeting.schema.json"],
            registry=cls.registry,
        )
        if not MIX_TARGETING_PATH.is_file():
            from hero_pipeline.pipeline import views as publish_views

            publish_views()
        cls.mix_data = json.loads(MIX_TARGETING_PATH.read_text(encoding="utf-8"))

    def test_mix_targeting_schema_valid(self) -> None:
        errors = list(self.mix_validator.iter_errors(self.mix_data))
        self.assertEqual(errors, [], f"mix-targeting.json schema errors: {errors}")
        self.assertEqual(self.mix_data["version"], "hero-sob-targeting:v1")

    def test_mix_targeting_matches_live_hero_ai_projection(self) -> None:
        expected_by_slug: dict[str, dict] = {}
        for ai_path in sorted(HEROES_DIR.glob("*/ai.json"), key=lambda p: p.parent.name):
            doc = json.loads(ai_path.read_text(encoding="utf-8"))
            modes = doc.get("modes") or []
            sob = doc.get("start_of_battle") or []
            if not modes and not sob:
                continue
            entry: dict[str, object] = {}
            if modes:
                entry["modes"] = modes
            if sob:
                entry["start_of_battle"] = sob
            expected_by_slug[ai_path.parent.name] = entry

        expected = {
            "version": "hero-sob-targeting:v1",
            "bySlug": expected_by_slug,
        }
        self.assertEqual(
            self.mix_data,
            expected,
            "site/data/mix-targeting.json is out of sync with data/heroes/*/ai.json; run `just render-heroes`",
        )

    def test_all_hero_ai_files_validate_and_modes_match(self) -> None:
        for ai_path in sorted(HEROES_DIR.glob("*/ai.json")):
            doc = json.loads(ai_path.read_text(encoding="utf-8"))
            hero_id = ai_path.parent.name
            errors = list(self.ai_validator.iter_errors(doc))
            self.assertEqual(errors, [], f"{hero_id}/ai.json errors: {errors}")

            modes = doc.get("modes") or []
            mode_id_list = [m["id"] for m in modes]
            mode_ids = set(mode_id_list)
            self.assertEqual(
                len(mode_id_list),
                len(mode_ids),
                f"{hero_id} has duplicate mode ids: {mode_id_list}",
            )
            if modes:
                defaults = [m for m in modes if m["default"]]
                self.assertEqual(
                    len(defaults),
                    1,
                    f"{hero_id} must have exactly one default mode",
                )

            for entry in doc.get("start_of_battle") or []:
                self.assertIn(entry["selector"], VALID_SELECTORS)
                self.assertIn(entry["effect_badge"], VALID_BADGES)
                self.assertIn(entry["tone"], VALID_TONES)
                if "tile_zone" in entry:
                    self.assertIn(entry["tile_zone"], VALID_TILE_ZONES)
                if "mode" in entry:
                    self.assertIn(
                        entry["mode"],
                        mode_ids,
                        f"{hero_id}: unknown mode {entry['mode']!r}",
                    )

    def test_dunlingr_modes_and_mode_entries(self) -> None:
        dunlingr = self.mix_data["bySlug"]["dunlingr"]
        modes = dunlingr["modes"]
        self.assertEqual([m["label"] for m in modes], ["Spellbind", "Curelock"])
        self.assertEqual([m["id"] for m in modes], ["spellbind", "curelock"])
        self.assertTrue(modes[0]["default"])
        self.assertFalse(modes[1]["default"])

        sob_modes = {
            entry["mode"]
            for entry in dunlingr["start_of_battle"]
            if "mode" in entry
        }
        self.assertEqual(sob_modes, {"spellbind", "curelock"})

    def test_golden_sob_heroes_present_and_accurate(self) -> None:
        by_slug = self.mix_data["bySlug"]
        missing = sorted(GOLDEN_SOB_HEROES - set(by_slug))
        self.assertEqual(missing, [], f"missing golden heroes: {missing}")

        reinier_badges = {
            (e["selector"], e["effect_badge"], e.get("tile_zone"))
            for e in by_slug["reinier"]["start_of_battle"]
        }
        self.assertIn(("mirrored_enemy", "swap", "mirrored_tile"), reinier_badges)

        vala_targets = {
            (e["selector"], e["effect_badge"])
            for e in by_slug["vala"]["start_of_battle"]
        }
        self.assertIn(("farthest_enemy", "mark"), vala_targets)

        silvina_targets = {
            (e["selector"], e["effect_badge"])
            for e in by_slug["silvina"]["start_of_battle"]
        }
        self.assertIn(("mirrored_enemy", "mark"), silvina_targets)
        self.assertIn(("mirrored_enemy", "damage"), silvina_targets)

        bonnie_targets = {
            (e["selector"], e["effect_badge"])
            for e in by_slug["bonnie"]["start_of_battle"]
        }
        self.assertIn(("rearmost_enemy", "debuff"), bonnie_targets)

        thoran_targets = {
            (e["selector"], e["effect_badge"], e.get("tile_zone"))
            for e in by_slug["thoran"]["start_of_battle"]
        }
        self.assertIn(("ally_behind", "link", "behind_tiles"), thoran_targets)

        sherlock_targets = {
            (e["selector"], e["effect_badge"], e.get("tile_zone"))
            for e in by_slug["sherlock-holmes"]["start_of_battle"]
        }
        self.assertIn(("mirrored_enemy", "summon", "mirrored_tile"), sherlock_targets)
        self.assertIn(("mirrored_enemy", "mark", "mirrored_tile"), sherlock_targets)

        phraesto_targets = {
            (e["selector"], e["effect_badge"], e.get("tile_zone"))
            for e in by_slug["phraesto"]["start_of_battle"]
        }
        self.assertIn(("ally_behind", "link", "behind_tiles"), phraesto_targets)

        sonja_entry = by_slug["sonja"]["start_of_battle"][0]
        self.assertEqual(sonja_entry["selector"], "adjacent_allies")
        self.assertEqual(sonja_entry["count"], 2)

    def test_invalid_enums_rejected_by_schema(self) -> None:
        base_doc = {
            "schema_version": 1,
            "skill_effects": None,
            "behavior_tags": [],
            "summon_profile": None,
            "skill_summaries": {},
            "play_overview": None,
            "counter_overview": None,
            "start_of_battle": [
                {
                    "skill_name": "Test",
                    "selector": "invalid_selector",
                    "effect_badge": "buff",
                    "effect_summary": "Bad selector.",
                    "tone": "ally",
                }
            ],
        }
        self.assertTrue(list(self.ai_validator.iter_errors(base_doc)))

        bad_badge = json.loads(json.dumps(base_doc))
        bad_badge["start_of_battle"][0]["selector"] = "self"
        bad_badge["start_of_battle"][0]["effect_badge"] = "invalid_badge"
        self.assertTrue(list(self.ai_validator.iter_errors(bad_badge)))

        bad_tone = json.loads(json.dumps(base_doc))
        bad_tone["start_of_battle"][0]["selector"] = "self"
        bad_tone["start_of_battle"][0]["tone"] = "neutral"
        self.assertTrue(list(self.ai_validator.iter_errors(bad_tone)))


if __name__ == "__main__":
    unittest.main()
