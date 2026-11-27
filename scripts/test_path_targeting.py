#!/usr/bin/env python3
"""Path cues must not rewrite sidecar rows marked ``in_path: false``."""

from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

from hero_pipeline.analysis.postprocess import (
    _apply_path_area_to_clause_effects,
    _apply_scalar_upgrades,
)
from hero_pipeline.analysis.records import Effect
from hero_pipeline.analysis.schema_effects import merge_effects
from hero_pipeline.analysis.serialize import convert_schema_effect_list

HEROES = SCRIPTS.parent / "data" / "heroes"

CHARGE = (
    "Aneva charges along a 1-tile-wide line. She deals 620% (ATK-based) "
    "damage to enemies in her path."
)


def _row(
    category: str = "debuff",
    label: str = "Phys DEF",
    targeting: str = "Single target",
    area: str | None = "single",
    area_count: int | None = None,
    in_path: bool | None = None,
    numeric: float | None = 20.0,
) -> dict:
    return Effect(
        category=category,
        label=label,
        tier="base",
        targeting=targeting,
        numeric=numeric,
        area=area,
        area_count=area_count,
        in_path=in_path,
        source_section="Ultimate",
    )


class PathTargetingTests(unittest.TestCase):
    def test_default_row_in_path_cue_skill_becomes_path(self) -> None:
        # Temesia-shaped: the sidecar says Single target, the charge hits all.
        row = _row()
        _apply_path_area_to_clause_effects([row], CHARGE)
        self.assertEqual(row["targeting"], "Area")
        self.assertEqual(row["area"], "path")

    def test_in_path_true_behaves_like_default(self) -> None:
        row = _row(in_path=True)
        _apply_path_area_to_clause_effects([row], CHARGE)
        self.assertEqual((row["targeting"], row["area"]), ("Area", "path"))

    def test_in_path_false_row_keeps_single_target(self) -> None:
        row = _row(in_path=False)
        _apply_path_area_to_clause_effects([row], CHARGE)
        self.assertEqual(row["targeting"], "Single target")
        self.assertEqual(row["area"], "single")

    def test_explicit_path_width_is_not_narrowed(self) -> None:
        row = _row(targeting="Area", area="path", area_count=3)
        _apply_path_area_to_clause_effects([row], CHARGE)
        self.assertEqual(row["area_count"], 3)

    def test_path_width_is_set_when_missing(self) -> None:
        row = _row(targeting="Area", area="radius", area_count=1)
        _apply_path_area_to_clause_effects([row], CHARGE)
        self.assertEqual((row["area"], row["area_count"]), ("path", 1))

    def test_active_upgrade_skips_in_path_false_damage(self) -> None:
        charge = _row("damage", "Physical", "Area", "path", 3, None, 660.0)
        guillotine = _row(
            "damage", "Physical", "Single target", "single", None, False, 60.0
        )
        _apply_scalar_upgrades(
            [charge, guillotine],
            "Increases damage dealt to 660% (ATK-based) + 60% (SP-based) "
            "when this skill is used actively.",
        )
        self.assertEqual(charge["numeric"], 720.0)
        self.assertEqual(guillotine["numeric"], 60.0)

    def test_sidecar_in_path_flows_to_dot_twin_rows(self) -> None:
        rows = convert_schema_effect_list(
            {
                "type": "dot",
                "tier": "base",
                "target": "enemy",
                "targeting_label": "Single target",
                "area": "single",
                "in_path": False,
                "damage_type": "physical",
                "value": [{"type": "percentage", "value": 60.0}],
                "duration": 5.0,
                "tick": 1.0,
            }
        )
        self.assertEqual(len(rows), 2)
        for row in rows:
            self.assertIs(row["in_path"], False)

    def test_merge_keeps_in_path_false_rows_apart(self) -> None:
        charge = _row("damage", "Physical", "Area", "path", 3, None, 720.0)
        guillotine = _row(
            "damage", "Physical", "Single target", "single", None, False, 60.0
        )
        merged = merge_effects([charge, guillotine])
        self.assertEqual(len(merged), 2)
        by_numeric = {row["numeric"]: row for row in merged}
        self.assertEqual(by_numeric[720.0]["area"], "path")
        self.assertEqual(by_numeric[60.0]["area"], "single")


class AnevaAnalysisTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        doc = json.loads((HEROES / "aneva" / "analysis.json").read_text())
        skill = doc["local"]["skills"]["Execution Rush"]
        cls.effects = skill["effects"]
        cls.tags = [tag["label"] for tag in skill["skill_card_tags"]]

    def _find(self, kind: str, name: str) -> list[dict]:
        return [
            e
            for e in self.effects
            if e["type"] == kind and (e.get("name") or e.get("cc-type")) == name
        ]

    def test_charge_rows_are_path_with_width_three(self) -> None:
        for kind, name in (
            ("damage", "Physical"),
            ("crowd_control", "knock_down"),
            ("debuff", "Max HP"),
        ):
            rows = [
                e for e in self._find(kind, name) if e["area"] == "path"
            ]
            self.assertTrue(rows, (kind, name))
            self.assertEqual(rows[0]["area_count"], 3)
            self.assertEqual(rows[0]["targeting_label"], "Area")

    def test_guillotine_rows_stay_single_target(self) -> None:
        for kind, name in (
            ("dot", "DoT"),
            ("crowd_control", "taunt"),
            ("debuff", "Movement speed"),
            ("debuff", "ATK SPD"),
        ):
            rows = self._find(kind, name)
            self.assertEqual(len(rows), 1, (kind, name))
            self.assertEqual(rows[0]["targeting_label"], "Single target")
            self.assertEqual(rows[0]["area"], "single")

    def test_charge_damage_has_no_guillotine_trigger(self) -> None:
        charge = [
            e for e in self._find("damage", "Physical") if e["area"] == "path"
        ][0]
        self.assertNotIn("conditions", charge)

    def test_chips_do_not_claim_path_for_guillotine(self) -> None:
        for chip in self.tags:
            if chip.startswith(("Taunt", "Movement speed", "ATK SPD")):
                self.assertNotIn("path", chip)
        self.assertIn("Knock down — path", self.tags)


class TemesiaGuardTests(unittest.TestCase):
    def test_temesia_supreme_debuff_stays_path(self) -> None:
        doc = json.loads((HEROES / "temesia" / "analysis.json").read_text())
        rows = [
            e
            for skill in doc["local"]["skills"].values()
            if skill["category"] == "ultimate"
            for e in skill["effects"]
            if e.get("name") == "Phys DEF"
        ]
        self.assertTrue(rows)
        self.assertTrue(all(e["area"] == "path" for e in rows))


if __name__ == "__main__":
    unittest.main()
