"""Compile data/combat/*.json and roster bundles into combat-sim:v1 JSON."""

from __future__ import annotations

import logging
import math
import re
import statistics
from pathlib import Path
from typing import Any, Mapping, Sequence

from ..repository import current_repository
from ..storage import load_json

LOG = logging.getLogger(__name__)

BUNDLE_SCHEMA_VERSION = "1.0.0"
BUNDLE_FORMAT = "combat-sim:v1"

STAT_KEYS: tuple[str, ...] = (
    "hp",
    "atk",
    "phys_def",
    "magic_def",
    "crit",
    "crit_dmg",
    "haste",
    "atk_spd",
    "phys_pen",
    "magic_pen",
    "life_drain",
    "proficiency",
    "vitality",
)

# Role-calibrated fallback multipliers when skill effects lack numeric percentages.
_DEFAULT_DAMAGE_MULT: dict[str, dict[str, float]] = {
    "basic": {"default": 1.0, "marksman": 1.0, "mage": 1.0, "rogue": 1.0, "warrior": 1.0, "tank": 0.9, "support": 0.85},
    "ultimate": {"default": 2.4, "marksman": 2.8, "mage": 2.7, "rogue": 2.9, "warrior": 2.4, "tank": 1.8, "support": 1.2},
    "active": {"default": 1.6, "marksman": 1.8, "mage": 1.75, "rogue": 1.85, "warrior": 1.6, "tank": 1.3, "support": 0.9},
}

_DEFAULT_HEAL_MULT: dict[str, float] = {"ultimate": 2.2, "active": 1.4}
_DEFAULT_SHIELD_MULT: dict[str, float] = {"ultimate": 2.4, "active": 1.5}
_DEFAULT_CC_DURATION_S: float = 1.5

# Guard single-cast ceilings against outlier multi-hit/stacked text percentages.
MAX_DAMAGE_MULT: float = 8.0
MAX_HEAL_MULT: float = 6.0
MAX_SHIELD_MULT: float = 6.0
MAX_CC_DURATION_S: float = 6.0

_DURATION_RE = re.compile(r"(\d+(?:\.\d+)?)\s*s\b", re.IGNORECASE)
_SUMMON_RE = re.compile(r"(?<!non-)\bsummon(?:s|ed|ing)?\b", re.IGNORECASE)
_PCT_RE = re.compile(r"(\d+(?:\.\d+)?)\s*%")

_AREA_MAP: dict[str, str] = {
    "single": "single",
    "single_target": "single",
    "aoe": "aoe",
    "area": "aoe",
    "multi": "aoe",
    "radius": "aoe",
    "zone": "aoe",
    "all": "global",
    "all_enemies": "global",
    "all_allies": "global",
    "all_units": "global",
    "whole_map": "global",
    "global": "global",
    "line": "line",
    "path": "line",
    "rectangle": "line",
    "cone": "cone",
    "arc": "cone",
    "self": "self",
}

_TARGET_MAP: dict[str, str] = {
    "enemy": "enemy",
    "enemies": "enemy",
    "ally": "ally",
    "allies": "ally",
    "self": "self",
}

_DAMAGE_TYPE_MAP: dict[str, str] = {
    "physical": "physical",
    "magic": "magic",
    "magical": "magic",
    "true": "true",
    "lost_hp": "true",
}


def _finite(value: Any, default: float = 0.0) -> float:
    if isinstance(value, bool):
        return default
    if isinstance(value, (int, float)):
        fval = float(value)
        if math.isfinite(fval):
            return fval
    return default


def _round_num(value: float, digits: int = 3) -> int | float:
    safe = _finite(value, 0.0)
    rounded = round(safe, digits)
    if rounded == int(rounded):
        return int(rounded)
    return rounded


def _norm_damage_type(raw: Any, fallback: str = "physical") -> str:
    if not isinstance(raw, str):
        return fallback
    key = raw.strip().lower()
    return _DAMAGE_TYPE_MAP.get(key, fallback)


def _norm_area(raw: Any) -> str:
    if not isinstance(raw, str):
        return "single"
    return _AREA_MAP.get(raw.strip().lower(), "single")


def _norm_target(raw: Any, fallback: str = "enemy") -> str:
    if not isinstance(raw, str):
        return fallback
    return _TARGET_MAP.get(raw.strip().lower(), fallback)


def _extract_first_pct(value_field: Any) -> float | None:
    if isinstance(value_field, (int, float)) and not isinstance(value_field, bool):
        fval = float(value_field)
        return fval if math.isfinite(fval) else None
    if isinstance(value_field, list):
        for item in value_field:
            if isinstance(item, Mapping):
                if item.get("type") == "percentage" or "value" in item:
                    num = item.get("value")
                    if isinstance(num, (int, float)) and not isinstance(num, bool):
                        fval = float(num)
                        if math.isfinite(fval):
                            return fval
    return None


def _extract_pct_from_text(text: str) -> float | None:
    if not text:
        return None
    matches = [float(m) for m in _PCT_RE.findall(text)]
    if not matches:
        return None
    # Prefer ATK/SP scaling percentages (skip tiny 1-3% incidental numbers when larger exist)
    reasonable = [m for m in matches if 10.0 <= m <= 2000.0]
    if reasonable:
        return max(reasonable)
    return max(matches)


def _extract_duration_s(effect: Mapping[str, Any], text: str) -> float | None:
    for key in ("duration_s", "duration"):
        val = effect.get(key)
        if isinstance(val, (int, float)) and not isinstance(val, bool) and math.isfinite(float(val)) and float(val) > 0:
            return float(val)
        if isinstance(val, str):
            m = _DURATION_RE.search(val)
            if m:
                return float(m.group(1))
    if text:
        m = _DURATION_RE.search(text)
        if m:
            return float(m.group(1))
    return None


def _compute_class_medians(
    stats_heroes: Mapping[str, Mapping[str, Any]],
) -> tuple[dict[str, dict[str, Any]], dict[str, Any]]:
    by_class: dict[str, list[Mapping[str, Any]]] = {}
    all_entries: list[Mapping[str, Any]] = list(stats_heroes.values())
    for entry in all_entries:
        cls = str(entry.get("class") or "Warrior").strip().lower()
        by_class.setdefault(cls, []).append(entry)

    def _median_record(entries: Sequence[Mapping[str, Any]]) -> dict[str, Any]:
        stats: dict[str, int | float] = {}
        for key in STAT_KEYS:
            vals = [_finite(e.get(key), 0.0) for e in entries]
            med = statistics.median(vals) if vals else 0.0
            if key in ("hp", "atk"):
                med = max(1.0, med)
            else:
                med = max(0.0, med)
            stats[key] = _round_num(med, 2)
        range_vals = [_finite(e.get("attack_range"), 1.0) for e in entries]
        walk_vals = [_finite(e.get("walk_speed"), 3.0) for e in entries]
        init_e_vals = [_finite(e.get("initial_energy"), 0.0) for e in entries]
        max_e_vals = [_finite(e.get("max_energy"), 1000.0) for e in entries]
        attack_range = _round_num(max(1.0, statistics.median(range_vals) if range_vals else 1.0), 1)
        walk_speed = _round_num(max(1.0, statistics.median(walk_vals) if walk_vals else 3.0), 2)
        return {
            "stats": stats,
            "attack_range": attack_range,
            "is_melee": attack_range <= 1.5,
            "walk_speed": walk_speed,
            "walk_speed_tier": "normal",
            "initial_energy": _round_num(max(0.0, statistics.median(init_e_vals) if init_e_vals else 0.0), 0),
            "max_energy": _round_num(max(100.0, statistics.median(max_e_vals) if max_e_vals else 1000.0), 0),
        }

    class_medians = {cls: _median_record(entries) for cls, entries in by_class.items()}
    global_median = _median_record(all_entries) if all_entries else {
        "stats": {k: (1500000 if k == "hp" else 150000 if k == "atk" else 60000 if k in ("phys_def", "magic_def") else 0) for k in STAT_KEYS},
        "attack_range": 1,
        "is_melee": True,
        "walk_speed": 3,
        "walk_speed_tier": "normal",
        "initial_energy": 0,
        "max_energy": 1000,
    }
    return class_medians, global_median


def _map_source_skills(source_doc: Mapping[str, Any]) -> dict[str, Mapping[str, Any]]:
    result: dict[str, Mapping[str, Any]] = {}
    source = source_doc.get("source")
    if not isinstance(source, Mapping):
        return result
    skills = source.get("skills")
    if not isinstance(skills, list):
        return result
    for skill in skills:
        if not isinstance(skill, Mapping):
            continue
        section = str(skill.get("section") or "").strip().lower()
        if section:
            result[section] = skill
    return result


def _map_analysis_skills(analysis_local: Mapping[str, Any]) -> dict[str, tuple[str, Mapping[str, Any]]]:
    result: dict[str, tuple[str, Mapping[str, Any]]] = {}
    skills = analysis_local.get("skills")
    if not isinstance(skills, Mapping):
        return result
    for skill_name, skill in skills.items():
        if not isinstance(skill, Mapping):
            continue
        category = str(skill.get("category") or "").strip().lower()
        if category:
            result[category] = (str(skill_name), skill)
    return result


def _skill_raw_text(source_skill: Mapping[str, Any] | None, analysis_skill: Mapping[str, Any] | None) -> str:
    for container in (analysis_skill, source_skill):
        if not container:
            continue
        desc = container.get("description")
        if isinstance(desc, Mapping):
            raw = desc.get("raw")
            if isinstance(raw, str) and raw.strip():
                return raw
        elif isinstance(desc, str) and desc.strip():
            return desc
    return ""


def _summarize_labels(effects: Sequence[Mapping[str, Any]], eff_type: str) -> str:
    seen: list[str] = []
    for eff in effects:
        if eff.get("type") != eff_type:
            continue
        label = str(eff.get("name") or eff.get("label") or "").strip()
        if label and label not in seen:
            seen.append(label)
        if len(seen) >= 3:
            break
    return ", ".join(seen)


def _slot_label(slot_idx: int, active_type: str) -> tuple[str, str]:
    if slot_idx == 0:
        return "basic", "basic"
    if slot_idx == 1 or active_type == "manual":
        return "ultimate", "ultimate"
    if active_type == "passive" or slot_idx >= 6:
        return f"passive{max(1, slot_idx - 3)}", "passive"
    return f"skill{slot_idx - 1}", "active"


def _source_section_for_slot(slot_key: str) -> str:
    if slot_key == "ultimate":
        return "ultimate"
    if slot_key.startswith("skill"):
        return slot_key
    return ""


def _is_hot_effect(eff: Mapping[str, Any]) -> bool:
    etype = str(eff.get("type") or "").strip().lower()
    if etype != "dot":
        return False
    eff_target = _norm_target(eff.get("target"), "enemy")
    name = str(eff.get("name") or "").lower()
    return eff_target == "ally" or "heal" in name


def _build_skill_profile(
    raw_timing: Mapping[str, Any] | None,
    *,
    slot_key: str,
    skill_type: str,
    skill_name: str,
    hero_class: str,
    hero_damage_type: str,
    hero_range: float,
    source_skill: Mapping[str, Any] | None,
    analysis_skill: Mapping[str, Any] | None,
    default_basic_energy_gain: float,
) -> dict[str, Any]:
    effects_raw = analysis_skill.get("effects") if analysis_skill else None
    effects: list[Mapping[str, Any]] = (
        [e for e in effects_raw if isinstance(e, Mapping)]
        if isinstance(effects_raw, list)
        else []
    )
    raw_text = _skill_raw_text(source_skill, analysis_skill)
    is_summon = bool(_SUMMON_RE.search(raw_text))

    cooldown_s = _finite(raw_timing.get("cooldown_s"), 0.0) if raw_timing else 0.0
    initial_cd_s = _finite(raw_timing.get("initial_cooldown_s"), 0.0) if raw_timing else 0.0
    energy_cost = _finite(raw_timing.get("energy_cost"), 0.0) if raw_timing else (1000.0 if skill_type == "ultimate" else 0.0)
    energy_gain = _finite(raw_timing.get("energy_gain"), 0.0) if raw_timing else (default_basic_energy_gain if skill_type == "basic" else 0.0)
    skill_range = _finite(raw_timing.get("range"), hero_range) if raw_timing and raw_timing.get("range") is not None else hero_range

    damage_mult = 0.0
    damage_type = hero_damage_type if skill_type == "basic" else "none"
    heal_mult = 0.0
    shield_mult = 0.0
    cc_type: str | None = None
    cc_duration_s = 0.0
    target = "self" if skill_type == "passive" else "enemy"
    area = "self" if skill_type == "passive" else "single"
    target_count: int | None = None
    estimated = False

    for eff in effects:
        etype = str(eff.get("type") or "").strip().lower()
        is_hot = _is_hot_effect(eff)
        if target_count is None and isinstance(eff.get("target_count"), int) and eff["target_count"] >= 1:
            target_count = eff["target_count"]
        if area == "single" and eff.get("area"):
            area = _norm_area(eff.get("area"))
        if eff.get("target") and skill_type != "passive":
            eff_target = _norm_target(eff.get("target"), "ally" if is_hot else target)
            if is_hot or etype in ("heal", "shield", "buff"):
                if damage_mult == 0.0:
                    target = eff_target
            elif etype in ("damage", "dot", "crowd_control", "debuff"):
                target = "enemy"

        pct = _extract_first_pct(eff.get("value"))
        if is_hot or etype == "heal":
            mult = pct / 100.0 if pct is not None else 0.0
            if mult > heal_mult:
                heal_mult = mult
        elif etype in ("damage", "dot"):
            mult = pct / 100.0 if pct is not None else 0.0
            if mult > damage_mult:
                damage_mult = mult
            if damage_type == "none":
                damage_type = _norm_damage_type(eff.get("damage_type"), hero_damage_type)
        elif etype == "shield":
            mult = pct / 100.0 if pct is not None else 0.0
            if mult > shield_mult:
                shield_mult = mult
        elif etype == "crowd_control" and cc_type is None:
            raw_cc = eff.get("cc-type") or eff.get("cc_type")
            if isinstance(raw_cc, str) and raw_cc.strip():
                cc_type = raw_cc.strip().lower()
                dur = _extract_duration_s(eff, raw_text)
                cc_duration_s = dur if dur is not None else _DEFAULT_CC_DURATION_S

    # Apply calibrated defaults if an active/basic/ultimate skill has no numeric multiplier.
    cls_key = hero_class.strip().lower()
    if skill_type == "basic" and damage_mult <= 0.0:
        defaults = _DEFAULT_DAMAGE_MULT["basic"]
        damage_mult = defaults.get(cls_key, defaults["default"])
        damage_type = hero_damage_type
    elif skill_type in ("ultimate", "active"):
        has_any_numeric = damage_mult > 0.0 or heal_mult > 0.0 or shield_mult > 0.0
        if not has_any_numeric:
            text_pct = _extract_pct_from_text(raw_text)
            if any(e.get("type") == "heal" or _is_hot_effect(e) for e in effects):
                heal_mult = (text_pct / 100.0) if text_pct else _DEFAULT_HEAL_MULT[skill_type]
                if not text_pct:
                    estimated = True
            elif any(e.get("type") == "shield" for e in effects):
                shield_mult = (text_pct / 100.0) if text_pct else _DEFAULT_SHIELD_MULT[skill_type]
                if not text_pct:
                    estimated = True
            elif any(e.get("type") in ("damage", "dot") and not _is_hot_effect(e) for e in effects):
                defaults = _DEFAULT_DAMAGE_MULT[skill_type]
                damage_mult = (text_pct / 100.0) if text_pct else defaults.get(cls_key, defaults["default"])
                damage_type = hero_damage_type
                if not text_pct:
                    estimated = True
            elif not effects and raw_text:
                defaults = _DEFAULT_DAMAGE_MULT[skill_type]
                damage_mult = defaults.get(cls_key, defaults["default"])
                damage_type = hero_damage_type
                estimated = True

    if damage_mult > 0.0 and damage_type == "none":
        damage_type = hero_damage_type

    damage_mult = min(MAX_DAMAGE_MULT, max(0.0, damage_mult))
    heal_mult = min(MAX_HEAL_MULT, max(0.0, heal_mult))
    shield_mult = min(MAX_SHIELD_MULT, max(0.0, shield_mult))
    cc_duration_s = min(MAX_CC_DURATION_S, max(0.0, cc_duration_s))

    profile: dict[str, Any] = {
        "slot": slot_key,
        "name": skill_name or slot_key,
        "type": skill_type,
        "cooldown_s": _round_num(max(0.0, cooldown_s), 2),
        "initial_cooldown_s": _round_num(max(0.0, initial_cd_s), 2),
        "energy_cost": _round_num(max(0.0, energy_cost), 0),
        "energy_gain": _round_num(max(0.0, energy_gain), 0),
        "range": _round_num(max(0.0, skill_range), 1),
        "target": target,
        "area": area,
        "damage_mult": _round_num(damage_mult, 3),
        "damage_type": damage_type,
        "heal_mult": _round_num(heal_mult, 3),
        "shield_mult": _round_num(shield_mult, 3),
        "is_summon": is_summon,
    }
    if target_count is not None:
        profile["target_count"] = target_count
    if cc_type is not None:
        profile["cc_type"] = cc_type
        profile["cc_duration_s"] = _round_num(cc_duration_s, 2)
    buff_summary = _summarize_labels(effects, "buff")
    if buff_summary:
        profile["buff_summary"] = buff_summary
    debuff_summary = _summarize_labels(effects, "debuff")
    if debuff_summary:
        profile["debuff_summary"] = debuff_summary
    if estimated:
        profile["estimated"] = True
    return profile


def _compact_mechanics(mechanics_doc: Mapping[str, Any]) -> dict[str, Any]:
    keep = (
        "sim_profile",
        "battle_defaults",
        "energy",
        "haste_and_atk_spd",
        "faction_bonus",
        "damage",
        "cc",
        "support_and_sustain",
    )
    out: dict[str, Any] = {}
    for key in keep:
        if key in mechanics_doc:
            out[key] = mechanics_doc[key]
    return out


def _compact_upgrade_tiers(upgrade_doc: Mapping[str, Any]) -> dict[str, Any]:
    return {
        "ascension_tiers": upgrade_doc["ascension_tiers"],
        "ex_refinement_tiers": upgrade_doc["ex_refinement_tiers"],
        "paragon_pvp_modifiers": upgrade_doc["paragon_pvp_modifiers"],
    }


def _extract_modes(ai_doc: Mapping[str, Any]) -> list[dict[str, Any]]:
    raw_modes = ai_doc.get("modes")
    if not isinstance(raw_modes, list):
        return []
    modes: list[dict[str, Any]] = []
    for item in raw_modes:
        if not isinstance(item, Mapping):
            continue
        mode_id = str(item.get("id") or "").strip()
        label = str(item.get("label") or "").strip()
        if not mode_id or not label:
            continue
        modes.append(
            {
                "id": mode_id,
                "label": label,
                "default": bool(item.get("default", False)),
            }
        )
    return modes


def build_combat_sim_bundle(
    snapshot: Mapping[str, Any],
    *,
    combat_dir: Path | None = None,
) -> dict[str, Any]:
    """Build the compact combat-sim:v1 browser bundle from data/combat and roster."""
    repo = current_repository()
    cdir = combat_dir or repo.combat_dir

    upgrade_doc = load_json(cdir / "upgrade-tiers.json")
    artifacts_doc = load_json(cdir / "artifacts-starter.json")
    mechanics_doc = load_json(cdir / "combat-mechanics-pvp.json")
    hero_stats_doc = load_json(cdir / "hero-combat-stats.json")

    stats_heroes: Mapping[str, Mapping[str, Any]] = hero_stats_doc.get("heroes") or {}
    class_medians, global_median = _compute_class_medians(stats_heroes)
    default_basic_energy_gain = _finite(
        ((mechanics_doc.get("energy") or {}).get("basic_attack_gain") or {}).get("base_energy"),
        80.0,
    )

    fallback_stat_heroes: list[str] = []
    estimated_skill_count = 0
    heroes_out: dict[str, dict[str, Any]] = {}

    manifest_heroes: Sequence[Mapping[str, Any]] = (snapshot.get("manifest") or {}).get("heroes") or []
    bundles: Mapping[str, Mapping[str, Any]] = snapshot.get("bundles") or {}

    for entry in manifest_heroes:
        slug = str(entry["id"])
        bundle = bundles.get(slug) or {}
        source_doc = bundle.get("source") or {}
        ai_doc = bundle.get("ai") or {}
        analysis_doc = bundle.get("analysis") or {}
        analysis_local = analysis_doc.get("local") or {}
        source_inner = source_doc.get("source") or {}

        display_name = str(entry.get("display_name") or source_doc.get("display_name") or slug)
        faction = str(analysis_local.get("faction") or source_inner.get("faction") or "unknown").strip().lower()
        hero_class = str(
            (stats_heroes.get(slug) or {}).get("class")
            or analysis_local.get("class")
            or source_inner.get("class")
            or "Warrior"
        ).strip()
        role = str(
            analysis_local.get("role_category")
            or source_inner.get("role_category")
            or hero_class.lower()
        ).strip().lower()
        damage_type = _norm_damage_type(
            analysis_local.get("primary_damage_type") or source_inner.get("damage_type"),
            "physical",
        )

        raw_hero = stats_heroes.get(slug)
        used_fallback = False
        if raw_hero is None:
            used_fallback = True
            fallback_stat_heroes.append(slug)
            LOG.warning(
                "Hero '%s' missing from hero-combat-stats.json; synthesizing %s class-median stats",
                slug,
                hero_class,
            )
            med = class_medians.get(hero_class.lower(), global_median)
            stats_out: dict[str, int | float] = dict(med["stats"])
            attack_range = _finite(med["attack_range"], 1.0)
            is_melee = bool(med["is_melee"])
            walk_speed = _finite(med["walk_speed"], 3.0)
            walk_speed_tier = str(med["walk_speed_tier"])
            initial_energy = _finite(med["initial_energy"], 0.0)
            max_energy = _finite(med["max_energy"], 1000.0)
            raw_skills: list[Mapping[str, Any]] = []
        else:
            stats_out = {}
            for key in STAT_KEYS:
                val = _finite(raw_hero.get(key), 0.0)
                if key in ("hp", "atk") and val <= 0.0:
                    med = class_medians.get(hero_class.lower(), global_median)
                    val = _finite(med["stats"].get(key), 1.0)
                    used_fallback = True
                stats_out[key] = _round_num(max(0.0, val), 2)
            attack_range = max(1.0, _finite(raw_hero.get("attack_range"), 1.0))
            is_melee = bool(raw_hero.get("is_melee", attack_range <= 1.5))
            walk_speed = max(0.5, _finite(raw_hero.get("walk_speed"), 3.0))
            walk_speed_tier = str(raw_hero.get("walk_speed_tier") or "normal")
            initial_energy = max(0.0, _finite(raw_hero.get("initial_energy"), 0.0))
            max_energy = max(100.0, _finite(raw_hero.get("max_energy"), 1000.0))
            raw_skills = [s for s in (raw_hero.get("skills") or []) if isinstance(s, Mapping)]

        source_skills = _map_source_skills(source_doc)
        analysis_skills = _map_analysis_skills(analysis_local)

        skills_out: list[dict[str, Any]] = []
        if raw_skills:
            used_slots: set[str] = set()
            passive_idx = 0
            for raw_timing in raw_skills:
                slot_idx = int(_finite(raw_timing.get("slot"), 0.0))
                active_type = str(raw_timing.get("active_type") or "active").strip().lower()
                slot_key, skill_type = _slot_label(slot_idx, active_type)
                sec_key = _source_section_for_slot(slot_key)
                if skill_type == "passive":
                    passive_idx += 1
                    slot_key = f"passive{passive_idx}"
                    while slot_key in used_slots:
                        passive_idx += 1
                        slot_key = f"passive{passive_idx}"
                elif slot_key in used_slots:
                    suffix = 2
                    candidate = f"{slot_key}_{suffix}"
                    while candidate in used_slots:
                        suffix += 1
                        candidate = f"{slot_key}_{suffix}"
                    slot_key = candidate
                used_slots.add(slot_key)
                s_skill = source_skills.get(sec_key) if sec_key else None
                a_pair = analysis_skills.get(sec_key) if sec_key else None
                a_name = a_pair[0] if a_pair else ""
                a_skill = a_pair[1] if a_pair else None
                skill_name = str(
                    a_name
                    or (s_skill.get("name") if s_skill else "")
                    or raw_timing.get("skill_name")
                    or slot_key
                )
                profile = _build_skill_profile(
                    raw_timing,
                    slot_key=slot_key,
                    skill_type=skill_type,
                    skill_name=skill_name,
                    hero_class=hero_class,
                    hero_damage_type=damage_type,
                    hero_range=attack_range,
                    source_skill=s_skill,
                    analysis_skill=a_skill,
                    default_basic_energy_gain=default_basic_energy_gain,
                )
                if profile.get("estimated"):
                    estimated_skill_count += 1
                skills_out.append(profile)
        else:
            # Synthesize basic + ultimate + available active skills from source/analysis.
            skills_out.append(
                _build_skill_profile(
                    None,
                    slot_key="basic",
                    skill_type="basic",
                    skill_name="Basic Attack",
                    hero_class=hero_class,
                    hero_damage_type=damage_type,
                    hero_range=attack_range,
                    source_skill=None,
                    analysis_skill=None,
                    default_basic_energy_gain=default_basic_energy_gain,
                )
            )
            for sec_key, skill_type in (
                ("ultimate", "ultimate"),
                ("skill1", "active"),
                ("skill2", "active"),
            ):
                s_skill = source_skills.get(sec_key)
                a_pair = analysis_skills.get(sec_key)
                if not s_skill and not a_pair and sec_key != "ultimate":
                    continue
                skill_name = str(
                    (a_pair[0] if a_pair else "")
                    or (s_skill.get("name") if s_skill else "")
                    or sec_key.title()
                )
                profile = _build_skill_profile(
                    None,
                    slot_key=sec_key,
                    skill_type=skill_type,
                    skill_name=skill_name,
                    hero_class=hero_class,
                    hero_damage_type=damage_type,
                    hero_range=attack_range,
                    source_skill=s_skill,
                    analysis_skill=(a_pair[1] if a_pair else None),
                    default_basic_energy_gain=default_basic_energy_gain,
                )
                if profile.get("estimated"):
                    estimated_skill_count += 1
                skills_out.append(profile)

        hero_entry: dict[str, Any] = {
            "display_name": display_name,
            "faction": faction,
            "class": hero_class,
            "role": role,
            "damage_type": damage_type,
            "stats": stats_out,
            "is_melee": is_melee,
            "walk_speed": _round_num(walk_speed, 2),
            "walk_speed_tier": walk_speed_tier,
            "attack_range": _round_num(attack_range, 1),
            "initial_energy": _round_num(initial_energy, 0),
            "max_energy": _round_num(max_energy, 0),
            "modes": _extract_modes(ai_doc),
            "skills": skills_out,
        }
        if used_fallback:
            hero_entry["fallback"] = True
        heroes_out[slug] = hero_entry

    baseline_raw = upgrade_doc.get("baseline") or {}
    return {
        "schema_version": BUNDLE_SCHEMA_VERSION,
        "format": BUNDLE_FORMAT,
        "game_build": str(upgrade_doc.get("game_build") or hero_stats_doc.get("build_version") or "unknown"),
        "baseline": {
            "level": int(_finite(baseline_raw.get("level"), 240)),
            "ascension_tier": str(baseline_raw.get("ascension_tier") or "supreme_plus"),
            "ex_tier": str(baseline_raw.get("ex_tier") or "10"),
            "quality_id": int(_finite(baseline_raw.get("quality_id"), 13)),
            "ex_level": int(_finite(baseline_raw.get("ex_level"), 10)),
        },
        "upgrade_tiers": _compact_upgrade_tiers(upgrade_doc),
        "artifacts": list(artifacts_doc.get("artifacts") or []),
        "mechanics": _compact_mechanics(mechanics_doc),
        "heroes": heroes_out,
        "seasonal": {
            "phantimals": [],
            "charms": [],
            "artifacts": [],
        },
        "diagnostics": {
            "fallback_stat_heroes": fallback_stat_heroes,
            "estimated_skill_count": estimated_skill_count,
        },
    }
