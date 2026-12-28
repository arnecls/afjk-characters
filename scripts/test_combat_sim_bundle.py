"""Schema, invariant, coverage, and fallback tests for combat-sim:v1."""

from __future__ import annotations

import copy
import json
import logging
import math
from pathlib import Path
from typing import Any

import jsonschema
import pytest

ROOT = Path(__file__).resolve().parent.parent
COMBAT_DIR = ROOT / "data" / "combat"
SCHEMA_DIR = ROOT / "data" / "schema"
ROSTER_PATH = ROOT / "data" / "roster.json"
BUNDLE_PATH = ROOT / "site" / "data" / "combat-sim.json"

SCHEMA_PAIRS = (
    ("upgrade-tiers.json", "combat_upgrade_tiers.schema.json"),
    ("artifacts-starter.json", "combat_artifacts_starter.schema.json"),
    ("combat-mechanics-pvp.json", "combat_mechanics_pvp.schema.json"),
    ("hero-combat-stats.json", "combat_hero_stats.schema.json"),
)

EXPECTED_ARTIFACTS = {
    "awakening",
    "starshard",
    "enlightening",
    "blazing",
    "confining",
    "ironwall",
}

EXPECTED_ASCENSION = {
    "epic",
    "epic_plus",
    "legendary",
    "legendary_plus",
    "mythic",
    "mythic_plus",
    "supreme",
    "supreme_plus",
    "paragon_1",
    "paragon_2",
    "paragon_3",
    "paragon_4",
}

EXPECTED_EX_TIERS = {"0", "5", "10", "15", "20", "25", "r1", "r2", "r3", "r4"}


def _load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def _assert_no_nonfinite_numbers(value: Any, path: str = "$") -> None:
    if isinstance(value, bool):
        return
    if isinstance(value, float):
        assert math.isfinite(value), f"non-finite float at {path}: {value!r}"
    elif isinstance(value, dict):
        for k, v in value.items():
            _assert_no_nonfinite_numbers(v, f"{path}.{k}")
    elif isinstance(value, list):
        for idx, item in enumerate(value):
            _assert_no_nonfinite_numbers(item, f"{path}[{idx}]")


@pytest.mark.parametrize("data_name,schema_name", SCHEMA_PAIRS)
def test_combat_source_schemas_valid(data_name: str, schema_name: str) -> None:
    document = _load_json(COMBAT_DIR / data_name)
    schema = _load_json(SCHEMA_DIR / schema_name)
    validator = jsonschema.Draft202012Validator(schema)
    errors = [
        f"{'.'.join(str(p) for p in e.absolute_path)}: {e.message}"
        for e in validator.iter_errors(document)
    ]
    assert errors == [], f"{data_name} failed schema validation:\n" + "\n".join(errors)


def test_validate_combat_documents_clean() -> None:
    from hero_pipeline.storage import validate_combat_documents

    assert validate_combat_documents() == []


def test_rendered_bundle_valid_and_complete() -> None:
    assert BUNDLE_PATH.is_file(), (
        "site/data/combat-sim.json is missing — run just render-heroes"
    )
    raw_bytes = BUNDLE_PATH.read_bytes()
    assert len(raw_bytes) < 1_000_000, (
        f"combat-sim.json exceeds 1 MB hard cap: {len(raw_bytes)} bytes"
    )

    bundle = json.loads(raw_bytes.decode("utf-8"))
    schema = _load_json(SCHEMA_DIR / "combat_sim_bundle.schema.json")
    validator = jsonschema.Draft202012Validator(schema)
    errors = [
        f"{'.'.join(str(p) for p in e.absolute_path)}: {e.message}"
        for e in validator.iter_errors(bundle)
    ]
    assert errors == [], "combat-sim.json failed schema validation:\n" + "\n".join(errors)

    assert bundle["schema_version"] == "1.0.0"
    assert bundle["format"] == "combat-sim:v1"
    assert bundle["seasonal"] == {"phantimals": [], "charms": [], "artifacts": []}

    # 100% roster coverage
    roster = _load_json(ROSTER_PATH)
    roster_ids = {entry["id"] for entry in roster["heroes"]}
    bundle_ids = set(bundle["heroes"].keys())
    assert bundle_ids == roster_ids, (
        f"missing={sorted(roster_ids - bundle_ids)} extra={sorted(bundle_ids - roster_ids)}"
    )

    # No NaN/Inf/null/zero-HP stats; unique slots; outlier ceilings
    _assert_no_nonfinite_numbers(bundle)
    aoe_skills = 0
    for slug, hero in bundle["heroes"].items():
        stats = hero["stats"]
        assert stats["hp"] > 0, f"{slug} has non-positive hp"
        assert stats["atk"] > 0, f"{slug} has non-positive atk"
        for k, v in stats.items():
            assert v is not None, f"{slug}.stats.{k} is null"
        assert hero["skills"], f"{slug} has no skills"
        slots = [s["slot"] for s in hero["skills"]]
        assert len(slots) == len(set(slots)), f"{slug} has duplicate skill slots: {slots}"
        for skill in hero["skills"]:
            if skill["area"] in ("aoe", "global", "line", "cone"):
                aoe_skills += 1
            assert skill["damage_mult"] <= 8.0, f"{slug}.{skill['slot']} damage_mult={skill['damage_mult']}"
            assert skill["heal_mult"] <= 6.0, f"{slug}.{skill['slot']} heal_mult={skill['heal_mult']}"
            assert skill["shield_mult"] <= 6.0, f"{slug}.{skill['slot']} shield_mult={skill['shield_mult']}"
            assert skill.get("cc_duration_s", 0.0) <= 6.0, f"{slug}.{skill['slot']} cc_duration_s={skill.get('cc_duration_s')}"

    assert aoe_skills > 0, "Expected non-empty AoE/line/cone/global area coverage"

    def _skill(hero_slug: str, slot: str) -> dict[str, Any]:
        for s in bundle["heroes"][hero_slug]["skills"]:
            if s["slot"] == slot:
                return s
        raise AssertionError(f"Missing skill {hero_slug}.{slot}")

    # AoE area mapping (radius/zone/path/arc/rectangle)
    assert _skill("eironn", "ultimate")["area"] in ("aoe", "global")
    assert _skill("frieren", "ultimate")["area"] in ("aoe", "global")

    # WI-08 prep-phase modes
    dunlingr_modes = bundle["heroes"]["dunlingr"]["modes"]
    assert dunlingr_modes == [
        {"id": "spellbind", "label": "Spellbind", "default": True},
        {"id": "curelock", "label": "Curelock", "default": False},
    ]

    # HoT routing (not inverted into damage_mult)
    for hero_slug, slot in (
        ("hewynn", "ultimate"),
        ("ludovic", "ultimate"),
        ("smokey-meerky", "ultimate"),
        ("fay", "skill1"),
    ):
        s = _skill(hero_slug, slot)
        assert s["heal_mult"] > 0, f"{hero_slug}.{slot} expected heal_mult > 0, got {s}"
        assert s["damage_mult"] == 0, f"{hero_slug}.{slot} expected damage_mult == 0, got {s}"

    # Summon regex false-positive guards
    assert _skill("reinier", "ultimate")["is_summon"] is False
    assert _skill("lily-may", "ultimate")["is_summon"] is False

    # Zero external-repo provenance path leaks
    forbidden_substrings = (
        "afkj-data",
        "analyse-data",
        "tmp/hero-skill-texts",
        "tmp/character-stats-tables",
        "docs/combat-damage-pvp",
        "docs/faq-pvp",
        "device-data",
        "game_module1",
        ".cursor/AGENTS.md",
    )
    bundle_text = raw_bytes.decode("utf-8")
    for token in forbidden_substrings:
        assert token not in bundle_text, f"Forbidden provenance string {token!r} leaked into combat-sim.json"
    for data_name, _schema_name in SCHEMA_PAIRS:
        src_text = (COMBAT_DIR / data_name).read_text(encoding="utf-8")
        for token in forbidden_substrings:
            assert token not in src_text, f"Forbidden provenance string {token!r} leaked into data/combat/{data_name}"

    # Artifacts
    artifact_ids = {a["id"] for a in bundle["artifacts"]}
    assert artifact_ids == EXPECTED_ARTIFACTS

    # Upgrade tiers
    asc = set(bundle["upgrade_tiers"]["ascension_tiers"].keys())
    assert EXPECTED_ASCENSION.issubset(asc)
    assert len(asc) == 12
    ex = set(bundle["upgrade_tiers"]["ex_refinement_tiers"].keys())
    assert EXPECTED_EX_TIERS.issubset(ex)
    assert len(ex) == 10
    assert "paragon_pvp_modifiers" in bundle["upgrade_tiers"]


def test_fallback_synthesis_for_missing_hero_stats(
    tmp_path: Path,
    caplog: pytest.LogCaptureFixture,
) -> None:
    from hero_pipeline.presentation.combat_sim_bundle import build_combat_sim_bundle
    from hero_pipeline.storage import load_roster_inputs

    # Copy combat dir to tmp_path and delete one roster hero from hero-combat-stats.json
    tmp_combat = tmp_path / "combat"
    tmp_combat.mkdir()
    for name, _schema in SCHEMA_PAIRS:
        payload = _load_json(COMBAT_DIR / name)
        if name == "hero-combat-stats.json":
            payload = copy.deepcopy(payload)
            missing_slug = "aliceth"
            assert missing_slug in payload["heroes"]
            del payload["heroes"][missing_slug]
            payload["hero_count"] = len(payload["heroes"])
        (tmp_combat / name).write_text(json.dumps(payload), encoding="utf-8")

    snapshot = load_roster_inputs()
    with caplog.at_level(logging.WARNING):
        bundle = build_combat_sim_bundle(snapshot, combat_dir=tmp_combat)

    assert "aliceth" in bundle["diagnostics"]["fallback_stat_heroes"]
    assert "aliceth" in bundle["heroes"]
    hero = bundle["heroes"]["aliceth"]
    assert hero["fallback"] is True
    assert hero["stats"]["hp"] > 0
    assert hero["stats"]["atk"] > 0
    assert hero["skills"], "fallback hero must still have synthesized skills"
    assert any("aliceth" in rec.message for rec in caplog.records)
