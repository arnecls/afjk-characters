#!/usr/bin/env python3
"""Parity checks for site/data/heroes.json vs heroes-overview.md."""

from __future__ import annotations

import json
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS))

from hero_pipeline.pipeline import views as publish_views
from hero_pipeline.presentation.site_payload import build_mix_config

HEROES_JSON = ROOT / "site" / "data" / "heroes.json"
SITE_CSV = ROOT / "site" / "data" / "heroes-overview.csv"
OVERVIEW_MD = ROOT / "heroes-overview.md"
OVERVIEW_CSV = ROOT / "heroes-overview.csv"
HERO_RE = re.compile(r"^## ([^\n]+)$", re.M)


class RenderSiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        if not HEROES_JSON.exists():
            publish_views()

    def test_hero_count_matches_overview(self) -> None:
        overview_names = HERO_RE.findall(OVERVIEW_MD.read_text(encoding="utf-8"))
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        json_names = [h["name"] for h in payload["heroes"]]
        self.assertEqual(sorted(json_names), sorted(overview_names))

    def test_slugs_unique(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        slugs = [h["slug"] for h in payload["heroes"]]
        self.assertEqual(len(slugs), len(set(slugs)))

    def test_twins_slug(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        twins = [h for h in payload["heroes"] if h["name"] == "Twins"]
        self.assertEqual(len(twins), 1)
        self.assertEqual(twins[0]["slug"], "twins")
        stats = twins[0]["sections"].get("statsOverview")
        self.assertIsNotNone(stats)
        assert stats is not None
        self.assertTrue(stats.get("categories"))
        self.assertTrue(stats.get("stats"))

    def test_eironn_has_stats_overview(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        eironn = next(h for h in payload["heroes"] if h["slug"] == "eironn")
        stats = eironn["sections"].get("statsOverview")
        self.assertIsNotNone(stats)
        assert stats is not None
        self.assertEqual(stats["categories"][0]["label"], "Basic Stats")
        self.assertEqual(
            stats["categories"][0]["covers"],
            ["HP", "ATK", "Phys DEF", "Magic DEF"],
        )
        self.assertIn(stats["categories"][0]["rank"], ("high", "average", "low"))

    def test_synergy_partners_have_slugs(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        slug_set = {h["slug"] for h in payload["heroes"]}
        for hero in payload["heroes"]:
            syn = hero["sections"].get("benefits_from") or {}
            for partner in syn.get("partners", []):
                self.assertIn("slug", partner)
                self.assertIn(partner["slug"], slug_set)
                self.assertIn("score", partner)
                self.assertIn("scoreRating", partner)
                self.assertIn("scoreDisplay", partner)
                self.assertRegex(partner["scoreDisplay"], r"⭐+ \(\d+\.\d\)")
            bb = syn.get("benefited_by") or {}
            for ref in bb.get("heroes", []):
                self.assertIn(ref["slug"], slug_set)
                self.assertIn("score", ref)
                self.assertIn("scoreRating", ref)
                self.assertIn("scoreDisplay", ref)
                self.assertRegex(ref["scoreDisplay"], r"⭐+ \(\d+\.\d\)")
                self.assertIn("reasons", ref)
                self.assertIsInstance(ref["reasons"], list)

    def test_replacement_entries_have_scores(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        found = 0
        for hero in payload["heroes"]:
            for cat in hero["sections"].get("replacements") or []:
                if cat["category"] == "Energy provider":
                    continue
                for entry in cat.get("entries") or []:
                    found += 1
                    self.assertIn("score", entry)
                    self.assertIn("scoreRating", entry)
                    self.assertGreaterEqual(entry["scoreRating"], 1.0)
                    self.assertLessEqual(entry["scoreRating"], 5.0)
                    detail = entry.get("detail") or ""
                    self.assertNotRegex(detail, r"\d+%")
        self.assertGreater(found, 0)

    def test_sinbad_debuff_replacements_keep_cassadee(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        sinbad = next(hero for hero in payload["heroes"] if hero["slug"] == "sinbad")
        cats = [row["category"] for row in sinbad["sections"]["replacements"]]
        # Batch-d audit (2026-09-22) re-homed the mark provide to
        # Skill1 with corrected text. Dunlingr's Level 2 Enhance Force
        # adds Energy, Haste and Vitality debuffs, so a Debuffs bucket
        # with Dunlingr follows Similar Skills and Damage.
        self.assertEqual(
            cats, ["Similar Skills", "Damage", "Debuffs on enemies"]
        )
        similar = next(
            row
            for row in sinbad["sections"]["replacements"]
            if row["category"] == "Similar Skills"
        )
        slugs = [entry["slug"] for entry in similar["entries"]]
        self.assertEqual(slugs, ["silvina", "kafra", "nazrik"])

    def test_sections_present(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        for hero in payload["heroes"]:
            sections = hero["sections"]
            self.assertTrue(sections.get("behavior"))
            self.assertTrue(sections.get("summary"))
            self.assertIn("benefits_from", sections)

    def test_damage_types_in_site_json(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        with_damage = 0
        for hero in payload["heroes"]:
            sections = hero["sections"]
            self.assertIn("damageTypes", sections)
            dt = sections["damageTypes"]
            self.assertIsInstance(dt, dict)
            behavior = sections["behavior"]
            if dt:
                with_damage += 1
                self.assertIn(
                    "**Damage types**:",
                    behavior,
                    msg=f"{hero['name']} has damageTypes but no overview line",
                )
        self.assertGreater(with_damage, 100)

    def test_aurora_beneficiary_buffs_intro(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        aurora = next(h for h in payload["heroes"] if h["name"] == "Aurora")
        bb = aurora["sections"]["benefits_from"]["benefited_by"]
        buffs = bb["buffs_provided"]
        self.assertEqual(buffs["hero"], "Aurora")
        labels = [item["label"] for item in buffs["buffs"]]
        self.assertIn("Haste", labels)
        self.assertTrue(labels)
        haste = next(item for item in buffs["buffs"] if item["label"] == "Haste")
        self.assertEqual(haste["targetingType"], "All summons")
        self.assertIn(haste["quality"], ("low", "average", "high"))
        beneficiary = next(h for h in bb["heroes"] if h["name"] == "Aneva")
        self.assertTrue(beneficiary["reasons"])
        # Cecia left this list after the batch-a audit corrected
        # her summon/DoT profile. Aneva replaced Berial in the capped
        # list and carries the summon-Haste plus Damage-taken reasons
        # in the regenerated render.
        self.assertTrue(
            any("Damage taken" in r for r in beneficiary["reasons"]),
        )

    def test_bonnie_synergy_requires(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        bonnie = next(h for h in payload["heroes"] if h["name"] == "Bonnie")
        requires = bonnie["sections"]["benefits_from"]["requires"]
        self.assertEqual(
            requires["text"],
            "Bonnie also requires units **dealing magic damage**",
        )
        self.assertNotIn("Requires", bonnie["sections"]["summary"])

    def test_shadewing_synergy_requires_continuous_damage_only(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        shadewing = next(
            h for h in payload["heroes"] if h["name"] == "Shadewing"
        )
        requires = shadewing["sections"]["benefits_from"]["requires"]
        text = requires.get("text") or ""
        self.assertIn("continuous damage", text.lower())
        self.assertNotIn("putting debuffs", text.lower())

    def test_contess_synergy_partners_keep_early_energy_buffers(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        contess = next(h for h in payload["heroes"] if h["name"] == "Contess")
        bf = contess["sections"]["benefits_from"]
        partners = bf["partners"]
        self.assertTrue(partners)
        names = {p["name"] for p in partners}
        # Early-battle Energy keeps these out of the common-buffer filter.
        self.assertTrue(names & {"Rowan", "Thador", "Ravion", "Pandora"})
        common = {p["name"] for p in bf.get("common_buffers") or []}
        # Filtered roster-wide buffers stay out of the partner list.
        self.assertTrue(common)
        self.assertFalse(common & names)
        intro = bf.get("intro") or ""
        self.assertIn("Common buffers are", intro)

    def test_bonnie_shows_satrana_magic_enabler(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        bonnie = next(h for h in payload["heroes"] if h["name"] == "Bonnie")
        partners = bonnie["sections"]["benefits_from"]["partners"]
        names = [p["name"] for p in partners]
        self.assertIn("Satrana", names)
        satrana = next(p for p in partners if p["name"] == "Satrana")
        self.assertTrue(
            any("Sparks" in r for r in satrana["reasons"]),
            satrana["reasons"],
        )

    def test_kazim_synergy_requires(self) -> None:
        payload = json.loads(HEROES_JSON.read_text(encoding="utf-8"))
        kazim = next(h for h in payload["heroes"] if h["name"] == "Kazim")
        requires = kazim["sections"]["benefits_from"]["requires"]
        self.assertEqual(
            requires["text"],
            "Kazim also requires units **providing knock up**",
        )

    def test_site_csv_matches_root_overview(self) -> None:
        self.assertTrue(OVERVIEW_CSV.is_file(), f"missing {OVERVIEW_CSV.name}")
        self.assertTrue(SITE_CSV.is_file(), f"missing {SITE_CSV.name}")
        self.assertEqual(
            SITE_CSV.read_text(encoding="utf-8"),
            OVERVIEW_CSV.read_text(encoding="utf-8"),
        )

    def test_build_mix_config_exposes_composition_scoring(self) -> None:
        config_path = ROOT / "data" / "heroes_config.json"
        config = json.loads(config_path.read_text(encoding="utf-8"))
        mix_cfg = build_mix_config({"config": config})
        comp = mix_cfg["compositionScoring"]
        self.assertEqual(comp["baseBonus"], 10.0)
        self.assertEqual(comp["urgencyPerFilledSlot"], 0.25)
        self.assertEqual(comp["maxHyperCarryPremium"], 0.5)

    def test_build_mix_config_exposes_counter_bonus_weight(self) -> None:
        mix_cfg = build_mix_config({"config": {"mix_mode": {"counter_bonus_weight": 4.5}}})
        self.assertEqual(mix_cfg["counterBonusWeight"], 4.5)
        self.assertEqual(build_mix_config({})["counterBonusWeight"], 12.0)


if __name__ == "__main__":
    unittest.main()
