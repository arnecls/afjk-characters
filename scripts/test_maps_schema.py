"""Schema, invariant, and publication tests for data/maps.json (maps:v1)."""

from __future__ import annotations

import copy
import json
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parent
ROOT = SCRIPTS.parent
sys.path.insert(0, str(SCRIPTS))

from hero_pipeline.storage import validate_maps_document

MAPS_PATH = ROOT / "data" / "maps.json"
SCHEMA_PATH = ROOT / "data" / "schema" / "maps.schema.json"
SITE_MAPS_PATH = ROOT / "site" / "data" / "maps.json"

REQUIRED_IDS = {
    "arena-1",
    "arena-2",
    "arena-3",
    "arena-4",
    "arena-5",
    "preset-as1",
    "preset-as2",
    "preset-as3",
    "preset-as4",
    "preset-sr1",
    "preset-sr2",
    "preset-sr3",
    "preset-sr4",
    "preset-sr5",
    "preset-sr6",
    "preset-sr7",
    "preset-sr8",
    "preset-sr9",
    "preset-sr10",
    "preset-sr11",
    "preset-sr12",
    "preset-sr13",
}


def _load_maps() -> dict:
    return json.loads(MAPS_PATH.read_text(encoding="utf-8"))


def test_maps_schema_file_exists_and_is_draft_2020_12() -> None:
    assert SCHEMA_PATH.is_file()
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    assert schema["$schema"] == "https://json-schema.org/draft/2020-12/schema"
    assert schema["properties"]["format"]["const"] == "maps:v1"


def test_maps_document_passes_validation() -> None:
    errors = validate_maps_document()
    assert errors == []


def test_maps_contains_all_required_presets() -> None:
    doc = _load_maps()
    assert doc["format"] == "maps:v1"
    assert doc["schema_version"] == 1
    assert doc["orientation"] == "pointy-top"

    ids = {m["id"] for m in doc["maps"]}
    missing = REQUIRED_IDS - ids
    assert not missing, f"Missing required arena presets: {sorted(missing)}"

    categories = {m["category"] for m in doc["maps"]}
    assert {"arena", "special_arena", "supreme_arena"}.issubset(categories)


def test_each_preset_has_unique_coords_deploy_counts_and_symmetry() -> None:
    doc = _load_maps()
    valid_types = {"attacker", "defender", "walkable", "wall"}
    for preset in doc["maps"]:
        coords: set[tuple[int, int]] = set()
        counts = {"attacker": 0, "defender": 0, "walkable": 0, "wall": 0}
        tile_by_coord: dict[tuple[int, int], dict] = {}
        for tile in preset["tiles"]:
            assert tile["type"] in valid_types
            coord = (tile["q"], tile["r"])
            assert coord not in coords, f"{preset['id']}: duplicate coord {coord}"
            coords.add(coord)
            counts[tile["type"]] += 1
            tile_by_coord[coord] = tile

            if tile["type"] == "wall":
                assert "special" not in tile
            else:
                assert "blocks_los" not in tile
                assert "breakable" not in tile

        assert len(preset["tiles"]) == 45, f"{preset['id']}: expected 45-tile hex grid"
        assert counts["attacker"] >= 5, preset["id"]
        assert counts["defender"] >= 5, preset["id"]

        mirror = preset["mirror_axis"]
        assert mirror["type"] == "axial_point"
        qc, rc = mirror["q_center"], mirror["r_center"]
        pair = {"attacker": "defender", "defender": "attacker"}
        is_symmetric = preset.get("symmetric", True)
        for (q, r), tile in tile_by_coord.items():
            mcoord = (int(2 * qc - q), int(2 * rc - r))
            assert mcoord in tile_by_coord, (
                f"{preset['id']}: missing mirror for {(q, r)} -> {mcoord}"
            )
            if is_symmetric:
                other = tile_by_coord[mcoord]
                expected = pair.get(tile["type"], tile["type"])
                assert other["type"] == expected, preset["id"]


def test_breakable_and_asymmetric_presets_are_represented() -> None:
    doc = _load_maps()
    asymmetric = [m["id"] for m in doc["maps"] if m.get("symmetric") is False]
    assert set(asymmetric) == {"preset-as1", "preset-as2", "preset-as3", "preset-as4"}
    breakable_maps = [
        m["id"]
        for m in doc["maps"]
        if any(t.get("breakable") is True for t in m["tiles"])
    ]
    assert len(breakable_maps) >= 8


def test_validate_maps_rejects_invalid_documents() -> None:
    base = _load_maps()

    # Duplicate coordinate
    dup = copy.deepcopy(base)
    dup["maps"][0]["tiles"][1]["q"] = dup["maps"][0]["tiles"][0]["q"]
    dup["maps"][0]["tiles"][1]["r"] = dup["maps"][0]["tiles"][0]["r"]
    assert any("duplicate coordinate" in e for e in validate_maps_document(dup))

    # Fewer than 5 attacker tiles
    few = copy.deepcopy(base)
    seen = 0
    for tile in few["maps"][0]["tiles"]:
        if tile["type"] == "attacker":
            if seen >= 4:
                tile["type"] = "walkable"
            seen += 1
    assert any("attacker tiles" in e for e in validate_maps_document(few))

    # blocks_los on non-wall tile
    bad_los = copy.deepcopy(base)
    for tile in bad_los["maps"][0]["tiles"]:
        if tile["type"] == "walkable":
            tile["blocks_los"] = True
            break
    assert validate_maps_document(bad_los)

    # breakable on non-wall tile
    bad_breakable = copy.deepcopy(base)
    for tile in bad_breakable["maps"][0]["tiles"]:
        if tile["type"] == "walkable":
            tile["breakable"] = True
            break
    assert validate_maps_document(bad_breakable)

    # special on wall tile (use Arena II which has permanent walls)
    bad_special = copy.deepcopy(base)
    for tile in bad_special["maps"][1]["tiles"]:
        if tile["type"] == "wall":
            tile["special"] = {
                "type": "atk_boost",
                "label": "ATK +10%",
                "effects": [{"stat": "atk", "value": 10, "unit": "percent"}],
            }
            break
    assert validate_maps_document(bad_special)


def test_validate_maps_rejects_broken_mirror_symmetry() -> None:
    broken = _load_maps()
    for tile in broken["maps"][0]["tiles"]:
        if tile["type"] == "attacker":
            tile["type"] = "walkable"
            break
    errors = validate_maps_document(broken)
    assert any("mirror mismatch" in e for e in errors)


def test_site_maps_matches_source() -> None:
    assert SITE_MAPS_PATH.is_file(), (
        "site/data/maps.json is missing — run just render-site or render_views"
    )
    source = json.loads(MAPS_PATH.read_text(encoding="utf-8"))
    published = json.loads(SITE_MAPS_PATH.read_text(encoding="utf-8"))
    assert published == source
