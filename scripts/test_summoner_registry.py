#!/usr/bin/env python3
"""Tests for curated summoner registry and text heuristics."""

from __future__ import annotations

import importlib.util
import json
import sys
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

from test_helpers import load_working_analysis
from hero_pipeline.relationships import scoring as gen

import skill_effects_store as ses
import summoner_registry as sr

ROOT = SCRIPTS.parent


def _load_roster_inputs() -> tuple[dict, dict[str, list[str]]]:
    from hero_pipeline.storage import (
        display_names_by_id,
        load_ai_by_id,
        load_roster_inputs,
    )

    snapshot = load_roster_inputs()
    raw = {
        "heroes": [
            snapshot["bundles"][entry["id"]]["source"]["source"]
            for entry in snapshot["manifest"]["heroes"]
        ]
    }
    names = display_names_by_id()
    tags = {
        names[hero_id]: value
        for hero_id, value in load_ai_by_id("behavior_tags").items()
    }
    return raw, tags


def _load_rs():
    return load_working_analysis()


rs = _load_rs()


class SummonerRegistryTests(unittest.TestCase):
    def test_registry_has_nineteen_summoners(self):
        heroes = sr.summoner_heroes()
        self.assertEqual(len(heroes), 19)
        self.assertIn("Lucy", heroes)
        self.assertIn("Galahad", heroes)
        self.assertIn("Berial", heroes)
        self.assertIn("Pandora", heroes)
        self.assertIn("Aneva", heroes)
        self.assertIn("Sherlock Holmes", heroes)
        self.assertNotIn("Marcille", heroes)
        self.assertNotIn("Chippy", heroes)

    def test_registry_matches_behavior_tags(self):
        _raw, tags = _load_roster_inputs()
        tagged = {name for name, t in tags.items() if "summoner" in t}
        self.assertEqual(tagged, set(sr.summoner_heroes()))

    def test_sidecars_align_with_registry(self):
        raw, tags = _load_roster_inputs()
        errors, _warnings = sr.check_summoner_consistency(
            tags, raw["heroes"], ses.load_sidecar
        )
        self.assertEqual(errors, [])


class SummonTextHeuristicTests(unittest.TestCase):
    def test_marcille_sky_fish_is_not_summon_unit(self):
        text = (
            "Summons Sky Fish to dash across the battlefield and deal "
            "500% (ATK-based) damage to enemies in its path."
        )
        self.assertFalse(rs.text_has_summon_unit(text))

    def test_lucy_calls_out_aquarius_counts(self):
        text = (
            "Lucy calls out Aquarius, a Celestial Spirit, to assist her "
            "in battle. Aquarius' normal attack deals 100% damage."
        )
        self.assertTrue(rs.text_has_summon_unit(text))

    def test_mehira_voidlings_do_not_count(self):
        text = (
            "When a battle starts, Mehira summons 3 voidlings around her. "
            "Each voidling attacks an enemy every 1.5s."
        )
        self.assertFalse(rs.text_has_summon_unit(text))

    def test_lamentis_apostles_count(self):
        text = (
            "Lamentis sacrifices 5% of his max HP to create 2 apostles "
            "from nebulae and particles. They can use normal attacks."
        )
        self.assertTrue(rs.text_has_summon_unit(text))


if __name__ == "__main__":
    unittest.main()
