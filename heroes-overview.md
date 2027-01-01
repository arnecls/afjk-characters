# Heroes Overview

Per-hero synergy picks and summaries derived from skill text in
[Heroes.md](Heroes.md). [Heroes.md](Heroes.md) has skills only.
Synergy: stat buff tags under **Units improving X**, and
enabler partners matching **Requires** special effects.
Up to 6 partners by combined score. Omitted: ATK-only, Max HP
buff-only, and Shield-only (unless the hero benefits from shields).
Rare conditional buffs score lower.
Meta tiers from [Prydwen tier list](https://www.prydwen.gg/afk-journey/tier-list).
Regenerate: `python3 scripts/generate-heroes-overview.py`.

## Aliceth

### Aliceth's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [S]`

- **Signature skill**: Radiant Rain (ultimate)
- **Movement**: stationary (avg attack range 8.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `backline-assassin` `cheat-death` `execute` `hp-scaling` `mark-target` `non-ult-utility` `temporary-stat-buffer`
- **Ally composition**: grants Brightfeather to nearest ally in her row
- **Damage types**: Physical `high`, DoT `low`, HP loss `average`, Lost HP-based damage `average`

#### Play overview

[[Aliceth]] **bonds one ally at battle start**, empowering their strikes so follow-up attacks land after a set number of hits. Her active skill delivers a **heavy strike with knockback and stun** on a focused target. She marks the **farthest enemy**, and she and the bonded ally prioritize that target until it falls. Her ultimate fires **arrow volleys** at a single foe, growing heavier as her partner meets its attack threshold. She also blocks the **first fatal blow** on herself or the bonded ally. Spread formations dilute her mark and focus fire, while losing the bonded ally early removes much of her scaling.

#### Counter proposal

In PVP, the bonded ally is the unit to prioritize over [[Aliceth]] herself, because her scaling and her focus fire both depend on that partner staying alive. The first fatal-blow save on [[Aliceth]] or her bonded ally needs a second hit rather than a single finishing attempt. Delay the partner with [[filter:backline-inhibit]] like [[Bonnie]], or delete it with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]]. Speed your own carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] to win before the focus-fire loop matures.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `low`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

fly up and fire arrow volley at single target

##### Skill 1

Passive: empower an ally with follow-up strike after set hits; Active: heavy strike, knocking back and stunning target

##### Skill 2

mark farthest enemy; caster and bonded allies prioritize that target

##### Legendary+

battle ATK grows after first marked target falls

##### Mythic+

prevent first fatal blow for caster or bonded ally

##### Supreme+

bonded ally feather threshold enhances ultimate with additional arrow volleys

### Units improving Aliceth

Look for units providing: `ATK` `DEF Penetration`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Gunnar**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Aliceth

Aliceth provides Attack range to single targets `high` and Fatal blow immunity (Mythic+) to single targets `high` — conditional (rare).

- Yamato & Gabumon (2.2 / 5)

### Units that can act as a replacement for Aliceth

**Similar Skills**

- Parisa (40% `ally-buffer` `mark-target` `temporary-stat-buffer`)
- Kazim (36% `ally-buffer` `mark-target` `non-ult-utility` `temporary-stat-buffer`)
- Kordan (36% `ally-buffer` `hp-scaling` `temporary-stat-buffer`)

**Damage**

- Athalia (85% `Physical` `Lost HP-based damage`)
- Aneva (82% `Physical` `HP loss` `DoT`)
- Kordan (81% `Physical` `Lost HP-based damage`)

**Debuffs on enemies**

- Cyran (60% `Execution`)
- Kazim (60% `Marked target (focus fire)`)
- Kafra (60% `Marked target (focus fire)`)

**Crowd Control**

- Twins (93% `Blind` `Knock back`)
- Hepler (91% `Blind` `Stun`)
- Damian (91% `Blind` `Stun`)

### Summary for Aliceth

#### Aliceth Provides

- Ally grant (Brightfeather) — Single target
- Instant defeat — Single target
- Invincibility — Self
- Marked target (focus fire) — Single target
- Fatal blow save (Mythic+) — Single target
- Invincibility (Mythic+) — Single target

#### Damage types dealt by Aliceth

- Physical — Area, Single target
- DoT — Single target — conditional (on blind)
- HP loss — Single target — `low` — conditional (on blind)
- Lost HP-based damage — Single target — `average`

#### Buffs provided by Aliceth

- Attack range — Single target — `high`
- Fatal blow immunity (Mythic+) — Single target — `high` — conditional (rare)

#### Debuffs provided by Aliceth

- Execution — Single target — `low`
- Marked target (focus fire) — Single target — `average`

#### Crowd Control provided by Aliceth

- Unaffected — Self — On ultimate
- Knock back — Single target — `low`
- Stun — Single target — `average`
- Blind (EX+15) — Area — `average`

## Alna

### Alna's behavior

`AFK Stages [S]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S+]`

- **Signature skill**: Shared Resolve (Skill 1)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `cc-immunity` `invincibility` `temporary-stat-buffer`
- **Ally composition**: place ally in same row at battle prep (Winter Warrior buffs)
- **Damage types**: Physical `high`, DoT `high`

#### Play overview

Before battle, [[Alna]] selects a same-row **Winter Warrior**, whose survival is central to her protection plan. At battle start, she applies field-wide **Haste reduction** and cycles **damage and control immunity**, with her skill set able to extend those protections to the partner. Her blizzard removes enemy Haste buffs and deals persistent damage, while [[Alna]] and the Winter Warrior recover from damage over time. She is strongest when a protected carry can exploit the time she buys, as in **[[Alna]]–[[Frieren]]** or **[[Alna]]–[[Sylphira]]** shells. Her value drops if the Winter Warrior is exposed or enemies resist Haste reduction, and her later immunity and durability scaling need time to matter.

#### Counter proposal

In PVP, [[Alna]] is rarely the unit to kill: the fight is decided by whether your damage can reach the carry she protects while her immunity cycles run. The [[Pandora]]–[[Zorya]]–[[Athalia]] line is a tested option, while [[Eironn]] offers an alternative that disrupts the opening. If the enemy core leans on healing, use [[filter:heal-inhibitor]] like [[Gwyneth]] or [[Frieren]], and focus the paired carry when the Winter Warrior cannot be reached. Against her battle-start setup, [[Eironn]] is the timely grouping option; do not wait for a slow mid-fight answer.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `average`, first cast speed `fast`, heal `average`, buffs `average`, damage `average`
- **Ultimate**: speed `slow`, heal `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `average`, first cast speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

AoE blizzard reduces enemy haste and deals DoT

##### Skill 1

appoint a companion, granting them buffs

##### Skill 2

multi-hit arc sweep, applying haste reduction

##### Legendary+

battle damage reduction scales over time

##### Mythic+

immunity to damage and control effects

##### Supreme+

shared stat buff; first immunity exit freezes nearby enemies

### Units improving Alna

Look for units providing: `ATK` `Max HP` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Rowan**, **Rolan**, or **Solise**.

- **Mikola**
  - ATK (all units, high)
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Sonja**
  - ATK (multiple targets, average)
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
- **Niru**
  - Phys DEF (single target, high)
  - Magic DEF (single target, high)
- **Lucca**
  - ATK (multiple targets, low)
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)

### Units benefitting most from Alna

Alna provides Max HP to single targets `high`.

**17** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Athalia (4.3 / 5)
- Frieren (3.9 / 5)
- Voracia (3.1 / 5)
- Gwyneth (2.9 / 5)

### Units that can act as a replacement for Alna

**Buffs on allies**

- Rolan (100% `Max HP`)
- Himmel (100% `Max HP`)
- Solise (100% `Max HP`)

**Similar Skills**

- Sonja (60% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Perseus (60% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Parisa (50% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Thador (100% `DoT` `Physical`)
- Aneva (96% `DoT` `Physical`)
- Marene (95% `DoT`)

**Debuffs on enemies**

- Lorsan (63% `Haste`)

**Crowd Control**

- Gwyneth (100% `Bind`)
- Evie (100% `Bind`)
- Eironn (100% `Bind`)

### Summary for Alna

#### Alna Provides

- Ally empower — Single target
- DMG+CC immunity (Mythic+) — Self
- DMG+CC immunity (EX+15) — Single target

#### Damage types dealt by Alna

- Physical — Area, Single target
- DoT — All units

#### Buffs provided by Alna

- Max HP — Single target — `high`

#### Debuffs provided by Alna

- Attack range — All units — `low`
- Haste — All units — `average`
- Haste — Area — `average`
- Vitality (Supreme+) — Area — `average`

#### Crowd Control provided by Alna

- Immune (Mythic+) — Self — Start of battle
- Bind (Supreme+) — Area — `average`

## Alsa

### Alsa's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Twirling Rocks (ultimate)
- **Movement**: mostly stationary (avg attack range 6.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `battlefield-modification` `enemy-debuffer` `self-repositioner`
- **Damage types**: Magic `high`

#### Play overview

[[Alsa]] enters a **combat stance** that boosts damage and dodge for the rest of the fight. Her ultimate curls into a ball, damaging nearby enemies and creating terrain obstacles that reshape paths. She punishes **recently controlled foes** with area strikes and gains Haste as the battle wears on. In stance she slams for extra hits and rolls away with a shield when pressured. Bonus damage lands on repeatedly controlled targets, rewarding teams that chain crowd control. Immune or ungrouped targets reduce her control payoff, and rolling away can leave her exposed.

#### Counter proposal

How much crowd control your own team applies decides this matchup: every chained control makes her area strikes stronger, and her terrain can cut your lanes. Race with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] before obstacles funnel your formation; she is unaffected while curling into a ball, so do not bank on interrupting that cast. When she rolls out of position, use lasting coverage like [[Shemira]] or [[Frieren]] instead of a single-target pin. Keep her control chains from landing with the opening protection of [[Callan]], then finish her before Haste and terrain pressure compound.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

enter combat stance with enhanced damage and dodge

##### Skill 1

deal damage to target, creating terrain obstacles on the field

##### Skill 2

AoE damage on enemies recently affected by control

##### Legendary+

battle haste increase

##### Mythic+

enhanced combat capabilities while in combat stance

##### Supreme+

bonus damage against multiply-controlled targets

### Units improving Alsa

Look for units providing: `ATK` `Haste` `Max HP` `Shield`  
Common buffers are **Tephesia**, **Hugin**, **Shadewing**, or **Solise**.

Alsa also requires units **applying crowd control** to enemies

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
  - Enables CC on enemies via Frighten (all units, high)
- **Rolan**
  - ATK (multiple targets, average)
  - Haste (multiple targets, average) `signature fuel`
  - Max HP (all units, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables CC on enemies via Stun (area, average)
- **Eironn**
  - Enables CC on enemies via Bind (area, high)
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Evie**
  - ATK (single target, high)
  - Enables CC on enemies via Bind (single target, high)
  - Enemy defense via Magic DEF debuff (all units, high)
- **Lorsan**
  - Haste (single target, high) `signature fuel`
  - ATK SPD via Haste (single target, high) `signature fuel`
  - Enables CC on enemies via Stun (multiple targets, high)
- **Twins**
  - ATK (multiple targets, average)
  - Haste (all units, average) `signature fuel`
  - Energy (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables CC on enemies via Blind (area, average)

### Units benefitting most from Alsa

**6** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Bonnie (4.3 / 5)
- Eryndor (2.8 / 5)
- Mirael (2.7 / 5)
- Arden (2.7 / 5)

### Units that can act as a replacement for Alsa

**Best overall replacement**

- Galahad (65% `Damage`)
- Cassadee (58% `Damage` `Crowd Control` `Debuffs on enemies`)
- Aster (56% `Damage` `Crowd Control`)

**Similar Skills**

- Rhys (72% `aoe-damage` `self-repositioner`)
- Kulu (50% `battlefield-modification` `self-repositioner`)
- Atalanta (48% `aoe-damage` `self-repositioner`)

**Damage**

- Senea (100% `Magic`)
- Frieren (100% `Magic`)
- Saida (100% `Magic`)

**Debuffs on enemies**

- Thador (75% `Magic DEF`)
- Evie (75% `Magic DEF`)
- Shadewing (75% `Magic DEF`)

**Crowd Control**

- Aliceth (100% `Stun` `Knock back`)
- Perseus (100% `Stun` `Knock back`)
- Scarlita (100% `Stun` `Knock back`)

### Summary for Alsa

#### Alsa Provides

- Enhanced form — Single target

#### Damage types dealt by Alsa

- Magic — All units, Area, Single target

#### Debuffs provided by Alsa

- Movement speed — Area — `low`
- Magic DEF (Supreme+ 2) — Area — `average`

#### Crowd Control provided by Alsa

- Immune — Self — Conditional
- Knock back — Single target — `low`
- Stun — Single target — `average`

## Aneva

### Aneva's behavior

`AFK Stages [A+]`, `Dream Realm [B]`, `Dream Realm (Endless) [S]`, `PVP [S]`

- **Signature skill**: Execution Rush (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed veryfast
- **Behavior tags**: `aoe-damage` `battle-start-burst` `dot-specialist` `enemy-debuffer` `high-damage-ult` `high-initial-energy` `hp-loss` `invincibility` `mass-cc` `self-repositioner` `summoner` `taunt`
- **Damage types**: Physical `high`, DoT `high`, HP loss `high`, True damage `high`

#### Play overview

[[Aneva]] fights by **chaining guillotines onto enemies**: each knock down or large max HP cut spawns one that taunts its target and ticks physical damage, and after a few uninterrupted seconds it **permanently slows and weakens** the victim. Her **fast ultimate** charges through the most crowded line, knocking enemies down and cutting max HP while she is invincible. Rending Hook pulls her onto a priority target behind a chainsaw shield that grows with surrounding enemies, and Shredstorm shreds Phys DEF with HP-loss ticks. Her damage reduction grows with every guillotine out. She shines against **clustered, low-burst teams** and struggles when enemies **break guillotines with normal attacks** or ignore knock downs.

#### Counter proposal

Denying [[Aneva]] an **early kill on your mirrored carry** stops her stat snowball before it starts. Protect that backline slot with **[[filter:unaffected]] like [[Callan]]** on the opening beat or [[Alna]] (also negates guillotine taunts), and pair **[[filter:steadfast]] like [[Igor]] or [[Gunnar]]** to ignore the knock downs that spawn guillotines. Delay her ultimate upgrades with [[Lily May]] or [[Dunlingr]] so her guillotines never gain Vitality cuts or buff disables. Do not burst into her invincible charge; once it ends, her high DEFs and constant dives favor lasting coverage from [[Frieren]] or [[Shemira]] over single-target pins.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

invincible line charge with damage, knock down, and max HP reduction; passive summons taunt, tick damage, then slow

##### Skill 1

chain pull with a growing shield and nearby damage ticks, then knock down, trample, and AoE stomp

##### Skill 2

AoE multi-hit slashes with Phys DEF reduction and HP-loss ticks

##### Legendary+

permanent damage reduction that grows with each summon

##### Mythic+

upgraded summons add true damage, Vitality cut, and buff disable; later steals stats and adds periodic summons

##### Supreme+

battle-start summon on the closest enemy hero; enhanced shield adds damage reduction and unaffected

### Units improving Aneva

Look for units providing: `ATK SPD / Haste` `Max HP` `Shield`  
Common buffers are **Tephesia**, **Ravion**, **Rolan**, or **Solise**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Aneva

**9** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Indris (4.0 / 5)
- Florabelle (2.9 / 5)
- Harak (2.8 / 5)
- Marilee (2.7 / 5)

### Units that can act as a replacement for Aneva

**Similar Skills**

- Estrilda (51% `aoe-damage` `battle-start-burst` `enemy-debuffer` `invincibility` `mass-cc`)
- Aster (46% `aoe-damage` `dot-specialist` `enemy-debuffer` `invincibility` `mass-cc`)
- Lamentis (44% `aoe-damage` `high-initial-energy` `mass-cc` `summoner`)

**Damage**

- Frieren (100% `DoT` `True damage` `HP loss`)
- Faramor (100% `DoT` `True damage` `Physical`)
- Marene (71% `DoT` `True damage`)

**Crowd Control**

- Baelran (87% `Knock down`)
- Estrilda (87% `Knock down`)
- Zorya (87% `Knock down`)

### Summary for Aneva

#### Aneva Provides

- Invincibility — Self
- Summoning — Single target
- Enhanced form (Mythic+) — Single target
- Stat steal (EX+15) — Self
- Summoning (EX+15) — Area

#### Damage types dealt by Aneva

- Physical — Area, Single target
- DoT — Area, Single target
- HP loss — Area — `high`
- True damage — Single target — `high`

#### Debuffs provided by Aneva

- ATK SPD — Single target — `average`
- Max HP — Area — `high`
- Movement speed — Single target — `low`
- Phys DEF — Area — `average`
- Stat buffs (Mythic+) — Single target — `low`
- Vitality (Mythic+) — Single target — `average`
- Max HP (EX+15) — Single target — `average`

#### Crowd Control provided by Aneva

- Unaffected (Supreme+) — Self — Conditional
- Knock down — Area — `low`
- Knock down — Single target — `low`
- Taunt — Single target — `low`

## Antandra

### Antandra's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Shield Assault (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-shielder` `aoe-damage` `mass-cc` `taunt`
- **Ally composition**: frontmost ally becomes guarded ally (shared shields)
- **Damage types**: Physical `high`

#### Play overview

[[Antandra]] guards one ally with **shields and damage reduction**, then rushes to their side when they are threatened. Her ultimate first cuts incoming damage, then stuns nearby enemies and swings for damage and self-healing that scales with foes hit. Repeated frontal strikes lower enemy ATK, while battle HP and Phys DEF grow through the fight. She works best as a **secondary frontliner** beside a tank that can hold primary aggro. A long shield cooldown makes mistimed casts costly, and sparse enemy clusters reduce her stun and healing value.

#### Counter proposal

Kill order decides this matchup: the unit she guards is hard to finish while she stands beside it, so damage into that frontliner is poorly spent. Her ultimate taunts, becomes Unaffected, and stuns the clump, so do not rely on control during that window. Bypass the peel by deleting the soft carry behind her with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]], or delay it with [[filter:backline-inhibit]] like [[Bonnie]]. Race your own carry with [[filter:energy-provider]] like [[Thador]] or [[Rowan]] before repeated ultimates build her defenses.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, heal `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

damage reduction, then stun surrounding enemies, striking for damage and self-heal

##### Skill 1

grant shield to selected ally and herself

##### Skill 2

repeated frontal area attacks, reducing targets' ATK

##### Legendary+

battle max HP increase

##### Mythic+

rush to guarded ally, granting them damage reduction

##### Supreme+

hitting with ultimate boosts own Phys DEF

### Units improving Antandra

Look for units providing: `Max HP` `Shield` `Energy` `Physical DEF`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Rowan**
  - Energy (area, high) `signature fuel`
  - Phys DEF (single target, average)
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Ravion**
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - Phys DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Antandra

Antandra provides Damage taken (Mythic+) to single targets `high` — conditional (frequent) and Shield (Supreme+ 2) to single targets `low`.

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Antandra

**Best overall replacement**

- Lumont (75% `Crowd Control` `Damage` `Debuffs on enemies`)
- Hepler (75% `Crowd Control` `Damage`)
- Estrilda (69% `Crowd Control` `Damage` `Buffs on allies` `Debuffs on enemies`)

**Buffs on allies**

- Koko (100% `Damage taken` `Shield`)
- Sherlock Holmes (100% `Damage taken` `Shield`)
- Phraesto (80% `Shield` `Damage taken`)

**Similar Skills**

- Brutus (41% `aoe-damage` `taunt`)
- Ulmus (40% `ally-shielder` `aoe-damage`)
- Arden (40% `aoe-damage` `mass-cc`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Aster (100% `ATK`)
- Tephesia (100% `ATK`)
- Eryndor (100% `ATK`)

**Crowd Control**

- Hepler (100% `Stun` `Taunt`)
- Callan (90% `Stun` `Knock down`)
- Lucca (90% `Stun` `Knock down`)

### Summary for Antandra

#### Antandra Provides

- Stacking (Supreme+) — Single target

#### Damage types dealt by Antandra

- Physical — Arc, Area

#### Buffs provided by Antandra

- Damage taken (Mythic+) — Single target — `high` — conditional (frequent)
- Shield (Supreme+ 2) — Single target — `low`

#### Debuffs provided by Antandra

- ATK — Arc — `average`

#### Crowd Control provided by Antandra

- Unaffected — Self — On skill
- Knock down — Area — `low`
- Stun — Area — `average`
- Taunt — Area — `low`

## Arden

### Arden's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Force of Nature (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `aoe-damage` `dot-specialist` `mass-cc`
- **Damage types**: Magic `average`, DoT `average`

#### Play overview

[[Arden]] builds damage around **crowd control on himself or allies**, cycling Energy whenever enemies are controlled. His roots bind multiple foes with continuous damage, while his ultimate leaves a persistent lightning zone that strikes controlled enemies more often. He can bind every target under the cloud for a chained lockdown, and repeat hits tighten its strike interval. He needs consistent control sources to fuel the rotation. Control immunity, fast cleansing, or teams that avoid the zone keep his Energy and lightning loop from ramping.

#### Counter proposal

The decisive moment is his first ultimate cast, because the cloud's footprint is set there and a slow, interruptible cast is the window to stop it. Starve his Energy loop with the control-stable opening protection of [[Callan]], and interrupt his slow ultimate with [[Lily May]] before the cloud forms. Delete him early with [[filter:backline-assassin]] like [[Ravion]] or [[Nerion]]. Control-immune targets and fast cleanses also keep his repeated lightning hits from compounding.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

place persistent lightning AoE zone; controlled enemies struck more frequently

##### Skill 1

bind multiple enemies, dealing continuous damage

##### Skill 2

recover energy whenever enemies are controlled

##### Legendary+

battle ATK increase

##### Mythic+

post-ultimate bind all targets under dark cloud simultaneously

##### Supreme+

reduce lightning strike interval for same target within AoE zone

### Units improving Arden

Look for units providing: `ATK` `Energy`  
Common buffers are **Evie**, **Shadewing**, **Kordan**, or **Kruger**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Arden

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Arden

**Best overall replacement**

- Gwyneth (62% `Damage` `Crowd Control`)
- Faramor (59% `Damage`)
- Marene (55% `Damage`)

**Similar Skills**

- Aster (60% `aoe-damage` `dot-specialist` `mass-cc`)
- Valen (60% `aoe-damage` `mass-cc`)
- Gwyneth (48% `dot-specialist` `mass-cc`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Gwyneth (100% `DoT`)
- Marene (100% `DoT` `Magic`)

**Crowd Control**

- Eironn (100% `Bind`)
- Korin (100% `Bind`)
- Evie (85% `Bind`)

### Summary for Arden

#### Damage types dealt by Arden

- Magic — Area
- DoT — Multiple targets, Single target

#### Crowd Control provided by Arden

- Bind — Multiple targets — `average`
- Bind (Mythic+) — Area — `average`

## Aster

### Aster's behavior

`AFK Stages [S]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [S+]`

- **Signature skill**: Stellar Flare (ultimate)
- **Movement**: stationary (no finite attack range); walk speed veryfast
- **Behavior tags**: `aoe-damage` `dot-specialist` `enemy-debuffer` `enemy-grouping` `invincibility` `mass-cc`
- **Damage types**: Magic `high`, DoT `average`, Max HP-based damage `low`, True damage `average`

#### Play overview

[[Aster]] is a fast Mage who plants up to three **zone summons** with his ultimate, then supercharges them for **AoE magic damage, stun, and burn**. Orbiting objects add contact damage, and Gravitic pulls **drag enemies into the zones**. Darklight beams hit the most crowded lines and return a shield from damage dealt. After the third summon, every zone becomes a **true-damage field** that scales with max HP and drains enemy ATK and Haste. Supreme+ makes him **invincible** until he is the last hero alive. His kit needs Energy to reach three casts and enemies standing near the zones, so slow starts or spread-out enemies and early burst weaken it.

#### Counter proposal

[[Aster]] needs **three ultimate casts** to convert his zones, and at Supreme+ he then becomes **untargetable** until he is the last hero alive, so the window to act is **before the third cast**, often about 2 seconds in with an energy partner. Lock his ultimates with [[Lily May]] on the first cast, [[Dunlingr]] Spellbind, or a mirrored [[Sherlock Holmes]] (unless backup Unaffected cleanses it), and bring early burst such as [[filter:magic-backline-assassin]] like [[Pippa]] or [[Lucy]], since his Magic DEF is lower than his Phys DEF. Answer his zone pulls with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]] for the mid-fight pulls. Once he is untargetable, pressure his surviving allies instead.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

summon a capped, replaceable zone summon, then supercharge all summons for AoE magic damage, stun, and DoT burn

##### Skill 1

Passive: each summon spawns an orbiting object dealing contact damage; Active: displace enemies toward summons, dealing damage

##### Skill 2

line AoE magic damage on the most crowded lines, gaining a shield from damage dealt and reducing enemy shields

##### Legendary+

ATK increases during battle, growing with each summon and again after summons transform

##### Mythic+

summons transform into zones dealing true and max HP-based damage, draining enemy ATK and Haste, restoring Energy on kills

##### Supreme+

Active displace reach and Energy recovery increase; after transformation, becomes invincible until last hero standing

### Units improving Aster

Look for units providing: `ATK` `Shield` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Gunnar**, or **Smokey & Meerky**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Aster

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Aster

**Similar Skills**

- Marene (48% `aoe-damage` `dot-specialist` `invincibility` `mass-cc`)
- Aneva (46% `aoe-damage` `dot-specialist` `enemy-debuffer` `invincibility` `mass-cc`)
- Senea (45% `aoe-damage` `enemy-debuffer` `invincibility`)

**Damage**

- Frieren (92% `Magic` `DoT` `True damage`)
- Marene (91% `DoT` `True damage` `Magic`)
- Cyran (86% `Magic` `DoT` `True damage`)

**Debuffs on enemies**

- Athalia (93% `Shield`)

**Crowd Control**

- Orion (80% `Stun`)
- Lamentis (80% `Stun`)
- Phraesto (67% `Stun`)

### Summary for Aster

#### Aster Provides

- Summoning — Area

#### Damage types dealt by Aster

- Magic — Area, Multiple targets, Single target
- DoT — Area
- Max HP-based damage — Area — `low`
- True damage — Area — `average`

#### Debuffs provided by Aster

- Shield — Multiple targets — `average`
- ATK (Mythic+) — Area — `average`
- Haste (Mythic+) — Area — `low`

#### Crowd Control provided by Aster

- Unaffected (Supreme+) — Self — Conditional
- Untargetable (Supreme+) — Self — Conditional
- Displace — Area — `low`
- Stun — Area — `average`

## Atalanta

### Atalanta's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Wild Sniper (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `aoe-damage` `battle-start-burst` `self-repositioner`
- **Damage types**: Physical `high`

#### Play overview

[[Atalanta]] opens with **rapid chained casts** of knockbacks and explosive shots before settling into normal pacing. Her ultimate dashes forward, then fires a penetrating line shot through several foes. Hitting different enemies raises her Haste, and a direct ultimate hit heals her. Explosive splash carries only partial damage, so the main strike matters more than grouped chip. Frontlines that block her line or end the opening burst leave her without a clean follow-up.

#### Counter proposal

The first seconds decide this matchup: if your front line holds its shape through the opening volley, her dash and line shot have little to hit. She relocates too often for a single-target assassin pin, so use lasting coverage like [[Shemira]] or [[Frieren]] and [[Lily May]] to catch the ultimate wind-up. Blunt the opener knockbacks with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], plus [[filter:unaffected]] like [[Callan]] or [[Sylphira]] on that opening beat. Keep a sturdy frontline so her line shot never finds a clean lane. She is **Unaffected** while casting Sweet Encounter, so do not bank on CC or interrupts there.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

dash forward, then fire a penetrative line shot

##### Skill 1

knock back target, chaining effects to a second enemy behind

##### Skill 2

explosive shot with area splash damage

##### Legendary+

haste grows from hitting multiple different foes

##### Mythic+

skill can be cast multiple times in a row at battle start

##### Supreme+

direct ultimate hit heals self

### Units improving Atalanta

Look for units providing: `ATK` `Haste` `Physical DEF`  
Common buffers are **Tephesia**, **Shadewing**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)

### Units benefitting most from Atalanta

**10** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Florabelle (3.1 / 5)
- Harak (3.1 / 5)
- Gwyneth (3.0 / 5)
- Lenya (2.8 / 5)

### Units that can act as a replacement for Atalanta

**Best overall replacement**

- Perseus (77% `Damage` `Crowd Control`)
- Estrilda (69% `Damage` `Crowd Control`)
- Gwyneth (65% `Damage`)

**Similar Skills**

- Rhys (80% `aoe-damage` `self-repositioner`)
- Dionel (48% `aoe-damage` `self-repositioner`)
- Alsa (48% `aoe-damage` `self-repositioner`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Thador (88% `Phys DEF`)
- Shadewing (88% `Phys DEF`)
- Laios (88% `Phys DEF`)

**Crowd Control**

- Perseus (97% `Stun` `Knock back`)
- Orion (82% `Stun`)
- Valen (82% `Stun`)

### Summary for Atalanta

#### Atalanta Provides

- Reposition enemies — Single target
- Start-of-battle cast (Mythic+) — Single target
- Stat steal (EX+10) — Single target

#### Damage types dealt by Atalanta

- Physical — Area, Single target

#### Debuffs provided by Atalanta

- ATK (EX+10) — Single target — `low`
- Phys DEF (EX+10) — Single target — `high`
- Phys DEF (Supreme+ 2) — Multiple targets — `high`

#### Crowd Control provided by Atalanta

- Unaffected (Supreme+) — Self — On skill
- Bind — Single target — `average`
- Knock back — Single target — `low`
- Stun — Area — `average`

## Athalia

### Athalia's behavior

`AFK Stages [A+]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [S]`

- **Signature skill**: Unbroken Retribution (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `backline-assassin` `non-ult-utility` `self-repositioner`
- **Damage types**: Physical `high`, Lost HP-based damage `high`, True damage `high`

#### Play overview

[[Athalia]] dives behind the highest damage dealer, slashing foes in her path while healing herself. Her ultimate deals **massive true damage** to the enemy with the most cumulative damage. Repeated dashes trigger extra area slashes that also strip enemy shields. She excels at bursting isolated carries and forcing defensive formation choices. She offers less value when fights demand sustained pressure or when her target is protected from the opening dive.

#### Counter proposal

The fight is decided by whether your top damage dealer survives her first dive, because losing that unit early leaves little to answer her follow-up. Shield or spread the threatened backline early, then race her with [[filter:energy-provider]] like [[Thador]] or [[Hugin]]. Peel the target with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]] instead of feeding her a clean kill. She relocates too often for assassin pins, so lasting coverage like [[Shemira]] or [[Frieren]] keeps pressure wherever she lands.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `low`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

deal massive true damage to the highest cumulative damage dealer

##### Skill 1

dash behind highest damage dealer, dealing damage to target and enemies in path

##### Skill 2

deal damage to adjacent enemies and self-heal

##### Legendary+

battle crit increase

##### Mythic+

consecutive dashes trigger additional area slashes

##### Supreme+

charge and slashes also reduce enemy shield values

### Units improving Athalia

Look for units providing: `Max HP` `CRIT` `Execution`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Contess**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)

### Units benefitting most from Athalia

- Niru (2.3 / 5)
- Vala (1.8 / 5)
- Eryndor (1.3 / 5)

### Units that can act as a replacement for Athalia

**Best overall replacement**

- Himmel (52% `Damage` `Crowd Control`)

**Similar Skills**

- Lenya (48% `backline-assassin` `self-repositioner`)
- Marilee (40% `self-repositioner`)
- Himmel (33% `backline-assassin` `self-repositioner`)

**Damage**

- Faramor (100% `True damage` `Lost HP-based damage` `Physical`)
- Baden (81% `True damage` `Physical`)
- Nara (75% `Physical` `True damage`)

**Debuffs on enemies**

- Aster (83% `Shield`)

**Crowd Control**

- Frieren (100% `Knock down`)
- Himmel (100% `Knock down`)
- Aneva (100% `Knock down`)

### Summary for Athalia

#### Athalia Provides

- Invincibility — Self
- Transformation — Self

#### Damage types dealt by Athalia

- Physical — Area
- Lost HP-based damage — Single target — `low`
- True damage — Single target — `high`

#### Debuffs provided by Athalia

- Shield (Supreme+) — Single target — `average`

#### Crowd Control provided by Athalia

- Unaffected — Self — On ultimate
- Knock down — Single target — `low`

## Aurora

### Aurora's behavior

`AFK Stages [A]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [B]`

- **Signature skill**: Starlit Slumber (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `invincibility` `mark-target` `summoner`
- **Damage types**: Magic `high`

#### Play overview

[[Aurora]] summons a companion that attacks and detonates for area damage, then falls asleep and becomes **invincible** while enhancing allied summons. Nearby enemies who linger can be transformed into harmless forms, and her ATK scales with summon variety on the field. While asleep, allied summons gain stronger effects and the companion becomes Unaffected. She shines beside summon-heavy teams that keep bodies on the field. Few allied summons or a fight that ends before the sleep cycle leave her with little value.

#### Counter proposal

[[Aurora]] herself is not the target worth chasing in PVP: burst aimed at her while she sleeps is wasted, and the fight is decided by how fast her side's summons can be cleared. Her companion and allied summons do the damage while her sleep state enhances them. Collapse the summon providers with lasting coverage like [[Shemira]] or [[Gwyneth]], then race the line with [[filter:energy-provider]] like [[Thador]] or [[Hugin]]. Do not let a summon-heavy formation build bodies and ATK stacks before the field is cleared.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

fall asleep and become invincible, summoning companion to buff allied summons and attack enemies

##### Skill 1

summon companion that attacks enemies, detonating for AoE damage on expiry

##### Skill 2

nearby enemies lingering too long are transformed into harmless form

##### Legendary+

ATK scales with variety of allied summons on field

##### Mythic+

while asleep, allied summons enhanced and companion becomes unaffected

##### Supreme+

high energy during sleep expands transformation field radius

### Units improving Aurora

Look for units providing: `ATK` `Haste`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rolan**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Florabelle**
  - Shield (all summons, average)

### Units benefitting most from Aurora

Aurora provides Haste to all summons `high`, Damage dealt (Mythic+) to all summons `low`, and Damage taken (Mythic+) to all summons `low`.

**17** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Aneva (3.4 / 5)
- Baden (3.4 / 5)
- Carolina (3.2 / 5)
- Nerion (3.0 / 5)

### Units that can act as a replacement for Aurora

**Similar Skills**

- Sherlock Holmes (45% `invincibility` `mark-target` `summoner`)
- Zanie (33% `summoner`)
- Florabelle (25% `summoner`)

**Damage**

- Saida (100% `Magic`)
- Sylphira (100% `Magic`)
- Galahad (100% `Magic`)

**Debuffs on enemies**

- Aster (100% `Haste`)
- Tephesia (100% `Haste`)
- Velara (100% `Haste`)

**Crowd Control**

- Scarlita (93% `Stun`)
- Rolan (84% `Stun`)
- Lorsan (73% `Stun`)

### Summary for Aurora

#### Aurora Provides

- Dream sleep (transformation) — Self
- Invincibility — Self
- Summoning — Single target

#### Damage types dealt by Aurora

- Magic — Area, Single target

#### Buffs provided by Aurora

- Haste — All summons — `high`
- Damage dealt (Mythic+) — All summons — `low`
- Damage taken (Mythic+) — All summons — `low`

#### Debuffs provided by Aurora

- Haste — Single target — `average`

#### Crowd Control provided by Aurora

- Unaffected (Mythic+) — Owned summons — On skill
- Stun — Area — `high`

## Baden

### Baden's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [A+]`, `PVP [A+]`

- **Signature skill**: Omen's Grasp (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `assassin` `battle-start-burst` `cheat-death` `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `invincibility` `non-ult-utility` `summoner`
- **Damage types**: Physical `high`, True damage `high`

#### Play overview

[[Baden]] opens each fight by cursing the enemy line in front of him with **true damage**. Every cursed enemy that drops below half HP spawns an **invincible phantom** that fights beside him. His ultimate locks the weakest enemy in a **stunned combo** that ends with true damage, an HP drain, and a **heal and Energy block**. His skills steal max HP, Energy, and ATK, so he grows stronger while phantoms stay on the field. When he falls with a phantom alive, he **possesses it** and keeps fighting with less damage taken. He wants a full enemy line in front of him at battle start to spread the curse. He struggles when he is **burst before phantoms appear**.

#### Counter proposal

In PVP, [[Baden]] is decided in the opening seconds: if he survives until phantoms appear, he becomes very hard to finish. His curse only covers that one line, so keep your carries out of the lane facing him and kill him before cursed units fall low enough to spawn phantoms. His early ultimate locks your weakest unit in a stun combo while he is **invincible**, then blocks its healing and Energy, so cancel it with [[Lily May]] and hold burst until the combo ends. He has few defensive tools outside that cast, and both his DEFs are high, so delete him with true-damage melee like [[Himmel]] or [[Zorya]]. If he falls with a phantom alive he **possesses it** and enemies stop prioritizing him for a few seconds, so keep lasting wide ultimates like [[Shemira]] or [[Frieren]] running.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

invincible stun combo on the weakest enemy: true damage splash, HP drain, max HP reduction, and heal and Energy block

##### Skill 1

Passive: battle-start line true damage; wounded cursed enemies spawn summons. Active: stun, then steal max HP and Energy

##### Skill 2

single-target multi-hit, then AoE damage with stacking Vitality reduction

##### Legendary+

battle DEF penetration increase, higher while summons are on the battlefield

##### Mythic+

opening true damage crits and cuts max HP; summons steal ATK for themselves and the caster; battle-start summon

##### Supreme+

on defeat, possesses a summon with damage reduction and lower enemy focus

### Units improving Baden

Look for units providing: `ATK` `Max HP` `Energy` `DEF Penetration`  
Common buffers are **Tephesia**, **Rolan**, **Twins**, or **Solise**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)

### Units benefitting most from Baden

- Indris (3.5 / 5)

### Units that can act as a replacement for Baden

**Best overall replacement**

- Faramor (69% `Damage`)
- Nara (66% `Damage`)
- Aneva (64% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Silvina (52% `assassin` `battle-start-burst` `energy-inhibitor` `heal-inhibitor`)
- Berial (48% `assassin` `cheat-death` `energy-inhibitor` `summoner`)
- Sherlock Holmes (41% `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `invincibility` `summoner`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)

**Debuffs on enemies**

- Aneva (63% `Max HP` `Vitality`)
- Silvina (60% `Energy` `Vitality`)
- Hodgkin (50% `Energy` `Vitality`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Baden

#### Baden Provides

- Energy steal — Single target
- Invincibility — Self
- Stat steal — Single target
- Summoning — Single target
- Summoning (EX+10) — Self
- Cheat death (Supreme+) — Self

#### Damage types dealt by Baden

- Physical — Area, Single target
- True damage — Area — `high`

#### Debuffs provided by Baden

- Energy — Single target — `low`
- Healing — Single target — `low`
- Max HP — Single target — `high`
- Vitality — Area — `low`
- ATK (Mythic+) — Single target — `average`
- Max HP (Mythic+) — Area — `high`

#### Crowd Control provided by Baden

- Unaffected — Self — On ultimate
- Stun — Single target — `average`

## Baelran

### Baelran's behavior

`AFK Stages [A+]`, `Dream Realm [A]`, `Dream Realm (Endless) [B]`, `PVP [A+]`

- **Signature skill**: Celestial Rise (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `hp-scaling`
- **Damage types**: Physical `high`, Max HP-based damage `low`, True damage `high`

#### Play overview

[[Baelran]] leans on a **massive HP pool** and passive regeneration, then transforms when shields decay or bonus HP triggers. In enhanced form he becomes Unaffected, and his ultimate deals frontal true damage while restoring HP. Each form shift raises Haste, and his transformed hits permanently shave enemy max HP. He needs reliable single-target healing to cycle forms safely. Anti-heal pressure, interrupted sustain, or a fight that ends before his form changes leave much of his durability unused.

#### Counter proposal

The decisive window is before his form change: once he transforms, control stops working and the fight becomes a race against his sustain. Do not bank on CC during the bonus-HP window or form transition. Cut his Vitality or healing received early with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], while pressuring the heal providers. Delete him before the transformation with high-damage melee like [[Himmel]] or [[Shakir]]; [[Dunlingr]]'s Curelock blocks healing to others, not his own regeneration. Once enhanced, use lasting coverage like [[Shemira]] or [[Gwyneth]] rather than control.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

decaying shield and bonus HP trigger transformation; active frontal true damage and HP restore

##### Skill 1

passive HP regeneration; transformation adds true damage per hit

##### Skill 2

knock up single enemy, then knock down all enemies in frontal area

##### Legendary+

haste grows with each form transition

##### Mythic+

repeat max HP restore enters enhanced form with permanent unaffected and ultimate true damage

##### Supreme+

true damage per hit also reduces enemy max HP permanently

### Units improving Baelran

Look for units providing: `ATK` `Haste` `Shield`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Lorsan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)

### Units benefitting most from Baelran

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Baelran

**Similar Skills**

- Shemira (50% `hp-scaling`)
- Zorya (40% `hp-scaling`)
- Zandrok (30% `hp-scaling`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)

**Debuffs on enemies**

- Senea (100% `Max HP`)
- Aneva (100% `Max HP`)
- Sylphira (100% `Max HP`)

**Crowd Control**

- Sylphira (100% `Knock down`)
- Estrilda (100% `Knock down` `Knock up`)
- Zorya (75% `Knock down`)

### Summary for Baelran

#### Baelran Provides

- Enhanced form (Mythic+) — Area
- Dispel debuffs (EX+15) — Self

#### Damage types dealt by Baelran

- Physical — Area
- Max HP-based damage — Area, Single target — `low`
- True damage — Arc, Area, Single target — `average`

#### Debuffs provided by Baelran

- Max HP (Supreme+) — Single target — `low`

#### Crowd Control provided by Baelran

- Unaffected — Self — Form
- Knock down — Area — `average`
- Knock up — Single target — `low`

## Berial

### Berial's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Scared Swamp (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `assassin` `cheat-death` `energy-inhibitor` `stealth` `summoner`
- **Damage types**: Magic `high`, DoT `average`

#### Play overview

[[Berial]] hunts **isolated enemies** with no allies nearby, bouncing in stealth to drain Energy and frighten foes. If no one is isolated, he heals and retreats instead of pressing the attack. He can revive from a newly defeated enemy after his own death, and stealth lasts longer after he falls. Isolated targets suffer reduced damage dealt and increased damage taken, and decoys can appear around them. He dominates scattered backlines but contributes far less against packed formations that deny solo picks.

#### Counter proposal

He is a tempo problem rather than a damage race: while he bounces in stealth he cannot be pinned, so the matchup is won by denying targets and holding area coverage for when he surfaces. Keep allies close so tight rows deny his picks and force him to heal and retreat. Avoid wide spreads and solo backliners; once nobody is alone, finish him with lasting coverage like [[Shemira]] or [[Frieren]], or an area package from [[Pandora]]. Do not chase his shadow hops with single-target assassins.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `low`

##### Ultimate

enter invincible stealth on target, draining their energy, then leap to damage and frighten adjacent enemies

##### Skill 1

enter stealth; hunt isolated targets or heal and return

##### Skill 2

revive from a newly-defeated enemy after own defeat

##### Legendary+

penalize isolated enemy damage dealt and taken

##### Mythic+

isolated enemies spawn decaying decoy summons

##### Supreme+

extend stealth duration after own defeat

### Units improving Berial

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)

### Units benefitting most from Berial

- Alsa (2.5 / 5)
- Carolina (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Berial

**Best overall replacement**

- Cryonaia (55% `Damage`)
- Dunlingr (53% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Bryon (51% `cheat-death` `energy-inhibitor` `summoner`)
- Baden (48% `assassin` `cheat-death` `energy-inhibitor` `summoner`)
- Vala (40% `assassin` `energy-inhibitor` `stealth`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Aneva (100% `DoT`)
- Marene (100% `DoT` `Magic`)

**Debuffs on enemies**

- Saida (100% `Energy` `Damage dealt`)
- Pippa (100% `Energy`)
- Silvina (100% `Energy`)

**Crowd Control**

- Pandora (100% `Frighten`)
- Silvina (100% `Frighten`)
- Daimon (50% `Frighten`)

### Summary for Berial

#### Berial Provides

- Cheat death — Self
- Invincibility — Self
- Summoning (Mythic+) — Single target

#### Damage types dealt by Berial

- Magic — Area, Single target
- DoT — Single target

#### Debuffs provided by Berial

- Energy — Single target — `high`
- Damage dealt (Legendary+) — Single target — `low`
- Damage taken (Legendary+) — Single target — `low`

#### Crowd Control provided by Berial

- Frighten — Area — `average`

## Bonnie

### Bonnie's behavior

`AFK Stages [A]`, `Dream Realm [A]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Decay's Reach (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `aoe-damage` `backline-inhibit` `battle-start-burst` `enemy-debuffer` `non-ult-utility`
- **Damage types**: Magic `average`

#### Play overview

[[Bonnie]] opens by placing **Aging** on the rearmost enemy, and two separate allied magic sources accelerate its stacks. At maximum stacks, Aging cuts the target's ATK, deals damage over time, increases magic damage taken, and spreads when the target reaches maximum stacks or dies. Her ultimate converts an Aged target into **bonus damage and stun**, while mist form makes her invincible and repositions her. She is strongest in **[[Bonnie]]–[[Satrana]]–[[Igor]]–[[Dunlingr]]** debuff cores or with **[[Satrana]] plus [[Tasi]]** to spread Aging quickly. Killing [[Bonnie]] before she acts prevents the chain, while controlling her magic partners or cleansing Aging cuts off the payoff.

#### Counter proposal

The decisive window is the first stretch of the fight, before Aging reaches maximum stacks, so early pressure on her and her magic partners matters more than late cleanup. Do not burst into her mist form; use lasting coverage such as [[Frieren]] and control spread partners such as [[Tasi]] with [[Cyran]]. [[Cyran]] is the stronger matchup-specific control answer, while [[Hewynn]] can cleanse the Aged target if Aging is dispellable. Prioritize [[Bonnie]] and her magic partners instead of relying on a generic debuff-shortening pick.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `low`, Magic DEF `average`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, debuffs `average`, damage `low`
- **Ultimate**: speed `fast`, damage `average`
- **Non-ultimate**: speed `fast`, debuffs `average`, damage `average`

##### Ultimate

AoE damage; bonus damage and stun against debuffed targets

##### Skill 1

apply haste-reducing debuff to rearmost enemy; ally magic damage further stacks the debuff

##### Skill 2

transform into mist and reposition to safety

##### Legendary+

battle ATK increase

##### Mythic+

debuff spreads to new targets on max stack or debuffed unit death

##### Supreme+

max-stack debuffed targets suffer increased magic damage

### Units improving Bonnie

Look for units providing: `ATK`  
Common buffers are **Ravion** or **Mikola**.

Bonnie also requires units **dealing magic damage**

- **Solise**
  - ATK (single target, average)
  - Enables Magic damage from allies via Magic damage + wide area + all enemies (All units)
- **Satrana**
  - Enables Magic damage from allies via Ally grant (Sparks); allies within 2 tiles deal magic damage via hits + battle start + wide area
- **Alsa**
  - Enables Magic damage from allies via Magic damage + wide area + all enemies (All units)
- **Eryndor**
  - Enables Magic damage from allies via Magic damage + wide area + all enemies (All units)
- **Galahad**
  - Enables Magic damage from allies via Magic damage + wide area + all enemies (All units)
- **Lamentis**
  - Enables Magic damage from allies via Magic damage + wide area + all enemies (All units)

### Units benefitting most from Bonnie

- Niru (2.7 / 5)
- Vala (2.0 / 5)
- Eryndor (1.4 / 5)

### Units that can act as a replacement for Bonnie

**Similar Skills**

- Nerion (61% `backline-inhibit` `battle-start-burst` `enemy-debuffer`)
- Temesia (45% `aoe-damage` `backline-inhibit` `enemy-debuffer`)
- Cassadee (40% `aoe-damage` `enemy-debuffer`)

**Damage**

- Senea (100% `Magic`)
- Frieren (100% `Magic`)
- Saida (100% `Magic`)

**Debuffs on enemies**

- Lorsan (71% `Haste`)
- Alna (59% `Haste`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Bonnie

#### Bonnie Provides

- Invincibility — Self
- Transformation — Self

#### Damage types dealt by Bonnie

- Magic — All units, Multiple targets, Single target
- DoT — Single target

#### Debuffs provided by Bonnie

- ATK — Single target — `high`
- Haste — Single target — `average`
- Magic damage (Supreme+) — Single target — `low`

#### Crowd Control provided by Bonnie

- Stun — Single target — `average`

## Brutus

### Brutus's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Indomitable (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `cheat-death` `invincibility` `life-drain` `taunt`
- **Damage types**: Physical `high`, DoT `average`, Max HP-based damage `high`

#### Play overview

[[Brutus]] taunts nearby enemies while shredding their Phys DEF, then spins for sustained damage to adjacent foes. He survives the first fatal blow and gains temporary immunity, with a longer window when the trigger activates. Life Drain rises during his spin, and adjacent physical hits feed more sustain after his frontal cleave. His ultimate spin also grants brief invincibility. He stalls and softens frontlines well, but ignoring taunt or denying nearby melee traffic keeps his damage and healing low.

#### Counter proposal

He wins by stalling, so the matchup is decided by whether your damage outlasts his layered survival windows rather than by raw burst. Do not dump an opener into the save or spin. Cut Vitality or healing received with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]; matchup tools such as [[Satrana]] or [[Igor]] can also weaken his recovery. Finish with lasting coverage like [[Shemira]] or amplified [[Frieren]], and race the stall with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

spin, dealing sustained damage to adjacent enemies

##### Skill 1

taunt nearby enemies, reducing their Phys DEF

##### Skill 2

survive first fatal blow then gain temporary immunity

##### Legendary+

battle life drain elevated during spin

##### Mythic+

cleave enemies in front; gain life drain after taking physical hits from adjacent enemies

##### Supreme+

extend immunity duration

### Units improving Brutus

Look for units providing: `ATK`  
Common buffers are **Tephesia**, **Ravion**, **Contess**, or **Twins**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Pang**
  - ATK (multiple targets, average)

### Units benefitting most from Brutus

**6** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Florabelle (2.9 / 5)
- Harak (2.8 / 5)
- Marilee (2.7 / 5)
- Rhys (2.7 / 5)

### Units that can act as a replacement for Brutus

**Best overall replacement**

- Lumont (53% `Crowd Control`)
- Hepler (51% `Crowd Control`)

**Similar Skills**

- Antandra (41% `aoe-damage` `taunt`)
- Igor (37% `aoe-damage` `cheat-death` `life-drain`)
- Thoran (34% `cheat-death` `life-drain`)

**Damage**

- Himmel (94% `Max HP-based damage` `Physical`)
- Alna (59% `Physical` `DoT`)
- Karma (59% `Physical` `DoT`)

**Debuffs on enemies**

- Aneva (100% `Phys DEF`)
- Thador (100% `Phys DEF`)
- Shadewing (100% `Phys DEF`)

**Crowd Control**

- Phraesto (100% `Taunt`)
- Hepler (100% `Taunt`)
- Lumont (100% `Taunt`)

### Summary for Brutus

#### Damage types dealt by Brutus

- Physical — Arc
- DoT — Area
- Max HP-based damage — Arc — `high`

#### Debuffs provided by Brutus

- Phys DEF — Area — `average`

#### Crowd Control provided by Brutus

- Immune — Self — On skill
- Unaffected — Self — On skill
- Taunt — Area — `average`

## Bryon

### Bryon's behavior

`AFK Stages [A+]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Shadow Flash (Skill 2)
- **Movement**: stationary (summon moves); walk speed normal
- **Behavior tags**: `battle-start-ult` `cheat-death` `energy-inhibitor` `high-initial-energy` `summoner`
- **Damage types**: Magic `high`, DoT `average`

#### Play overview

[[Bryon]] opens with a **battle-start companion summon** that fights beside him and gains Haste while she remains on the field. His projectiles drain enemy Energy, while the companion counterattacks and stuns him when he is controlled or struck hard. The companion can also block a fatal blow, and projectile casts spawn leaves near her. He deals strong multi-target Magic damage against grouped enemies. Early companion loss or widely spread foes reduce both his protection and damage.

#### Counter proposal

The companion's fatal-blow save is the pivot of PVP fights: until it is spent, damage into [[Bryon]] is largely wasted. Do not waste your first interrupt on the catcher if another enemy has the real ultimate threat. Once the save is spent, pressure [[Bryon]] with [[filter:backline-inhibit]] like [[Evie]] or [[Nerion]], and race him with [[filter:energy-provider]] like [[Thador]] or [[Hugin]]. Keep your line spread so his leaves and multi-target Magic damage do not chain.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `slow`, debuffs `average`
- **Ultimate**: speed `fast`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `average`

##### Ultimate

summon companion to deal damage and assist in battle

##### Skill 1

launch multiple magic projectiles at target

##### Skill 2

Passive: drain enemy energy on each hit; Active: two-hit strike

##### Legendary+

haste scales while companion is on battlefield

##### Mythic+

companion counterattacks and stuns when owner is controlled or struck hard, also blocking fatal blows

##### Supreme+

casting projectile skill also spawns leaves near companion

### Units improving Bryon

Look for units providing: `Haste` `Energy`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Kordan**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Bryon

- Shadewing (2.8 / 5)
- Eryndor (2.2 / 5)
- Indris (2.0 / 5)

### Units that can act as a replacement for Bryon

**Best overall replacement**

- Lorsan (64% `Damage` `Crowd Control` `Debuffs on enemies`)
- Aster (64% `Damage` `Crowd Control`)
- Berial (52% `Damage`)

**Similar Skills**

- Berial (51% `cheat-death` `energy-inhibitor` `summoner`)
- Saida (42% `cheat-death` `energy-inhibitor` `high-initial-energy`)
- Pang (41% `energy-inhibitor` `high-initial-energy`)

**Damage**

- Aster (100% `Magic` `DoT`)
- Cyran (100% `Magic` `DoT`)
- Cryonaia (100% `Magic` `DoT`)

**Debuffs on enemies**

- Lorsan (100% `Haste`)
- Alna (89% `Haste`)
- Galahad (89% `Haste`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Bryon

#### Bryon Provides

- Summoning — Single target
- Cheat death (EX+5) — Self
- Counterattack (EX+10) — Single target

#### Damage types dealt by Bryon

- Magic — Single target
- DoT — Area

#### Debuffs provided by Bryon

- Energy — Single target — `low`
- Haste — Area — `low`

#### Crowd Control provided by Bryon

- Stun (Mythic+) — Single target — `average`

## Callan

### Callan's behavior

`AFK Stages [A+]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Restless Guardian (ultimate)
- **Movement**: moving (inactive while ultimate is running); walk speed normal
- **Behavior tags**: `ally-shielder` `cc-immunity`
- **Damage types**: Magic `average`

#### Play overview

[[Callan]] starts behind a **battle-start shield** and is Unaffected while it decays, absorbing part of the damage dealt to nearby allies before he enters the fight. His multi-hit skill knocks down a target and nearby enemies, while absorbed damage becomes stored Golem's Might for an area release. Once per battle, low HP triggers a wide burst and stun, and gaining shields restores his HP. He is a strong opening protector, but offers little offensive support after his shields are gone. Fights that bypass the protected radius or strip shields before he can store enough damage blunt his retaliation.

#### Counter proposal

He decides the first seconds of the fight rather than its end: with allies sheltered, early damage is mostly absorbed and stored for his release. Let the entry shield expire or strip it, then avoid concentrating damage inside his protected radius while he builds Golem's Might. Delete the carry behind that protection with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]], or delay it with [[filter:backline-inhibit]] like [[Bonnie]]. Do not bank on interrupting his once-per-battle wrath howl because he is Unaffected while casting.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`
- **Non-ultimate**: speed `fast`, damage `average`

##### Ultimate

grant a shield at battle start and on cast, absorbing damage for allies

##### Skill 1

multi-hit on target, knocking target and nearby enemies down

##### Skill 2

convert absorbed damage to stored burst release

##### Legendary+

battle vitality increase

##### Mythic+

once per battle, low HP triggers AoE burst damage and stun on nearby enemies

##### Supreme+

heal when gaining any shield

### Units improving Callan

Look for units providing: `Shield`  
Common buffers are **Contess**, **Tephesia**, **Twins**, or **Evie**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - Shield (multiple targets, low)
  - ATK (single target, high)

### Units benefitting most from Callan

- Carolina (2.8 / 5)
- Alsa (2.7 / 5)
- Nerion (2.7 / 5)

### Units that can act as a replacement for Callan

**Similar Skills**

- Korin (50% `ally-shielder`)
- Hepler (30% `ally-shielder`)
- Lucca (30% `ally-shielder`)

**Damage**

- Senea (100% `Magic`)
- Frieren (100% `Magic`)
- Saida (100% `Magic`)

**Crowd Control**

- Estrilda (100% `Stun` `Knock down`)
- Zorya (100% `Stun` `Knock down`)
- Antandra (100% `Stun` `Knock down`)

### Summary for Callan

#### Callan Provides

- Damage absorption (allies) — Area
- Damage absorption (allies) — Multiple targets
- Stored damage release — Self
- Stored damage release — Area
- Stored damage release — Single target

#### Damage types dealt by Callan

- Magic — All units, Area, Single target

#### Crowd Control provided by Callan

- Unaffected — Self — Start of battle
- Knock down — Area — `low`
- Stun (Mythic+) — All units — `average`
- Stun (EX+10) — Single target — `average`

## Carolina

### Carolina's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Frozen Grave (ultimate)
- **Movement**: mostly stationary (avg attack range 4.0 tiles); walk speed slow
- **Behavior tags**: `enemy-debuffer`
- **Damage types**: Magic `average`

#### Play overview

[[Carolina]] stacks DoT through area hits, then freezes a target and lays an arctic field that burns foes inside. Orbiting projectiles auto-attack controlled enemies, while repeated casts widen their area and shave Magic DEF. Stacking projectiles also apply DoT on impact, and her Crit grows with cast count. She peaks when allies supply steady control and fights last long enough for the field to compound. Control-immune targets and short fights prevent her freeze, orbiting attacks, and DoT from reaching full value.

#### Counter proposal

She snowballs with cast count, so the window to stop her is early, before her field and projectile stacks have time to compound. Starve her control loop with the control-stable opening protection of [[Callan]], and interrupt her slow ultimate with [[Lily May]]. Race with [[filter:energy-provider]] like [[Thador]] or [[Rowan]] before DoT and cast stacks mature. If she is still setting up, delete her with [[filter:phys-backline-assassin]] like [[Ravion]] or [[Himmel]] before the field settles.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, debuffs `average`, damage `average`

##### Ultimate

deal damage and freeze target, creating an arctic field that inflicts DoT

##### Skill 1

area damage applies DoT stacks to targets

##### Skill 2

orbiting projectiles automatically attack controlled enemies

##### Legendary+

crit scales with repeated use count

##### Mythic+

repeated casts stack projectile AoE damage and reduce Magic DEF

##### Supreme+

stacking projectiles also apply DoT on impact

### Units improving Carolina

Look for units providing: `CRIT`  
Common buffers are **Tephesia**, **Hugin**, **Parisa**, or **Mikola**.

Carolina also requires units **applying crowd control** to enemies

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
  - Enables CC on enemies via Frighten (all units, high)
- **Twins**
  - ATK (multiple targets, average)
  - Energy (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables CC on enemies via Blind (area, average)
- **Lorsan**
  - ATK SPD via Haste (single target, high) `signature fuel`
  - Enables CC on enemies via Stun (multiple targets, high)
- **Rolan**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables CC on enemies via Stun (area, average)
- **Aurora**
  - Enables CC on enemies via Stun (area, high)
- **Eironn**
  - Enables CC on enemies via Bind (area, high)

### Units benefitting most from Carolina

- Eryndor (2.8 / 5)
- Odie (2.8 / 5)
- Pippa (2.8 / 5)
- Mirael (2.7 / 5)

### Units that can act as a replacement for Carolina

**Best overall replacement**

- Eironn (51% `Damage` `Debuffs on enemies` `Crowd Control`)

**Similar Skills**

- Shadewing (72% `enemy-debuffer`)
- Kruger (60% `enemy-debuffer`)
- Indris (50% `enemy-debuffer`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Debuffs on enemies**

- Eironn (100% `Haste` `Magic DEF`)
- Bonnie (80% `Haste`)
- Zorya (80% `Haste`)

**Crowd Control**

- Evie (100% `Bind`)
- Eironn (100% `Bind`)
- Arden (100% `Bind`)

### Summary for Carolina

#### Carolina Provides

- Stacking — Area

#### Damage types dealt by Carolina

- Magic — Area, Single target

#### Debuffs provided by Carolina

- Haste — Area — `low`
- Magic DEF (Mythic+) — Area — `average`
- Haste (Supreme+) — Single target — `low`

#### Crowd Control provided by Carolina

- Bind — Single target — `high`

## Cassadee

### Cassadee's behavior

`AFK Stages [C]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Tidal Strength (Skill 2)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `aoe-damage` `enemy-debuffer`
- **Ally composition**: nearest ally auto-selected at battle start; prioritizes ally behind
- **Damage types**: Magic `high`

#### Play overview

[[Cassadee]] blesses one ally so their attacks deal bonus Magic damage to struck enemies, keeping her Haste high while that ally lives. Her heavy single-target strike adds direct pressure, and her ultimate knocks back foes in a line while temporarily blessing allies it touches. The ultimate path also lowers enemy Magic DEF after impact. She blends damage, soft control, and ally amplification in one slot. She falters when the blessed ally dies early, enemies dodge the line, or no partner attacks often enough to sustain the blessing.

#### Counter proposal

Her threat is shared across two bodies, so target priority decides this matchup: picking the blessed carry over [[Cassadee]] herself is usually the faster way to lose her bonus damage. Kill or delay the blessed carry before the amplification snowballs with [[filter:backline-inhibit]] like [[Bonnie]], or delete it with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]]. If the partner survives, pressure [[Cassadee]] herself with the same rear tools. Dodge the predictable ultimate line so its debuff and temporary blessing miss.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `average`, first cast speed `fast`, damage `low`
- **Ultimate**: speed `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, damage `average`

##### Ultimate

knock back and damage enemies in a straight line

##### Skill 1

deal heavy single-target damage

##### Skill 2

bless one ally, dealing bonus damage to enemies hit by their normal attacks

##### Legendary+

haste grows while first blessed ally remains alive

##### Mythic+

ultimate path blesses all hit allies temporarily

##### Supreme+

ultimate reduces enemies' Magic DEF for a while

### Units improving Cassadee

Look for units providing: `Haste`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Ravion**.

- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Dunlingr**
  - Haste (single target, low) `signature fuel`
  - ATK (single target, low)
  - ATK SPD via Haste (single target, low) `signature fuel`
- **Isabella**
  - Haste (single target, low) `signature fuel`
  - ATK (single target, low, conditional (frequent))
  - ATK SPD via Haste (single target, low) `signature fuel`
- **Pang**
  - ATK (multiple targets, average)

### Units benefitting most from Cassadee

Cassadee provides DEF Penetration (Supreme+ 2) to single targets `average`.

**6** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Voracia (2.9 / 5)
- Eryndor (2.8 / 5)
- Mirael (2.7 / 5)
- Arden (2.7 / 5)

### Units that can act as a replacement for Cassadee

**Buffs on allies**

- Kordan (100% `DEF Penetration`)

**Similar Skills**

- Sonja (60% `ally-buffer` `aoe-damage`)
- Perseus (60% `ally-buffer` `aoe-damage`)
- Estrilda (54% `ally-buffer` `aoe-damage` `enemy-debuffer`)

**Damage**

- Frieren (100% `Magic`)
- Saida (100% `Magic`)
- Sylphira (100% `Magic`)

**Debuffs on enemies**

- Thador (100% `Magic DEF`)
- Evie (100% `Magic DEF`)
- Shadewing (100% `Magic DEF`)

**Crowd Control**

- Zandrok (100% `Stun` `Knock up`)
- Estrilda (100% `Stun` `Knock up`)
- Nerion (100% `Stun` `Knock up` `Knock back`)

### Summary for Cassadee

#### Cassadee Provides

- Ally blessing — Single target
- Ally blessing — All units

#### Damage types dealt by Cassadee

- Magic — Area, Single target

#### Buffs provided by Cassadee

- DEF Penetration (Supreme+ 2) — Single target — `average`

#### Debuffs provided by Cassadee

- Magic DEF (Supreme+) — Area — `low`

#### Crowd Control provided by Cassadee

- Knock back — Area — `low`
- Knock up — Single target — `low`
- Stun — Single target — `low`

## Cecia

### Cecia's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Queen's Summons (ultimate)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `dot-specialist` `enemy-debuffer` `high-initial-energy` `mass-cc` `summoner`
- **Damage types**: Physical `high`, DoT `average`

#### Play overview

[[Cecia]] fights beside a **permanent companion**, raising both their attack speeds and landing periodic enhanced heavy strikes. She binds an enemy to drain stats into both fighters, and attack speed scales while the companion stays on the field. Her ultimate re-summons the companion for another burst of pressure. She is a steady carry with bind control and reliable damage. Tanky single targets that resist the bind, or teams that remove the companion early, sharply reduce her threat.

#### Counter proposal

[[Cecia]] is a steady carry with no single big spike, so the fight is decided by how early she or her companion is removed, before her speed scaling compounds. Delete her before companion uptime and bind theft snowball with [[filter:backline-assassin]] like [[Himmel]] or [[Ravion]]. Alternatively, soften her with [[filter:backline-inhibit]] like [[Bonnie]] and keep a durable frontliner as the bind target. Removing the companion early also cuts much of her sustained pressure.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

summon companion to assist in battle

##### Skill 1

increase own and companion ATK speed

##### Skill 2

periodic enhanced normal attack dealing heavy damage

##### Legendary+

ATK speed scales with companion presence on battlefield

##### Mythic+

bind an enemy and drain their stats

##### Supreme+

reduce normal attacks needed to trigger enhanced attack

### Units improving Cecia

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `Energy` `DEF Penetration`  
Common buffers are **Shadewing**, **Tephesia**, **Gunnar**, or **Kordan**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
  - Protection via Fatal blow save (multiple targets, once)
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`

### Units benefitting most from Cecia

- Indris (3.5 / 5)

### Units that can act as a replacement for Cecia

**Best overall replacement**

- Gwyneth (73% `Damage` `Crowd Control`)
- Arden (61% `Damage` `Crowd Control`)
- Alna (54% `Damage` `Crowd Control`)

**Similar Skills**

- Shadewing (48% `dot-specialist` `enemy-debuffer`)
- Aster (45% `dot-specialist` `enemy-debuffer` `mass-cc`)
- Lamentis (42% `high-initial-energy` `mass-cc` `summoner`)

**Damage**

- Aneva (100% `Physical` `DoT`)
- Gwyneth (100% `Physical` `DoT`)
- Alna (100% `Physical` `DoT`)

**Debuffs on enemies**

- Eryndor (100% `Basic stats`)
- Velara (92% `Basic stats` `Magic DEF` `Phys DEF`)
- Sherlock Holmes (71% `Basic stats`)

**Crowd Control**

- Gwyneth (100% `Bind`)
- Evie (100% `Bind`)
- Alna (100% `Bind`)

### Summary for Cecia

#### Cecia Provides

- Summoning — Single target

#### Damage types dealt by Cecia

- Physical — Arc, Single target
- DoT — Area, Single target

#### Debuffs provided by Cecia

- Magic DEF (Mythic+) — Single target — `low`
- Phys DEF (Mythic+) — Single target — `low`
- Vitality (EX+5) — Single target — `low`
- Basic stats (Supreme+ 2) — All units — `low`

#### Crowd Control provided by Cecia

- Bind — Area — `average`
- Bind (Mythic+) — Single target — `average`

## Chippy

### Chippy's behavior

- **Signature skill**: Brothers-in-arms (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `self-repositioner`
- **Damage types**: Physical `high`

#### Play overview

[[Chippy]] summons two companions at battle start to fight beside him, then leaps at a single target for direct damage. His normal attacks have a rare chance to spike into a massive single hit. He is a lightweight early summon who adds bodies and occasional burst. His output stays modest if the companions die early or the fight ends before a spike lands. He contributes little when enemies wipe the summons immediately or outscale his basic damage.

#### Counter proposal

He is a low-commitment threat in PVP: the main risk is a lucky spike on a fragile unit, so most of the matchup is about not overspending on him. Wipe the companions early, then pressure [[Chippy]] himself; he relocates too often for a clean assassin pin. Answer with lasting coverage like [[Shemira]] or [[Frieren]], or race the fight with [[filter:energy-provider]] like [[Thador]] or [[Hugin]]. Ending the fight before his luck spikes matters is the safest line.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `average`
- **Non-ultimate**: speed `average`, damage `high`

##### Ultimate

summon two companion units to join the battle

##### Skill 1

leap at single target, dealing damage

##### Skill 2

rare chance for massive single normal attack damage

### Units improving Chippy

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Chippy

- Himmel (1.8 / 5)

### Units that can act as a replacement for Chippy

**Similar Skills**

- Marilee (100% `self-repositioner`)
- Kulu (50% `self-repositioner`)
- Rhys (50% `self-repositioner`)

**Damage**

- Alna (100% `Physical`)
- Aneva (100% `Physical`)
- Antandra (100% `Physical`)

### Summary for Chippy

#### Damage types dealt by Chippy

- Physical — Single target

## Contess

### Contess's behavior

`AFK Stages [S+]`, `Dream Realm [S+]`, `Dream Realm (Endless) [S+]`, `PVP [S+]`

- **Signature skill**: Detention Pass (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `ally-healer` `ally-shielder` `enemy-debuffer` `energy-inhibitor` `hp-loss` `interrupt` `stealth` `temporary-stat-buffer` `untargetable`
- **Damage types**: Magic `low`, HP loss `average`

#### Play overview

[[Contess]] starts **hidden while recovering Energy**, then emerges to heal an ally, grant rule immunity, and convert their HP into a shield. She punishes large HP or shield loss, heals the weakest allies, and cuts the ATK of high-damage enemies. She also slows ultimate casters' Energy recovery and stacks permanent ATK and Energy penalties on repeat violations. Severe violations can trigger permanent Silence and stronger HP-loss effects. She needs long fights to cycle rules and punishments, and is untargetable while hidden.

#### Counter proposal

The matchup is about restraint and timing: heavy damage into her rules is punished, so pressure should arrive after she emerges and be spread out rather than front-loaded. Do not try to burst her while hidden or feed repeated violations into her silence rules. Once she emerges, priority-delete the Exemption carry with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]], or use lasting coverage like [[Shemira]] with [[filter:backline-inhibit]] like [[Bonnie]]. The actionable window is after emergence, not during her hidden phase.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `high`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `low`

##### Ultimate

Passive: start hidden recovering energy; Active: heal ally, grant rule immunity, ally converts HP to shield

##### Skill 1

Passive: penalize units causing large HP or shield loss; Active: heal weakest allies and reduce high-damage enemies' ATK

##### Skill 2

penalize ultimate casters by reducing energy recovery

##### Legendary+

violations permanently stack ATK and energy reduction

##### Mythic+

repeated violations lead to permanent silence and increased HP-loss, bypassing unaffected

##### Supreme+

violations trigger stun or silence based on rule type

### Units improving Contess

Look for units providing: `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Contess

Contess provides ATK to single targets `high`, Direct healing to multiple targets `high`, and Shield to single targets `average`.

**35** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Callan (4.3 / 5)
- Tephesia (3.4 / 5)
- Lumont (3.3 / 5)
- Himmel (3.2 / 5)

### Units that can act as a replacement for Contess

**Best overall replacement**

- Solise (75% `Healing` `Buffs on allies`)
- Evie (58% `Healing` `Crowd Control`)
- Hepler (54% `Buffs on allies` `Healing`)

**Buffs on allies**

- Gunnar (100% `Shield` `ATK`)
- Himmel (100% `Shield`)
- Saida (100% `Shield`)

**Healing**

- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)
- Evie (100% `Direct healing` `Healing`)

**Similar Skills**

- Tephesia (34% `ally-healer` `enemy-debuffer` `temporary-stat-buffer` `untargetable`)
- Twins (32% `ally-healer` `ally-shielder` `temporary-stat-buffer`)
- Saida (32% `ally-shielder` `energy-inhibitor` `hp-loss`)

**Damage**

- Rolan (100% `HP loss`)
- Frieren (100% `HP loss`)
- Aneva (100% `HP loss`)

**Crowd Control**

- Evie (90% `Silence`)
- Orion (62% `Silence` `Stun`)

### Summary for Contess

#### Contess Provides

- Ally empower — Single target
- Damage absorption (allies) — Single target
- Debuff application — Enemies
- DoT conversion (EX+15) — Allies

#### Damage types dealt by Contess

- DoT — Single target
- HP loss — Single target — `average`

#### Buffs provided by Contess

- ATK — Single target — `high`
- Direct healing — Multiple targets — `high`
- Shield — Single target — `average`

#### Debuffs provided by Contess

- ATK — Multiple targets — `average`
- Energy Regen Reduction — Multiple targets — `average`
- Max HP — Single target — `low`
- ATK (Legendary+) — Single target — `low`
- Energy Regen Reduction (Legendary+) — Single target — `low`
- HP loss modifier (Mythic+) — Single target — `average`

#### Crowd Control provided by Contess

- Untargetable — Self — On skill
- Silence (Mythic+) — Single target — `high`
- Stun (Supreme+) — Single target — `average`

## Cryonaia

### Cryonaia's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [B]`, `PVP [A+]`

- **Signature skill**: Frostveil Domain (ultimate)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `cc-immunity` `execute` `high-damage-ult` `invincibility`
- **Damage types**: Magic `high`, DoT `high`

#### Play overview

[[Cryonaia]] traps several enemies in a **winter domain**, gaining shields, control immunity, Haste, and ATK while it lasts. Only she can cast her ultimate inside, and weakened foes can be instantly defeated. Enemies entering the domain take heavy damage, while sweeping area attacks and projectiles chip priority targets. Her ATK grows while the shield holds, rewarding protection during the setup. She is vulnerable before the first ultimate, and breaking the shield or denying the grouping can end the domain before its execute triggers.

#### Counter proposal

In PVP the domain decides who is removed first: it traps your top damage dealers, so the units you most need are the ones at risk of an execute. On the opening beat, interrupt the high-damage ultimate with [[Lily May]]; if [[Niru]] catches that interrupt, pair [[Pandora]] with [[Lily May]] for a second attempt. Delete [[Cryonaia]] during the early setup with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]]. If the domain is already active, avoid relying on ultimates and use non-ultimate pressure from [[Gwyneth]] while waiting out the trap. Inside her active domain she takes **reduced damage**, so do not trade burst into it.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `high`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, damage `high`

##### Ultimate

trap several enemies in a separate domain, granting self various boosts

##### Skill 1

sweeping AoE damage crosses the entire battlefield

##### Skill 2

fire multiple projectiles at target, dealing damage

##### Legendary+

ATK grows the longer shield stays active

##### Mythic+

deal massive damage each time enemies enter domain; only self can cast ultimate within

##### Supreme+

instantly defeat weakened enemies inside domain

### Units improving Cryonaia

Look for units providing: `ATK` `Haste` `Max HP` `Shield`  
Common buffers are **Evie**, **Shadewing**, **Tephesia**, or **Kordan**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Cryonaia

- Shadewing (2.8 / 5)
- Bonnie (1.8 / 5)
- Himmel (1.8 / 5)

### Units that can act as a replacement for Cryonaia

**Similar Skills**

- Thane (51% `cc-immunity` `high-damage-ult` `invincibility`)
- Marene (40% `execute` `high-damage-ult` `invincibility`)
- Senea (34% `high-damage-ult` `invincibility`)

**Damage**

- Voracia (100% `DoT` `Magic`)
- Marene (93% `DoT` `Magic`)
- Aneva (90% `DoT`)

### Summary for Cryonaia

#### Cryonaia Provides

- Enemy isolation (domain) — Single target
- Battle time pause (EX+15) — Self
- Battle time pause (EX+15) — Single target
- Instant defeat (Supreme+) — Self

#### Damage types dealt by Cryonaia

- Magic — Single target
- DoT — Area

#### Crowd Control provided by Cryonaia

- Immune — Self — Conditional

## Cyran

### Cyran's behavior

`AFK Stages [S]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Gravitic Requiem (ultimate)
- **Movement**: mostly stationary (avg attack range 6.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `enemy-grouping` `execute` `high-initial-energy`
- **Damage types**: Magic `high`, DoT `high`, True damage `average`

#### Play overview

[[Cyran]] opens with sequential battle-start spells and a large initial Energy bonus for fast ultimate access. His orbs chip multiple foes, and he throws the nearest enemy into the densest cluster for area follow-through. His ultimate creates a pull zone that damages and executes low-HP enemies at the center. Battle Crit growth rewards repeated casts on grouped targets, while the opening spell chain gives immediate board impact. He adds less against spread formations or enemies that resist grouping and execute thresholds.

#### Counter proposal

His opener is hard to disrupt, so the matchup is decided by displacement immunities and by what you hold back for after his Unaffected window. Spread does not stop the black hole: blunt the pull with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and use [[filter:unaffected]] like [[Sylphira]] or [[Shakir]] when the later pull lands. Reserve [[Callan]] for the opening beat if the throw is the immediate threat, and keep HP above execute thresholds. After the Unaffected window ends, pressure [[Cyran]] with [[filter:backline-inhibit]] like [[Nerion]] or [[Bonnie]], lasting coverage like [[Shemira]] or [[Gwyneth]], and [[Lily May]] when the ultimate is interruptible.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, first cast speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

place AoE pull zone dealing damage; execute low-HP enemies at center

##### Skill 1

launch multiple magic orbs at enemies

##### Skill 2

lift nearest enemy and throw at area with most enemies

##### Legendary+

battle crit increase

##### Mythic+

cast sequential opening spells at battle start

##### Supreme+

gain large initial energy bonus

### Units improving Cyran

Look for units providing: `ATK` `ATK SPD / Haste` `CRIT` `Energy`  
Common buffers are **Gunnar**, **Ravion**, **Tephesia**, or **Hugin**.

- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD (all units, average) `signature fuel`
  - Haste (single target, low) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Aliceth**
  - Protection via Fatal blow save (single target, once)
- **Hepler**
  - Protection via Invincibility (single target, once)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`

### Units benefitting most from Cyran

- Bonnie (3.2 / 5)
- Eryndor (2.0 / 5)
- Faramor (1.8 / 5)

### Units that can act as a replacement for Cyran

**Similar Skills**

- Valen (48% `aoe-damage` `high-initial-energy`)
- Scarlita (40% `aoe-damage` `execute`)
- Eironn (34% `aoe-damage` `enemy-grouping`)

**Damage**

- Frieren (100% `DoT` `Magic` `True damage`)
- Marene (80% `DoT` `Magic` `True damage`)
- Aneva (73% `DoT` `True damage`)

**Debuffs on enemies**

- Aneva (100% `ATK SPD`)
- Sinbad (100% `ATK SPD`)
- Dunlingr (86% `ATK SPD`)

**Crowd Control**

- Eironn (93% `Displace` `Bind`)
- Estrilda (85% `Displace` `Knock down`)
- Mehira (75% `Displace`)

### Summary for Cyran

#### Cyran Provides

- Artifact mimic (Mythic+) — Self
- Artifact block (EX+10) — Single target

#### Damage types dealt by Cyran

- Magic — Area, Single target
- DoT — Area
- True damage — All units — `average`

#### Debuffs provided by Cyran

- Execution — Single target — `low`
- ATK SPD (Mythic+) — All units — `average`

#### Crowd Control provided by Cyran

- Unaffected (Mythic+) — Self — Start of battle
- Bind — Single target — `low`
- Displace — All units — `low`
- Displace — Single target — `low`
- Knock down — Single target — `low`

## Daimon

### Daimon's behavior

`AFK Stages [A+]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [A]`

- **Signature skill**: Buddy Barrier (Skill 2)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-shielder` `hp-scaling` `non-ult-utility` `summoner` `temporary-stat-buffer`
- **Ally composition**: place ally directly behind at battle prep (shield share, Life Drain, and ATK bond)
- **Damage types**: Magic `low`, Max HP-based damage `high`

#### Play overview

[[Daimon]] fights with an untargetable companion that frightens nearby enemies and joins his ultimate for true damage based on enemy HP. The companion attacks at battle start, while [[Daimon]] converts enemy HP-loss into a personal shield and shares part of it with a bonded ally. He gains damage reduction while shielded, and excess shield value converts to HP. He blends tanking, shielding, and sub-DPS in one slot. Without frequent shield generation, a healer, or HP-loss triggers, his sustain loop is much weaker.

#### Counter proposal

He is a front-loaded problem: the shield cycle only compounds once it is online, so the matchup is about reaching him or his bonded partner before it gets there. Delete [[Daimon]] early with high-damage melee like [[Himmel]] or [[Shakir]] before shields stack, or delay the bonded partner with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]]. Once the shield cycle is online, use lasting coverage like [[Gwyneth]] or [[Shemira]] rather than trying to kill the companion. Denying HP-loss triggers also starves his sustain.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `average`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

summon companion to fight alongside

##### Skill 1

convert enemy HP-loss into a personal shield

##### Skill 2

share a portion of received shield with bonded ally

##### Legendary+

damage reduction grows while shielded

##### Mythic+

companion frightens nearby enemies

##### Supreme+

excess shield value converts to HP

### Units improving Daimon

Look for units providing: `Max HP` `Shield`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Contess**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Hepler**
  - Max HP (single target, average)
  - Shield (multiple targets, high)

### Units benefitting most from Daimon

Daimon provides ATK to single targets `high`, Lifedrain to single targets `low`, and Shield to multiple targets `low`.

**19** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Shadewing (4.2 / 5)
- Himmel (3.2 / 5)
- Nerion (3.1 / 5)
- Carolina (3.0 / 5)

### Units that can act as a replacement for Daimon

**Buffs on allies**

- Gunnar (100% `Shield` `ATK`)
- Contess (88% `Shield` `ATK`)
- Twins (88% `Shield` `ATK`)

**Similar Skills**

- Karma (36% `hp-scaling` `non-ult-utility`)
- Thador (34% `ally-shielder` `temporary-stat-buffer`)
- Lumont (34% `non-ult-utility` `temporary-stat-buffer`)

**Damage**

- Senea (100% `Magic` `True damage`)
- Frieren (100% `Magic` `True damage`)
- Aster (100% `Magic` `True damage`)

**Crowd Control**

- Pandora (100% `Frighten`)
- Berial (100% `Frighten`)
- Silvina (100% `Frighten`)

### Summary for Daimon

#### Daimon Provides

- Summoning — Self

#### Damage types dealt by Daimon

- Magic — Single target
- DoT — Area
- Max HP-based damage — Area — `high`

#### Buffs provided by Daimon

- ATK — Single target — `high`
- Lifedrain — Single target — `low`
- Shield — Multiple targets — `low`

#### Crowd Control provided by Daimon

- Frighten (Mythic+) — Area — `average`

## Damian

### Damian's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Inventor's Will (Mythic+)
- **Movement**: stationary (off battlefield); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `backline-assassin` `backline-inhibit` `summoner` `temporary-stat-buffer`
- **Damage types**: Magic `high`

#### Play overview

[[Damian]] summons toys that heal the weakest allies, restore Energy, stun distant foes, and blind enemies from a controllable chariot. His summon aura grants Haste to adjacent allies, and battle ATK rises over time. Blinds last longer while summon health stays high. He mixes healing, buffing, and soft control through multiple summons. Focusing and destroying the toys early removes his healing, control, and blind extension.

#### Counter proposal

In PVP the fight is a race against the toy package's healing and tempo, which keeps an enemy carry active while [[Damian]] himself stays out of reach. Do not try to pin or delete him; collapse the chariot and toys so the support package stops. Answer them with area coverage from [[Shemira]], [[Frieren]], or [[Pandora]], while protecting the backline from the plane stun. Use the rebuild window to finish before a second chariot comes online.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `low`

##### Ultimate

summon or control toy chariot to blind enemies

##### Skill 1

summon heals weakest nearby ally or restores energy

##### Skill 2

control toy plane to stun the farthest enemy

##### Legendary+

battle ATK increase

##### Mythic+

summon aura inspires adjacent allies with haste

##### Supreme+

blind extends while summon health is above half

### Units improving Damian

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Tephesia**, **Ravion**, **Hugin**, or **Smokey & Meerky**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Daimon**
  - ATK (single target, high)
- **Florabelle**
  - Shield (all summons, average)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`

### Units benefitting most from Damian

Damian provides Direct healing to single targets `high` and Haste (Mythic+) to multiple targets `high` — conditional (frequent).

- Mikola (3.5 / 5)
- Mehira (3.4 / 5)
- Soren (2.9 / 5)
- Sonja (2.7 / 5)

### Units that can act as a replacement for Damian

**Best overall replacement**

- Lorsan (86% `Buffs on allies` `Healing`)
- Smokey & Meerky (79% `Buffs on allies` `Healing`)
- Rolan (78% `Healing` `Buffs on allies`)

**Buffs on allies**

- Twins (100% `Haste`)
- Tephesia (100% `Haste`)
- Shakir (100% `Haste`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Evie (60% `ally-healer` `backline-assassin` `backline-inhibit` `temporary-stat-buffer`)
- Koko (60% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Laios (57% `ally-buffer` `ally-healer` `summoner` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Frieren (100% `Magic`)
- Saida (100% `Magic`)

**Crowd Control**

- Hepler (100% `Blind` `Stun`)
- Aliceth (80% `Blind` `Stun`)
- Twins (73% `Blind`)

### Summary for Damian

#### Damian Provides

- Summoning — Single target

#### Damage types dealt by Damian

- Magic — Area, Single target

#### Buffs provided by Damian

- Direct healing — Single target — `high`
- Haste (Mythic+) — Multiple targets — `high` — conditional (frequent)

#### Crowd Control provided by Damian

- Blind — Area — `average`
- Stun — Single target — `high`
- Blind (Supreme+) — Single target — `high`

## Dionel

### Dionel's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Dawn Light (ultimate)
- **Movement**: moving (avg attack range 0.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `heal-inhibitor` `self-repositioner` `untargetable`
- **Damage types**: Physical `average`, True damage `high`

#### Play overview

[[Dionel]] turns normal attacks into long-range penetrating lines and permanently gains ATK SPD with each strike. Allied buffs build stacks that raise ATK and ATK SPD during his active sip, ending in a true-damage burst at maximum stacks. His ultimate soars untargetable, rains area hits, and ends with bonus damage and knock-up. Execution bonuses rise while the active buff lasts. He needs frequent ally buffs and grouped enemies to reach his damage ceiling; unsupported or scattered fights blunt his long scaling pattern.

#### Counter proposal

His buffers are the lever in this matchup: his stacks come from allied buffs, so cutting those supply lines matters more than damage into him. Do not dump burst into the aerial window. He relocates too often for assassin pins, so use lasting coverage like [[Shemira]] or [[Frieren]], and [[Lily May]] when the soar begins. Pressure his buffer partners with [[filter:backline-inhibit]] like [[Bonnie]] or [[Himmel]] so his stacks never peak.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

soar into the air, dealing AoE damage; final hit deals bonus damage and knocks up

##### Skill 1

normal attack becomes long-range penetrating line

##### Skill 2

Passive: gain stacking buffs from allied boosts; Active: increase ATK and ATK SPD

##### Legendary+

ATK speed permanently rises with each normal attack

##### Mythic+

true damage burst available at max buff stacks

##### Supreme+

execution bonus increases while active buff is in effect

### Units improving Dionel

Look for units providing: `ATK` `ATK SPD / Haste` `Shield` `Execution`  
Common buffers are **Solise**.

Dionel also requires units **buffing them**

- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD (single target, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Dionel
- **Fay**
  - ATK (arc, low)
  - ATK SPD (arc, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Dionel
- **Mikola**
  - ATK (all units, high)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Dionel
- **Smokey & Meerky**
  - ATK (area, average)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 2 distinct temporary stat buffs to Dionel
- **Tephesia**
  - ATK (single target, high)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 2 distinct temporary stat buffs to Dionel
- **Koko**
  - ATK (all units, low)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Dionel

### Units benefitting most from Dionel

- Niru (2.3 / 5)
- Vala (1.8 / 5)
- Kazim (1.7 / 5)

### Units that can act as a replacement for Dionel

**Best overall replacement**

- Marene (81% `Damage` `Crowd Control`)
- Frieren (71% `Damage` `Debuffs on enemies` `Crowd Control`)
- Faramor (63% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Igor (66% `aoe-damage` `heal-inhibitor` `self-repositioner` `untargetable`)
- Rhys (60% `aoe-damage` `self-repositioner`)
- Atalanta (48% `aoe-damage` `self-repositioner`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Marene (100% `True damage`)
- Athalia (100% `True damage` `Physical`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Gunnar (100% `Vitality`)
- Aneva (100% `Vitality`)

**Crowd Control**

- Frieren (100% `Knock up`)
- Marene (100% `Knock up`)
- Baelran (100% `Knock up`)

### Summary for Dionel

#### Dionel Provides

- Stacking — Single target
- Execution scaling (Supreme+) — Single target

#### Damage types dealt by Dionel

- Physical — Area
- True damage — All units — `average`

#### Debuffs provided by Dionel

- Vitality (Mythic+) — Single target — `average`

#### Crowd Control provided by Dionel

- Untargetable — Self — On skill
- Knock up — Single target — `low`

## Dunlingr

### Dunlingr's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S+]`

- **Signature skill**: Echo of Silence (ultimate)
- **Movement**: moving (melee class); walk speed normal
- **Behavior tags**: `ally-buffer` `aoe-damage` `battle-start-burst` `energy-inhibitor` `heal-inhibitor` `interrupt` `temporary-stat-buffer`
- **Damage types**: Magic `average`, HP loss `low`, Lost HP-based damage `low`

#### Play overview

Before battle, [[Dunlingr]] chooses either **Spellbind**, which locks Ultimates, or **Curelock**, which prevents units from recovering HP for other units. His bell starts the order, and his Ultimate extends it while shields and damage reduction keep him alive. He also grants allies ATK SPD or Life Drain when he reinforces the order, and protects one ally from its restriction. He is strongest against teams built around enemy Ultimates or ally-heal snowballs, especially in **[[Dunlingr]]–[[Gwyneth]]–[[Gunnar]]** defenses. The order can handicap his own team, so non-Ultimate damage and a fast finish before he reinforces it reduce his impact; **[[Bonnie]]–[[Satrana]]–[[Igor]]–[[Dunlingr]]** instead uses the stall window to spread debuffs.

#### Counter proposal

Whichever rule he brings, your own roster is what it targets, so ask whether your carries rely on Ultimates or on healing before the fight starts. Against Spellbind, use non-Ultimate damage and pressure the ally he exempts; against Curelock, use direct damage, self-sustain, shields, or your own Ultimate instead of a healer-dependent plan. A [[Dionel]] team works even into [[Dunlingr]], while [[Gwyneth]] or [[filter:backline-assassin]] like [[Ravion]] can pressure the protected carry. Finish quickly before he reinforces the order, and avoid an Ultimate-dependent plan while it is active.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

pre-battle set a battlefield rule; Active: re-enforce the rule for additional duration

##### Skill 1

frontal area multi-hit with rule-based bonus effect

##### Skill 2

gain shield whenever order conditions are met

##### Legendary+

battle damage taken reduction

##### Mythic+

protect one ally from the imposed rule

##### Supreme+

rule start grants allies ATK speed or life drain

### Units improving Dunlingr

Look for units providing: `ATK SPD / Haste` `Max HP` `Shield` `Healing`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Contess**.

- **Pandora**
  - Direct healing (single target, high)
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Direct healing (multiple targets, high)
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average)
- **Rowan**
  - Direct healing (single target, average)
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Ravion**
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Kordan**
  - Lifedrain (area, average)
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average)
- **Isabella**
  - ATK SPD (single target, low) `signature fuel`
  - Haste (single target, low) `signature fuel`
  - Direct healing (single target, high)
  - ATK (single target, low, conditional (frequent))

### Units benefitting most from Dunlingr

Dunlingr provides ATK (EX+5) to single targets `low`, Haste (EX+15) to single targets `low`, ATK SPD (Supreme+) to all units `average`, and Lifedrain (Supreme+) to all units `average`.

- Indris (4.2 / 5)
- Niru (3.5 / 5)
- Isabella (2.8 / 5)

### Units that can act as a replacement for Dunlingr

**Similar Skills**

- Faramor (50% `ally-buffer` `aoe-damage` `heal-inhibitor` `temporary-stat-buffer`)
- Alna (48% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Silvina (44% `battle-start-burst` `energy-inhibitor` `heal-inhibitor` `interrupt`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Marene (100% `DoT` `Magic`)
- Thador (100% `DoT`)

### Summary for Dunlingr

#### Dunlingr Provides

- Heal lock (Curelock) — All units
- Ultimate lock (Spellbind) — All units

#### Damage types dealt by Dunlingr

- Magic — All units, Area
- HP loss — All units — `low`
- Lost HP-based damage — Area — `low`

#### Buffs provided by Dunlingr

- ATK (EX+5) — Single target — `low`
- Haste (EX+15) — Single target — `low`
- ATK SPD (Supreme+) — All units — `average`
- Lifedrain (Supreme+) — All units — `average`

#### Debuffs provided by Dunlingr

- ATK SPD — Area — `average`
- Energy (Supreme+ 2) — All units — `average`
- Haste (Supreme+ 2) — All units — `low`
- Vitality (Supreme+ 2) — All units — `average`

## Eironn

### Eironn's behavior

`AFK Stages [S]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Verdant Cyclone (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `battle-start-burst` `battle-start-ult` `enemy-grouping` `mass-cc`
- **Damage types**: Magic `high`

#### Play overview

[[Eironn]] can cast his ultimate on any tile at battle start, pulling nearby enemies together for damage and immobilization. His dual-sword sweep reduces enemy Haste and Magic DEF, while a high-dodge shield protects him when pressured. Ranged defense rises at low HP, and immobilized targets take additional Magic DEF reduction. He is a premier opener for control and Magic-damage teams. Pull-immune or Unaffected targets sharply reduce his opening value.

#### Counter proposal

The first beat is the whole matchup: his pull lands before slow answers can act, so the counter must be ready at battle start. Answer on the same opening beat with [[Lily May]] or a mirrored [[Sherlock Holmes]] (if no Unaffected cleanses the silence); [[Pandora]] is too slow for this window. Blunt the displacement with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and separately use [[filter:unaffected]] like [[Callan]] on the opening beat. If the pull connects, punish the clustered follow-up with lasting coverage like [[Shemira]] or [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, first cast speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

pull nearby enemies to center, dealing damage and immobilizing

##### Skill 1

AoE dual-sword attack reducing enemy haste and magic DEF

##### Skill 2

large personal shield, granting high dodge rate

##### Legendary+

ranged DEF scales up when health is low

##### Mythic+

cast ultimate on any tile at battle start

##### Supreme+

extra magic DEF reduction on immobilized targets

### Units improving Eironn

Look for units providing: `Shield` `Physical DEF`  
Common buffers are **Tephesia**, **Ravion**, **Rowan**, or **Twins**.

- **Mikola**
  - Phys DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Sonja**
  - DEF (multiple targets, average)
  - ATK (multiple targets, average)
- **Perseus**
  - Phys DEF (multiple targets, low)
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)

### Units benefitting most from Eironn

**13** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Alsa (3.8 / 5)
- Carolina (3.2 / 5)
- Eryndor (3.0 / 5)
- Nerion (3.0 / 5)

### Units that can act as a replacement for Eironn

**Similar Skills**

- Walker (45% `aoe-damage` `battle-start-burst` `mass-cc`)
- Tasi (41% `aoe-damage` `mass-cc`)
- Mehira (40% `aoe-damage` `enemy-grouping` `mass-cc`)

**Damage**

- Rolan (100% `Magic`)
- Frieren (100% `Magic`)
- Aster (100% `Magic`)

**Debuffs on enemies**

- Carolina (90% `Haste` `Magic DEF`)
- Lorsan (80% `Haste`)
- Kafra (68% `Haste`)

**Crowd Control**

- Korin (68% `Bind`)
- Arden (60% `Bind`)
- Carolina (51% `Bind`)

### Summary for Eironn

#### Damage types dealt by Eironn

- Magic — Arc, Area, Multiple targets

#### Debuffs provided by Eironn

- Haste — Arc — `average`
- Magic DEF — Multiple targets — `high`
- Magic DEF (Supreme+) — Single target — `low`

#### Crowd Control provided by Eironn

- Bind — Area — `high`
- Displace — Area — `low`

## Eryndor

### Eryndor's behavior

`AFK Stages [S+]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S]`

- **Signature skill**: Forced Game (ultimate)
- **Movement**: stationary (avg attack range 8.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `enemy-debuffer` `high-damage-ult` `high-initial-energy`
- **Damage types**: Magic `average`

#### Play overview

[[Eryndor]] turns stat reductions from different allies into permanent **Woe stacks**, making the outcome of his ultimate increasingly reliable. Pair him with broad, repeatable debuff providers so early setup becomes permanent enemy weakness. His high-energy ultimate steals enemy ATK and max HP, while repeated wins add damage and later strip enemy stat buffs. Personal shields and rising Haste help him survive long enough to cycle that payoff. Without varied stat-reduction support, the rolls remain unreliable and his damage ceiling falls sharply.

#### Counter proposal

The fight is a race to his first ultimate: Woe stacks grow with every debuff source he is given, so delaying that first cast limits how reliable his later casts become. Pressure [[Eryndor]] and those debuff providers before the stacks make his stat theft reliable; changing your own damage type does not stop enemy-side stacking. His low Magic DEF makes early rear pressure with [[filter:magic-backline-assassin]] like [[Evie]] or [[Nerion]] effective. Use [[Lily May]] to cancel Forced Game if the interrupt window is available, and race the first cast with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

enemies with stat-reduction stacks lose ATK and max HP, then take magic damage

##### Skill 1

sequentially strike all non-summoned enemies; stat-reduction stacks amplify damage

##### Skill 2

gain shields while dealing repeated magic damage in a small enemy area

##### Legendary+

Passive: gain Haste, with extra Haste after an enemy loses a stat-reduction check

##### Mythic+

ultimate losses trigger extra magic hits; repeated losses strip enemy stat buffs and ATK

##### Supreme+

start of battle: steal basic stats from all non-summoned enemies

### Units improving Eryndor

Look for units providing: `ATK` `Haste` `Max HP` `Shield` `Physical DEF`  
Common buffers are **Kordan**, **Rolan**, **Twins**, or **Hugin**.

Eryndor also requires units **putting debuffs** on enemies

- **Evie**
  - ATK (single target, high)
  - Enables Debuff on target via Magic DEF (all units)
  - Enemy defense via Magic DEF debuff (all units, high)
- **Shadewing**
  - Enables Debuff on target via Phys DEF (all units)
  - Enemy defense via Magic DEF debuff (all units, high)
- **Thador**
  - Enables Debuff on target via Phys DEF (all units)
  - Enemy defense via Magic DEF debuff (all units, high)
- **Kruger**
  - Enables Debuff on target via Damage taken (area)
  - Enemy defense via Damage taken debuff (area, high)
- **Laios**
  - Enables Debuff on target via Phys DEF (area)
  - Enemy defense via Magic DEF debuff (area, average)
- **Eironn**
  - Enables Debuff on target via Magic DEF (multiple targets)
  - Enemy defense via Magic DEF debuff (multiple targets, high)

### Units benefitting most from Eryndor

- Bonnie (4.3 / 5)
- Indris (3.5 / 5)

### Units that can act as a replacement for Eryndor

**Best overall replacement**

- Senea (88% `Damage` `Similar Skills`)
- Viperian (59% `Damage`)
- Alsa (55% `Damage`)

**Similar Skills**

- Senea (100% `aoe-damage` `enemy-debuffer` `high-damage-ult` `high-initial-energy`)
- Natsu (72% `aoe-damage` `high-damage-ult` `high-initial-energy`)
- Orion (51% `aoe-damage` `enemy-debuffer` `high-damage-ult`)

**Damage**

- Senea (100% `Magic`)
- Frieren (100% `Magic`)
- Saida (100% `Magic`)

**Debuffs on enemies**

- Baden (64% `Max HP` `ATK`)
- Bonnie (60% `ATK`)
- Isabella (60% `ATK`)

### Summary for Eryndor

#### Eryndor Provides

- Stacking — All units
- Stat steal — All units

#### Damage types dealt by Eryndor

- Magic — All units, Area, Single target

#### Debuffs provided by Eryndor

- ATK — All units — `average`
- Max HP — All units — `low`
- ATK (EX+10) — Single target — `low`
- Stat buffs (EX+10) — Single target — `low`
- Basic stats (Supreme+) — All units — `low`

## Estrilda

### Estrilda's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [A+]`

- **Signature skill**: Piercing Onslaught (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `battle-start-burst` `enemy-debuffer` `invincibility` `mass-cc` `self-repositioner` `temporary-stat-buffer`
- **Damage types**: Physical `high`

#### Play overview

[[Estrilda]] charges through the enemy line at battle start and **shoves one target to the far edge** for a knock down. Her ultimate adds three **invincible stun charges**, then she leaps back and repeats the opening charge. She is strongest when each charge reaches the enemy edge, which adds lance damage and plants a **buff zone** for nearby allies. Self-healing, a shield, and bonus ATK after charges keep her aggressive between casts. Her second skill cuts a single target's ATK. She struggles against **Steadfast** or **Unaffected** targets and when allies cannot stay near the buff zone.

#### Counter proposal

The matchup turns on where her opening charge leaves her and her banner, since the buff zone only helps her allies if they can reach it. Her charge is **unaffected**, so control cannot stop it. The banner only reaches allies within 2 tiles, so wall off your front with [[Kulu]]'s lane debris or a tank like [[Hepler]] to keep melee partners such as [[Orion]] or [[Perseus]] from following her. Protect the pushed unit with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Callan]] on the opening beat. She then stands alone at your edge with little sustain, so kill her before her **invincible** triple-charge ultimate and do not burst during the charges. Both her DEFs are high, so prefer true-damage melee like [[Himmel]] or [[Zorya]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

invincible line-AoE charges dealing damage and stun, then leap to the allied edge and recast the charge skill

##### Skill 1

battle-start line-AoE charge pushing an enemy to the edge, then knock up and knock down; active sweeps adjacent enemies

##### Skill 2

rapid single-target multi-hit damage that reduces ATK, with bonus damage at the enemy edge

##### Legendary+

battle ATK increase

##### Mythic+

charge reaching the enemy edge creates an aura zone boosting ally ATK and damage reduction; pushed enemies take increased damage

##### Supreme+

after ultimate, self-heal and shield; after charge, gain DEF penetration and ATK

### Units improving Estrilda

Look for units providing: `ATK` `Shield` `DEF Penetration`  
Common buffers are **Tephesia**, **Contess**, **Twins**, or **Evie**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Daimon**
  - ATK (single target, high)
- **Kordan**
  - ATK (area, average)
  - DEF Penetration (area, high)
  - Enables Buff zone (frontline) via Damage dealt (area, average), Lifedrain (area, average)

### Units benefitting most from Estrilda

Estrilda provides ATK (Mythic+) in an area `high` and Damage taken (Mythic+) in an area `average`.

**9** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Grezhul (3.6 / 5)
- Silvina (3.1 / 5)
- Pang (2.8 / 5)
- Natsu (2.8 / 5)

### Units that can act as a replacement for Estrilda

**Buffs on allies**

- Rolan (69% `Damage taken` `ATK`)
- Evie (64% `ATK`)
- Shakir (55% `Damage taken`)

**Similar Skills**

- Kazim (65% `ally-buffer` `aoe-damage` `battle-start-burst` `invincibility` `mass-cc`)
- Temesia (57% `aoe-damage` `enemy-debuffer` `mass-cc` `self-repositioner`)
- Cassadee (54% `ally-buffer` `aoe-damage` `enemy-debuffer`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Athalia (100% `Physical`)

**Debuffs on enemies**

- Sherlock Holmes (100% `ATK` `Damage taken`)
- Sinbad (100% `ATK` `Damage taken`)
- Reinier (74% `Damage taken` `ATK`)

**Crowd Control**

- Scarlita (71% `Stun` `Knock up` `Knock down`)
- Lucca (60% `Stun` `Knock down` `Knock up`)
- Zorya (52% `Stun` `Knock down`)

### Summary for Estrilda

#### Estrilda Provides

- Invincibility — Self

#### Damage types dealt by Estrilda

- Physical — Area, Single target

#### Buffs provided by Estrilda

- ATK (Mythic+) — Area — `high`
- Damage taken (Mythic+) — Area — `average`

#### Debuffs provided by Estrilda

- ATK — Single target — `average`
- Damage taken (EX+10) — Single target — `high`

#### Crowd Control provided by Estrilda

- Unaffected — Self — On ultimate
- Displace — Area — `low`
- Knock down — Area — `average`
- Knock up — Area — `low`
- Stun — Area — `average`

## Evie

### Evie's behavior

`AFK Stages [A+]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [S]`

- **Signature skill**: Intel Chase (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `ally-healer` `backline-assassin` `backline-inhibit` `self-repositioner` `stealth` `temporary-stat-buffer`
- **Ally composition**: rearmost ally starts with healing quill; tracks highest damage dealer
- **Damage types**: Magic `average`

#### Play overview

[[Evie]] begins concealed on the enemy side, gathering intel on nearby foes to reduce their Magic DEF and fuel her ultimate. She sends a quill to follow an ally for buffs and healing, while full intel inflicts debuffs across the line. A completed investigation can silence her immobilize target and spawn an extra support quill. Battle healing growth keeps her sustain relevant in longer fights, but allied ultimates slow her intel setup. She works best against clustered enemies and loses much of her utility to spread formations or fast burst.

#### Counter proposal

Her threat is in the late fight, not the opening: the longer intel builds, the more of your line is debuffed, so time is her main resource. You cannot burst her during concealment; either end the fight before full intel or wait until she reveals and returns. After reveal she still dashes often, so prefer lasting coverage like [[Shemira]] or [[Frieren]] and mid-fight [[Gwyneth]] pressure over an opener assassin dump. Spread formations also slow the investigation that powers her debuffs.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

Passive: start concealed on enemy side gathering intel; Active: immobilize enemy, also silencing if intel gathered

##### Skill 1

Passive: observation stacks reduce target magic DEF; Active: multi-strike

##### Skill 2

send a quill to follow an ally, buffing and healing them

##### Legendary+

battle healing stat increase

##### Mythic+

gathering intel on all enemies inflicts debuffs on them

##### Supreme+

full intel spawns an extra ally support quill

### Units improving Evie

Look for units providing: `ATK` `Energy`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rolan**.

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Evie

Evie provides ATK to single targets `average`, Direct healing to multiple targets `low`, and Healing over time to single targets `high`.

**37** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Eryndor (5.0 / 5)
- Orion (3.8 / 5)
- Silven (3.4 / 5)
- Marcille (3.3 / 5)

### Units that can act as a replacement for Evie

**Buffs on allies**

- Mikola (60% `ATK`)

**Healing**

- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)
- Smokey & Meerky (96% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Damian (60% `ally-healer` `backline-assassin` `backline-inhibit` `temporary-stat-buffer`)
- Himmel (45% `backline-assassin` `backline-inhibit` `self-repositioner`)
- Velara (45% `ally-healer` `backline-inhibit` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Crowd Control**

- Sherlock Holmes (52% `Silence`)
- Eironn (50% `Bind`)
- Arden (50% `Bind`)

### Summary for Evie

#### Evie Provides

- Invincibility — Self

#### Damage types dealt by Evie

- Magic — Single target
- DoT — Single target

#### Buffs provided by Evie

- ATK — Single target — `average`
- Direct healing — Multiple targets — `low`
- Healing over time — Single target — `high`

#### Debuffs provided by Evie

- Magic DEF — Single target — `low`
- Magic DEF — All units — `average`
- Damage dealt (Mythic+) — All units — `high`
- Debuff duration (Mythic+) — All units — `average`
- Magic damage (EX+10) — All units — `average`

#### Crowd Control provided by Evie

- Bind — Single target — `high`
- Silence — Single target — `high`

## Faramor

### Faramor's behavior

`AFK Stages [S]`, `Dream Realm [S]`, `Dream Realm (Endless) [B]`, `PVP [B]`

- **Signature skill**: Sanctified Circle (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `dot-specialist` `heal-inhibitor` `temporary-stat-buffer`
- **Ally composition**: bless adjacent ally at battle prep; prioritizes tile behind
- **Damage types**: Physical `high`, DoT `high`, Lost HP-based damage `high`, True damage `high`

#### Play overview

[[Faramor]] drops a circular zone that blocks healing and deals sustained true damage to enemies inside. He shields on strike, blesses an ally with ATK, and stuns nearby foes around each of them. While the circle is active he enhances his skills and grants allies bonus true damage inside it. Revived enemies in the zone also suffer reduced Vitality, while battle Haste keeps his rotation moving. He needs survival time and enough Energy to maintain the circle; burst teams or enemies that leave the zone deny most of his payoff.

#### Counter proposal

His circle is a place more than a spell, so the matchup is about where the fight happens: allies who fight inside it gain damage, while yours lose healing. Kill him early with high-damage melee like [[Himmel]] or [[Shakir]] before the circle and ATK pledge stabilize. If you cannot reach him, step out of the zone so its damage and anti-heal stop. Do not park a heal-heavy line inside his circle, where it feeds his strongest matchup.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

circular area blocks healing and deals sustained true damage

##### Skill 1

gain shield and deal damage to current target

##### Skill 2

bless an ally, boosting ATK for both, then stun nearby enemies around each

##### Legendary+

battle haste increase

##### Mythic+

active circle enhances own abilities and grants allies bonus true damage inside

##### Supreme+

reduce vitality of enemies revived inside circular area

### Units improving Faramor

Look for units providing: `ATK` `Haste` `Shield`  
Common buffers are **Solise**.

Faramor also requires units **grouping enemies** and/or units **buffing them**

- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Faramor
- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - Haste (single target, low) `signature fuel`
  - ATK SPD via Haste (single target, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Faramor
- **Fay**
  - ATK (arc, low)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Faramor
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Faramor
  - Protection via Fatal blow save (multiple targets, once)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Faramor
- **Tephesia**
  - ATK (single target, high)
  - Haste (area, high) `signature fuel`
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 2 distinct temporary stat buffs to Faramor

### Units benefitting most from Faramor

- Shadewing (2.8 / 5)
- Carolina (1.7 / 5)
- Alsa (1.7 / 5)

### Units that can act as a replacement for Faramor

**Best overall replacement**

- Gwyneth (59% `Debuffs on enemies` `Crowd Control`)
- Baden (59% `Debuffs on enemies` `Crowd Control`)
- Orion (56% `Debuffs on enemies` `Crowd Control`)

**Similar Skills**

- Perseus (72% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Parisa (60% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Sonja (60% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Frieren (67% `True damage` `DoT`)
- Aneva (63% `DoT` `True damage` `Physical`)
- Nara (54% `True damage` `Physical`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (100% `Vitality`)
- Gwyneth (100% `Vitality`)

**Crowd Control**

- Contess (100% `Stun`)
- Rolan (100% `Stun`)
- Aster (100% `Stun`)

### Summary for Faramor

#### Damage types dealt by Faramor

- Physical — Area, Single target
- DoT — Area
- Lost HP-based damage — Area — `high`
- True damage — Area — `high`

#### Debuffs provided by Faramor

- Vitality (Supreme+) — Single target — `average`

#### Crowd Control provided by Faramor

- Stun — Area — `low`

## Fay

### Fay's behavior

`AFK Stages [C]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Vibrant Dance (ultimate)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `ally-healer` `aoe-healing` `temporary-stat-buffer`
- **Damage types**: Magic `average`

#### Play overview

[[Fay]] heals and buffs allies within ultimate range, combining steady single-target healing with an area burst that damages foes while healing friends. She opens by healing and buffing the ally in front of her tile, and combat max HP rises over time. Low-HP allies can trigger an emergency heal for clutch saves. She is a reliable early support when stronger healers are unavailable. Her healing and buffs remain modest compared with top supports, so she needs a carry who converts them into pressure.

#### Counter proposal

Her value in PVP is borrowed from the carry she keeps alive, so target priority on that partner matters more than anything done to [[Fay]]. Outpace the sustain by racing your own carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]], or delete that partner with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]]. Do not spend a full anti-heal package only for [[Fay]] when her numbers are already modest.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

heal and buff allies within range

##### Skill 1

heal one ally over time

##### Skill 2

AoE burst damages foes and heals allies

##### Legendary+

combat max HP increase

##### Mythic+

battle-start heal and buff the ally on tile in front

##### Supreme+

low HP ally triggers emergency heal

### Units improving Fay

Look for units providing: `ATK` `ATK SPD / Haste`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD (all units, average) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Fay

Fay provides ATK to arc `low`, ATK SPD to arc `low`, Direct healing to all units `high`, Healing over time to single targets `average`, Magic DEF to single targets `low`, Phys DEF to single targets `low`, and Vitality (EX+5) to single targets `average`.

**7** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Silven (3.9 / 5)
- Marcille (3.8 / 5)
- Lily May (3.8 / 5)
- Perseus (3.3 / 5)

### Units that can act as a replacement for Fay

**Best overall replacement**

- Evie (64% `Healing` `Debuffs on enemies`)
- Smokey & Meerky (62% `Healing` `Similar Skills`)
- Solise (53% `Healing` `Similar Skills`)

**Buffs on allies**

- Mikola (94% `Vitality` `ATK` `Magic DEF` `Physical DEF`)
- Twins (91% `Vitality` `ATK` `Magic DEF` `Physical DEF`)
- Isabella (74% `ATK` `ATK SPD` `Magic DEF` `Physical DEF` `Vitality`)

**Healing**

- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)
- Evie (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Smokey & Meerky (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Hewynn (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Velara (72% `ally-healer` `aoe-healing` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Debuffs on enemies**

- Thador (100% `Magic DEF` `Phys DEF`)
- Velara (100% `Magic DEF` `Phys DEF`)
- Shadewing (100% `Magic DEF` `Phys DEF`)

### Summary for Fay

#### Damage types dealt by Fay

- Magic — Area

#### Buffs provided by Fay

- ATK — Arc — `low`
- ATK SPD — Arc — `low`
- Direct healing — All units — `high`
- Healing over time — Single target — `average`
- Magic DEF — Single target — `low`
- Phys DEF — Single target — `low`
- Vitality (EX+5) — Single target — `average`

#### Debuffs provided by Fay

- Magic DEF — Single target — `low`
- Phys DEF — Single target — `low`

## Florabelle

### Florabelle's behavior

`AFK Stages [A]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Pounding Blow (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `aoe-damage` `summoner`
- **Damage types**: Physical `high`

#### Play overview

[[Florabelle]] opens with a battle-start tank summon, then smashes adjacent tiles on ultimate while buffing allied summons with Haste and Life Drain. She can summon a ranged ally, and combat ATK rises with multiple summons on the field. Each allied summon gains a permanent shield on entry, while large summons gain control immunity and ATK. She peaks in summon-heavy compositions that keep bodies alive. Teams that wipe her critters early prevent her scaling and shields from building.

#### Counter proposal

[[Florabelle]] is decided by how many summons survive the first seconds, not by her own damage. Clear the summons before permanent shields and ATK stacks build; her damage collapses without bodies. Use lasting coverage like [[Shemira]] or [[Gwyneth]], and [[Lily May]] to catch her ultimate's smash wind-up. If the second wave is delayed, delete [[Florabelle]] with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

Passive: battle-start tank summon; Active: cast is adjacent AoE smash

##### Skill 1

grant growth buff to ally summon, boosting haste and life drain

##### Skill 2

summon a ranged ally

##### Legendary+

combat ATK bonus with multiple summons on field

##### Mythic+

grant permanent shield to each allied summon when they enter battle

##### Supreme+

large summons gain control immunity and ATK boost

### Units improving Florabelle

Look for units providing: `ATK` `Haste`  
Common buffers are **Shadewing**, **Kordan**, **Kruger**, or **Tephesia**.

- **Thador**
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
  - Protection via Fatal blow save (multiple targets, once)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Florabelle

Florabelle provides Shield (Mythic+) to all summons `average`.

- Kazim (2.9 / 5)
- Pandora (2.0 / 5)

### Units that can act as a replacement for Florabelle

**Best overall replacement**

- Estrilda (56% `Damage` `Crowd Control`)
- Pang (55% `Damage`)
- Perseus (53% `Damage`)

**Similar Skills**

- Zanie (50% `summoner`)
- Hodgkin (50% `aoe-damage` `summoner`)
- Galahad (48% `aoe-damage` `summoner`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Athalia (100% `Physical`)

**Crowd Control**

- Marene (100% `Knock up`)
- Zandrok (100% `Knock up`)
- Estrilda (100% `Knock up`)

### Summary for Florabelle

#### Florabelle Provides

- Summoning — Single target

#### Damage types dealt by Florabelle

- Physical — Area, Multiple targets

#### Buffs provided by Florabelle

- Shield (Mythic+) — All summons — `average`

#### Crowd Control provided by Florabelle

- Immune (Supreme+) — Owned summons — Form
- Knock up — Area — `low`

## Frieren

### Frieren's behavior

`AFK Stages [S+]`, `Dream Realm [S+]`, `Dream Realm (Endless) [S]`, `PVP [S]`

- **Signature skill**: Zoltraak (ultimate)
- **Movement**: stationary (avg attack range 7.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `backline-assassin` `backline-inhibit` `dot-specialist` `heal-inhibitor` `high-damage-ult` `hp-loss` `self-repositioner`
- **Ally composition**: frontmost ally shares damage reduction with this hero
- **Damage types**: Magic `high`, DoT `high`, HP loss `high`, True damage `high`

#### Play overview

[[Frieren]] begins concealed and low-priority, then needs time to amplify her Magic. With [[Himmel]] adjacent, she skips the wait and gains a permanent ATK bonus from his stats. After ramping, enhanced normal attacks and a Vitality-reducing burn drive her damage, while her rectangle ultimate adds split true damage. She shines in long fights, with damage reduction for herself and the frontmost ally buying time to cast. Burst before amplification shuts her down early, and short fights never develop her burn or ultimate.

#### Counter proposal

The window to stop [[Frieren]] is the wait before her Magic amplifies, and it ends sooner when [[Himmel]] stands beside her. That pre-amplification stretch is an early delete window: burst her with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] before the wait ends. Once she is live, use [[Lily May]] to catch the ultimate and race with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] before her long-fight damage peaks.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

deal heavy damage to enemies in a rectangular area

##### Skill 1

conceal magic then amplify, replacing normal attacks with enhanced attacks that can stun

##### Skill 2

area burn applies vitality reduction

##### Legendary+

battle ATK increase

##### Mythic+

reduce damage taken for self and frontmost ally

##### Supreme+

knock up then knock down the highest cumulative damage dealer

### Units improving Frieren

Look for units providing: `ATK` `Haste` `Max HP`  
Common buffers are **Gunnar**, **Tephesia**, **Rolan**, or **Hugin**.

Frieren also requires specific **named allies**

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Himmel**
  - Max HP (multiple targets, average)
  - Enables Named ally on team via Himmel named in skill text
  - Named ally grant: Penetration (average)
- **Hepler**
  - Max HP (single target, average)
  - Protection via Invincibility (single target, once)

### Units benefitting most from Frieren

- Himmel (3.4 / 5)
- Shadewing (3.3 / 5)

### Units that can act as a replacement for Frieren

**Similar Skills**

- Himmel (53% `aoe-damage` `backline-assassin` `backline-inhibit` `self-repositioner`)
- Orion (40% `aoe-damage` `dot-specialist` `heal-inhibitor` `high-damage-ult`)
- Aneva (40% `aoe-damage` `dot-specialist` `high-damage-ult` `hp-loss` `self-repositioner`)

**Crowd Control**

- Baelran (100% `Knock down` `Knock up`)
- Estrilda (100% `Knock down` `Knock up` `Stun`)
- Zorya (85% `Knock down` `Stun`)

### Summary for Frieren

#### Damage types dealt by Frieren

- Magic — Area, Single target
- DoT — All units, Area
- HP loss — Area — `high`
- True damage — All units — `high`

#### Debuffs provided by Frieren

- Vitality — Area — `average`

#### Crowd Control provided by Frieren

- Stun — Single target — `low`
- Knock down (Supreme+) — Single target — `average`
- Knock up (Supreme+) — Single target — `low`

## Galahad

### Galahad's behavior

`AFK Stages [A+]`, `Dream Realm [A+]`, `Dream Realm (Endless) [S+]`, `PVP [B]`

- **Signature skill**: Time Recast (Mythic+)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed normal
- **Behavior tags**: `ally-shielder` `aoe-damage` `backline-inhibit` `hp-loss` `summoner`
- **Ally composition**: nearest ally auto-selected at battle start; prioritizes ally behind
- **Damage types**: Magic `high`, HP loss `low`

#### Play overview

[[Galahad]] needs her circular zone to fill with Energy before shadows and repeated casts come online, so early timing matters. Her ultimate immobilizes the top cumulative damage dealer with HP-loss tied to healing received, then lashes a wider area. The weakest allies gain exploding shields that damage nearby enemies on expiry. Once the zone completes, a shadow duplicate of an ally fights beside her while battle ATK climbs. External Energy support and Steadfast protection help her remain at the circle's center. Early burst that kills her before the zone matures, or pressure that breaks her position, blunts the payoff.

#### Counter proposal

The fight turns on whether [[Galahad]] can hold the center of her Energy circle until it fills. Kill her before the zone matures with [[filter:assassin-delete]] like [[Himmel]] or [[Ravion]], or starve the Energy soak so it never completes. Avoid excess healing on a damage dealer she binds, and use [[Lily May]] to catch her opening ultimate. Once the zone is active, end the fight before shadow duplicates and attrition stack.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`
- **Ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

AoE damage then create energy-consuming zone; when full, gain buff and skill casts spawn shadow duplicates

##### Skill 1

immobilize top attacker, causing HP-loss based on healing received, then AoE in wider range

##### Skill 2

shield weakest ally; explodes on expiry, dealing area damage

##### Legendary+

ATK grows after circular zone fully forms

##### Mythic+

once zone fully forms, summon temporary shadow of an ally to fight alongside

##### Supreme+

external buff grants sustained energy and steadfast state

### Units improving Galahad

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Kordan**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Galahad

Galahad provides Shield to single targets `high`.

- Bonnie (4.3 / 5)

### Units that can act as a replacement for Galahad

**Best overall replacement**

- Saida (64% `Damage` `Crowd Control` `Buffs on allies`)

**Buffs on allies**

- Contess (100% `Shield`)
- Gunnar (100% `Shield`)
- Himmel (100% `Shield`)

**Similar Skills**

- Phraesto (50% `ally-shielder` `aoe-damage` `hp-loss` `summoner`)
- Florabelle (48% `aoe-damage` `summoner`)
- Antandra (34% `ally-shielder` `aoe-damage`)

**Damage**

- Saida (100% `Magic`)
- Marcille (100% `Magic`)
- Sylphira (96% `Magic`)

**Debuffs on enemies**

- Zorya (64% `Movement speed` `Haste`)
- Aneva (61% `Movement speed`)

**Crowd Control**

- Gwyneth (100% `Bind`)
- Evie (100% `Bind`)
- Velara (100% `Bind`)

### Summary for Galahad

#### Galahad Provides

- Summoning (Mythic+) — Single target
- Artifact (EX+10) — Single target

#### Damage types dealt by Galahad

- Magic — All units, Area, Single target
- HP loss — Single target — `low`

#### Buffs provided by Galahad

- Shield — Single target — `high`

#### Debuffs provided by Galahad

- Haste — Area — `average`
- Movement speed — Area — `high`

#### Crowd Control provided by Galahad

- Steadfast (Supreme+) — Self — On skill
- Bind — Single target — `average`

## Gerda

### Gerda's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Spring Therapy (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `ally-healer` `ally-shielder` `aoe-healing` `battle-start-burst` `mass-cc` `self-repositioner`
- **Damage types**: Physical `average`

#### Play overview

[[Gerda]] opens with a battle-start leap that interrupts nearby enemies and drops a healing zone where she lands. Her ultimate sleeps foes in range while healing allies, turning clustered lines into a stall window. A stun skill adds a personal shield, and damage reduction keeps her standing through the opener. Enhanced zone healing and cooldown reduction on zone heals keep her rotation moving while allies stay inside. She is strongest when enemies bunch up in her zone, while spread formations and sleep- or interrupt-immune foes waste much of her control.

#### Counter proposal

The window to act is right after [[Gerda]]'s battle-start leap lands: she is Unaffected during the cast, so the matchup is about the spring and the clustered line she wants to sleep. Do not bank on interrupting the leap; spread so the stomp and spring cover fewer tiles, then use [[Lily May]] to catch the later sleep wind-up. Pressure her with early high-damage melee like [[Himmel]] or [[Shakir]], and lock the spring with [[filter:heal-inhibitor]] like [[Dunlingr]] alongside that burst. She relocates into the line, so lasting coverage like [[Shemira]] is safer than a single assassin pin.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, heal `average`, damage `average`
- **Ultimate**: speed `average`, heal `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

AoE sleep nearby enemies and heal allies

##### Skill 1

leap forward at battle start, interrupting nearby enemies and creating a healing zone

##### Skill 2

stun an enemy while gaining a shield

##### Legendary+

battle damage taken reduction

##### Mythic+

enhance healing zone healing; reduce skill cooldown whenever ally is healed by zone

##### Supreme+

battle-start leap stuns enemies instead of interrupting

### Units improving Gerda

Look for units providing: `Max HP` `Shield`  
Common buffers are **Tephesia**, **Rolan**, **Ravion**, or **Solise**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)

### Units benefitting most from Gerda

Gerda provides Direct healing in an area `average`, Healing over time in an area `average`, and Shield (Supreme+ 2) in an area `average`.

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Gerda

**Best overall replacement**

- Hepler (100% `Buffs on allies` `Damage` `Crowd Control` `Healing`)
- Thador (57% `Buffs on allies` `Damage`)
- Antandra (53% `Damage` `Crowd Control`)

**Buffs on allies**

- Gunnar (100% `Shield`)
- Himmel (100% `Shield`)
- Saida (100% `Shield`)

**Healing**

- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)
- Evie (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Solise (50% `ally-healer` `ally-shielder` `aoe-healing`)
- Hepler (41% `ally-healer` `ally-shielder`)
- Velara (37% `ally-healer` `ally-shielder` `aoe-healing`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Crowd Control**

- Hepler (72% `Stun`)
- Antandra (72% `Stun`)
- Lucca (71% `Stun` `Interrupt`)

### Summary for Gerda

#### Damage types dealt by Gerda

- Physical — Area, Single target

#### Buffs provided by Gerda

- Direct healing — Area — `average`
- Healing over time — Area — `average`
- Shield (Supreme+ 2) — Area — `average`

#### Crowd Control provided by Gerda

- Unaffected — Self — On skill
- Unaffected (EX+10) — Single target — Conditional
- Interrupt — Area — `low`
- Sleep — Area — `low`
- Stun — Single target — `low`
- Stun (Supreme+) — Area — `average`

## Granny Dahnie

### Granny Dahnie's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Threshold of Jade (ultimate)
- **Movement**: moving (melee class); walk speed normal
- **Behavior tags**: `energy-inhibitor` `hp-loss` `hp-scaling` `taunt`
- **Damage types**: Physical `low`, DoT `low`, HP loss `low`

#### Play overview

[[Granny Dahnie]] taunts a foe and **recovers HP**, then retaliates with projectiles when damage thresholds are crossed, slowing attacker Haste. Her ultimate immobilizes nearby enemies while **draining HP and Energy**, staying Unaffected during the channel. Low HP triggers **Phys DEF and Magic DEF boosts** plus recovery, and triggered shots grant instant self-heals. Vitality scales with **ultimate casting** over longer fights. She stalls **melee-heavy lines** that keep feeding her retaliations and taunt cycles. **Burst before her ultimate** lands, or taunt-immune targets, leave her as a slow frontliner with modest team utility.

#### Counter proposal

Whether [[Granny Dahnie]] gets her ultimate channel off is what matters: she is **Unaffected** for its duration. Do not dump CC into the grass window. **Burst her before the ultimate** with true-damage melee like [[Himmel]] or [[Zorya]], and avoid slow chip that only feeds Seed Cannon retaliations. Once she is channeling, lean on lasting wide ultimates like [[Gwyneth]] or [[Shemira]] rather than control, and keep melee carries from camping her taunt cycle.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

immobilize enemies in range, draining their HP and energy, unaffected by control during effect

##### Skill 1

trigger retaliatory projectile at damage threshold, reducing attacker haste

##### Skill 2

taunt an enemy and recover HP

##### Legendary+

battle vitality scales with ultimate casting

##### Mythic+

low HP triggers Phys and Magic DEF boost and HP recovery

##### Supreme+

triggered projectiles grant instant self HP recovery

### Units improving Granny Dahnie

Look for units providing: `Haste` `Energy` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Lorsan**.

- **Rowan**
  - Energy (area, high) `signature fuel`
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Sonja**
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
  - ATK (multiple targets, average)

### Units benefitting most from Granny Dahnie

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Granny Dahnie

**Similar Skills**

- Saida (28% `energy-inhibitor` `hp-loss`)
- Viperian (28% `energy-inhibitor` `hp-loss`)
- Baelran (25% `hp-scaling`)

**Damage**

- Aneva (100% `Physical` `DoT`)
- Gwyneth (100% `Physical` `DoT`)
- Thador (100% `Physical` `DoT`)

**Debuffs on enemies**

- Dunlingr (70% `Energy` `Haste`)
- Vala (66% `Energy` `Haste`)
- Sherlock Holmes (61% `Energy` `ATK`)

**Crowd Control**

- Hepler (100% `Stun` `Taunt`)
- Antandra (87% `Stun` `Taunt`)
- Laios (87% `Stun`)

### Summary for Granny Dahnie

#### Damage types dealt by Granny Dahnie

- Physical — Single target
- DoT — Area
- HP loss — Area — `low`

#### Debuffs provided by Granny Dahnie

- Energy — Area — `low`
- Haste — Single target — `high`
- ATK (Supreme+ 2) — Single target — `high`

#### Crowd Control provided by Granny Dahnie

- Unaffected — Self — On skill
- Stun — Area — `average`
- Taunt — Single target — `average`

## Grezhul

### Grezhul's behavior

- **Signature skill**: Dread Rider (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-shielder` `aoe-damage` `dot-specialist` `enemy-debuffer` `execute` `hp-loss` `self-repositioner`
- **Damage types**: Magic `high`, HP loss `low`, Lost HP-based damage `low`

#### Play overview

[[Grezhul]] is a **mounted frontline bruiser** whose kit revolves around keeping his **HP-based shield** intact. While mounted, he leaps across the fight with **Unaffected** AoE knock downs that reset on assists or defeats, cleaves a frontal arc with **lost-HP-based damage**, and projects a nearby **HP-loss burn aura** that steals **Phys and Magic DEF**, cuts **Haste** after takedowns, and **instantly executes** low-HP targets. Excess healing overflows into his shield up to a large cap, and at battle start he also shields the frontmost adjacent melee ally while cutting incoming hit damage on shielded units by their ATK. He loses his mount, leap, arc cleave, and burn aura whenever his shield breaks, forcing him to cycle his ultimate to remount and recover momentum.

#### Counter proposal

Winning into [[Grezhul]] comes down to **cracking his shield quickly** so he loses his mount and aura before his takedown resets snowball. Because he starts with zero Energy and both DEFs are high, punish him with **defense-ignoring pressure**—pair high-damage melee like [[Himmel]] or [[Thane]] (or [[Zorya]]) with **[[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]** so enemy healers cannot overflow his shield back up. Avoid clumping frontline units within one tile of him, since his aura melts grouped melee and feeds his DEF steal. Once dismounted, finish him before he reaches full Energy to remount, using [[Lily May]] to interrupt his ultimate window.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `average`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

Passive: starts mounted with HP-based shield and movement speed, converting excess healing into shield; Active: AoE magic burst and remounts with shield

##### Skill 1

slashes enemies repeatedly; while mounted, strikes a frontal arc with bonus lost-HP-based damage

##### Skill 2

while mounted, leaps onto an enemy while unaffected for AoE magic damage and knock down, resetting cooldown on takedown

##### Legendary+

gains permanent ATK, with extra ATK while mounted

##### Mythic+

burns nearby enemies with HP-loss aura while shielded, executing low-HP targets, stealing Phys and Magic DEF, and cutting Haste after takedowns

##### Supreme+

shields an adjacent frontline melee ally at battle start, reducing incoming hit damage on shielded units by ATK

### Units improving Grezhul

Look for units providing: `ATK` `Shield` `Physical DEF` `Magic DEF`  
Common buffers are **Evie**, **Shadewing**, **Tephesia**, or **Twins**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Mikola**
  - ATK (all units, high)
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`

### Units benefitting most from Grezhul

Grezhul provides Damage taken (Supreme+) to single targets `high` and Shield (Supreme+) to single targets `low`.

- Silvina (2.9 / 5)
- Harak (2.8 / 5)
- Salazer (2.8 / 5)

### Units that can act as a replacement for Grezhul

**Best overall replacement**

- Sylphira (77% `Damage` `Crowd Control`)
- Zorya (74% `Damage` `Crowd Control` `Debuffs on enemies`)
- Voracia (70% `Damage` `Crowd Control`)

**Buffs on allies**

- Koko (100% `Damage taken` `Shield`)
- Sherlock Holmes (85% `Damage taken` `Shield`)
- Antandra (71% `Damage taken` `Shield`)

**Similar Skills**

- Viperian (48% `aoe-damage` `dot-specialist` `hp-loss`)
- Alsa (45% `aoe-damage` `enemy-debuffer` `self-repositioner`)
- Galahad (40% `ally-shielder` `aoe-damage` `hp-loss`)

**Damage**

- Aurora (100% `Magic`)
- Bryon (100% `Magic`)
- Cassadee (100% `Magic`)

**Debuffs on enemies**

- Carolina (90% `Haste` `Magic DEF`)
- Velara (85% `Haste` `Magic DEF` `Phys DEF`)
- Eironn (75% `Haste` `Magic DEF`)

**Crowd Control**

- Aneva (100% `Knock down`)
- Antandra (100% `Knock down`)
- Baelran (100% `Knock down`)

### Summary for Grezhul

#### Grezhul Provides

- Instant defeat (Mythic+) — Area
- Stat steal (EX+10) — Area

#### Damage types dealt by Grezhul

- Magic — Arc, Area
- DoT — Area
- HP loss — Area — `low`
- Lost HP-based damage — Arc — `low`

#### Buffs provided by Grezhul

- Damage taken (Supreme+) — Single target — `high`
- Shield (Supreme+) — Single target — `low`

#### Debuffs provided by Grezhul

- Haste (Mythic+) — Area — `low`
- Magic DEF (EX+10) — Area — `low`
- Phys DEF (EX+10) — Area — `low`

#### Crowd Control provided by Grezhul

- Unaffected — Self — On skill
- Knock down — Area — `low`

## Gunnar

### Gunnar's behavior

`AFK Stages [S]`, `Dream Realm [S+]`, `Dream Realm (Endless) [S]`, `PVP [S+]`

- **Signature skill**: Annihilation Directive (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-shielder` `aoe-damage` `heal-inhibitor` `static-tile-buffer` `temporary-stat-buffer`
- **Ally composition**: place ally 1 tile behind at battle start (Doomfield buffs and coordinated attacks)
- **Damage types**: Physical `high`, DoT `low`, Max HP-based damage `low`

#### Play overview

[[Gunnar]] anchors a **rear ally on a passive field** that empowers their range and ATK, then shields everyone behind himself on active cast. Cannon volleys pepper targeted areas, and his **scorched ultimate** deals massive AoE while denying heals and shields inside the burn. Ranged DEF and Vitality **scale with allied positioning**, and ally damage thresholds trigger **self-healing missiles** when the line takes pressure. He wants a protected rear partner and enemies walking into sustained fire across multiple casts. **Anti-shield or heal-immune foes** shrug off his zone denial entirely. Without **clustered enemies** in cannon and burn range, his damage and suppression stay modest for the slot.

#### Counter proposal

Target priority decides this matchup: the carry parked on [[Gunnar]]'s **Doomfield** is worth more than Gunnar himself. The delayed invincibility trigger leaves a short fast-PvP vulnerability, so race the **field ally** before the meteor owns the mid-fight. Priority-delete that parked carry with [[filter:backline-assassin]] like [[Ravion]] or [[filter:backline-inhibit]] like [[Evie]] — not [[Gunnar]] through the shields first — and blunt the meteor with [[Lily May]]. Keep your line out of the fire so his scorched ultimate's heal and shield denial never locks the attrition.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

Passive: summon field on rear ally's tile, enhancing them; Active: massive AoE damage, setting area on fire

##### Skill 1

fire cannons multiple times, dealing damage to enemies in targeted areas

##### Skill 2

shield self and all allies behind, also empowering the field ally

##### Legendary+

ranged DEF and vitality scale with allied positioning

##### Mythic+

ally damage threshold triggers missile with self-heal

##### Supreme+

scorched area enemies cannot heal or gain shields

### Units improving Gunnar

Look for units providing: `ATK SPD / Haste` `Shield` `Physical DEF`  
Common buffers are **Tephesia**, **Mikola**, **Twins**, or **Hugin**.

- **Rowan**
  - Phys DEF (single target, average)
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Sonja**
  - DEF (multiple targets, average)
  - ATK (multiple targets, average)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Dunlingr**
  - ATK SPD (all units, average) `signature fuel`
  - ATK (single target, low)

### Units benefitting most from Gunnar

Gunnar provides ATK to single targets `high`, ATK SPD to single targets `average`, Range Increase to single targets `high`, Shield to multiple targets `average`, and Invincible (EX+15) to single targets `high`.

**25** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Frieren (4.5 / 5)
- Gwyneth (4.0 / 5)
- Voracia (3.6 / 5)
- Marcille (3.1 / 5)

### Units that can act as a replacement for Gunnar

**Best overall replacement**

- Phraesto (65% `Crowd Control` `Debuffs on enemies`)
- Faramor (59% `Crowd Control` `Damage` `Debuffs on enemies`)
- Gwyneth (55% `Crowd Control` `Damage` `Debuffs on enemies`)

**Similar Skills**

- Phraesto (48% `ally-shielder` `aoe-damage` `heal-inhibitor`)
- Hugin (42% `ally-shielder` `static-tile-buffer` `temporary-stat-buffer`)
- Faramor (42% `aoe-damage` `heal-inhibitor` `temporary-stat-buffer`)

**Damage**

- Aneva (100% `Physical` `DoT`)
- Gwyneth (100% `Physical` `DoT`)
- Thador (100% `Physical` `DoT`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (100% `Vitality`)
- Gwyneth (100% `Vitality`)

**Crowd Control**

- Contess (100% `Stun`)
- Rolan (100% `Stun`)
- Frieren (100% `Stun`)

### Summary for Gunnar

#### Gunnar Provides

- Invincibility (EX+15) — Single target

#### Damage types dealt by Gunnar

- Physical — Area, Single target
- Magic — Area
- DoT — Area
- Max HP-based damage — Single target — `low`

#### Buffs provided by Gunnar

- ATK — Single target — `high`
- ATK SPD — Single target — `average`
- Range Increase — Single target — `high`
- Shield — Multiple targets — `average`
- Invincible (EX+15) — Single target — `high`

#### Debuffs provided by Gunnar

- Vitality — Area — `low`

#### Crowd Control provided by Gunnar

- Steadfast — Self — Conditional
- Steadfast — Single target — Conditional
- Stun — Single target — `low`

## Gwyneth

### Gwyneth's behavior

`AFK Stages [A]`, `Dream Realm [S]`, `Dream Realm (Endless) [S]`, `PVP [S+]`

- **Signature skill**: Hailing Arrows (ultimate)
- **Movement**: stationary (avg attack range 8.0 tiles); walk speed normal
- **Behavior tags**: `dot-specialist` `heal-inhibitor` `mass-cc` `non-ult-utility`
- **Damage types**: Physical `high`, DoT `high`, Max HP-based damage `low`

#### Play overview

[[Gwyneth]] alternates **splash CC arrows** and **high-damage burn shots**, then fires both at once so every effect lands together on priority targets. Her ultimate rains arrows across range, and **empty nearby tiles** raise her attack speed while also tightening normal attack intervals when foes cannot close. Burn DoT and control stack on targets over time rather than in one burst, rewarding safe spacing throughout the fight. She peaks when **enemies cannot reach her** and she keeps casting from a protected rear tile without interruption. **Melee rush** or cleanse-heavy lines shut down her burn and CC chain before damage ramps meaningfully. Her kit relies on **sustained casting rhythm**, not a single opening burst window. Against **spread formations** her splash and rain cover too little area to justify the slot. She needs safe rear spacing to cycle both arrow types.

#### Counter proposal

The window to beat [[Gwyneth]] is before her burn and control stacks have time to build, since she has no single burst moment to answer. Melee that reaches her breaks the attack-speed bonus from empty nearby tiles and stalls the burn chain. Opening disarm, blind, or taunt shuts down her slow fixed attacks—pair [[Sherlock Holmes]] or [[Aneva]] on her mirrored column—or delete her with [[filter:backline-assassin]] like [[Himmel]] or [[Ravion]] and cancel her arrow rain with [[Lily May]]. Race a sped-up carry ([[filter:energy-provider]] like [[Thador]] or [[Rowan]]) so her sustained pressure never outlasts yours.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

rain arrows on enemies within range, dealing damage

##### Skill 1

fire arrow dealing splash damage and applying CC to nearby enemies

##### Skill 2

fire arrow dealing high damage and applying burn DoT to target

##### Legendary+

ATK speed grows higher when no nearby enemies present

##### Mythic+

simultaneously fire both arrows, applying all effects of each at once

##### Supreme+

no nearby enemies reduces normal attack interval further

### Units improving Gwyneth

Look for units providing: `ATK` `ATK SPD / Haste` `DEF Penetration`  
Common buffers are **Shadewing**, **Gunnar**, **Kordan**, or **Kruger**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
  - Protection via Fatal blow save (multiple targets, once)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)

### Units benefitting most from Gwyneth

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Gwyneth

**Similar Skills**

- Arden (48% `dot-specialist` `mass-cc`)
- Marene (40% `dot-specialist` `heal-inhibitor` `mass-cc`)
- Orion (36% `dot-specialist` `heal-inhibitor`)

**Damage**

- Frieren (75% `DoT`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (75% `Vitality`)
- Satrana (75% `Vitality`)

**Crowd Control**

- Evie (99% `Bind` `Silence`)
- Arden (83% `Bind`)
- Cecia (83% `Bind`)

### Summary for Gwyneth

#### Damage types dealt by Gwyneth

- Physical — Area, Single target
- DoT — Single target
- Max HP-based damage — Single target — `low`

#### Debuffs provided by Gwyneth

- Vitality — Single target — `low`

#### Crowd Control provided by Gwyneth

- Bind — Area — `average`
- Silence — Single target — `low`
- Stun — Area — `low`

## Hammie

### Hammie's behavior

- **Signature skill**: Pretty Fireball (ultimate)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `temporary-stat-buffer`
- **Damage types**: Magic `average`

#### Play overview

[[Hammie]] **heals the weakest ally** and buffs them, then sustains herself with a simple self-heal skill. Her ultimate is a **single-target fireball** for modest burst damage. She is an **early support** who keeps fragile allies alive with light healing and buffs. Her numbers stay **modest compared to top healers**, and she brings little beyond sustain. Fights that need **strong shields, damage reduction, or teamwide healing** leave her underwhelming.

#### Counter proposal

[[Hammie]] rarely wins Arena on her own; what matters is how long the **fragile carry** she props up survives the opening seconds. Outpace her sustain by racing your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]], or delete the ally she keeps healing with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]] before her buffs matter. Skip heavy anti-heal packages built only for [[Hammie]] — her numbers stay modest next to real sustain cores.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `average`
- **Non-ultimate**: speed `average`, heal `average`, buffs `average`

##### Ultimate

single-target fireball dealing damage

##### Skill 1

heal weakest ally and buff them

##### Skill 2

self-heal

### Units improving Hammie

Look for units providing: `ATK`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Hammie

Hammie provides ATK to single targets `low`.

- Himmel (2.2 / 5)
- Marcille (1.5 / 5)
- Silven (1.5 / 5)

### Units that can act as a replacement for Hammie

**Best overall replacement**

- Fay (99% `Buffs on allies` `Healing` `Similar Skills`)
- Rowan (99% `Buffs on allies` `Healing` `Similar Skills`)
- Evie (94% `Buffs on allies` `Healing`)

**Buffs on allies**

- Contess (100% `ATK`)
- Daimon (100% `ATK`)
- Estrilda (100% `ATK`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Damian (100% `Direct healing` `Healing`)
- Evie (100% `Direct healing` `Healing`)

**Similar Skills**

- Koko (100% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Isabella (90% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Fay (72% `ally-healer` `temporary-stat-buffer`)

**Damage**

- Alsa (100% `Magic`)
- Aster (100% `Magic`)
- Aurora (100% `Magic`)

### Summary for Hammie

#### Damage types dealt by Hammie

- Magic — Single target

#### Buffs provided by Hammie

- ATK — Single target — `low`

## Harak

### Harak's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Flesh Feast (Skill 2)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `assassin` `battle-start-burst` `execute` `heal-inhibitor` `hp-loss` `life-drain`
- **Damage types**: Physical `low`, HP loss `low`, Lost HP-based damage `low`

#### Play overview

[[Harak]] enters an **enhanced battle-start state** that extends with assists and defeats, then devours a non-summoned unit when the state ends. He dashes to the **weakest enemy**, knocks them up, and his ultimate blocks **target HP recovery** with sustained multi-strikes. Life Drain and **ATK plus max HP** grow with each takedown across the fight. Enough assists or defeats also **refund ultimate Energy** for another execute window. He snowballs hardest in **chaotic multi-kill fights** where bodies feed his ramp and devour timing. **Single-target stalls** or teams that deny assists keep him from growing or force bad devour targets on allies.

#### Counter proposal

The opening feast is the window that matters: the longer assists and defeats extend it, the bigger the ATK and HP lead [[Harak]] carries into the devour that ends it. Deny the multi-kill chaos that extends feast and refunds his ultimate, and keep your weakest **above devour range**. He relocates too often for assassin pins — prefer lasting wide ultimates like [[Shemira]] or [[Frieren]], and cut his life-drain sustain with [[filter:heal-inhibitor]] like [[Gwyneth]] or [[Satrana]]. He is **Unaffected** during Vicious Bite and the devour — do not bank on interrupting those casts. His feast opener now casts a free Tidal Assault, so expect early damage and keep the weakest unit protected from it.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `low`

##### Ultimate

sustained multi-strike preventing target HP recovery

##### Skill 1

dash to weakest enemy, dealing damage and knocking them up

##### Skill 2

battle-start enhanced state extended by assists or defeats; on exit, uncontrolled devour a non-summoned unit

##### Legendary+

life drain increases with assists and defeats

##### Mythic+

gain ATK and max HP on assist or defeat

##### Supreme+

after enough assists or defeats, ultimate recovers energy on cast

### Units improving Harak

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `CRIT`  
Common buffers are **Thador**, **Shadewing**, **Kruger**, or **Ravion**.

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)
- **Brutus**
  - Enemy defense via Phys DEF debuff (area, average)
- **Grezhul**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Harak

- Niru (2.1 / 5)
- Shadewing (1.7 / 5)
- Vala (1.7 / 5)

### Units that can act as a replacement for Harak

**Best overall replacement**

- Aneva (81% `Damage` `Crowd Control`)
- Nara (60% `Damage` `Crowd Control`)
- Baden (52% `Debuffs on enemies`)

**Similar Skills**

- Nara (44% `assassin` `execute` `heal-inhibitor` `hp-loss`)
- Silvina (40% `assassin` `battle-start-burst` `heal-inhibitor`)
- Seth (40% `assassin` `life-drain`)

**Damage**

- Aneva (100% `Physical` `HP loss`)
- Aliceth (100% `Physical` `HP loss`)
- Saida (85% `HP loss`)

**Debuffs on enemies**

- Baden (100% `Healing`)
- Nazrik (100% `Healing`)
- Sherlock Holmes (100% `Healing`)

**Crowd Control**

- Frieren (100% `Knock down`)
- Himmel (100% `Knock down`)
- Aneva (100% `Knock down`)

### Summary for Harak

#### Harak Provides

- Instant defeat — Single target

#### Damage types dealt by Harak

- Physical — Single target
- DoT — Single target
- HP loss — Single target — `low`
- Lost HP-based damage — Single target — `low`

#### Debuffs provided by Harak

- Healing — Single target — `low`

#### Crowd Control provided by Harak

- Unaffected — Self — On skill
- Knock down — Single target — `low`

## Hepler

### Hepler's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S]`

- **Signature skill**: Form Shift (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-healer` `ally-shielder` `high-initial-energy`
- **Ally composition**: frontmost adjacent ally gets fatal-blow protection
- **Damage types**: Physical `high`

#### Play overview

[[Hepler]] toggles between **true-form offense** and an alternate **taunt form** that heals and shields multiple allies. His ultimate consumes taunt stacks for **AoE damage and blind** on revert. Charge spending **permanently stacks DEF** and damage reduction over the fight. He can **block a fatal blow** on the frontmost ally by transforming to safety. Alternate form also carries **higher damage taken reduction** than his human stance. **Fast burst** that skips his charge cycle leaves little defensive value.

#### Counter proposal

Time works for [[Hepler]], since every spent charge adds permanent DEF and damage reduction, so the fight has to be forced before those stacks mature. Burst him and the frontmost ally he can save **before charges mature** with true-damage melee like [[Himmel]] or [[Athalia]], and cancel Form Shift with [[Lily May]] on a fast window. Do not dump the finishing hit into the frontmost ally's animal-form invulnerability — wait for that brief safety to end, then finish.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

alternate form taunt consumes stacks; revert deals AoE damage and blind

##### Skill 1

true form: single target damage and haste reduction; alternate form: AoE damage and stun

##### Skill 2

base form heal single ally; alternate form heal multiple and shield

##### Legendary+

battle damage taken reduction higher in alternate form

##### Mythic+

protect frontmost ally from fatal blow; transform to safety

##### Supreme+

charge spending permanently stacks DEF and damage reduction

### Units improving Hepler

Look for units providing: `ATK` `Haste` `Max HP` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Rolan**, **Twins**, or **Ravion**.

- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Sonja**
  - ATK (multiple targets, average)
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Daimon**
  - ATK (single target, high)
- **Lucca**
  - ATK (multiple targets, low)
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)

### Units benefitting most from Hepler

Hepler provides Healing over time to multiple targets `high`, Shield to multiple targets `high`, Invincible (Mythic+) to single targets `high`, and Max HP (EX+10) to single targets `average`.

**5** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Nerion (3.4 / 5)
- Carolina (3.2 / 5)
- Valka (3.1 / 5)
- Athalia (2.8 / 5)

### Units that can act as a replacement for Hepler

**Healing**

- Evie (100% `Healing over time` `Healing`)
- Smokey & Meerky (100% `Healing over time` `Healing`)
- Hewynn (100% `Healing over time` `Healing`)

**Similar Skills**

- Peggy (60% `ally-healer` `ally-shielder` `high-initial-energy`)
- Lucca (60% `ally-shielder` `high-initial-energy`)
- Solise (50% `ally-healer` `ally-shielder`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Aster (100% `Haste`)
- Alna (100% `Haste`)
- Galahad (100% `Haste`)

**Crowd Control**

- Lumont (56% `Taunt` `Stun`)

### Summary for Hepler

#### Hepler Provides

- Cheat death (Mythic+) — Single target
- Invincibility (Mythic+) — Single target

#### Damage types dealt by Hepler

- Physical — Area

#### Buffs provided by Hepler

- Healing over time — Multiple targets — `high`
- Shield — Multiple targets — `high`
- Invincible (Mythic+) — Single target — `high`
- Max HP (EX+10) — Single target — `average`

#### Debuffs provided by Hepler

- Haste — Single target — `high`

#### Crowd Control provided by Hepler

- Blind — Area — `high`
- Stun — Area — `average`
- Taunt — Area — `high`

## Hewynn

### Hewynn's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Rain Prayer (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-healer` `aoe-healing` `temporary-stat-buffer`
- **Damage types**: Magic `low`

#### Play overview

[[Hewynn]] sustains allies with **single-target heals** and a cleanse that strips dispellable debuffs from multiple friends. Her ultimate delivers **AoE heal over time** while she stays Unaffected and all allies gain **damage reduction** during the channel. Battle ATK rises after her **first ultimate**, and cleansed allies receive a **Haste boost** for quicker rotations through the rest of the fight. She is a reliable healer when stronger options are unavailable on the roster. Output is **modest next to top supports** and she offers little beyond healing. Fights needing **shields or hard mitigation** rather than steady regeneration underuse her kit.

#### Counter proposal

The one window worth planning around in [[Hewynn]]'s kit is her slow ultimate, Rain Prayer, after which she is **Unaffected**. She extends fights rather than ending them — do not bank on interrupting Rain Prayer mid-channel. Outpace her modest sustain by racing your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]], or pressure her carries with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]]; [[Lily May]] can still catch the Rain Prayer wind-up before she goes Unaffected. Once her cleanses are spent, Aging packages like [[Bonnie]] stick longer into the mid-fight.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `average`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

sustained AoE heal over time for all allies

##### Skill 1

heal a single ally

##### Skill 2

heal allies, cleansing dispellable debuffs

##### Legendary+

ATK scales after first ultimate cast

##### Mythic+

unaffected during ultimate; all allies reduce damage taken

##### Supreme+

haste boost for ally when cleansed

### Units improving Hewynn

Look for units providing: `ATK`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Hewynn

Hewynn provides Direct healing to single targets `high`, Healing over time to all units `high`, Damage taken (Mythic+) to all units `average`, and Haste (Supreme+) to single targets `average`.

**5** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Cassadee (2.7 / 5)
- Twins (2.7 / 5)
- Koko (2.6 / 5)
- Ravion (2.6 / 5)

### Units that can act as a replacement for Hewynn

**Best overall replacement**

- Rolan (63% `Buffs on allies` `Healing`)
- Smokey & Meerky (61% `Healing` `Similar Skills`)

**Buffs on allies**

- Rolan (97% `Damage taken` `Haste`)
- Shakir (94% `Damage taken` `Haste`)
- Koko (66% `Damage taken`)

**Healing**

- Solise (100% `Healing over time` `Direct healing` `Healing`)
- Evie (100% `Healing over time` `Direct healing` `Healing`)
- Smokey & Meerky (100% `Healing over time` `Direct healing` `Healing`)

**Similar Skills**

- Smokey & Meerky (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Fay (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Velara (86% `ally-healer` `aoe-healing` `temporary-stat-buffer`)

### Summary for Hewynn

#### Buffs provided by Hewynn

- Direct healing — Single target — `high`
- Healing over time — All units — `high`
- Damage taken (Mythic+) — All units — `average`
- Haste (Supreme+) — Single target — `average`

#### Crowd Control provided by Hewynn

- Cleanse — Single target — On skill
- Unaffected (Mythic+) — Self — On skill

## Himmel

### Himmel's behavior

`AFK Stages [S]`, `Dream Realm [S+]`, `Dream Realm (Endless) [A+]`, `PVP [A+]`

- **Signature skill**: Hero Party (Skill 2)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `backline-assassin` `backline-inhibit` `self-repositioner`
- **Ally composition**: place Mage, Tank, and Support within 1 tile at battle start (Hero Party)
- **Damage types**: Physical `high`, Max HP-based damage `high`, True damage `high`

#### Play overview

[[Himmel]] opens with a **battle-start formation** beside allies, granting petals that bless everyone on the field with sustained bonuses. He dashes to two high-damage foes, knocks them down, then slashes in a **repeated frontal ultimate** with a massive finishing sweep across the line. A later formation sweep **heals and cleanses the party**, while battle Haste keeps his rotation brisk through long fights. He pairs strongly with **[[Frieren]] adjacent** so she skips her ramp wait and shares ATK from his stats for the whole fight. He offers **soft buffs and line pressure**, not standalone carry damage or hard mitigation. **Spread lines** or burst that ends before formation and petal value builds waste his setup entirely. Without **adjacent allies** in formation, his petals and HP-loss bonuses contribute far less to the team.

#### Counter proposal

[[Himmel]] relocates too often to pin, so plan around his opening dive and finishing sweep rather than chasing him, and watch whether [[Frieren]] stands beside him. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]] that keep hitting wherever he lands, blunt the slash with [[Lily May]], and peel his dive victims with [[filter:backline-inhibit]] like [[Bonnie]] or by racing your carry with [[filter:energy-provider]] like [[Thador]] or [[Rowan]]. If their [[Frieren]] is adjacent, treat her pre-amp window as much shorter and pressure that pairing early.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `slow`, first cast speed `fast`, heal `average`, buffs `average`, damage `average`
- **Ultimate**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

repeated frontal slashes finishing with a massive sweep

##### Skill 1

dash to two enemies, striking and knocking them down

##### Skill 2

Passive: battle-start formation with allies; Active: deal damage to frontal enemies

##### Legendary+

battle haste increase

##### Mythic+

battle-start petals grant blessings to battlefield allies

##### Supreme+

formation deals extra HP-loss on boss targets

### Units improving Himmel

Look for units providing: `ATK` `Haste` `Max HP`  
Common buffers are **Ravion**.

Himmel also requires a party **with the right composition** and/or specific **named allies**

- **Tephesia**
  - ATK (single target, high)
  - Haste (area, high) `signature fuel`
  - Max HP (single target, average)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Party composition via Support (party slot)
- **Rolan**
  - ATK (multiple targets, average)
  - Haste (multiple targets, average) `signature fuel`
  - Max HP (all units, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Party composition via Support (party slot)
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
  - Enables Party composition via Support (party slot)
- **Twins**
  - ATK (multiple targets, average)
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables Party composition via Support (party slot)
- **Frieren**
  - Enables Party composition via Mage (party slot)
  - Enables Named ally on team via Frieren named in skill text
- **Solise**
  - ATK (single target, average)
  - Max HP (single target, high)
  - Enables Party composition via Support (party slot)

### Units benefitting most from Himmel

Himmel provides Basic stats to multiple targets `low`, Direct healing to multiple targets `low`, Shield to multiple targets `high`, Max HP (Mythic+) to multiple targets `average`, and HP loss modifier (Supreme+) to all units `low`.

- Zandrok (2.9 / 5)
- Frieren (2.6 / 5)

### Units that can act as a replacement for Himmel

**Best overall replacement**

- Thador (61% `Healing` `Crowd Control`)
- Hepler (55% `Buffs on allies` `Healing`)
- Solise (50% `Healing`)

**Buffs on allies**

- Hepler (84% `Shield` `Max HP`)
- Hugin (70% `Shield`)
- Saida (52% `Shield`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Twins (100% `Direct healing` `Healing`)

**Similar Skills**

- Frieren (53% `aoe-damage` `backline-assassin` `backline-inhibit` `self-repositioner`)
- Evie (45% `backline-assassin` `backline-inhibit` `self-repositioner`)
- Athalia (33% `backline-assassin` `self-repositioner`)

**Damage**

- Frieren (61% `True damage`)
- Faramor (58% `True damage` `Physical`)
- Aneva (54% `True damage` `Physical`)

**Crowd Control**

- Sylphira (100% `Knock down`)
- Baelran (100% `Knock down`)
- Estrilda (100% `Knock down`)

### Summary for Himmel

#### Himmel Provides

- Named ally on team (Mythic+) — Allies
- Boss encounter (Supreme+) — Allies

#### Damage types dealt by Himmel

- Physical — All units, Multiple targets, Single target
- Max HP-based damage — All units — `low`
- True damage — All units — `high`

#### Buffs provided by Himmel

- Basic stats — Multiple targets — `low`
- Direct healing — Multiple targets — `low`
- Shield — Multiple targets — `high`
- Max HP (Mythic+) — Multiple targets — `average`
- HP loss modifier (Supreme+) — All units — `low`

#### Crowd Control provided by Himmel

- Unaffected — Self — On skill
- Cleanse (Mythic+) — Multiple targets — On skill
- Knock down — Multiple targets — `average`

## Hodgkin

### Hodgkin's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Cannon Fire (ultimate)
- **Movement**: moving (avg attack range 3.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `enemy-debuffer` `energy-inhibitor` `summoner`
- **Damage types**: Physical `high`, Max HP-based damage `average`

#### Play overview

[[Hodgkin]] phases **physically immune** with sustained regeneration, then fires cannons for **AoE damage** while ATK climbs during intangibility. Arc strikes **steal enemy Energy**, and defeated minions **explode for AoE** while draining more Energy from nearby foes. Cannon hits also **shave Phys DEF** on targets, softening them for follow-up physical damage from allies. Summoned bodies give him **extra detonation points** across the field when they fall in clusters. During intangible phase his ATK climbs higher, making cannon windows the main damage spike. He shines when enemies bunch for cannon fire and minion pops chain together. **Magic damage** or teams that kill minions before they explode blunt his energy drain and DEF shred loop.

#### Counter proposal

Damage type decides this matchup, because [[Hodgkin]] is physically immune for stretches of the fight and regenerates through them. Do not dump physical burst into the ethereal window — answer with **magic** lasting coverage like [[Shemira]] or [[Frieren]], and blunt his regeneration with [[filter:heal-inhibitor]] like [[Gwyneth]] or [[Satrana]]. Cancel Cannon Fire with [[Lily May]] once he is interruptible. Kill or scatter his summoned minions before they detonate so the energy-drain chain never snowballs.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `low`, ATK `low`, Phys DEF `low`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `average`

##### Ultimate

fire cannons dealing AoE damage to enemies

##### Skill 1

intangible phase grants physical immunity with sustained HP regeneration

##### Skill 2

arc damage stealing enemy energy

##### Legendary+

ATK grows higher during intangible phase

##### Mythic+

summon minions; on defeat, they deal AoE damage and reduce enemy energy

##### Supreme+

cannon hits reduce target Phys DEF

### Units improving Hodgkin

Look for units providing: `ATK` `Energy`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Contess**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)

### Units benefitting most from Hodgkin

- Indris (2.5 / 5)
- Eryndor (2.2 / 5)
- Florabelle (1.7 / 5)

### Units that can act as a replacement for Hodgkin

**Similar Skills**

- Florabelle (50% `aoe-damage` `summoner`)
- Cassadee (48% `aoe-damage` `enemy-debuffer`)
- Bonnie (41% `aoe-damage` `enemy-debuffer`)

**Damage**

- Himmel (100% `Physical` `Max HP-based damage`)
- Brutus (100% `Physical` `Max HP-based damage`)
- Ludovic (75% `Max HP-based damage`)

**Debuffs on enemies**

- Dunlingr (85% `Energy` `Vitality`)
- Silvina (72% `Energy` `Vitality`)
- Aneva (63% `Vitality` `Phys DEF`)

### Summary for Hodgkin

#### Hodgkin Provides

- Summoning (Mythic+) — Single target
- Stacking (Supreme+) — Single target

#### Damage types dealt by Hodgkin

- Physical — Arc, Area
- Max HP-based damage — Area — `average`

#### Debuffs provided by Hodgkin

- Energy — Arc — `low`
- Energy (Mythic+) — Single target — `high`
- Phys DEF (Supreme+) — Single target — `low`
- Vitality (Supreme+ 2) — Area — `high`

## Hugin

### Hugin's behavior

`AFK Stages [S+]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [A]`

- **Signature skill**: Mechanized Bond (Skill 2)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `ally-shielder` `energy-provider` `high-initial-energy` `static-tile-buffer` `temporary-stat-buffer`
- **Self placement**: stays anchored to battle-prep tile; returns after displacement
- **Ally composition**: put one ally 1 tile behind him (ATK bonus; buff ends if they leave the sigil)
- **Damage types**: Physical `low`

#### Play overview

[[Hugin]] shields the **weakest ally** with large barriers, then boosts the **highest cumulative damage dealer's ATK and Haste** on ultimate. The ally directly behind gains **ATK**, and recovers Energy whenever he shields anyone on the field. Shielded allies also **reduce damage taken**, and his ultimate adds shields to weak targets alongside the buff. He is a **strong buffer for a rear carry** positioned behind him on the board. Value drops when the **rear partner dies** or when no ally clearly leads damage dealt. He adds **little personal damage** if buff targets are misaligned or the top dealer changes mid-fight.

#### Counter proposal

[[Hugin]]'s ultimate comes early on a fast first cast, so the buff reaches their top damage dealer almost at once. The matchup hinges on whether that **buffed carry** snowballs, not on killing [[Hugin]] through shields. **Shove the ally parked behind him off its tile** with [[Eironn]] so the mid-fight buff drops, or delete/inhibit the partner and top dealer with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]] before the buff locks in. Race your own carry with [[filter:energy-provider]] like [[Thador]] or [[Rowan]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, first cast speed `fast`, buffs `average`
- **Non-ultimate**: speed `fast`, buffs `average`

##### Ultimate

boost ATK and Haste of the ally with highest cumulative damage

##### Skill 1

large shield granted to weakest ally

##### Skill 2

boost ATK of ally directly behind; that ally recovers energy when caster shields

##### Legendary+

battle haste increase

##### Mythic+

ultimate also grants shields to weakest allies

##### Supreme+

shielded allies reduce their damage taken

### Units improving Hugin

Look for units providing: `Haste` `Energy`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rowan**.

- **Daimon**
  - ATK (single target, high)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Dunlingr**
  - Haste (single target, low) `signature fuel`
  - ATK (single target, low)
  - ATK SPD via Haste (single target, low) `signature fuel`
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Hugin

Hugin provides ATK to single targets `average`, Energy to single targets `low` — conditional (frequent), Haste to single targets `high`, Shield to multiple targets `high`, and Damage taken (Supreme+) to single targets `average`.

**36** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight
- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner

These are the **4** strongest pairings: 

- Bryon (3.2 / 5)
- Cryonaia (2.9 / 5)
- Marcille (2.7 / 5)
- Silven (2.6 / 5)

### Units that can act as a replacement for Hugin

**Buffs on allies**

- Himmel (100% `Shield`)
- Hepler (90% `Shield`)
- Saida (80% `Shield`)

**Similar Skills**

- Twins (51% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Thador (50% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Lyca (50% `energy-provider` `high-initial-energy` `temporary-stat-buffer`)

### Summary for Hugin

#### Buffs provided by Hugin

- ATK — Single target — `average`
- Energy — Single target — `low` — conditional (frequent)
- Haste — Single target — `high`
- Shield — Multiple targets — `high`
- Damage taken (Supreme+) — Single target — `average`

#### Crowd Control provided by Hugin

- Unaffected (Mythic+) — Multiple targets — Conditional

## Igor

### Igor's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Funereal Ring (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `aoe-damage` `cheat-death` `heal-inhibitor` `life-drain` `self-repositioner` `untargetable`
- **Damage types**: Physical `high`

#### Play overview

[[Igor]] places **battle-start markers** and leaps to them for **AoE explosions**, with an extra marker from his opening ultimate cast. Fatal blows trigger a **dodge leap** with HP recovery, and Life Drain rises after the first dodge proc. High HP ratio **widens explosion range**, while healthy explosions reduce target healing, letting him kite through danger while staying aggressive. His ultimate hits **all enemies** once markers are spent in sequence. He excels as a **mobile opener** that survives focus fire through repositioning. **Immobilize or marker denial** before he leaps leaves him exposed with modest sustained output.

#### Counter proposal

The fight follows [[Igor]]'s leaps between his battle-start tombstones, so single-target assassins keep missing, and his untargetable fatal-blow dodge refills HP. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]], cancel Funereal Ring with [[Lily May]] on the opening beat, and cut his sustain with [[filter:heal-inhibitor]] like [[Satrana]] or [[Gwyneth]]. Clear tombstones between leaps so his dodge has nowhere safe to land.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `high`

##### Ultimate

deal damage to all enemies

##### Skill 1

leap to an active marker, dealing area damage, then deactivate it

##### Skill 2

dodge fatal blows by leaping to markers with HP recovery

##### Legendary+

life drain elevated after first fatal blow dodge trigger

##### Mythic+

extend leap-explosion range when HP ratio is high

##### Supreme+

battle-start ultimate summons an extra marker

### Units improving Igor

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Daimon**
  - ATK (single target, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)

### Units benefitting most from Igor

- Niru (2.7 / 5)
- Vala (2.0 / 5)
- Eryndor (1.3 / 5)

### Units that can act as a replacement for Igor

**Similar Skills**

- Dionel (66% `aoe-damage` `heal-inhibitor` `self-repositioner` `untargetable`)
- Tasi (51% `aoe-damage` `cheat-death` `self-repositioner`)
- Zorya (41% `cheat-death` `life-drain`)

**Damage**

- Kulu (100% `Physical`)
- Valka (100% `Physical`)
- Nara (100% `Physical`)

**Debuffs on enemies**

- Nazrik (100% `Healing`)
- Sherlock Holmes (100% `Healing`)

### Summary for Igor

#### Igor Provides

- Cheat death — Self

#### Damage types dealt by Igor

- Physical — All units, Area

#### Debuffs provided by Igor

- Healing (Mythic+) — Single target — `average`

#### Crowd Control provided by Igor

- Steadfast — Self — Conditional
- Untargetable — Self — On skill

## Indris

### Indris's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Spellbane Shot (ultimate)
- **Movement**: stationary (no finite attack range); walk speed fast
- **Behavior tags**: `enemy-debuffer` `interrupt`
- **Damage types**: Physical `low`, Max HP-based damage `low`, True damage `average`

#### Play overview

[[Indris]] opens **exposed weakness** windows with penetrating normal attacks that add **true damage** on marked foes. She pushes back close enemies, immobilizes the nearest, then fires a **silencing arrow** that blocks stat gains and permanently cuts DEF. ATK and **attack speed spike** whenever weakness bonuses trigger during the fight. Immobilize also grants a **no-cooldown weakness window** for rapid follow-up on chained targets. She dismantles **buff-reliant carries** over sustained engagements where DEF shred compounds. **Silence-immune or ungrouped targets** deny her DEF shred and speed ramp before she snowballs. Penetrating attacks prioritize multiple foes, but isolated single targets take less bonus from her weakness triggers.

#### Counter proposal

[[Indris]] needs her allies' debuffs on the target to open exposure, so the window to stop her is before the silencing Spellbane Shot permanently cuts DEF. Pressure **[[Indris]] and the debuff partners** that feed exposure — those stacks come from their side, not yours. Delete or inhibit her before Spellbane Shot lands with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]], and cancel that silence ultimate with [[Lily May]]. Once DEF shred sticks, race a sped-up carry with [[filter:energy-provider]] like [[Thador]] or [[Rowan]] before her weakness windows chain.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

fire silencing arrow, preventing stat gains and permanently reducing target DEF

##### Skill 1

three-hit penetrating normal attack; extra true damage on exposed

##### Skill 2

push back all close enemies then immobilize nearest

##### Legendary+

ATK grows while an enemy has exposed weakness

##### Mythic+

ATK speed burst each time exposed weakness bonus triggers

##### Supreme+

immobilize opens a window with no-cooldown weakness trigger

### Units improving Indris

Look for units providing: `ATK` `ATK SPD / Haste`  
Common buffers are **Hugin**, **Smokey & Meerky**, **Twins**, or **Rolan**.

Indris also requires units **putting multiple debuffs** on enemies

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
  - Enables Multiple debuffs on target via 4 debuff types
- **Sherlock Holmes**
  - Enables Multiple debuffs on target via 8 debuff types
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD (all units, average) `signature fuel`
  - Enables Multiple debuffs on target via 4 debuff types
- **Evie**
  - ATK (single target, high)
  - Enables Multiple debuffs on target via 4 debuff types
- **Aneva**
  - Enables Multiple debuffs on target via 6 debuff types
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enables Multiple debuffs on target via 3 debuff types

### Units benefitting most from Indris

- Alsa (1.9 / 5)
- Carolina (1.8 / 5)
- Nerion (1.8 / 5)

### Units that can act as a replacement for Indris

**Best overall replacement**

- Faramor (55% `Damage`)
- Thane (50% `Damage`)

**Similar Skills**

- Carolina (50% `enemy-debuffer`)
- Salazer (40% `interrupt`)
- Shadewing (33% `enemy-debuffer`)

**Damage**

- Himmel (100% `Physical` `True damage`)
- Aneva (100% `Physical` `True damage`)
- Faramor (100% `Physical` `True damage`)

**Debuffs on enemies**

- Thador (100% `Magic DEF` `Phys DEF`)
- Velara (100% `Magic DEF` `Phys DEF`)
- Shadewing (100% `Magic DEF` `Phys DEF`)

**Crowd Control**

- Evie (82% `Silence` `Bind`)

### Summary for Indris

#### Damage types dealt by Indris

- Physical — Multiple targets, Single target
- Max HP-based damage — Single target — `low`
- True damage — Single target — `average`

#### Debuffs provided by Indris

- Magic DEF — Single target — `low`
- Phys DEF — Single target — `average`

#### Crowd Control provided by Indris

- Bind — Single target — `high`
- Knock back — Area — `low`
- Silence — Single target — `high`

## Isabella

### Isabella's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [C]`

- **Signature skill**: Grimoire Pact (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `heal-inhibitor` `temporary-stat-buffer`
- **Ally composition**: frontmost ally becomes companion (stat stacks and ult buffs)
- **Damage types**: Magic `low`

#### Play overview

[[Isabella]] bonds the **frontmost ally as companion**, buffing them heavily whenever she casts ultimate on that partner. She heals the companion while **damaging adjacent foes**, and makes them **Unaffected after control** when they take a disabling hit. Companion damage taken **cuts attacker ATK**, and large buffs add **extra debuff stacks** on enemies during ultimate. Battle assistance stat growth rewards long support play beside a durable frontliner. She needs a **tanky front partner** to justify the bond and survive her setup phase. If the companion **dies early**, her healing and buff package collapses quickly. Her ultimate also debuffs an enemy hero on cast when buff stacks are large enough to add soft control.

#### Counter proposal

[[Isabella]] is only worth what the durable frontliner beside her is worth, and she stalls if that partner falls early. The fight is a race to **break the bond to that frontliner** before spell notes stack and Hexward's Unaffected window kicks in — do not bank on lasting CC once it fires. Delete the companion with high-damage melee like [[Himmel]] or [[Shakir]], pressure [[Isabella]] with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]], and race your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] before her slow ultimate package matures.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`

##### Ultimate

select frontmost ally as companion, granting them powerful buffs on ultimate cast

##### Skill 1

heal companion and deal damage to adjacent foes

##### Skill 2

make companion unaffected after control; reduce attacker ATK when companion takes damage

##### Legendary+

battle assistance stat increase

##### Mythic+

debuff an enemy hero when casting ultimate

##### Supreme+

large enough buff grants extra debuff stack

### Units improving Isabella

Look for units providing: `ATK` `ATK SPD / Haste` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD (all units, average) `signature fuel`
  - Haste (single target, low) `signature fuel`

### Units benefitting most from Isabella

Isabella provides ATK to single targets `low` — conditional (frequent), ATK SPD to single targets `low`, Direct healing to single targets `high`, Haste to single targets `low`, Magic DEF to single targets `low`, Phys DEF to single targets `low`, and Vitality to single targets `low`.

**7** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Lily May (5.0 / 5)
- Marcille (5.0 / 5)
- Silven (5.0 / 5)
- Perseus (4.1 / 5)

### Units that can act as a replacement for Isabella

**Best overall replacement**

- Fay (75% `Healing` `Buffs on allies`)
- Mikola (72% `Healing` `Buffs on allies`)
- Tephesia (59% `Healing`)

**Buffs on allies**

- Twins (99% `ATK` `Haste` `Magic DEF` `Physical DEF` `Vitality`)
- Mikola (99% `ATK` `Haste` `Magic DEF` `Physical DEF` `Vitality`)
- Fay (99% `ATK` `ATK SPD` `Magic DEF` `Physical DEF` `Vitality`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Koko (90% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Niru (61% `ally-healer` `heal-inhibitor` `temporary-stat-buffer`)
- Twins (60% `ally-buffer` `ally-healer` `temporary-stat-buffer`)

**Debuffs on enemies**

- Bonnie (96% `ATK` `Haste`)
- Eryndor (88% `ATK`)
- Lumont (75% `ATK`)

### Summary for Isabella

#### Damage types dealt by Isabella

- Magic — Area

#### Buffs provided by Isabella

- ATK — Single target — `low` — conditional (frequent)
- ATK SPD — Single target — `low`
- Direct healing — Single target — `high`
- Haste — Single target — `low`
- Magic DEF — Single target — `low`
- Phys DEF — Single target — `low`
- Vitality — Single target — `low`

#### Debuffs provided by Isabella

- ATK — Single target — `high`
- ATK SPD (Mythic+) — Single target — `low`
- Haste (Mythic+) — Single target — `low`
- Magic DEF (Mythic+) — Single target — `low`
- Phys DEF (Mythic+) — Single target — `low`
- Vitality (Mythic+) — Single target — `low`

#### Crowd Control provided by Isabella

- Unaffected — Single target — Conditional

## Kafra

### Kafra's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Gale Thrust (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `assassin` `enemy-debuffer` `mark-target` `non-ult-utility` `self-repositioner`
- **Damage types**: Physical `high`

#### Play overview

[[Kafra]] marks an enemy, then **charges out-of-range targets** to stun them on approach for a reliable pick. Marks **shave Phys DEF**, and defeating a marked foe grants **self buffs** that keep his momentum going through the fight. His ultimate knocks back and reapplies the mark, while he **interrupts heals** on anyone treating the marked target. First battle charge greatly **boosts damage** for an opening assassination window against backliners. He excels at **hunting marked targets** in melee-heavy teams that can follow his picks. **Immune or heavily shielded marks** waste his charge, and spread lines deny follow-up kills on secondary targets. In melee-oriented teams with frequent picks, his mark-and-charge loop sustains pressure and can match support healing when marked foes die near grouped allies.

#### Counter proposal

The first mark-and-charge decides fights with [[Kafra]], since it hits hardest and every later pick is weaker, and he **jumps healers** treating the mark while Unaffected. He relocates too often for a clean assassin pin, and **mark kills heal allies** nearby. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]], soft-inhibit marked prey with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]], and keep healers from feeding his chase loop.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

knock back an enemy and apply mark

##### Skill 1

charge out-of-range marked enemy, stunning them

##### Skill 2

mark reduces enemy Phys DEF; defeating marked enemy grants self buffs

##### Legendary+

battle ATK increase

##### Mythic+

interrupt enemies healing the marked target

##### Supreme+

first battle charge greatly boosts damage

### Units improving Kafra

Look for units providing: `ATK` `Shield`  
Common buffers are **Tephesia**, **Twins**, **Parisa**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Kafra

Kafra provides Healing over time in an area `average`.

- Florabelle (2.0 / 5)
- Harak (2.0 / 5)
- Gwyneth (2.0 / 5)

### Units that can act as a replacement for Kafra

**Best overall replacement**

- Hepler (50% `Healing` `Damage` `Crowd Control`)

**Healing**

- Solise (100% `Healing over time` `Healing`)
- Evie (100% `Healing over time` `Healing`)
- Hepler (100% `Healing over time` `Healing`)

**Similar Skills**

- Sinbad (51% `assassin` `enemy-debuffer` `mark-target`)
- Silven (33% `mark-target` `non-ult-utility`)
- Athalia (33% `non-ult-utility` `self-repositioner`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Eironn (97% `Haste`)
- Lorsan (97% `Haste`)
- Bonnie (81% `Haste`)

**Crowd Control**

- Aliceth (100% `Stun` `Knock back`)
- Nerion (100% `Stun` `Knock back`)
- Perseus (100% `Stun` `Knock back`)

### Summary for Kafra

#### Kafra Provides

- Marked target (focus fire) — Single target

#### Damage types dealt by Kafra

- Physical — Single target

#### Buffs provided by Kafra

- Healing over time — Area — `average`

#### Debuffs provided by Kafra

- Marked target (focus fire) — Single target — `average`
- Phys DEF — Single target — `low`
- Haste (Mythic+) — Single target — `average`

#### Crowd Control provided by Kafra

- Unaffected (Mythic+) — Self — On skill
- Knock back — Single target — `low`
- Stun — Single target — `average`

## Karma

### Karma's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Unfettered Carnage (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `dot-specialist` `high-initial-energy` `hp-scaling` `non-ult-utility`
- **Damage types**: Physical `high`, DoT `average`, Max HP-based damage `low`

#### Play overview

[[Karma]] is a melee frontliner who **converts healing into permanent max HP growth**, then layers Phys DEF, Magic DEF, and Resilience once stacks cap. His toxic pool ticks **DoT on enemies** while healing him, and his potion skill sustains him through a **knock-down axe flurry**. The ultimate slams for a **stun**, then explodes for area damage that **scales with healing received** since the last cast and tops him up per enemy hero hit. At higher exclusive ranks he becomes **Steadfast** and adds max-HP-based damage on axe strikes, while potions cut damage taken. He snowballs in **long fights with steady healers**, but struggles when burst deletes him before stacks build or when healing is scarce. Short skirmishes leave his growth and healing-scaled explosion underfed.

#### Counter proposal

[[Karma]] is a melee frontliner that wins long fights and loses short ones. He is **soft early**: he must walk in and drink a potion before his damage reduction starts, so delete him in the first seconds with melee burst like [[Himmel]] or [[Shakir]] before stacks build. Once he is grown, cut the loop with [[filter:heal-inhibitor]] like [[Frieren]] / [[Gwyneth]] (or [[Satrana]] / [[Igor]]), and pressure the healers he leans on; [[Dunlingr]]'s Curelock only helps if they run a dedicated healer. Max-HP cuts such as [[Senea]] shrink his pool, and true damage skips his high DEF. Steadfast (higher exclusive ranks) only blocks displacement, so stuns and charms still land.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

stun a nearby enemy, then explode for healing-scaled area damage and self heal

##### Skill 1

leave a DoT pool that also heals self, while dealing nearby physical damage

##### Skill 2

potion heals over time, then frontal axe flurry with knock down

##### Legendary+

gain Vitality for the battle

##### Mythic+

convert healing into stacked max HP; at max stacks gain DEF and Resilience

##### Supreme+

take reduced damage while under own potions

### Units improving Karma

Look for units providing: `Max HP` `Resilience` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Rowan**, **Rolan**, or **Solise**.

- **Mikola**
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Sonja**
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
  - ATK (multiple targets, average)
- **Daimon**
  - ATK (single target, high)
- **Lucca**
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - ATK (multiple targets, low)

### Units benefitting most from Karma

- Carolina (2.1 / 5)
- Alsa (2.0 / 5)
- Nerion (2.0 / 5)

### Units that can act as a replacement for Karma

**Similar Skills**

- Lamentis (42% `aoe-damage` `high-initial-energy` `hp-scaling`)
- Daimon (36% `hp-scaling` `non-ult-utility`)
- Eryndor (34% `aoe-damage` `high-initial-energy`)

**Damage**

- Aneva (100% `Physical` `DoT`)
- Gwyneth (100% `Physical` `DoT`)
- Thador (100% `Physical` `DoT`)

**Crowd Control**

- Callan (100% `Knock down` `Stun`)
- Estrilda (100% `Knock down` `Stun`)
- Zorya (100% `Knock down` `Stun`)

### Summary for Karma

#### Karma Provides

- Stacked resource — Area
- Stacking (Mythic+) — Self

#### Damage types dealt by Karma

- Physical — Arc, Area, Single target
- DoT — Area
- Max HP-based damage — Single target — `low`

#### Crowd Control provided by Karma

- Steadfast (EX+10) — Self — Permanent
- Knock down — Arc — `average`
- Stun — Single target — `average`

## Kazim

### Kazim's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Soaring Falcon (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `battle-start-burst` `high-initial-energy` `invincibility` `mark-target` `mass-cc` `non-ult-utility` `temporary-stat-buffer`
- **Damage types**: Physical `high`, Max HP-based damage `average`, True damage `average`

#### Play overview

[[Kazim]] opens **invincible in Soaring**, diving at airborne enemies to **mark prey** and stunning them after he lands. His ultimate chains **arc knock-ups** into sustained volleys that scale with attack speed. Marked prey takes **bonus normal-attack damage** and periodic max-HP true damage with knock-up. Allies in his zone gain **Haste stacks from prey marks**, which he can absorb doubled after his aerial phase. He shines when **enemies can be kept airborne or marked** for follow-up focus. Fights with **grounded, spread, or knock-up-immune targets** deny his mark loop and aerial payoff.

#### Counter proposal

[[Kazim]] opens **invincible and untargetable in Soaring** for about 10s — do not dump burst into that window. He marks airborne prey, then lands into stun volleys and team Haste from marks; after Soaring ends, punish with mid-fight [[Gwyneth]] or lasting [[Shemira]] coverage — not opener assassins into the air. Blunt knock-up with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Shakir]] or [[Sylphira]] during his volley windows.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, debuffs `average`, damage `average`
- **Ultimate**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

Passive: extend knock up and fire tracking shots; Active: arc AoE knock up, then sustained volleys scaling with ATK SPD

##### Skill 1

Passive: battle-start Soaring (invincible); dives at airborne enemies to mark prey; stuns marked prey after landing

##### Skill 2

Passive: zone ally haste stacks on prey marks; self absorbs doubled haste after aerial phase; Active: line AoE knock up

##### Legendary+

battle ATK SPD increase

##### Mythic+

normal attacks bonus damage on marked prey; periodic max HP-based true damage with knock up

##### Supreme+

knock up stationary rearmost enemy after aerial start; ATK SPD and Energy on prey marks or defeats

### Units improving Kazim

Look for units providing: `ATK` `ATK SPD / Haste` `Energy`  
Common buffers are **Ravion**, **Tephesia**, **Rowan**, or **Parisa**.

Kazim also requires units **providing knock up**

- **Marene**
  - Enables Knock up from allies via Knock up + all enemies (all units)
- **Zandrok**
  - ATK SPD via Haste (area, low, conditional (frequent)) `signature fuel`
  - Enables Knock up from allies via Knock up + early battle (area)
- **Estrilda**
  - Enables Knock up from allies via Knock up + wide area (area)
- **Florabelle**
  - Enables Knock up from allies via Knock up + wide area (area)
- **Lucy**
  - Enables Knock up from allies via Knock up + wide area (area)
- **Nerion**
  - Enables Knock up from allies via Knock up + wide area (area)

### Units benefitting most from Kazim

Kazim provides Haste to all units `average`.

**5** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Vala (3.0 / 5)
- Cassadee (2.7 / 5)
- Twins (2.7 / 5)
- Ravion (2.6 / 5)

### Units that can act as a replacement for Kazim

**Buffs on allies**

- Twins (100% `Haste`)
- Tephesia (100% `Haste`)
- Shakir (100% `Haste`)

**Similar Skills**

- Estrilda (65% `ally-buffer` `aoe-damage` `battle-start-burst` `invincibility` `mass-cc`)
- Walker (60% `aoe-damage` `battle-start-burst` `mark-target` `mass-cc` `non-ult-utility`)
- Parisa (53% `ally-buffer` `aoe-damage` `mark-target` `temporary-stat-buffer`)

**Damage**

- Valka (100% `Physical` `True damage`)
- Nara (100% `Physical` `True damage`)
- Aneva (96% `Physical` `True damage`)

**Debuffs on enemies**

- Aliceth (100% `Marked target (focus fire)`)
- Vala (100% `Marked target (focus fire)`)
- Kafra (100% `Marked target (focus fire)`)

**Crowd Control**

- Zandrok (100% `Stun` `Knock up`)
- Estrilda (100% `Stun` `Knock up`)
- Scarlita (100% `Stun` `Knock up`)

### Summary for Kazim

#### Kazim Provides

- Invincibility — Self
- Stacking — Multiple targets
- Stacking — Single target

#### Damage types dealt by Kazim

- Physical — Arc, Area, Single target
- Max HP-based damage — Single target — `average`
- True damage — Single target — `average`

#### Buffs provided by Kazim

- Haste — All units — `average`

#### Debuffs provided by Kazim

- Marked target (focus fire) — Single target — `average`

#### Crowd Control provided by Kazim

- Knock up — Arc — `low`
- Knock up — Area — `low`
- Stun — Single target — `average`
- Knock up (EX+10) — Single target — `low`

## Koko

### Koko's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [A]`

- **Signature skill**: Full Energy (ultimate)
- **Movement**: mostly stationary (avg attack range 4.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `temporary-stat-buffer`
- **Damage types**: Physical `average`

#### Play overview

[[Koko]] feeds allies or herself to **recover HP and raise stats**, then inspires everyone with **damage reduction and buffs** on ultimate. Her strike skill deals heavy damage with debuffs, and fed allies gain a **temporary Vitality boost** after each meal. Ultimate also grants her an **extra shield**, and battle Haste keeps casts flowing. She blends **healing, buffing, and soft offense** in one slot. Healing is **modest compared to top supports**. Fights that **burst her before ultimate** see little team-wide value. She needs fight length for her ultimate to matter.

#### Counter proposal

[[Koko]] is mainly a slow-ultimate timing question, with her feast sustaining the weakest ally until it lands. Burst her **before Full Energy** lands — once the damage-reduction window is up, attrition favours her line and recorded damage pays back as true damage. Delete early with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]], blunt the ultimate with [[Lily May]], or race a sped-up carry with [[filter:energy-provider]] like [[Thador]] or [[Rowan]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

inspire all allies with damage reduction and stat buffs

##### Skill 1

feed an ally or herself, recovering HP and increasing stats

##### Skill 2

deal high damage and apply debuffs to enemy

##### Legendary+

battle haste increase

##### Mythic+

gain extra shield when casting ultimate

##### Supreme+

ally fed by heal gains temporary vitality boost

### Units improving Koko

Look for units providing: `Haste` `Shield` `Resilience` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Koko

Koko provides ATK to all units `low`, Damage taken to all units `high`, Direct healing to single targets `high`, Lifedrain to all units `average`, Shield (Mythic+) to all units `low`, and Vitality (Supreme+) to single targets `high`.

**6** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Marcille (2.9 / 5)
- Silven (2.9 / 5)
- Lily May (2.8 / 5)
- Orion (2.6 / 5)

### Units that can act as a replacement for Koko

**Best overall replacement**

- Rolan (74% `Healing` `Crowd Control` `Similar Skills`)
- Mikola (73% `Healing` `Similar Skills`)
- Twins (63% `Healing` `Similar Skills`)

**Buffs on allies**

- Mikola (58% `Vitality` `ATK`)
- Twins (50% `Vitality` `Shield` `ATK`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Isabella (90% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Twins (72% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Mikola (72% `ally-buffer` `temporary-stat-buffer`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Debuffs on enemies**

- Mehira (100% `Damage taken`)
- Kulu (100% `Damage taken`)
- Thane (100% `Damage taken`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aurora (100% `Stun`)
- Orion (100% `Stun`)

### Summary for Koko

#### Koko Provides

- Dispel debuffs (EX+10) — All units

#### Damage types dealt by Koko

- Physical — Area, Single target

#### Buffs provided by Koko

- ATK — All units — `low`
- Damage taken — All units — `high`
- Direct healing — Single target — `high`
- Lifedrain — All units — `average`
- Shield (Mythic+) — All units — `low`
- Vitality (Supreme+) — Single target — `high`

#### Debuffs provided by Koko

- Damage taken — Single target — `low`

#### Crowd Control provided by Koko

- Stun — Area — `average`

## Kordan

### Kordan's behavior

`AFK Stages [A]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [A]`

- **Signature skill**: Dominance Ring (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-buffer` `high-initial-energy` `hp-scaling` `self-repositioner` `temporary-stat-buffer`
- **Damage types**: Physical `high`, Lost HP-based damage `high`

#### Play overview

[[Kordan]] drops a **hunting zone** that cuts damage taken and outside healing while allies inside gain **ATK and Life Drain**. His slash grants a **proportional self-shield**, and knockdown strikes add direct pressure on isolated targets. First takedown inside the circle **permanently enhances skills**, and further kills **reposition the zone** to chase new prey across the field. He wants **melee allies** fighting inside his ring for the full buff package. His circle denies outside healing to enemies beyond the ring when the zone stays active. **Enemies that never enter the zone** or burst that ends before enhancements trigger waste his setup entirely. Ranged foes outside the circle avoid his damage reduction and healing denial. He needs committed melee allies inside the ring for the full payoff.

#### Counter proposal

[[Kordan]]'s ring is a positioning check, and he only becomes dangerous once his first kill inside it enhances his skills. Keep your line out of the ring or end him before **Rage Unleashed** enhancements — outside healers cannot top up allies parked in the zone. Blunt his fast first ultimate with [[Lily May]], delete early with high-damage melee like [[Himmel]] or [[Perseus]], and once he starts leaping use lasting wide ultimates like [[Shemira]] or [[Gwyneth]] rather than chasing each reposition.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, first cast speed `fast`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

hunting zone reduces damage taken and outside healing; allies inside gain ATK and life drain

##### Skill 1

powerful slash with proportional self-shield

##### Skill 2

knock down an enemy, dealing damage

##### Legendary+

battle ATK increase

##### Mythic+

first assist or defeat inside hunting circle permanently enhances skills

##### Supreme+

assist or defeat inside zone repositions caster and circle to new target

### Units improving Kordan

Look for units providing: `ATK` `Shield` `DEF Penetration` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Parisa**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Sonja**
  - ATK (multiple targets, average)
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Kordan

Kordan provides ATK in an area `high`, Damage dealt in an area `average`, Lifedrain in an area `high`, and DEF Penetration (Supreme+) in an area `high`.

**64** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Pang (5.0 / 5)
- Lenya (4.6 / 5)
- Orion (4.3 / 5)
- Perseus (4.3 / 5)

### Units that can act as a replacement for Kordan

**Similar Skills**

- Lyca (60% `ally-buffer` `high-initial-energy` `temporary-stat-buffer`)
- Laios (42% `ally-buffer` `high-initial-energy` `temporary-stat-buffer`)
- Zandrok (41% `hp-scaling` `temporary-stat-buffer`)

**Damage**

- Faramor (100% `Lost HP-based damage` `Physical`)
- Athalia (100% `Physical` `Lost HP-based damage`)

**Crowd Control**

- Indris (79% `Bind` `Knock back`)
- Eironn (62% `Bind`)
- Carolina (62% `Bind`)

### Summary for Kordan

#### Damage types dealt by Kordan

- Physical — Area, Single target
- Lost HP-based damage — Single target — `high`

#### Buffs provided by Kordan

- ATK — Area — `high`
- Damage dealt — Area — `average`
- Lifedrain — Area — `high`
- DEF Penetration (Supreme+) — Area — `high`

#### Crowd Control provided by Kordan

- Bind — Single target — `high`
- Knock back — Area — `low`
- Knock down — Single target — `low`
- Knock up (Mythic+) — Single target — `low`

## Korin

### Korin's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Demonseal Spear (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `ally-shielder`
- **Damage types**: Physical `low`, Max HP-based damage `low`, True damage `average`

#### Play overview

[[Korin]] jumps to an ally, **shielding them** while dealing **true damage** to nearby enemies on landing. His ultimate sweeps adjacent foes with **immobilize and knockback**, disrupting packed frontlines. Distant targets eat guaranteed crits on his strike skill for reliable burst. Accumulated team ultimates trigger a **true damage buff** that spikes his follow-up hits. He also **reduces incoming ranged damage** for safer positioning in the back half. He is a flexible **front-to-back protector** with burst true damage. Value falls when **no ally needs a jump shield** or enemies stay outside sweep range. Team ultimate accumulation turns his jump-and-sweep combo into reliable burst against large HP targets when allies cast often.

#### Counter proposal

[[Korin]] works as a protector first, so the shielded ally he jumps to is as important a target as he is. Team ultimate volume later enchants his spear with max-HP true damage, so long ult-spam fights favour him. Keep fronts from clustering into his ultimate sweep, and pressure him or the shielded ally before that buff stacks — [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]], or lasting wide ultimates like [[Gwyneth]] or [[Shemira]], work better than chasing every jump.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

arc sweep immobilize and knock back adjacent enemies

##### Skill 1

jump to an ally, granting them a shield and dealing true damage to nearby enemies

##### Skill 2

guaranteed critical strike on distant targets

##### Legendary+

battle haste increase

##### Mythic+

accumulated team ultimates trigger true damage buff

##### Supreme+

reduce incoming ranged damage taken

### Units improving Korin

Look for units providing: `ATK SPD / Haste` `Max HP` `Shield`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Ravion**
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Korin

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Korin

**Similar Skills**

- Callan (50% `ally-shielder`)
- Ulmus (40% `ally-shielder`)
- Lucca (40% `ally-shielder`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)

**Crowd Control**

- Eironn (96% `Bind`)
- Evie (72% `Bind`)
- Carolina (72% `Bind`)

### Summary for Korin

#### Damage types dealt by Korin

- Physical — Area
- Max HP-based damage — Single target — `low`
- True damage — Single target — `average`

#### Crowd Control provided by Korin

- Bind — Area — `average`
- Knock back — Area — `low`

## Kruger

### Kruger's behavior

`AFK Stages [C]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [C]`

- **Signature skill**: Devastating Axe (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `enemy-debuffer` `life-drain`
- **Damage types**: Physical `high`

#### Play overview

[[Kruger]] shreds **Phys DEF** on single-target hits, then slashes to knock down foes and cut DEF further on ultimate. Low-DEF enemies take **Vulnerable** with increased physical damage and Life Drain on follow-up strikes. Isolated positioning grants a **battle-start shield** and extra drain for safer opening trades. Killing vulnerable foes **permanently stacks ATK** across the fight. He softens targets for **physical damage dealers** better than anyone in his niche. **Magic-heavy teams** gain little from his DEF shred, and **spread lines** deny his vulnerable execute chain. His battle Ranged DEF increase helps him survive at distance while stacking vulnerable kills for permanent ATK.

#### Counter proposal

[[Kruger]] mostly matters as a physical-damage enabler, so judge the matchup by how many physical hitters share his team. Isolated placement also gives him a **battle-start shield with control immunity** — do not open with soft CC into that window. Deny his shred payoff with **magic** lasting coverage like [[Shemira]] or amp'd [[Frieren]], cut the drain with [[filter:heal-inhibitor]] like [[Gwyneth]] or [[Satrana]], and **spread** so Vital Strike never chains.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

slash to knock down an enemy and reduce their Phys DEF

##### Skill 1

deal damage to a single enemy, reducing their Phys DEF

##### Skill 2

strike enemies with low Phys DEF, inflicting Vulnerable, increasing physical damage taken with life drain

##### Legendary+

battle ranged DEF increase

##### Mythic+

isolated positioning grants battle-start shield and life drain

##### Supreme+

permanent ATK boost stacks on vulnerable enemy kills

### Units improving Kruger

Look for units providing: `ATK` `Shield` `Physical DEF`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Contess**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Phys DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)

### Units benefitting most from Kruger

**26** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Eryndor (3.7 / 5)
- Bryon (3.5 / 5)
- Arden (3.5 / 5)
- Cryonaia (2.9 / 5)

### Units that can act as a replacement for Kruger

**Similar Skills**

- Carolina (60% `enemy-debuffer`)
- Shadewing (40% `enemy-debuffer`)
- Seth (40% `life-drain`)

**Damage**

- Gwyneth (100% `Physical`)
- Kazim (63% `Physical`)

**Crowd Control**

- Frieren (100% `Knock down`)
- Himmel (100% `Knock down`)
- Aneva (100% `Knock down`)

### Summary for Kruger

#### Kruger Provides

- Stacking — Single target

#### Damage types dealt by Kruger

- Physical — Area, Single target

#### Debuffs provided by Kruger

- Damage taken — Area — `high`
- Phys DEF — Single target — `low`
- Vulnerable — Area — `low`

#### Crowd Control provided by Kruger

- Immune (Mythic+) — Self — Conditional
- Knock down — Single target — `low`

## Kulu

### Kulu's behavior

`AFK Stages [A+]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S+]`

- **Signature skill**: Demolition Zone (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `battlefield-modification` `self-repositioner`
- **Damage types**: Physical `high`, Max HP-based damage `low`

#### Play overview

[[Kulu]] opens by **blocking enemy lanes with debris**, then uses skills that **splash to both sides**—allies take reduced friendly-fire damage, but tight formations still suffer. Her ultimate bombards the enemy half with random strikes. Defeated foes can leave **explosive traps**, and her ATK climbs as she damages enemies. She shines when **enemies cluster on their side** and movement paths are contested. **Low raw multipliers** and a modest damage-taken debuff make her a weak pure DPS pick. **Single-target races** or splash-intolerant teams underperform badly.

#### Counter proposal

Beyond her opening debris, [[Kulu]] is **Invincible** on her teleport cast and **Unaffected** during her ultimate channel, so neither burst nor control lands in those windows, and she relocates too much for a single-target pin. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]], and blunt debris knock-back and teleport knock-ups with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Callan]] or [[Sylphira]] on the opening debris beat.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `slow`, first cast speed `fast`, damage `low`
- **Ultimate**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

Passive: all skills deal friendly fire damage; Active: relentlessly bombard enemy side

##### Skill 1

battle-start bomb enemy border tiles, creating movement-blocking debris; Active: knock up an enemy

##### Skill 2

devour frontmost enemies and deliver them to enemy side, triggering bouncing explosions

##### Legendary+

battle ATK stacks from dealing damage to enemies

##### Mythic+

enemies gain explosive debuff; defeated become detonation traps

##### Supreme+

ATK speed and Ranged DEF scale with enemy count on own half

### Units improving Kulu

Look for units providing: `ATK` `ATK SPD / Haste` `DEF Penetration`  
Common buffers are **Ravion**, **Tephesia**, **Smokey & Meerky**, or **Parisa**.

- **Daimon**
  - ATK (single target, high)
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD (all units, average) `signature fuel`
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)
- **Taichi & Agumon**
  - ATK (area, average)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)

### Units benefitting most from Kulu

- Eryndor (2.4 / 5)
- Bryon (2.0 / 5)
- Arden (2.0 / 5)

### Units that can act as a replacement for Kulu

**Similar Skills**

- Marilee (50% `self-repositioner`)
- Alsa (50% `battlefield-modification` `self-repositioner`)
- Soren (40% `self-repositioner`)

**Damage**

- Igor (100% `Physical`)
- Kazim (96% `Physical`)
- Kruger (96% `Physical`)

**Debuffs on enemies**

- Aneva (100% `Movement speed`)
- Zorya (91% `Movement speed`)
- Galahad (76% `Movement speed`)

**Crowd Control**

- Kordan (100% `Knock back` `Knock up`)
- Nerion (100% `Knock back` `Knock up`)
- Scarlita (100% `Knock back` `Knock up`)

### Summary for Kulu

#### Kulu Provides

- Invincibility — Self
- Enhanced form (EX+15) — Single target

#### Damage types dealt by Kulu

- Physical — All units, Area, Single target
- Max HP-based damage — Area — `low`

#### Debuffs provided by Kulu

- Movement speed — Area — `average`
- Damage taken (Mythic+) — All units — `low`

#### Crowd Control provided by Kulu

- Unaffected — Self — On ultimate
- Knock back — Single target — `low`
- Knock up — Single target — `low`

## Laios

### Laios's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Dungeon Gourmet (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `high-initial-energy` `summoner` `temporary-stat-buffer`
- **Damage types**: Physical `low`

#### Play overview

[[Laios]] summons a **self-regenerating armor construct** on ultimate and confuses enemies in a frontal area to open space. Defeated foes drop **ingredients** that buff allies, with battle-start analysis raising drop rates on early kills. Each ingredient also **permanently grows max HP** over the fight for scaling durability. He blends **summon pressure, debuff, and stacking buffs** in one tank slot. He peaks when **enemies die often** inside his ingredient loop. **Slow fights with few defeats** never stack HP or buffs, and burst that kills the construct early removes his frontline.

#### Counter proposal

[[Laios]] is a soak-and-stall frontliner: his Living Armor absorbs focus while his frontal confuse is the only disruption. In hero PVP, monster ingredients rarely fuel him — the real threat is the **armor construct** and frontal confuse. Big hits drain the armor's Energy faster; collapse it with lasting wide ultimates like [[Shemira]] or [[Gwyneth]], then finish [[Laios]] before he re-summons — the refresh also grants the armor brief control immunity. Keep key casters out of the frontal confuse cone rather than banking on soft control through the armor.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `slow`, heal `average`, buffs `average`
- **Ultimate**: speed `fast`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`

##### Ultimate

summon armor construct that self-regenerates after defeat

##### Skill 1

confuse enemies in frontal area

##### Skill 2

collect ingredients from defeated enemies to grant ally buffs

##### Legendary+

battle ATK increase

##### Mythic+

battle-start analysis makes enemies drop more ingredients on defeat

##### Supreme+

max HP permanently grows with each ingredient collected

### Units improving Laios

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `Energy`  
Common buffers are **Rowan**, **Tephesia**, **Ravion**, or **Rolan**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Sonja**
  - ATK (multiple targets, average)
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)

### Units benefitting most from Laios

Laios provides ATK in an area `low` — conditional (rare), Direct healing in an area `high`, Haste in an area `low` — conditional (rare), Healing over time in an area `low` — conditional (rare), Magic DEF in an area `low` — conditional (rare), and Phys DEF in an area `low` — conditional (rare).

**16** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Florabelle (3.8 / 5)
- Harak (3.8 / 5)
- Gwyneth (3.7 / 5)
- Eryndor (3.2 / 5)

### Units that can act as a replacement for Laios

**Best overall replacement**

- Hepler (57% `Crowd Control` `Healing`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Peggy (66% `ally-buffer` `ally-healer` `high-initial-energy` `summoner`)
- Koko (60% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Damian (57% `ally-buffer` `ally-healer` `summoner` `temporary-stat-buffer`)

**Debuffs on enemies**

- Thador (100% `Magic DEF` `Phys DEF`)
- Shadewing (100% `Magic DEF` `Phys DEF`)
- Evie (50% `Magic DEF`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aurora (100% `Stun`)
- Callan (100% `Stun`)

### Summary for Laios

#### Laios Provides

- Summoning — Single target
- Stacking (EX+10) — Single target

#### Buffs provided by Laios

- ATK — Area — `low` — conditional (rare)
- Direct healing — Area — `high`
- Haste — Area — `low` — conditional (rare)
- Healing over time — Area — `low` — conditional (rare)
- Magic DEF — Area — `low` — conditional (rare)
- Phys DEF — Area — `low` — conditional (rare)

#### Debuffs provided by Laios

- Magic DEF — Area — `high`
- Phys DEF — Area — `high`

#### Crowd Control provided by Laios

- Immune — Owned summons — Conditional
- Stun — Area — `average`

## Lamentis

### Lamentis's behavior

`AFK Stages [B]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [B]`

- **Signature skill**: Omnisight (Mythic+)
- **Movement**: moving (avg attack range 0.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `high-initial-energy` `hp-scaling` `mass-cc` `summoner`
- **Damage types**: Magic `high`, Max HP-based damage `average`, True damage `average`

#### Play overview

[[Lamentis]] fights through **apostle summons** that inherit his stats, attack his target, and feed a **Growth stack loop** that eventually unlocks Six Eyes for free apostle waves and stronger Starcrusher hits. His ultimate **stuns front targets** and deals heavy **AoE magic damage** while shaving max HP on controlled foes. Apostles extend his reach but **die easily** and need uninterrupted uptime to reach full ramp; stuns on apostles stall Growth gains. He struggles when **no targets are available** to attack or when burst kills him before Six Eyes activates. The kit peaks in **long fights with summon support** that buys time for apostle stacking and merge healing.

#### Counter proposal

The window to stop [[Lamentis]] is before his apostles' Growth stacks unlock Six Eyes; after that, free apostle waves keep refilling his front. Kill apostles and cut their uptime so Growth never maxes — once Six Eyes opens, free apostles and true-damage Starcrushers snowball. Blunt the opening ultimate with [[Lily May]], and clear waves with lasting wide ultimates like [[Shemira]] or [[Gwyneth]]. Cut merge healing with [[filter:heal-inhibitor]] like [[Frieren]] or [[Satrana]], and delete [[Lamentis]] early with [[filter:true-dmg-backline-assassin]] like [[Athalia]], or use [[Himmel]]'s backline pressure, before the loop stabilizes. If enemy buffers pad the apostles, pressure those **providers** too.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `fast`, heal `average`, buffs `average`, damage `average`
- **Ultimate**: speed `slow`, first cast speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

apostles stun front enemies, then AoE magic damage and max HP reduction on stunned foes; gain ATK SPD

##### Skill 1

every third normal attack deals bonus max-HP-scaling magic damage

##### Skill 2

sacrifice max HP to create apostles that inherit stats and copy enhanced normals; merge heals caster

##### Legendary+

ATK SPD for self and apostles scales with apostle count on field

##### Mythic+

apostle attacks stack Growth on merge; max stacks unlock Six Eyes, free apostles, and enhanced true damage

##### Supreme+

caster receives a portion of ally buffs applied to apostles

### Units improving Lamentis

Look for units providing: `ATK SPD / Haste` `Healing` `Energy`  
Common buffers are **Ravion**, **Tephesia**, **Smokey & Meerky**, or **Rowan**.

- **Peggy**
  - Healing over time (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Hepler**
  - Healing over time (multiple targets, high)
  - Protection via Invincibility (single target, once)
- **Daimon**
  - Lifedrain (single target, low)
  - ATK (single target, high)
- **Dunlingr**
  - ATK SPD (all units, average) `signature fuel`
  - Lifedrain (all units, average)
  - ATK (single target, low)

### Units benefitting most from Lamentis

- Bonnie (4.3 / 5)

### Units that can act as a replacement for Lamentis

**Similar Skills**

- Valen (60% `aoe-damage` `high-initial-energy` `mass-cc`)
- Natsu (50% `aoe-damage` `high-initial-energy` `mass-cc`)
- Aneva (44% `aoe-damage` `high-initial-energy` `mass-cc` `summoner`)

**Damage**

- Frieren (68% `Magic` `True damage`)
- Cyran (64% `Magic` `True damage`)
- Himmel (63% `True damage` `Max HP-based damage`)

**Debuffs on enemies**

- Senea (100% `Max HP`)
- Aneva (100% `Max HP`)
- Eryndor (100% `Max HP`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aurora (100% `Stun`)
- Koko (100% `Stun`)

### Summary for Lamentis

#### Lamentis Provides

- Summoning — Self
- Stacking (Mythic+) — Single target

#### Damage types dealt by Lamentis

- Magic — All units, Single target
- Max HP-based damage — Single target — `low`
- True damage — Single target — `average`

#### Debuffs provided by Lamentis

- Max HP — Multiple targets — `low`

#### Crowd Control provided by Lamentis

- Stun — Multiple targets — `average`

## Lenya

### Lenya's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Wild Duel (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `backline-assassin` `backline-inhibit` `counterattack` `self-repositioner`
- **Damage types**: Physical `average`

#### Play overview

[[Lenya]] dodges normal attacks, then **counter-kicks** surrounding foes for AoE damage when pressured. Crits trigger a **power kick with stun**, and her ultimate isolates the **top attacker in a duel**. During the duel she gains **stat boosts and enhanced kicks**, while non-duel opponents deal **reduced damage** to her. Battle Haste keeps her rotation quick through repeated counters. She shuts down **high-damage carries** locked in the duel. **Duel-immune targets** or teams that focus her outside the duel waste her isolation payoff.

#### Counter proposal

The window to act against [[Lenya]] is before her ultimate fires and pulls your top damage dealer into a duel. Once the duel locks she snowballs with **stat boosts and enhanced kicks**, and she relocates too often for a clean assassin pin. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]], **spread damage** across your line so her top-attacker select is unclear, and **race** with a sped-up carry ([[filter:energy-provider]] like [[Thador]] or [[Hugin]]). She also opens with a **large battle-start shield**, so chip it down before committing burst on her.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

isolate top attacker in one-on-one combat

##### Skill 1

dodge normal attacks, then counter with an AoE kick

##### Skill 2

crit triggers follow-up power kick with stun

##### Legendary+

battle haste increase

##### Mythic+

gain stat boost and enhanced kick ability during duel

##### Supreme+

reduce damage taken from non-duel opponents

### Units improving Lenya

Look for units providing: `ATK` `Haste` `Max HP` `Shield` `CRIT`  
Common buffers are **Shadewing**, **Tephesia**, **Kruger**, or **Rolan**.

- **Thador**
  - Crit (single target, low)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)

### Units benefitting most from Lenya

- Carolina (1.5 / 5)
- Alsa (1.5 / 5)
- Nerion (1.5 / 5)

### Units that can act as a replacement for Lenya

**Best overall replacement**

- Pang (79% `Damage` `Crowd Control`)
- Soren (78% `Damage` `Crowd Control` `Similar Skills`)
- Faramor (78% `Damage`)

**Similar Skills**

- Thane (51% `backline-inhibit` `counterattack` `self-repositioner`)
- Himmel (50% `backline-assassin` `backline-inhibit` `self-repositioner`)
- Soren (50% `counterattack` `self-repositioner`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Crowd Control**

- Aliceth (100% `Stun` `Knock back`)
- Nerion (100% `Stun` `Knock back`)
- Perseus (100% `Stun` `Knock back`)

### Summary for Lenya

#### Damage types dealt by Lenya

- Physical — Area, Single target

#### Crowd Control provided by Lenya

- Unaffected — Self — Once
- Knock back — Single target — `low`
- Stun — Single target — `average`

## Lily May

### Lily May's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Tempest Shot (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `cc-immunity` `energy-inhibitor` `invincibility` `non-ult-utility` `self-repositioner` `ultimate-cancel`
- **Damage types**: Magic `low`, True damage `low`

#### Play overview

[[Lily May]]'s opening defensive state can interrupt an eligible non-summoned enemy Ultimate and drain Energy, then she deals multi-hit damage during an **Invincible** window. Her growth increases ATK and adds max-HP damage, while temporary ally stat buffs accelerate that scaling. High-impact shells include **[[Lily May]]–[[Perseus]]–[[Ravion]]** with a tank and healer support, or **[[Alna]]–[[Lily May]]–[[Ravion]]** protection cores. Her interruption is most valuable when it catches the real eligible win condition; bosses and summons are exceptions. Pressure [[Lily May]] before growth completes, or use sustained coverage after her invincibility window instead of treating her as constantly repositioning.

#### Counter proposal

[[Lily May]]'s interrupt only costs you if it lands on your real win button, so send a battle-start cast such as [[Niru]] first to bait it. When several Ultimates are ready, account for her frontmost or backmost targeting behavior; [[Eironn]] can also bait [[Lily May]] and enable the Wilder bonus. Do not burst into her invincibility; pressure her between windows or use lasting coverage like [[Shemira]] or [[Frieren]] while her growth is incomplete. [[Alsa]] adds root pressure after displacement in the [[Lily May]]–[[Scarlita]] matchup.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

enter defensive state and interrupt the enemy's ultimate

##### Skill 1

deal multiple attacks while invincible

##### Skill 2

progressively grow stronger, each growth boosting ATK and enhancing attacks

##### Legendary+

battle penetration increase

##### Mythic+

ally buff triggers growth, expanding enhanced hit count

##### Supreme+

first ultimate interrupt drains extra energy from target

### Units improving Lily May

Look for units providing: `ATK` `DEF Penetration`  
Common buffers are **Solise**.

Lily May also requires units **buffing them**

- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD via Haste (single target, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Lily May
- **Fay**
  - ATK (arc, low)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Lily May
- **Mikola**
  - ATK (all units, high)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Lily May
- **Koko**
  - ATK (all units, low)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Lily May
- **Smokey & Meerky**
  - ATK (area, average)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 2 distinct temporary stat buffs to Lily May
- **Zandrok**
  - ATK SPD via Haste (area, low, conditional (frequent)) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Lily May (start of battle)

### Units benefitting most from Lily May

- Bonnie (1.6 / 5)
- Eryndor (1.4 / 5)
- Indris (1.2 / 5)

### Units that can act as a replacement for Lily May

**Similar Skills**

- Thane (33% `cc-immunity` `invincibility` `self-repositioner`)
- Kafra (32% `non-ult-utility` `self-repositioner`)
- Athalia (28% `non-ult-utility` `self-repositioner`)

**Damage**

- Senea (100% `Magic` `True damage`)
- Frieren (100% `Magic` `True damage`)
- Aster (100% `Magic` `True damage`)

**Debuffs on enemies**

- Saida (100% `Energy`)
- Dunlingr (50% `Energy`)

**Crowd Control**

- Saida (100% `Interrupt`)
- Reinier (100% `Interrupt`)
- Gerda (100% `Interrupt`)

### Summary for Lily May

#### Lily May Provides

- Invincibility — Self

#### Damage types dealt by Lily May

- Magic — Single target
- True damage — Single target — `low`

#### Debuffs provided by Lily May

- Energy — Single target — `high`

#### Crowd Control provided by Lily May

- Unaffected — Self — Conditional
- Interrupt — Single target — `low`

## Lorsan

### Lorsan's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Whispering Tempest (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `aoe-damage` `backline-inhibit` `temporary-stat-buffer`
- **Damage types**: Magic `low`, DoT `high`

#### Play overview

[[Lorsan]] links the **nearest and farthest enemy** at battle start, forcing shared damage and control across opposite ends of the line. He then summons a storm that **cuts Haste** and deals sustained damage to everyone within range. Breaking the chain **heals allies** and can reset for another cast within the same fight, rewarding repeated disruption. He shields the weakest ally with **dodge, Haste, and regeneration**, and at higher tiers they also gain Unaffected status during the protection window. ATK scales after the **first chain break**, so each successful unlink raises his damage ceiling. He mixes **control, healing, and AoE pressure** across a long engagement where the storm can tick for full duration. **Immune or unlinked targets** deny chain payoff entirely, and short fights end before storm damage ramps. Spread enemy lines unlock the full chain-and-storm payoff.

#### Counter proposal

[[Lorsan]]'s chain and storm are set at battle start, so the lever is which of your units stand nearest and farthest. Chain breaks **heal his team** and can reset, so long storms snowball. **Delete the ally he shields** early with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] (Unaffected blocks control, not damage), and blunt the storm with [[Lily May]]. End the fight before repeated chain resets refill their line.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

summon storm dealing sustained damage and reducing Haste to enemies within range

##### Skill 1

battle-start link nearest and farthest enemy heroes with a chain

##### Skill 2

protect weakest ally with dodge, haste, and sustained HP regeneration

##### Legendary+

ATK scales after damage-link chain breaks the first time

##### Mythic+

chain break heals allies; resets for multiple casts per battle

##### Supreme+

protected ally also gains unaffected status

### Units improving Lorsan

Look for units providing: `ATK`  
Common buffers are **Gunnar**, **Tephesia**, **Hugin**, or **Smokey & Meerky**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Lorsan

Lorsan provides Dodge chance to single targets `high`, Haste to single targets `average`, Healing over time to single targets `high`, and Direct healing (Mythic+) to all units `high`.

**29** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Alsa (3.7 / 5)
- Shadewing (3.6 / 5)
- Carolina (3.3 / 5)
- Nerion (3.1 / 5)

### Units that can act as a replacement for Lorsan

**Healing**

- Solise (100% `Direct healing` `Healing over time` `Healing`)
- Evie (100% `Direct healing` `Healing over time` `Healing`)
- Smokey & Meerky (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Tilaya (80% `aoe-damage` `temporary-stat-buffer`)
- Parisa (57% `aoe-damage` `temporary-stat-buffer`)
- Sonja (50% `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Aneva (100% `DoT`)
- Marene (100% `DoT` `Magic`)

**Debuffs on enemies**

- Alna (97% `Haste`)
- Bonnie (53% `Haste`)

**Crowd Control**

- Aurora (100% `Stun`)
- Scarlita (100% `Stun`)
- Estrilda (96% `Stun`)

### Summary for Lorsan

#### Damage types dealt by Lorsan

- DoT — Area

#### Buffs provided by Lorsan

- Dodge chance — Single target — `high`
- Haste — Single target — `average`
- Healing over time — Single target — `high`
- Direct healing (Mythic+) — All units — `high`

#### Debuffs provided by Lorsan

- Haste — Area — `average`
- Max HP (Supreme+ 2) — Single target — `low`

#### Crowd Control provided by Lorsan

- Unaffected (Supreme+) — Single target — On skill
- Stun (EX+10) — Multiple targets — `high`

## Lucca

### Lucca's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Quake Slam (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-shielder` `high-initial-energy` `interrupt`
- **Ally composition**: place allies on adjacent tiles behind at battle start (shields and ATK boost)
- **Damage types**: Physical `high`

#### Play overview

[[Lucca]] gains a shield, then **interrupts and disarms** an enemy while cleansing her own debuffs for brief **damage reduction**. Her ultimate slams a target to origin or **stuns adjacent tiles** when they cannot be returned. She stays Steadfast and stacks **shields for each ally behind** her in formation. Cleansing also **recovers HP**, and battle max HP grows over time for durability. She is a **durable disruptor** for packed frontlines that need control. **Disarm-immune foes** or enemies that never cluster for the slam see limited control value. Her cleanse skill also recovers HP when used, giving her a self-sustain loop between disruption casts on the frontline. Steadfast status protects her while stacking shields behind allies.

#### Counter proposal

The matchup with [[Lucca]] is about formation: she only controls fights that hand her a packed line to slam. The **fast Quake Slam** stuns clustered tiles or returns a target to origin, so packed lines feed that control. You **cannot displace** [[Lucca]] — cut through her stacked shields with true-damage melee like [[Himmel]] or [[Zorya]], and cancel the slam window with [[Lily May]]. Keep spacing so the adjacent stun and return slam waste themselves.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `low`

##### Ultimate

slam target to origin tile or slam adjacent area, stunning

##### Skill 1

gain shield, then interrupt and disarm an enemy

##### Skill 2

cleanse own debuffs and reduce damage taken briefly

##### Legendary+

battle max HP increase

##### Mythic+

remain steadfast; gain shield for each ally behind

##### Supreme+

recover HP when casting cleanse skill

### Units improving Lucca

Look for units providing: `Max HP` `Shield`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)

### Units benefitting most from Lucca

Lucca provides ATK (Mythic+) to multiple targets `low`, Magic DEF (Supreme+ 2) to single targets `low`, and Phys DEF (Supreme+ 2) to single targets `low`.

- Kazim (2.7 / 5)

### Units that can act as a replacement for Lucca

**Best overall replacement**

- Perseus (61% `Buffs on allies` `Damage`)

**Buffs on allies**

- Rowan (100% `Magic DEF` `Physical DEF` `ATK`)
- Mikola (100% `Magic DEF` `Physical DEF` `ATK`)
- Perseus (100% `Magic DEF` `Physical DEF` `ATK`)

**Similar Skills**

- Hepler (60% `ally-shielder` `high-initial-energy`)
- Valka (40% `ally-shielder` `high-initial-energy`)
- Pang (40% `ally-shielder` `high-initial-energy`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Crowd Control**

- Estrilda (81% `Stun` `Knock down` `Knock up`)
- Scarlita (63% `Stun` `Knock up` `Knock down`)
- Callan (61% `Stun` `Knock down`)

### Summary for Lucca

#### Damage types dealt by Lucca

- Physical — Area, Single target

#### Buffs provided by Lucca

- ATK (Mythic+) — Multiple targets — `low`
- Magic DEF (Supreme+ 2) — Single target — `low`
- Phys DEF (Supreme+ 2) — Single target — `low`

#### Crowd Control provided by Lucca

- Cleanse — Self — On skill
- Immune — Self — On skill
- Steadfast (Mythic+) — Self — Permanent
- Disarm — Single target — `average`
- Interrupt — Single target — `low`
- Knock down — Area — `low`
- Knock up — Area — `low`
- Stun — Area — `average`

## Lucius

### Lucius's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Divine Light Aegis (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `ally-healer` `ally-shielder` `aoe-damage` `enemy-debuffer`
- **Damage types**: Physical `low`

#### Play overview

[[Lucius]] knocks back melee foes for a **personal shield**, then heals an ally whenever he gains any shield. His ultimate grants **AoE shields** around a chosen tile for team protection. Frontal strikes deal damage while **cutting enemy ATK**, and battle Healing stat rises over time. Each cast **heals one extra ally** beyond the primary target. He mixes **shielding, healing, and soft debuff** in one tank slot. Output is **modest next to dedicated healers** when shield triggers are sparse.

#### Counter proposal

[[Lucius]] is a support-tank whose value is borrowed from the carry behind him. He rarely ends fights alone — the danger is the **extra sustain** keeping their carry alive through your burst window. Block their ally healing with [[Dunlingr]]'s Curelock or cut healing received with [[Gwyneth]], then delete that carry with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]]; otherwise **race** past his shields with a sped-up carry ([[filter:energy-provider]] like [[Thador]] or [[Hugin]]).

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

AoE shield granted to allies around selected tile

##### Skill 1

melee knock back, gaining a personal shield

##### Skill 2

heal an ally whenever gaining a shield

##### Legendary+

battle healing stat increase

##### Mythic+

frontal AoE deals damage and reduces enemy ATK

##### Supreme+

heal one extra ally per cast

### Units improving Lucius

Look for units providing: `Shield`  
Common buffers are **Tephesia**, **Contess**, **Twins**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Thador**
  - Shield (multiple targets, high)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Lucius

Lucius provides Direct healing to multiple targets `average` and Shield in an area `high`.

- Niru (2.3 / 5)
- Vala (1.8 / 5)
- Eryndor (1.4 / 5)

### Units that can act as a replacement for Lucius

**Best overall replacement**

- Gerda (91% `Buffs on allies` `Healing` `Damage` `Crowd Control`)
- Hepler (87% `Buffs on allies` `Damage` `Crowd Control` `Healing`)
- Lumont (79% `Crowd Control` `Damage` `Debuffs on enemies`)

**Buffs on allies**

- Gunnar (100% `Shield`)
- Himmel (100% `Shield`)
- Saida (100% `Shield`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Hepler (48% `ally-healer` `ally-shielder`)
- Cassadee (48% `aoe-damage` `enemy-debuffer`)
- Solise (40% `ally-healer` `ally-shielder`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Debuffs on enemies**

- Contess (100% `ATK`)
- Aster (100% `ATK`)
- Tephesia (100% `ATK`)

**Crowd Control**

- Aliceth (100% `Knock back` `Stun`)
- Nerion (100% `Knock back` `Stun`)
- Perseus (100% `Knock back` `Stun`)

### Summary for Lucius

#### Damage types dealt by Lucius

- Physical — Area, Single target

#### Buffs provided by Lucius

- Direct healing — Multiple targets — `average`
- Shield — Area — `high`

#### Debuffs provided by Lucius

- ATK (Mythic+) — Area — `low`

#### Crowd Control provided by Lucius

- Knock back — Single target — `low`
- Stun — Single target — `low`

## Lucy

### Lucy's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Star Dress: Aquarius Form (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-shielder` `backline-assassin` `backline-inhibit` `high-initial-energy` `mass-cc` `summoner` `temporary-stat-buffer`
- **Damage types**: Magic `high`

#### Play overview

[[Lucy]] stuns the **highest cumulative damage dealer**, then summons a companion whose ultimate triggers **AoE knock-up and stun** across the field. The companion **shields the weakest ally** with a large barrier while active on the board. Max Energy during companion uptime **boosts companion attack speed** for faster follow-up. Ultimate also drives **transformation swirls** for extra AoE between casts. Battle Haste keeps her rotation moving through control cycles. She blends **control and protection** around her summon. **Burst that kills her companion early** removes shields and stun follow-up. Reaching max Energy while the companion is active accelerates stun and shield cycles for the weakest ally under pressure.

#### Counter proposal

The window to act against [[Lucy]] is before her companion Aquarius is up and swirling. Burst that **kills the companion early** removes both the swirls and the barrier loop. Answer the knock-up with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]], and blunt [[Lucy]]'s early ultimate with [[Lily May]]. Once Aquarius is down, finish her with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]], or use mid-fight [[filter:backline-inhibit]] like [[Bonnie]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, damage `high`
- **Ultimate**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

summon companion; AoE knock up and stun

##### Skill 1

strike the highest cumulative damage dealer, stunning them

##### Skill 2

ultimate triggers transformation with AoE swirl attacks

##### Legendary+

battle haste increase

##### Mythic+

companion shields weakest ally with large barrier

##### Supreme+

reaching max energy while companion is active boosts companion ATK speed

### Units improving Lucy

Look for units providing: `ATK SPD / Haste`  
Common buffers are **Ravion**, **Tephesia**, **Parisa**, or **Twins**.

- **Peggy**
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Lucy

Lucy provides Shield (Mythic+) to single targets `high` and Ranged DEF (EX+10) to single targets `high`.

- Kazim (2.9 / 5)

### Units that can act as a replacement for Lucy

**Buffs on allies**

- Himmel (60% `Shield`)
- Saida (60% `Shield`)
- Sherlock Holmes (60% `Shield`)

**Similar Skills**

- Damian (44% `backline-assassin` `backline-inhibit` `summoner` `temporary-stat-buffer`)
- Peggy (40% `ally-shielder` `high-initial-energy` `summoner`)
- Ravion (40% `ally-shielder` `backline-assassin` `temporary-stat-buffer`)

**Damage**

- Saida (100% `Magic`)
- Sylphira (100% `Magic`)
- Marcille (100% `Magic`)

**Crowd Control**

- Zandrok (100% `Stun` `Knock up`)
- Estrilda (100% `Stun` `Knock up`)
- Scarlita (100% `Stun` `Knock up`)

### Summary for Lucy

#### Lucy Provides

- Summoning — Single target

#### Damage types dealt by Lucy

- Magic — Area, Single target

#### Buffs provided by Lucy

- Shield (Mythic+) — Single target — `high`
- Ranged DEF (EX+10) — Single target — `high`

#### Crowd Control provided by Lucy

- Unaffected — Self — On skill
- Knock up — Area — `low`
- Stun — Area — `average`
- Stun — Single target — `average`

## Ludovic

### Ludovic's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [A]`

- **Signature skill**: Eternal Serenity (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-healer` `aoe-healing` `hp-loss`
- **Damage types**: Magic `high`, HP loss `average`

#### Play overview

[[Ludovic]] anchors a **movable healing field** that restores HP for allies inside and damages or stuns **enemies who enter** the zone. He shifts the field to allies or **absorbs nearby enemy HP** to refill stored healing when the pool runs low. Damage skills targeting the top attacker add **HP-loss pressure** alongside the field's passive refill when foes lose HP. Stored healing **scales his battle Healing stat**, while periodic berries **explode for damage and ally heals** in range. Field healing restores when enemies lose HP, so sustained enemy damage keeps his pool topped. He excels in **long attrition fights** with steady enemy traffic through the field. Burst that skips the field or enemies that never step inside waste his heal-damage loop.

#### Counter proposal

[[Ludovic]] only wins if the fight drags on, so the matchup is decided by whether you can end it before his stored healing pool builds up. He is **Unaffected while generating his healing field**, so do not bank on interrupting that cast. **Lock ally healing** with [[Dunlingr]]'s Curelock or cut it with [[Gwyneth]], then pair [[filter:assassin-delete]] like [[Ravion]] or [[Evie]]; alternatively, **burst past the zone** before berries and HP-loss on your top attacker snowball. Comps that never stand in the field waste his heal-damage loop.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, heal `average`
- **Non-ultimate**: speed `average`, heal `average`, damage `high`

##### Ultimate

move healing field to designated tile, restoring HP for allies within range

##### Skill 1

Passive: field healing restored when enemies lose HP; Active: deal damage and HP-loss to top attacker

##### Skill 2

move field to selected ally's position, absorbing nearby enemy HP to restore field healing

##### Legendary+

battle healing stat scales with field total healing stored

##### Mythic+

field periodically produces berries that explode, damaging enemies and healing allies within range

##### Supreme+

enemies entering field take damage and are stunned

### Units improving Ludovic

- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Ludovic

Ludovic provides Direct healing to multiple targets `average` and Healing over time to single targets `high`.

- Bonnie (3.3 / 5)
- Niru (2.7 / 5)
- Vala (2.0 / 5)

### Units that can act as a replacement for Ludovic

**Best overall replacement**

- Rolan (60% `Healing` `Crowd Control`)
- Contess (51% `Healing` `Crowd Control`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Solise (60% `ally-healer` `aoe-healing`)
- Smokey & Meerky (60% `ally-healer` `aoe-healing`)
- Hewynn (60% `ally-healer` `aoe-healing`)

**Damage**

- Lamentis (70% `Magic` `Max HP-based damage`)
- Himmel (62% `Max HP-based damage`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Ludovic

#### Damage types dealt by Ludovic

- Magic — All units, Single target
- DoT — Single target
- HP loss — Single target — `average`

#### Buffs provided by Ludovic

- Direct healing — Multiple targets — `average`
- Healing over time — Single target — `high`

#### Crowd Control provided by Ludovic

- Unaffected — Self — On skill
- Stun (Supreme+) — Single target — `average`

## Lumont

### Lumont's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Lumont's Charge (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `enemy-debuffer` `non-ult-utility` `taunt` `temporary-stat-buffer`
- **Damage types**: Physical `high`

#### Play overview

[[Lumont]] charges in a line, **knocking enemies back** toward a chosen tile while building **large shields that grow per adjacent foe**. His stomp adds AoE damage, and **battle Haste scales with nearby enemy count** so he swings faster the more bodies crowd him. Sustained damage taken triggers **multi-ring slams** that slash ATK from surrounding enemies, while shielded moments **regenerate HP each second** to stretch his frontline time. He excels as a **tank that thickens with crowd pressure**, punishing swarms that sit on him and feed his Haste loop. Against **sparse lines or burst that breaks shields fast**, his regen, counter-slam scaling, and Haste buildup never fully ramp.

#### Counter proposal

In PVP, [[Lumont]] is a frontline anchor whose shield and Haste ramp depends on how tightly your own line stands next to him. He is **Unaffected while charging**, so do not bank on interrupting that cast. Crowded fronts feed his entire kit; sparse lines leave the shields and Haste flat. Blunt the knock-back with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]], and break shields with lasting wide ultimates like [[Shemira]] or [[Frieren]]. Avoid swarming him so Totem Ward never fully ramps.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

charge in line, dealing damage and knocking enemies back toward selected tile

##### Skill 1

large shield growing per adjacent enemy

##### Skill 2

stomp dealing AoE damage

##### Legendary+

battle haste grows with nearby enemy count

##### Mythic+

sustained damage taken triggers multi-ring slam with ATK reduction

##### Supreme+

regenerate HP each second while shielded

### Units improving Lumont

Look for units providing: `Haste` `Shield`  
Common buffers are **Tephesia**, **Twins**, **Rolan**, or **Lorsan**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`

### Units benefitting most from Lumont

Lumont provides Phys DEF to multiple targets `low`.

- Kazim (2.3 / 5)
- Eryndor (2.3 / 5)
- Alsa (1.7 / 5)

### Units that can act as a replacement for Lumont

**Best overall replacement**

- Lucca (55% `Buffs on allies` `Damage`)
- Hepler (54% `Crowd Control` `Damage`)
- Perseus (52% `Buffs on allies` `Damage`)

**Buffs on allies**

- Rowan (100% `Physical DEF`)
- Mikola (100% `Physical DEF`)
- Niru (100% `Physical DEF`)

**Similar Skills**

- Thador (40% `enemy-debuffer` `temporary-stat-buffer`)
- Daimon (34% `non-ult-utility` `temporary-stat-buffer`)
- Bonnie (28% `enemy-debuffer` `non-ult-utility`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Bonnie (100% `ATK`)
- Isabella (67% `ATK`)
- Eryndor (66% `ATK`)

**Crowd Control**

- Hepler (100% `Taunt` `Stun`)

### Summary for Lumont

#### Damage types dealt by Lumont

- Physical — Area

#### Buffs provided by Lumont

- Phys DEF — Multiple targets — `low`

#### Debuffs provided by Lumont

- ATK (Mythic+) — Area — `average`

#### Crowd Control provided by Lumont

- Unaffected — Self — On skill
- Knock back — Area — `low`
- Stun — Area — `low`
- Taunt — Area — `average`
- Knock up (Mythic+) — Area — `low`

## Lyca

### Lyca's behavior

`AFK Stages [C]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Comet Archery (ultimate)
- **Movement**: stationary (avg attack range 11.0 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `energy-provider` `high-initial-energy` `temporary-stat-buffer`
- **Damage types**: Physical `average`

#### Play overview

[[Lyca]] opens by **buffing all allies' attack speed** and fueling the first cast with bonus Energy for quick tempo. Her line shot lets nearby allies **summon meteors on normal attacks**, stacking area pressure alongside her ultimate volleys. AoE meteor rain also **shaves enemy Phys DEF**, and passive meteors assist throughout the fight while battle Haste keeps her rotation moving. Ultimate hits **deepen the DEF shred**, letting dealers exploit softened targets over time. She shines when **allies stay within ultimate range** and attack often enough to proc meteors on every cycle. Spread formations or **allies outside her line** waste her attack-speed package and meteor summons.

#### Counter proposal

In PVP, [[Lyca]] matters for the tempo lead she hands a physical carry in the opening seconds, so the first blessing cycle is the window to contest. The fight snowballs once meteors and shred are online — end her package early. **Delete [[Lyca]]** before the first blessing cycle with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]], or inhibit her buffed carry with [[filter:backline-inhibit]] like [[Bonnie]]. **Race** your own carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] so her tempo buff never decides the pace.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `average`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

fire line shot; allies within range summon meteors with normal attacks

##### Skill 1

buff all allies ATK speed; grant energy on the first cast

##### Skill 2

AoE meteor rain reduces enemy Phys DEF

##### Legendary+

battle ATK speed increase

##### Mythic+

summon meteors to assist in battle

##### Supreme+

ultimate hit reduces target Phys DEF

### Units improving Lyca

Look for units providing: `ATK SPD / Haste` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Dunlingr**
  - ATK SPD (all units, average) `signature fuel`
  - ATK (single target, low)
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Lyca

Lyca provides ATK SPD to all units `average` and Energy to all units `average`.

**14** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight
- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner
- **Energy at battle start** (or right after) accelerates early Ultimate access for slow-ultimate units

These are the **4** strongest pairings: 

- Zorya (3.9 / 5)
- Rhys (3.0 / 5)
- Valen (2.9 / 5)
- Lenya (2.8 / 5)

### Units that can act as a replacement for Lyca

**Best overall replacement**

- Thador (58% `Damage` `Debuffs on enemies` `Buffs on allies` `Energy provider`)
- Ravion (50% `Debuffs on enemies` `Buffs on allies`)

**Buffs on allies**

- Ravion (94% `Energy`)
- Thador (87% `Energy`)
- Rowan (72% `Energy`)

**Similar Skills**

- Kordan (60% `ally-buffer` `high-initial-energy` `temporary-stat-buffer`)
- Twins (50% `ally-buffer` `energy-provider` `temporary-stat-buffer`)
- Hugin (50% `energy-provider` `high-initial-energy` `temporary-stat-buffer`)

**Damage**

- Himmel (100% `Physical`)
- Thador (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Aneva (100% `Phys DEF`)
- Thador (100% `Phys DEF`)
- Velara (100% `Phys DEF`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Lyca

#### Damage types dealt by Lyca

- Physical — All units, Area, Single target

#### Buffs provided by Lyca

- ATK SPD — All units — `average`
- Energy — All units — `average`

#### Debuffs provided by Lyca

- Phys DEF — All units — `low`
- Phys DEF (Supreme+) — Single target — `average`

#### Crowd Control provided by Lyca

- Stun (EX+10) — Single target — `average`

## Marcille

### Marcille's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Silver-White Wings that Streak Across the Skies (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-healer` `aoe-damage` `battle-start-burst` `high-damage-ult` `revive`
- **Ally composition**: place ally 1 tile in front at battle prep (revive target)
- **Damage types**: Magic `high`

#### Play overview

[[Marcille]] must **channel every skill**, trading instant casts for heavy payoff once each completes without interruption. Her ultimate **continuously summons companions** while active, and channeled AoE blasts and blinds **heal allies** mid-fight when channels land cleanly. Channeling the ultimate also **raises battle haste**, and she can **revive one fallen ally** after a completed cast. She needs **protection and time** so channels finish before control cancels them. Fights that **interrupt her setup** leave much of her heal and summon value unrealized.

#### Counter proposal

[[Marcille]] wins long fights through uninterrupted casts, so her first completed channel is the moment to contest. Break chants with control CC and use [[Lily May]] on her ultimate wind-up before summons and revive land; she is not unaffected mid-channel. **Delete her early** with [[filter:assassin-delete]] like [[Himmel]] or [[Athalia]] before the first channels resolve, and pair [[Pandora]] with [[Lily May]] if a catcher absorbs the first cancel. Once companions are flooding, lasting [[Shemira]] coverage still pressures the stationary caster.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `low`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, damage `high`

##### Ultimate

Passive: all skills require channeling to cast; Active: continuously summon companions to attack enemies

##### Skill 1

AoE explosion after channeling completes

##### Skill 2

AoE blind and ally heal after channeling

##### Legendary+

battle haste increase with extra bonus while channeling ultimate

##### Mythic+

revive a fallen ally after channeling completes

##### Supreme+

recover extra energy while buffed by allies

### Units improving Marcille

Look for units providing: `ATK SPD / Haste` `Energy`  
Common buffers are **Shadewing**, **Kordan**, **Kruger**, or **Solise**.

Marcille also requires units **buffing them**

- **Isabella**
  - ATK SPD (single target, low) `signature fuel`
  - Haste (single target, low) `signature fuel`
  - ATK (single target, low, conditional (frequent))
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Marcille
  - Enemy defense via Magic DEF debuff (single target, low)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Marcille
  - Enemy defense via Magic DEF debuff (all units, high)
- **Fay**
  - ATK SPD (arc, low) `signature fuel`
  - ATK (arc, low)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Marcille
  - Enemy defense via Magic DEF debuff (single target, low)
- **Mikola**
  - ATK (all units, high)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Marcille
- **Evie**
  - ATK (single target, high)
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Marcille
  - Enemy defense via Magic DEF debuff (all units, high)
- **Gunnar**
  - ATK SPD (single target, low) `signature fuel`
  - ATK (single target, high)
  - Enables Temporary ally stat buffs via Grants 2 distinct temporary stat buffs to Marcille
  - Protection via Invincibility (single target, recurring)

### Units benefitting most from Marcille

Marcille provides Direct healing to single targets `low`.

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Marcille

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Natsu (41% `aoe-damage` `high-damage-ult`)
- Atalanta (40% `aoe-damage` `battle-start-burst`)
- Eryndor (34% `aoe-damage` `high-damage-ult`)

**Damage**

- Saida (100% `Magic`)
- Natsu (86% `Magic`)
- Galahad (85% `Magic`)

**Crowd Control**

- Pandora (100% `Blind`)
- Hepler (100% `Blind`)
- Sherlock Holmes (100% `Blind`)

### Summary for Marcille

#### Marcille Provides

- Revive ally (Mythic+) — Single target
- Stacking (Supreme+) — Self

#### Damage types dealt by Marcille

- Magic — Area
- DoT — All units

#### Buffs provided by Marcille

- Direct healing — Single target — `low`

#### Crowd Control provided by Marcille

- Unaffected (Supreme+) — Self — Conditional
- Blind — Area — `average`

## Marene

### Marene's behavior

`AFK Stages [S+]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [S+]`

- **Signature skill**: Storm's Wrath (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `aoe-damage` `dot-specialist` `execute` `heal-inhibitor` `high-damage-ult` `high-initial-energy` `invincibility` `mass-cc`
- **Damage types**: Magic `average`, DoT `high`, Max HP-based damage `low`, True damage `high`

#### Play overview

[[Marene]] is a backline storm caster built around **Haste**. She amplifies Haste buffs from allies and keeps the bonus after they expire, so she wants **Haste-granting partners**. Enough ally Haste puts her into a **steadfast** state with heavy damage reduction. Her ultimate is invincible and keeps every enemy knocked up while lightning deals **true damage** many times per second. After enough strikes, a **permanent thunderstorm** covers the field with true damage, knock ups, and an execute on low-HP enemies. Her skill hits also stack Vitality reduction. She is weak when **no ally feeds her Haste** and when she is focused before her ultimate fires.

#### Counter proposal

In PVP, [[Marene]] casts an **invincible** global storm about five seconds in that keeps your whole team knocked up under true damage, and ally-fed **Haste** lets her skills keep shredding even when her ultimate is blocked, so [[Dunlingr]] or [[Lily May]] alone only slow her. Her later **thunderstorm** executes low-HP units unless they are Steadfast or Unaffected: field [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Perseus]] or [[Sylphira]] for the repeated knock ups. The proven answer is **Silence after the storm** from [[Orion]] or [[Contess]], because a silenced Marene deals little damage. Keep that silencer alive through the opener with [[Rolan]]'s max HP and [[Hepler]]'s protection, since her true damage skips shields. Time the Silence between [[Alna]]'s control-immunity cycles when Alna guards her.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `average`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

invincible global storm: HP-based damage, repeated knock up, Ranged DEF reduction, and rapid true damage strikes

##### Skill 1

Passive: amplifies and keeps ally Haste buffs. Active: channel AoE gusts on enemies from front to back

##### Skill 2

two AoE blade zones on the nearest and farthest enemies, dealing repeated magic damage

##### Legendary+

ATK increase, stacking further with each strike activation

##### Mythic+

ally Haste grants steadfast and damage reduction; strikes build a permanent true damage DoT field with knock up

##### Supreme+

skill hits add true damage, a brief stun, and stacking Vitality reduction

### Units improving Marene

Look for units providing: `ATK` `Haste` `Max HP`  
Common buffers are **Tephesia**, **Ravion**, **Rolan**, or **Gunnar**.

- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Daimon**
  - ATK (single target, high)
- **Hepler**
  - Max HP (single target, average)
  - Protection via Invincibility (single target, once)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Dunlingr**
  - ATK (single target, low)
  - Haste (single target, low) `signature fuel`
  - ATK SPD via Haste (single target, low) `signature fuel`

### Units benefitting most from Marene

- Kazim (5.0 / 5)
- Shadewing (3.3 / 5)

### Units that can act as a replacement for Marene

**Similar Skills**

- Natsu (60% `aoe-damage` `high-damage-ult` `high-initial-energy` `mass-cc`)
- Senea (53% `aoe-damage` `high-damage-ult` `high-initial-energy` `invincibility`)
- Aster (48% `aoe-damage` `dot-specialist` `invincibility` `mass-cc`)

**Damage**

- Frieren (100% `DoT` `True damage` `Magic`)
- Gwyneth (72% `DoT`)
- Voracia (67% `DoT` `Magic`)

### Summary for Marene

#### Marene Provides

- Invincibility — Self
- Form or stance active (Mythic+) — Self
- Instant defeat (EX+15) — All units

#### Damage types dealt by Marene

- Magic — Area
- DoT — All units, Area
- Max HP-based damage — All units — `low`
- True damage — All units, Area — `high`

#### Debuffs provided by Marene

- Ranged DEF — All units — `average`
- Vitality (Supreme+) — Area — `low`

#### Crowd Control provided by Marene

- Unaffected — Self — On ultimate
- Steadfast (Mythic+) — Self — Conditional
- Knock up — All units — `average`
- Stun (Supreme+) — Area — `low`

## Marilee

### Marilee's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Mid-Air Shot (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `self-repositioner`
- **Damage types**: Physical `low`, True damage `low`

#### Play overview

[[Marilee]] **leaps to distant tiles** while firing on targets, then strings **stunning enhanced shots** every few normal attacks for steady control from range. She gains ATK and attack speed **when no enemy sits adjacent**, rewarding rear or isolated placement away from melee pressure. Each ally ultimate **stacks her ATK**, culminating in **true damage at max stacks** that spikes her burst window late. Battle crit damage climbs over time, and easier bonus-attack triggers **keep her DPS scaling** through longer engagements. She falters when **enemies close distance** or when few allies cycle ultimates to feed her stacks.

#### Counter proposal

[[Marilee]] is a late-fight carry: the window to stop her closes once her stacks max out, and the distance she keeps decides how long it stays open. Isolation, with no adjacent foe, fuels her ATK and attack speed, so **close the gap** to deny that bonus. She relocates too often for assassin pins — use lasting wide ultimates like [[Shemira]] or [[Frieren]], or mid-fight [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]]. End the fight before max ATK stacks convert her shots into true damage.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

leap to far location while shooting targets

##### Skill 1

enhanced normal attack every few hits with brief stun

##### Skill 2

ATK and ATK speed increase when no close enemy present

##### Legendary+

battle crit damage boost

##### Mythic+

ATK stacks from each ally ultimate; true damage at max stacks

##### Supreme+

trigger ATK speed bonus condition more easily

### Units improving Marilee

Look for units providing: `ATK` `ATK SPD / Haste` `CRIT`  
Common buffers are **Shadewing**, **Kordan**, **Kruger**, or **Tephesia**.

- **Thador**
  - Crit (single target, low)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Marilee

- Niru (2.0 / 5)
- Vala (1.6 / 5)
- Alsa (1.3 / 5)

### Units that can act as a replacement for Marilee

**Best overall replacement**

- Faramor (64% `Damage` `Crowd Control`)
- Baden (64% `Damage` `Crowd Control`)
- Thane (60% `Damage`)

**Similar Skills**

- Rhys (60% `self-repositioner`)
- Kulu (50% `self-repositioner`)
- Soren (50% `self-repositioner`)

**Damage**

- Himmel (100% `Physical` `True damage`)
- Aneva (100% `Physical` `True damage`)
- Faramor (100% `Physical` `True damage`)

**Crowd Control**

- Contess (100% `Stun`)
- Rolan (100% `Stun`)
- Frieren (100% `Stun`)

### Summary for Marilee

#### Marilee Provides

- Stacking (Mythic+) — Self

#### Damage types dealt by Marilee

- Physical — Multiple targets, Single target
- True damage — Single target — `low`

#### Crowd Control provided by Marilee

- Stun — Single target — `low`

## Mehira

### Mehira's behavior

`AFK Stages [S+]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [S+]`

- **Signature skill**: Euphoric Rush (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `enemy-grouping` `hp-loss` `life-drain` `mass-cc` `temporary-stat-buffer` `untargetable`
- **Damage types**: Magic `low`, HP loss `low`

#### Play overview

[[Mehira]] charms an area with **multi-hit AoE**, then whips a frontal arc that **costs HP from all units** but grants allies haste when caught in the lash. She **pulls enemies to a tile**, drains life while scaling ATK from healing received, and summons **voidlings that attack for her**. In danger she can **sacrifice a summon to become untargetable** and heal, while charmed foes take increased damage. She peaks against **clustered targets** that absorb whip pulls and charm setups. Teams that **kill voidlings early** or spread lines blunt her drain payoff.

#### Counter proposal

In PVP, [[Mehira]]'s untargetable sacrifice is the one moment she cannot be punished, so the fight is won by what you hit before and after it. Do not dump burst into that window; kill voidlings early. Blunt the pull with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Callan]] or [[Sylphira]] before the opening illusion lands. Cancel the charm ultimate with [[Lily May]], cut her life-drain sustain with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], and punish the clump with lasting wide ultimates like [[Shemira]] or [[Frieren]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `low`

##### Ultimate

multi-hit AoE dealing damage and charming all enemies in target area

##### Skill 1

frontal arc whip causes HP-loss to all units; allies hit gain haste

##### Skill 2

pull all enemies toward a designated position

##### Legendary+

life drain and ATK scale with received healing

##### Mythic+

summon voidlings that attack enemies; sacrifice one when in danger to become untargetable and recover HP

##### Supreme+

charmed or bewitched enemies take increased damage

### Units improving Mehira

Look for units providing: `ATK` `Haste`  
Common buffers are **Tephesia**, **Lorsan**, **Twins**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`

### Units benefitting most from Mehira

Mehira provides HP loss modifier to multiple targets `high` and Haste to multiple targets `average`.

- Alsa (3.4 / 5)
- Carolina (3.0 / 5)

### Units that can act as a replacement for Mehira

**Buffs on allies**

- Tephesia (50% `HP loss modifier` `Haste`)

**Similar Skills**

- Eironn (40% `aoe-damage` `enemy-grouping` `mass-cc`)
- Aster (36% `aoe-damage` `enemy-grouping` `mass-cc`)
- Igor (36% `aoe-damage` `life-drain` `untargetable`)

**Damage**

- Frieren (100% `DoT` `Magic` `HP loss`)
- Aster (100% `DoT` `Magic`)
- Aneva (100% `DoT` `HP loss`)

**Debuffs on enemies**

- Kulu (100% `Damage taken`)
- Reinier (100% `Damage taken`)
- Sherlock Holmes (100% `Damage taken`)

**Crowd Control**

- Satrana (61% `Charm`)

### Summary for Mehira

#### Mehira Provides

- HP threshold strike (Mythic+) — Single target

#### Damage types dealt by Mehira

- Magic — Area, Single target
- HP loss — Arc — `low`

#### Buffs provided by Mehira

- HP loss modifier — Multiple targets — `high`
- Haste — Multiple targets — `average`

#### Debuffs provided by Mehira

- Damage taken — Single target — `average`

#### Crowd Control provided by Mehira

- Untargetable (Mythic+) — Self — Conditional
- Charm — Area — `average`
- Charm — All units — `average`
- Displace — All units — `low`

## Mikola

### Mikola's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Dauntless Hymn (ultimate)
- **Movement**: moving (avg attack range 2.0 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-healing` `temporary-stat-buffer`
- **Damage types**: Physical `low`

#### Play overview

[[Mikola]] generates a **Courage Sphere** that buffs nearby allies and **heals everyone in range** once damage thresholds trip during the fight. She places a **central zone** that empowers allies while her side controls it, and heals two weakest allies with DEF boosts to keep fragile carries standing. The sphere grows over time, dealing **continuous DoT to enemies** adjacent to buffed allies, and zone control **freezes aura duration** so the buff window does not decay early. She needs **map control and grouped allies** inside Courage range to maximize healing, DoT aura, and zone bonuses. Fights that **deny zone ownership** or keep allies scattered shrink her buff and sustain impact.

#### Counter proposal

[[Mikola]] is a position fight: whoever owns the central Honor Arena and keeps allies packed around the Courage Sphere wins the buff race. **Shove sphere receivers off the aura** with targeted displacement from [[Lumont]] or [[Pippa]], then deny arena ownership. **Delete her early** with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]] before the sphere matures, or lock ally healing with [[filter:heal-inhibitor]] like [[Dunlingr]]'s Curelock while [[Ravion]] or [[Himmel]] pressures her.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `high`
- **Stats**: HP `low`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

generate Courage Sphere buffing nearby allies; damage threshold triggers heal for all in-range allies

##### Skill 1

create arena in center; buff all allies when own side controls it

##### Skill 2

heal self and two weakest allies with DEF boost

##### Legendary+

battle ATK increase

##### Mythic+

Courage Sphere enhances over time, dealing continuous DoT to enemies adjacent to in-range allies

##### Supreme+

aura duration frozen when own side controls arena

### Units improving Mikola

Look for units providing: `ATK` `Haste` `Physical DEF`  
Common buffers are **Tephesia**, **Twins**, **Lorsan**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)

### Units benefitting most from Mikola

Mikola provides ATK to all units `average`, Direct healing to multiple targets `high`, Haste to multiple targets `average`, Healing over time to all units `low`, Magic DEF to multiple targets `average`, Phys DEF to multiple targets `average`, Ranged DEF to multiple targets `average`, and Vitality (EX+10) to multiple targets `high`.

**66** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Faramor (5.0 / 5)
- Orion (5.0 / 5)
- Perseus (5.0 / 5)
- Marcille (3.6 / 5)

### Units that can act as a replacement for Mikola

**Best overall replacement**

- Smokey & Meerky (60% `Healing` `Similar Skills`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Koko (72% `ally-buffer` `temporary-stat-buffer`)
- Smokey & Meerky (72% `aoe-healing` `temporary-stat-buffer`)
- Sonja (60% `ally-buffer` `temporary-stat-buffer`)

### Summary for Mikola

#### Mikola Provides

- Ally DoT on enemies (Mythic+) — Area

#### Damage types dealt by Mikola

- Physical — Area, Single target
- DoT — Single target

#### Buffs provided by Mikola

- ATK — All units — `average`
- Direct healing — Multiple targets — `high`
- Haste — Multiple targets — `average`
- Healing over time — All units — `low`
- Magic DEF — Multiple targets — `average`
- Phys DEF — Multiple targets — `average`
- Ranged DEF — Multiple targets — `average`
- Vitality (EX+10) — Multiple targets — `high`

## Mirael

### Mirael's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Winged Flame (ultimate)
- **Movement**: stationary (avg attack range 10.1 tiles); walk speed normal
- **Behavior tags**: `dot-specialist`
- **Damage types**: Magic `high`, DoT `low`

#### Play overview

[[Mirael]] lays a **wide frontal burn line** that hits harder on already burning foes, then maintains **sustained single-target burn** between ultimates to keep pressure on priority marks. Magic burst adds **adjacent splash**, battle attack speed rises, and after the first ultimate her **normal attacks become area fireballs** permanently for the rest of the fight. She also **extends burn DoT duration** so flames linger longer on targets her team keeps controlled. Her kit rewards **grouped enemies** where splash, fireball normals, and burn bonuses chain together every cycle. Against **spread or cleanse-heavy lines**, burns fail to stack and her transformed attack pattern underdelivers for much of the fight.

#### Counter proposal

In PVP, [[Mirael]]'s first ultimate is the turning point, so the matchup is decided by whether you stop her before it resolves. Grouped lines feed splash and burn bonuses every cycle. Delete her early with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]], blunt the ultimate wind-up with [[Lily May]], and use ally cleanse from [[Hewynn]] before burns stack. Spread so her splash and fireball payoff starve.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, damage `high`

##### Ultimate

wide frontal line AoE burn damage; extra damage to burning targets

##### Skill 1

apply single sustained burn DoT to one target

##### Skill 2

magic burst with adjacent splash damage

##### Legendary+

battle ATK speed increase

##### Mythic+

after first ultimate, area fireball becomes the normal attack permanently

##### Supreme+

extend burn DoT duration

### Units improving Mirael

Look for units providing: `ATK SPD / Haste`  
Common buffers are **Evie**, **Shadewing**, **Kordan**, or **Kruger**.

- **Thador**
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Mirael

- Bonnie (2.5 / 5)
- Shadewing (2.4 / 5)
- Niru (2.3 / 5)

### Units that can act as a replacement for Mirael

**Best overall replacement**

- Voracia (51% `Damage`)
- Aster (50% `Damage`)

**Similar Skills**

- Odie (60% `dot-specialist`)
- Shadewing (50% `dot-specialist`)
- Arden (40% `dot-specialist`)

**Damage**

- Frieren (100% `Magic` `DoT`)
- Aster (100% `Magic` `DoT`)
- Saida (100% `Magic` `DoT`)

### Summary for Mirael

#### Damage types dealt by Mirael

- Magic — Area, Single target
- DoT — Multiple targets, Single target

## Nara

### Nara's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Phantom Chains (Skill 1)
- **Movement**: mostly stationary (pulls enemies; moves on failed pull); walk speed fast
- **Behavior tags**: `ally-healer` `assassin` `enemy-debuffer` `execute` `heal-inhibitor` `high-initial-energy` `hp-loss`
- **Self placement**: nearest symmetrical enemy at battle start (Falling Blossom / First Strike openers)
- **Damage types**: Physical `high`, HP loss `low`, Max HP-based damage `average`, True damage `high`

#### Play overview

[[Nara]] strikes a hero for **scaling damage against low HP ratios**, then yanks out-of-range foes **into melee** for a knock-up combo and rapid follow-up attacks. Each assist or defeat **grows her ATK**, and an ultimate kill **releases a shockwave** that damages enemies and heals allies while refunding energy on the finisher. She blends **assassin burst with team sustain** when fights produce kills and wounded targets she can reach. Pulling isolated carries and chaining knock-up strikes define her win condition against backline-heavy formations that leave squishy targets exposed. She needs **access to wounded or isolated targets** and enough energy to cycle her pull-strike loop repeatedly through the fight. **Tanky frontlines or foes that stay in range** deny her execute angle, shockwave value, and the energy refund that keeps her assassin tempo alive through longer trades.

#### Counter proposal

[[Nara]]'s matchup comes down to whether any of your carries stand beyond her reach or at low HP when she opens. She snowballs ATK off assists and kills. Keep fragile carries **inside her attack range** so the pull never arms, or blunt the yank with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Ravion]] or [[Shakir]]. Kill her before the execute loop with high-damage melee like [[Himmel]] or [[Shakir]], and cancel Crimson Vengeance with [[Lily May]] when she winds up on a wounded mark. She is **Unaffected** while casting Phantom Chains, so punish before or after the pull instead.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, damage `low`
- **Ultimate**: speed `fast`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, damage `low`

##### Ultimate

strike an enemy hero, dealing more damage to lower HP ratio targets

##### Skill 1

pull enemy hero outside attack range toward self

##### Skill 2

strike knock up then rapid follow-up attacks

##### Legendary+

ATK grows after each assist or defeat

##### Mythic+

ultimate kill releases shockwave damaging enemies and healing allies

##### Supreme+

recover energy after defeating enemy with ultimate

### Units improving Nara

Look for units providing: `ATK` `Energy`  
Common buffers are **Gunnar**, **Ravion**, **Tephesia**, or **Rowan**.

- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Daimon**
  - ATK (single target, high)
- **Aliceth**
  - Protection via Fatal blow save (single target, once)
- **Hepler**
  - Protection via Invincibility (single target, once)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Nara

Nara provides Direct healing (Mythic+) in an area `low`.

- Carolina (1.5 / 5)
- Alsa (1.5 / 5)
- Nerion (1.5 / 5)

### Units that can act as a replacement for Nara

**Best overall replacement**

- Aneva (50% `Debuffs on enemies` `Damage` `Crowd Control`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Harak (44% `assassin` `execute` `heal-inhibitor` `hp-loss`)
- Sinbad (40% `assassin` `enemy-debuffer` `heal-inhibitor`)
- Niru (36% `ally-healer` `assassin` `heal-inhibitor`)

**Damage**

- Frieren (100% `True damage` `HP loss`)
- Faramor (100% `True damage` `Physical`)
- Valka (100% `True damage` `Physical`)

**Debuffs on enemies**

- Aneva (100% `Vitality` `Max HP`)
- Baden (100% `Vitality` `Max HP`)
- Hodgkin (86% `Vitality`)

**Crowd Control**

- Estrilda (100% `Knock down` `Displace` `Knock up`)
- Frieren (90% `Knock down` `Knock up`)
- Baelran (90% `Knock down` `Knock up`)

### Summary for Nara

#### Damage types dealt by Nara

- Physical — Single target
- HP loss — Single target — `low`
- Max HP-based damage — Area — `average`
- True damage — Single target — `high`

#### Buffs provided by Nara

- Direct healing (Mythic+) — Area — `low`

#### Debuffs provided by Nara

- Max HP (Supreme+ 2) — Single target — `low`
- Vitality (Supreme+ 2) — Single target — `low`

#### Crowd Control provided by Nara

- Unaffected (Supreme+ 2) — Self — On skill
- Displace — Single target — `low`
- Knock down — Single target — `average`
- Knock up — Single target — `low`

## Natsu

### Natsu's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Lightning Fire Dragon's Roar/Fire Dragon King's Roar (ultimate)
- **Movement**: moving (avg attack range 3.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `high-damage-ult` `high-initial-energy` `mass-cc`
- **Damage types**: Magic `high`, Max HP-based damage `low`

#### Play overview

[[Natsu]] chooses modes between **stun-heavy frontal AoE** or **greater raw damage**, adapting each cast to the fight state. The first ally defeat **boosts his ATK and DEF**, with extra crit if a bonded ally falls, while every damage tick also **shaves target max HP**. Sustained burns apply when foes lose HP from **non-normal sources**, feeding his combat scaling. He peaks in **long fights with ally casualties** that unlock his spikes. Early burst or **lines that deny mode setup** leave his burn package thin.

#### Counter proposal

[[Natsu]] is an attrition matchup: early trades and who loses a unit first decide how hard his damage ramps. The **first ally defeat** spikes his ATK and DEF, with extra crit if his bonded ally falls, so deny easy first blood. Use [[Lily May]] to interrupt his high-damage ultimate before it lands, and avoid standing in the frontal arc. Delete him early with high-damage melee like [[Himmel]] or [[Shakir]] before attrition unlocks his spikes.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

mode choice: frontal AoE with stun, or frontal AoE with greater damage

##### Skill 1

mode choice: haste debuff strike on top damage dealer, or knock down adjacent enemy

##### Skill 2

first ally defeat boosts ATK and DEF; specific ally's defeat additionally boosts crit

##### Legendary+

mode-dependent haste or ATK boost in combat

##### Mythic+

each damage instance also reduces target max HP

##### Supreme+

sustained burn applied when target loses HP from non-normal sources

### Units improving Natsu

Look for units providing: `ATK` `Haste` `CRIT` `Physical DEF` `Magic DEF`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Kruger**.

Natsu also requires specific **named allies**

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
  - Enemy defense via Damage taken debuff (single target, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Natsu

- Carolina (2.1 / 5)
- Alsa (2.0 / 5)
- Nerion (2.0 / 5)

### Units that can act as a replacement for Natsu

**Best overall replacement**

- Lucy (61% `Damage` `Crowd Control`)
- Marcille (60% `Damage`)
- Sylphira (52% `Damage`)

**Similar Skills**

- Valen (90% `aoe-damage` `high-initial-energy` `mass-cc`)
- Eryndor (72% `aoe-damage` `high-damage-ult` `high-initial-energy`)
- Senea (60% `aoe-damage` `high-damage-ult` `high-initial-energy`)

**Damage**

- Saida (100% `Magic`)
- Sylphira (100% `Magic`)
- Marcille (100% `Magic`)

**Debuffs on enemies**

- Lorsan (72% `Haste` `Max HP`)
- Aster (65% `Haste`)
- Galahad (65% `Haste`)

**Crowd Control**

- Callan (100% `Stun` `Knock down`)
- Orion (100% `Stun`)
- Estrilda (100% `Stun` `Knock down`)

### Summary for Natsu

#### Natsu Provides

- Form or stance active — Self

#### Damage types dealt by Natsu

- Magic — Arc, Single target
- DoT — Single target
- Max HP-based damage — Single target — `low`

#### Debuffs provided by Natsu

- Haste — Single target — `high`
- Max HP (Mythic+) — Single target — `average`

#### Crowd Control provided by Natsu

- Knock down — Single target — `low`
- Stun — Arc — `average`

## Nazrik

### Nazrik's behavior

`AFK Stages [A]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Rend Rupture (ultimate)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed normal
- **Behavior tags**: `heal-inhibitor` `mark-target`
- **Damage types**: Physical `high`, Max HP-based damage `low`, True damage `high`

#### Play overview

[[Nazrik]] marks prey and **detonates all Rend stacks** with a spear throw, while crit throws **apply Rend that ticks when prey casts ultimate**. He stuns the **highest healer** with anti-heal, grows crit from accumulated debuff stacks, and lets **allies add Rend on prey damage** so the whole team feeds the detonation. Each critical hit also **raises crit damage** for snowballing finishes once stacks are high. He needs **time to stack Rend** and allies who can proc it reliably before the spear detonates. **Cleanse or prey targets that never ult** waste his mark-and-detonate loop and stall his crit growth.

#### Counter proposal

In PVP, the unit [[Nazrik]] marks as Prey decides the fight: its ultimate timing is what makes his team's Rend stacks pay off. Rend **cannot be dispelled**, so do not plan on cleansing it off. Stop the chain by pressuring [[Nazrik]] or his Rend partners before stacks peak, and protect your top healer from his anti-heal stun. Delete him early with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]], or cancel the detonation with [[Lily May]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, debuffs `average`, damage `average`

##### Ultimate

mark enemy as Prey; throw spear to detonate all Rend stacks

##### Skill 1

crit spear throws apply Rend; Rend deals damage when afflicted enemy casts ultimate

##### Skill 2

target highest healer with damage, stun, and anti-heal

##### Legendary+

crit stat grows after accumulating debuff stacks

##### Mythic+

allies can apply Rend stacks to Prey on dealing damage

##### Supreme+

each critical hit gains increased crit DMG boost

### Units improving Nazrik

Look for units providing: `CRIT`  
Common buffers are **Gunnar**, **Tephesia**, **Hugin**, or **Smokey & Meerky**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Daimon**
  - ATK (single target, high)
- **Thador**
  - Crit (single target, low)
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Nazrik

- Indris (1.9 / 5)
- Alsa (1.8 / 5)
- Eryndor (1.7 / 5)

### Units that can act as a replacement for Nazrik

**Best overall replacement**

- Baden (72% `Damage` `Crowd Control`)
- Faramor (61% `Damage`)

**Similar Skills**

- Sinbad (40% `heal-inhibitor` `mark-target`)
- Silvina (40% `heal-inhibitor` `mark-target`)
- Silven (30% `mark-target`)

**Damage**

- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)
- Athalia (100% `True damage` `Physical`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Nazrik

#### Nazrik Provides

- Stacking — Single target

#### Damage types dealt by Nazrik

- Physical — Single target
- Max HP-based damage — Single target — `low`
- True damage — Single target — `high`

#### Debuffs provided by Nazrik

- Healing — Single target — `average`
- Max HP — Single target — `low`
- Crit Resist (Mythic+) — Single target — `average`
- Damage taken (EX+10) — Single target — `average`
- Vitality (EX+10) — Single target — `average`

#### Crowd Control provided by Nazrik

- Stun — Single target — `average`

## Nerion

### Nerion's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Drowning Doom (ultimate)
- **Movement**: mostly stationary (avg attack range 4.0 tiles); walk speed normal
- **Behavior tags**: `backline-assassin` `backline-inhibit` `battle-start-burst` `dot-specialist` `enemy-debuffer`
- **Damage types**: Magic `average`, DoT `average`

#### Play overview

[[Nerion]] applies **drowning DoT to controlled enemies**, then bounces attacks between drowning targets after an ATK boost on ultimate for chained magic pressure. Enhanced normals **knock back and stun**, projectiles erupt with **delayed knock-up**, and battle start **drowns the rearmost foe** with ATK and haste cuts before control even lands. When every non-summon enemy drowns he gains **permanent empowerment and penetration**, spiking his damage for the rest of the fight. He excels beside **consistent control** that keeps drowning active across multiple targets. **Control-immune or fast-moving lines** never feed his bounce damage or empowerment spike.

#### Counter proposal

Pressure on [[Nerion]] has to land early, because the opening drown on your rearmost unit starts a chain that is hard to reverse. Control-immune or hard-to-lock lines starve the bounce and empowerment; blunt delayed knock-up with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]] through his spear windows. Kill him in the **early window** before every non-summon drowns with [[filter:phys-backline-assassin]] like [[Ravion]] or [[Himmel]], or inhibit the rearmost mark with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]] while you race with a sped-up carry ([[filter:energy-provider]] like [[Thador]] or [[Hugin]]).

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

Passive: drowning DoT on controlled enemies; Active: ATK boost; attacks bounce between drowning targets

##### Skill 1

enhanced attack every few normal attacks with knock back and stun

##### Skill 2

projectile then delayed water eruption knock up

##### Legendary+

battle ATK speed increase

##### Mythic+

battle-start apply drowning to rearmost enemy, reducing ATK and Haste; drowning enemies take DoT while controlled

##### Supreme+

all non-summon enemies drowning grants permanent empowerment and penetration increase

### Units improving Nerion

Look for units providing: `ATK` `ATK SPD / Haste` `Shield` `Energy` `DEF Penetration`  
Common buffers are **Tephesia**, **Hugin**, **Parisa**, or **Mikola**.

Nerion also requires units **applying crowd control** to enemies

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
  - Enables CC on enemies via Frighten (all units, high)
- **Hepler**
  - Enables CC on enemies via Blind (area, high)
  - Protection via Invincibility (single target, once)
- **Twins**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Energy (multiple targets, low) `signature fuel`
  - Enables CC on enemies via Blind (area, average)
- **Rolan**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables CC on enemies via Stun (area, average)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enables CC on enemies via Knock down (single target, low)
  - Protection via Fatal blow save (multiple targets, once)
- **Lorsan**
  - ATK SPD via Haste (single target, high) `signature fuel`
  - Enables CC on enemies via Stun (multiple targets, high)

### Units benefitting most from Nerion

- Kazim (2.9 / 5)

### Units that can act as a replacement for Nerion

**Similar Skills**

- Bonnie (61% `backline-inhibit` `battle-start-burst` `enemy-debuffer`)
- Shadewing (57% `dot-specialist` `enemy-debuffer`)
- Frieren (36% `backline-assassin` `backline-inhibit` `dot-specialist`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Aneva (100% `DoT`)
- Cyran (100% `DoT` `Magic`)

**Debuffs on enemies**

- Aster (100% `Haste` `ATK`)
- Tephesia (100% `Haste` `ATK`)
- Bonnie (100% `Haste` `ATK`)

**Crowd Control**

- Scarlita (100% `Knock up` `Stun` `Knock back`)
- Lumont (100% `Knock up` `Stun` `Knock back`)
- Zandrok (98% `Knock up` `Stun`)

### Summary for Nerion

#### Nerion Provides

- Enhanced form (Supreme+) — Self

#### Damage types dealt by Nerion

- Magic — Area, Single target
- DoT — Single target

#### Debuffs provided by Nerion

- ATK (Mythic+) — Single target — `average`
- Haste (Mythic+) — Single target — `average`

#### Crowd Control provided by Nerion

- Knock back — Single target — `low`
- Knock up — Area — `low`
- Stun — Single target — `average`

## Niru

### Niru's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Soul Shepherd (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `ally-healer` `assassin` `battle-start-ult` `heal-inhibitor` `hp-scaling` `temporary-stat-buffer`
- **Ally composition**: nearest ally auto-selected at battle start; prioritizes ally behind
- **Damage types**: Magic `average`, Max HP-based damage `low`, Lost HP-based damage `average`

#### Play overview

[[Niru]] stores an ally soul at battle start so they **keep fighting in spirit form** after a fatal blow, preserving output from a key carry. She strikes the weakest foe for **bonus damage at low HP**, drains enemy HP to **heal the weakest ally**, and grows battle max HP to stay relevant on the field. Her opening ultimate **costs no energy**, letting the spirit safeguard trigger immediately. Attacks also briefly **block target healing**, adding soft anti-sustain on her pressure target. She is a **battle-start safety net** for one ally with drain-based sustain for the team. Without a **worthy soul target** or fights that end before spirit triggers, much of her protection sits idle.

#### Counter proposal

[[Niru]] matters in PVP through the one carry she protects, so the soul-bound ally is where the fight is decided. Her free opener can **soak a [[Lily May]] cancel** meant for another ultimate; pair [[Pandora]] with [[Lily May]] when you need a second wind-up interrupt. Delete the **soul-bound carry** before the fatal blow with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]], or finish them through the spirit window with lasting wide ultimates like [[Shemira]] or [[Gwyneth]]. Race your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] so spirit never matters.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`
- **Non-ultimate**: speed `fast`, damage `average`

##### Ultimate

store one ally's soul; they continue fighting in spirit form after fatal blow

##### Skill 1

attack weakest enemy, dealing more damage the lower their HP

##### Skill 2

drain all enemies' HP to heal the weakest ally

##### Legendary+

battle max HP increase

##### Mythic+

cast ultimate at battle start without consuming energy

##### Supreme+

attack briefly prevents target from recovering HP

### Units improving Niru

Niru also requires enemies **to be defeated**

- **Tephesia**
  - ATK (single target, high)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Enemy defeat via AoE physical (kills)
- **Rolan**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Twins**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Gunnar**
  - ATK (single target, high)
  - Enables Enemy defeat via AoE magic (kills)
- **Mikola**
  - ATK (all units, high)
  - Enables Enemy defeat via AoE physical (kills)

### Units benefitting most from Niru

Niru provides Direct healing to single targets `low`, Magic DEF (Supreme+ 2) to single targets `high`, and Phys DEF (Supreme+ 2) to single targets `high`.

- Bonnie (4.1 / 5)
- Silven (2.2 / 5)
- Marcille (1.9 / 5)

### Units that can act as a replacement for Niru

**Best overall replacement**

- Mikola (91% `Buffs on allies` `Healing`)
- Rowan (66% `Healing` `Buffs on allies`)
- Isabella (61% `Healing`)

**Buffs on allies**

- Mikola (100% `Magic DEF` `Physical DEF`)
- Perseus (83% `Magic DEF` `Physical DEF`)
- Rowan (80% `Magic DEF` `Physical DEF`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Isabella (61% `ally-healer` `heal-inhibitor` `temporary-stat-buffer`)
- Nara (36% `ally-healer` `assassin` `heal-inhibitor`)
- Rowan (34% `ally-healer` `temporary-stat-buffer`)

**Damage**

- Zorya (100% `Magic` `Lost HP-based damage`)
- Ludovic (62% `Magic`)
- Faramor (54% `Lost HP-based damage`)

**Debuffs on enemies**

- Baden (100% `Healing`)
- Nazrik (100% `Healing`)
- Sherlock Holmes (100% `Healing`)

### Summary for Niru

#### Niru Provides

- Spirit form protection — Single target
- Start-of-battle cast (Mythic+) — Self
- Spirit form protection (EX+5) — All units

#### Damage types dealt by Niru

- Magic — All units, Single target
- Max HP-based damage — All units — `low`
- Lost HP-based damage — Single target — `low`

#### Buffs provided by Niru

- Direct healing — Single target — `low`
- Magic DEF (Supreme+ 2) — Single target — `high`
- Phys DEF (Supreme+ 2) — Single target — `high`

#### Debuffs provided by Niru

- Healing (Supreme+) — Single target — `low`

## Odie

### Odie's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Heart Crusher (Mythic+)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `dot-specialist` `execute`
- **Damage types**: Magic `average`, DoT `low`

#### Play overview

[[Odie]] plants a **persistent DoT** with his ultimate, then triple-shot normals that **stack poison base damage** on already poisoned targets for escalating tick pressure. Battle attack speed rises, and he can **instantly defeat poisoned foes below a HP threshold** once the venom has softened them enough. Bonus damage also lands on **poisoned triple-shots**, rewarding repeated focus on a single marked victim. He needs **time to layer poison** and enough shots on the same mark to reach execute range. **Spread targets or deny him free shots** to waste his execute angle and poison-stacking loop.

#### Counter proposal

The race against [[Odie]] is about how fast one of your units drops into execute range while the poison is ticking. Pressure [[Odie]] early with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] before poison stacks mature. Once a mark is active, keep that target above execute range and deny [[Odie]] uninterrupted shots. Damage immunity is not a safe answer to his threshold execute, so win the race before it triggers.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`, debuffs `average`
- **Ultimate**: speed `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

apply persistent DoT to a target

##### Skill 1

triple-shot normal attack sequence

##### Skill 2

normal attacks on poisoned targets stack DoT base damage

##### Legendary+

battle ATK speed increase

##### Mythic+

instantly defeat poisoned enemies below HP threshold

##### Supreme+

triple-shot deals bonus damage against poisoned targets

### Units improving Odie

Look for units providing: `ATK SPD / Haste` `Energy`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Kordan**.

- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)
- **Reinier**
  - ATK (single target, low)
  - Enemy defense via Damage taken debuff (single target, high)

### Units benefitting most from Odie

- Niru (2.1 / 5)
- Vala (1.7 / 5)
- Bonnie (1.6 / 5)

### Units that can act as a replacement for Odie

**Best overall replacement**

- Voracia (60% `Damage`)
- Mirael (60% `Damage` `Similar Skills`)
- Cyran (58% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Mirael (60% `dot-specialist`)
- Salazer (40% `execute`)
- Shadewing (33% `dot-specialist`)

**Damage**

- Frieren (100% `Magic` `DoT`)
- Aster (100% `Magic` `DoT`)
- Marene (100% `Magic` `DoT`)

**Debuffs on enemies**

- Aliceth (100% `Execution`)
- Cyran (100% `Execution`)

### Summary for Odie

#### Odie Provides

- Debuff application — Single target
- Stacking — Single target
- Instant defeat (Mythic+) — Single target
- Execution scaling (Supreme+) — Single target

#### Damage types dealt by Odie

- Magic — Single target
- DoT — Single target

#### Debuffs provided by Odie

- Execution (Mythic+) — Single target — `low`

## Orion

### Orion's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [S+]`

- **Signature skill**: Fervent Flurry (Skill 1)
- **Movement**: moving (melee class); walk speed fast
- **Behavior tags**: `aoe-damage` `cc-immunity` `dot-specialist` `enemy-debuffer` `heal-inhibitor` `high-damage-ult`
- **Damage types**: Magic `high`, True damage `low`

#### Play overview

[[Orion]] opens by **enchanting his rapier** for faster energy fill and **stacking Sear DoT** on every hit during the window. **Temporary ally buffs** extend the enchantment and recruit **Supporters** who share shields from his arc slash. **Authority stacks** from each Supporter raise his damage, cut damage taken, and lengthen Sear; at three stacks his enchantment stays permanent and Sear can **silence and shred Vitality**. His ultimate **deploys a rapier zone** for repeated slashes and a stunning burst. He peaks when **buffers feed Supporters** and fights run long enough to stack Authority and Sear. **Short fights without ally buffs** or cleanses on Sear leave his scaling loop idle.

#### Counter proposal

[[Orion]]'s window closes once Authority peaks, because he turns Unaffected and Sear can silence from then on. Pressure [[Orion]] or his temporary-buff providers before Supporters stack, and do not bank on CC after Authority locks in. If the team brings heavy healers or fatal-blow saves, add **Vitality or healing-received cuts** with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], with [[Satrana]] or [[Igor]] as matchup-specific recovery blockers. Delete him early with high-damage melee like [[Himmel]] or [[Shakir]], cancel Fatal Waltz with [[Lily May]], or speed your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`, damage `low`
- **Ultimate**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

summon ground rapier that slashes enemies in area repeatedly, then erupts with magic damage and stun

##### Skill 1

Passive: battle-start rapier enchant speeds energy and applies stacking Sear on hit. Active: multi-hit magic thrusts

##### Skill 2

Passive: ally temp buffs extend enchantment and mark Supporters. Active: arc slash with self shield shared to Supporters

##### Legendary+

battle ATK increase, with extra ATK when Supporters are present

##### Mythic+

Authority from Supporters boosts damage, reduces damage taken, and extends Sear; max stacks upgrade Sear with silence

##### Supreme+

after enough Authority stacks, become unaffected and add true damage to Sear ticks

### Units improving Orion

Look for units providing: `ATK` `Max HP` `Shield` `Energy`  
Common buffers are **Shadewing**, **Kruger**, or **Solise**.

Orion also requires units **buffing them**

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Orion
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Orion
  - Enemy defense via DEF Penetration (area, high)
- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD via Haste (single target, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Orion
  - Enemy defense via Magic DEF debuff (single target, low)
- **Evie**
  - ATK (single target, high)
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Orion
  - Enemy defense via Magic DEF debuff (all units, high)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Orion
  - Enemy defense via Magic DEF debuff (all units, high)
- **Fay**
  - ATK (arc, low)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Orion
  - Enemy defense via Magic DEF debuff (single target, low)

### Units benefitting most from Orion

Orion provides Shield to multiple targets `low`.

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Orion

**Best overall replacement**

- Phraesto (75% `Damage` `Debuffs on enemies` `Buffs on allies`)
- Lucy (64% `Damage` `Buffs on allies`)
- Natsu (61% `Damage` `Crowd Control`)

**Buffs on allies**

- Contess (100% `Shield`)
- Gunnar (100% `Shield`)
- Himmel (100% `Shield`)

**Similar Skills**

- Eryndor (51% `aoe-damage` `enemy-debuffer` `high-damage-ult`)
- Marene (48% `aoe-damage` `dot-specialist` `heal-inhibitor` `high-damage-ult`)
- Senea (45% `aoe-damage` `enemy-debuffer` `high-damage-ult`)

**Damage**

- Saida (100% `Magic`)
- Sylphira (100% `Magic`)
- Galahad (100% `Magic`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (100% `Vitality`)
- Gwyneth (100% `Vitality`)

**Crowd Control**

- Valen (100% `Stun`)
- Estrilda (87% `Stun`)
- Rolan (72% `Stun`)

### Summary for Orion

#### Orion Provides

- Continuous damage on enemies — Single target
- Enhanced form — Self
- Named ally on team — Allies
- Stacking (Mythic+) — Self

#### Damage types dealt by Orion

- Magic — Arc, Area, Single target
- DoT — Single target
- True damage — Single target — `low`

#### Buffs provided by Orion

- Shield — Multiple targets — `low`

#### Debuffs provided by Orion

- Vitality (EX+10) — Single target — `average`

#### Crowd Control provided by Orion

- Unaffected (Supreme+) — Self — Conditional
- Stun — Area — `average`
- Silence (EX+10) — Single target — `average`

## Pandora

### Pandora's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [A+]`, `PVP [A+]`

- **Signature skill**: Boxed Blessing (Skill 1)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `enemy-debuffer` `energy-provider` `heal-inhibitor` `hp-loss` `mass-cc` `summoner` `temporary-stat-buffer`
- **Ally composition**: rearmost ally enters invincible box, then gains Energy and ATK
- **Damage types**: Magic `high`, DoT `average`, HP loss `average`

#### Play overview

[[Pandora]]'s ultimate **CCs every unit except herself**, freezing the entire field while she alone keeps acting, while at battle start she **pulls an ally into her box** and restores their energy for an early tempo spike. Corruption stacks **drive debuffs on enemies** as the fight wears on, battle max HP grows especially after box corruption, and the **indestructible box persists** even after she falls to keep her setup alive. Allies inside the box **ignore her ultimate**, turning the global pause into a controlled window for one protected partner. She demands careful **ally selection for the box** and patience to build corruption before debuffs peak on the enemy line. Teams that **punish her before corruption ramps** or exploit the global CC window blunt her upside, box value, and late-fight max HP scaling.

#### Counter proposal

[[Pandora]] is decided by the partner she boxes, because that ally is the only unit free to act during her global freeze. Attrition favours her once stacks peak and the **indestructible box** outlives her. **Delete her early** before corruption matures with [[filter:magic-backline-assassin]] like [[Evie]] or [[Nerion]], cancel the freeze with [[Lily May]], and pressure the **boxed partner** — they still act through her ultimate — so that free window cannot snowball.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`

##### Ultimate

AoE CC on all units, friend and foe; caster alone is unaffected

##### Skill 1

at battle start, pull an ally into the box and restore their energy

##### Skill 2

inflict enemy debuffs based on accumulated Corruption stacks

##### Legendary+

max HP grows during battle, increased further after box corruption

##### Mythic+

box remains on battlefield and is indestructible after caster defeat

##### Supreme+

ally inside the box is unaffected by caster ultimate

### Units improving Pandora

Look for units providing: `Energy`  
Common buffers are **Ravion**, **Tephesia**, **Hugin**, or **Rowan**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Florabelle**
  - Shield (all summons, average)
- **Daimon**
  - ATK (single target, high)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Pandora

Pandora provides ATK to single targets `high`, Direct healing to single targets `high`, Energy to single targets `high`, and Invincible to single targets `high`.

**82** units include this provider among their top 6 synergy partners. Why the match is common:

- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner
- **Energy at battle start** (or right after) accelerates early Ultimate access for slow-ultimate units

These are the **4** strongest pairings: 

- Alsa (5.0 / 5)
- Carolina (5.0 / 5)
- Indris (5.0 / 5)
- Nerion (5.0 / 5)

### Units that can act as a replacement for Pandora

**Best overall replacement**

- Hepler (50% `Buffs on allies` `Healing`)

**Buffs on allies**

- Gunnar (88% `Invincible` `ATK`)
- Hepler (81% `Invincible`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Phraesto (40% `energy-provider` `heal-inhibitor` `hp-loss` `summoner`)
- Thador (37% `enemy-debuffer` `energy-provider` `temporary-stat-buffer`)
- Sherlock Holmes (36% `enemy-debuffer` `heal-inhibitor` `summoner`)

**Damage**

- Frieren (100% `DoT` `HP loss`)
- Marene (81% `DoT`)
- Thador (81% `DoT`)

**Debuffs on enemies**

- Alna (60% `Haste` `Vitality`)
- Phraesto (60% `Haste` `Vitality`)

### Summary for Pandora

#### Pandora Provides

- Invincibility — Single target
- Summoning (Mythic+) — Self

#### Damage types dealt by Pandora

- DoT — All units
- HP loss — All units — `average`

#### Buffs provided by Pandora

- ATK — Single target — `high`
- Direct healing — Single target — `high`
- Energy — Single target — `high`
- Invincible — Single target — `high`

#### Debuffs provided by Pandora

- ATK — All units — `low`
- Energy Regen Reduction — Single target — `average`
- Haste — Single target — `average`
- Vitality — Single target — `low`
- ATK (EX+10) — Single target — `low`

#### Crowd Control provided by Pandora

- Blind — Single target — `high`
- Frighten — All units — `high`

## Pang

### Pang's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Sky Splitter (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `ally-shielder` `energy-inhibitor` `high-initial-energy` `temporary-stat-buffer`
- **Damage types**: Physical `high`

#### Play overview

[[Pang]] channels then **bursts AoE**, entering a stance with ATK and haste where strikes **block enemy energy recovery** to stall opposing ultimates across the field. Heavy single-target hits add direct pressure, a shield keeps him **unaffected while active**, and shield break or expiry deals retaliation damage to punish focus fire on his frontline slot. Any shielded ally gains **ATK from his passive**, and entering the buff state **instantly grants shield and penetration** for an immediate power spike before the stance fully settles. Battle ATK rises over time, blending **burst damage with energy denial** once stance is online and retaliation triggers are armed. Fights that **break shields before stance** or deny melee access cut his retaliation loop, energy denial, and team ATK sharing.

#### Counter proposal

[[Pang]] is beaten by timing around his Unaffected windows, the barrier and the ultimate, rather than by forcing effects through them. Do not dump CC or interrupts into those Unaffected windows. **Shatter or wait out the barrier** before Unyielding Force starts, then use lasting coverage like [[Shemira]] or [[Gwyneth]] while keeping him out of melee. If the barrier survives, his energy-blocking strikes and retaliation can decide the fight.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `average`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

channel then AoE burst; enter stance with ATK and haste, strikes block enemy energy recovery

##### Skill 1

deal heavy damage to a single enemy

##### Skill 2

gain shield, remaining unaffected while active; shield expiry, break, or reapplication deals damage

##### Legendary+

battle ATK increase

##### Mythic+

shield grants ATK boost to any shielded unit

##### Supreme+

entering buff state immediately grants shield and penetration

### Units improving Pang

Look for units providing: `ATK` `Haste` `Shield` `Energy` `DEF Penetration`  
Common buffers are **Thador**, **Shadewing**, **Kruger**, or **Ravion**.

- **Kordan**
  - ATK (area, average)
  - DEF Penetration (area, high)
  - Enables Buff zone (frontline) via Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
  - Enemy defense via Damage taken debuff (single target, high)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)
- **Brutus**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Pang

Pang provides ATK (Mythic+) to multiple targets `average`.

- Niru (3.4 / 5)
- Vala (2.5 / 5)
- Marcille (1.6 / 5)

### Units that can act as a replacement for Pang

**Best overall replacement**

- Perseus (93% `Damage` `Crowd Control` `Buffs on allies`)
- Baden (87% `Damage` `Debuffs on enemies` `Crowd Control`)
- Estrilda (76% `Damage` `Crowd Control` `Buffs on allies`)

**Buffs on allies**

- Contess (100% `ATK`)
- Rolan (100% `ATK`)
- Gunnar (100% `ATK`)

**Similar Skills**

- Saida (50% `ally-shielder` `energy-inhibitor` `high-initial-energy`)
- Hugin (50% `ally-shielder` `high-initial-energy` `temporary-stat-buffer`)
- Bryon (41% `energy-inhibitor` `high-initial-energy`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Saida (100% `Energy`)
- Sylphira (100% `Energy`)
- Rowan (100% `Energy`)

**Crowd Control**

- Contess (100% `Stun`)
- Rolan (100% `Stun`)
- Aster (100% `Stun`)

### Summary for Pang

#### Pang Provides

- Transformation — Self

#### Damage types dealt by Pang

- Physical — Area, Single target

#### Buffs provided by Pang

- ATK (Mythic+) — Multiple targets — `average`

#### Debuffs provided by Pang

- Energy — Single target — `low`

#### Crowd Control provided by Pang

- Unaffected — Self — Form
- Stun — Single target — `low`

## Parisa

### Parisa's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Floral Splendor (ultimate)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed normal
- **Behavior tags**: `ally-buffer` `aoe-damage` `mark-target` `temporary-stat-buffer`
- **Self placement**: nearest symmetrical enemy at battle start (Falling Blossom / First Strike openers)
- **Damage types**: Magic `high`

#### Play overview

[[Parisa]] marks with flowers for **AoE ultimate damage**, then boosts **attack speed and normal attack damage** for herself and one ally to accelerate their output together. Periodic line attacks sweep after several normals, battle ATK climbs, and marks at start let normals **hit extra targets after enough stacks** accumulate on the field. Fewer normals are needed to **trigger the line attack** at higher tiers, tightening her proc rhythm in longer fights. She shines beside **another high-attack ally** who can share her speed buff. Without **frequent normal attacks** or clustered marks, her line procs stay flat.

#### Counter proposal

In PVP, [[Parisa]] is a two-body threat, because the ally she speeds up carries as much of her damage as she does. Once marks stack, the fight becomes a dual-tempo race. **Delete [[Parisa]] or her buff partner** early with [[filter:phys-backline-assassin]] like [[Ravion]] or [[Himmel]], or inhibit the pair with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]] while you race your own carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `high`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

mark target with flower and deal AoE damage

##### Skill 1

boost ATK speed and normal attack damage for herself and an ally

##### Skill 2

periodic line attack hitting enemies along path after several normal attacks

##### Legendary+

battle ATK increase

##### Mythic+

mark at start; normal attacks hit extra targets after accumulating marks

##### Supreme+

fewer normal attacks needed to trigger periodic line attack

### Units improving Parisa

Look for units providing: `ATK` `ATK SPD / Haste` `Energy`  
Common buffers are **Gunnar**, **Tephesia**, **Hugin**, or **Smokey & Meerky**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Parisa

Parisa provides ATK to multiple targets `high` and ATK SPD to multiple targets `low`.

**25** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Niru (3.5 / 5)
- Dionel (2.7 / 5)
- Aneva (2.7 / 5)
- Lily May (2.3 / 5)

### Units that can act as a replacement for Parisa

**Buffs on allies**

- Gunnar (75% `ATK` `ATK SPD`)
- Ravion (72% `ATK`)
- Lyca (72% `ATK SPD`)

**Similar Skills**

- Sonja (75% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Perseus (75% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Faramor (60% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Saida (100% `Magic`)
- Sylphira (100% `Magic`)
- Galahad (100% `Magic`)

**Debuffs on enemies**

- Evie (100% `Damage dealt`)
- Saida (78% `Damage dealt`)
- Sherlock Holmes (58% `Damage dealt`)

### Summary for Parisa

#### Parisa Provides

- Marked target (focus fire) — Area
- Marked target (focus fire) (Mythic+) — Single target

#### Damage types dealt by Parisa

- Magic — Area

#### Buffs provided by Parisa

- ATK — Multiple targets — `high`
- ATK SPD — Multiple targets — `low`

#### Debuffs provided by Parisa

- Damage dealt — Area — `average`

## Peggy

### Peggy's behavior

`AFK Stages [S]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [A]`

- **Signature skill**: Princess Rally (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `ally-shielder` `high-initial-energy` `summoner`
- **Damage types**: Physical `average`

#### Play overview

[[Peggy]] opens with **two royal guards** and reaches her ultimate quickly thanks to high starting energy. Her ultimate **heals guards to full** then routes most ally damage through them while **reducing HP-loss damage** they take, giving broad protection once it lands. Royal Scroll provides **strong healing over time** on guards and the weakest allies, while Royal Barrage adds a marksman that **amplifies ranged damage** on front targets and boosts summon output. Ex aura and Supreme buffs also make her a **summon-team amplifier** beside her protector role. Protection **depends on the ultimate window** and living guards — burst that kills her or denies the cast leaves allies exposed.

#### Counter proposal

[[Peggy]]'s PVP weight sits in the opening ultimate, which is the only moment the protection can be denied outright. Once the absorb window lands, hero focus fire wastes itself on guards. Cancel that opening ultimate with [[Lily May]], or **delete [[Peggy]]** before guards stabilize with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]]. Spread pressure across **guards and [[Peggy]]** so the protection package never locks.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, first cast speed `fast`, heal `average`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

Passive: battle-start summon guards; Active: heal guards, refill guard, then guards absorb ally damage

##### Skill 1

healing over time on guards and two weakest allies

##### Skill 2

summon ranged marksman; armor-piercing shots increase ranged damage taken and amplify allied summon ranged damage

##### Legendary+

haste bonus rises when two guards remain on field

##### Mythic+

during ultimate, guards alternate AoE slashes that grant shield; aura boosts nearby melee damage, extra for summons

##### Supreme+

when enough allied summons from different allies are alive, buff all summons ATK and Phys and Magic DEF

### Units improving Peggy

Look for units providing: `ATK` `Haste` `Shield`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Ravion**.

- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Daimon**
  - ATK (single target, high)
- **Florabelle**
  - Shield (all summons, average)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Dunlingr**
  - ATK (single target, low)
  - Haste (single target, low) `signature fuel`
  - ATK SPD via Haste (single target, low) `signature fuel`

### Units benefitting most from Peggy

Peggy provides Healing over time to multiple targets `high`, Ranged damage to all summons `average`, Damage dealt (EX+10) to multiple targets `average`, Damage dealt (EX+10) to all summons `average`, ATK (Supreme+) to all summons `high`, and DEF (Supreme+) to all summons `high`.

**18** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Lamentis (5.0 / 5)
- Lucy (5.0 / 5)
- Florabelle (4.5 / 5)
- Bryon (4.1 / 5)

### Units that can act as a replacement for Peggy

**Buffs on allies**

- Kordan (100% `Damage dealt`)

**Healing**

- Solise (100% `Healing over time` `Healing`)
- Evie (100% `Healing over time` `Healing`)
- Hepler (100% `Healing over time` `Healing`)

**Similar Skills**

- Hepler (60% `ally-healer` `ally-shielder` `high-initial-energy`)
- Valka (60% `ally-buffer` `ally-shielder` `high-initial-energy`)
- Twins (42% `ally-buffer` `ally-healer` `ally-shielder`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

### Summary for Peggy

#### Peggy Provides

- Damage absorption (allies) — All units
- Summoning — Single target

#### Damage types dealt by Peggy

- Physical — Area, Multiple targets

#### Buffs provided by Peggy

- Healing over time — Multiple targets — `high`
- Ranged damage — All summons — `average`
- Damage dealt (EX+10) — Multiple targets — `average`
- Damage dealt (EX+10) — All summons — `average`
- ATK (Supreme+) — All summons — `high`
- DEF (Supreme+) — All summons — `high`

#### Debuffs provided by Peggy

- Ranged damage — Multiple targets — `average`

## Perseus

### Perseus's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Divine Rend (ultimate)
- **Movement**: moving (avg attack range 2.9 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `temporary-stat-buffer`
- **Damage types**: Physical `high`

#### Play overview

[[Perseus]] **marches through packed frontlines**, dealing repeated AoE hits, knockback, and a finishing stun while he stays unaffected. Before heavy damage lands, he turns nearby tiles **fertile**, buffing allies who stand on them with ATK and DEF until the ground withers. He also **amplifies temporary ally buffs** into extra ATK for himself, then gains a one-time max HP surge and heal once he drops below 40% HP. Against **isolated or spread targets**, his march and tile buffs fail to connect. Teams that burst him early or **keep allies off his fertile ground** get little value from his kit.

#### Counter proposal

[[Perseus]] gets his value from the allies standing on his fertile ground and the temporary buffs he converts, so those two inputs are the PVP levers. Do not bank on CC during the march. **Shove buffed allies off his fertile tiles** with targeted displacement from [[Lumont]] or [[Pippa]], then keep them outside the zone. He is **unaffected while marching**, so peeling him mid-push fails; answer with lasting wide ultimates like [[Shemira]] or [[Gwyneth]]. Starve the ATK loop by inhibiting temporary-buff partners with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

continuously march forward, dealing damage with repeated spear swings

##### Skill 1

swing spear and shield, dealing damage to nearby enemies

##### Skill 2

grant buffs to allies standing on terrain zone tiles

##### Legendary+

ATK boost grows with temporary ally buffs active

##### Mythic+

amplify effects of all temporary stat buffs received

##### Supreme+

expand ally terrain buff area by one tile

### Units improving Perseus

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `Shield`  
Common buffers are **Shadewing**, **Kruger**, or **Solise**.

Perseus also requires units **buffing them**

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Perseus
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Perseus
  - Enemy defense via DEF Penetration (area, high)
- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD (single target, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Perseus
  - Enemy defense via Phys DEF debuff (single target, low)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Perseus
  - Enemy defense via Phys DEF debuff (all units, high)
- **Fay**
  - ATK (arc, low)
  - ATK SPD (arc, low) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Perseus
  - Enemy defense via Phys DEF debuff (single target, low)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Perseus
  - Enemy defense via Phys DEF debuff (single target, average)
  - Protection via Fatal blow save (multiple targets, once)

### Units benefitting most from Perseus

Perseus provides ATK to multiple targets `average`, Magic DEF to multiple targets `low`, and Phys DEF to multiple targets `low`.

- Faramor (2.4 / 5)

### Units that can act as a replacement for Perseus

**Best overall replacement**

- Estrilda (85% `Damage` `Crowd Control`)
- Sonja (75% `Similar Skills` `Crowd Control` `Buffs on allies`)
- Lucca (65% `Damage` `Crowd Control` `Buffs on allies`)

**Buffs on allies**

- Mikola (100% `Magic DEF` `Physical DEF` `ATK`)
- Rowan (97% `Magic DEF` `Physical DEF` `ATK`)
- Sonja (75% `Magic DEF` `ATK`)

**Similar Skills**

- Sonja (100% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Parisa (75% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Faramor (72% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Athalia (100% `Physical`)

**Crowd Control**

- Scarlita (100% `Stun` `Knock back`)
- Atalanta (100% `Stun` `Knock back`)
- Orion (96% `Stun`)

### Summary for Perseus

#### Damage types dealt by Perseus

- Physical — Area

#### Buffs provided by Perseus

- ATK — Multiple targets — `average`
- Magic DEF — Multiple targets — `low`
- Phys DEF — Multiple targets — `low`

#### Crowd Control provided by Perseus

- Unaffected — Self — On skill
- Knock back — Area — `low`
- Stun — Area — `average`

## Phraesto

### Phraesto's behavior

`AFK Stages [A+]`, `Dream Realm [A]`, `Dream Realm (Endless) [A+]`, `PVP [A]`

- **Signature skill**: Crimson Contract (Skill 1)
- **Movement**: moving (avg attack range 1.8 tiles); walk speed slow
- **Behavior tags**: `ally-buffer` `ally-shielder` `aoe-damage` `energy-provider` `heal-inhibitor` `hp-loss` `summoner`
- **Ally composition**: place allies 1 tile behind this hero and the Illusion for contract buffs
- **Self placement**: keep this hero and Illusion in the same row (damage reduction and battle-start shields)
- **Damage types**: Magic `high`, HP loss `low`

#### Play overview

[[Phraesto]] sacrifices max HP to **summon an Illusion that casts all his skills**, duplicating his kit while his active ultimate **heals per nearby hit** to recover the cost over time. He and the clone **grant rear allies stat contracts**, apply DoT and reductions on strike, share DEF and cross-transfer energy on damage so both bodies stay fueled through the fight. Row allies start with **shields at battle open**, and if the Illusion dies first he **damages and stuns an enemy** for a punish window. He needs **HP to feed the clone** and allies behind him positioned to honor contracts and benefit from rear buffs. Losing the Illusion early or **denying rear positioning** shrinks his buff, duplication value, and sustain loop across the fight.

#### Counter proposal

The rear-ally contracts that [[Phraesto]] and the Illusion hand out make the carries behind him the real payoff, so the matchup is about which body you pressure first. Prefer killing [[Phraesto]] himself — defeating the Illusion first triggers his stun punish. Delete the frontline tank with high-damage melee like [[Himmel]] or [[Shakir]], and blunt the heal loop with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]. Soften rear-buffed carries with [[filter:backline-inhibit]] like [[Bonnie]] or [[Nerion]] so contracts cannot snowball.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `slow`, first cast speed `fast`, buffs `average`, debuffs `average`, damage `low`
- **Ultimate**: speed `average`, heal `average`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

Passive: sacrifice max HP to summon an Illusion that uses all skills; Active: AoE damage nearby, recovering HP per hit

##### Skill 1

Passive: clone and self grant rear allies stat contracts; Active: frontal multi-strike

##### Skill 2

apply DoT and stat reduction to target

##### Legendary+

DEF boost shared with clone; energy cross-transfers on damage

##### Mythic+

if Illusion is defeated first, deal damage to an enemy and stun them

##### Supreme+

both in same row gain initial shield at battle start

### Units improving Phraesto

Look for units providing: `Max HP` `Shield` `Healing` `Energy` `Physical DEF`  
Common buffers are **Rowan**, **Tephesia**, **Rolan**, or **Solise**.

- **Peggy**
  - Healing over time (multiple targets, average)
  - Enables Buff zone (frontline) via Damage dealt (multiple targets, average)
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
- **Mikola**
  - Direct healing (multiple targets, high)
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average)
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Kordan**
  - Lifedrain (area, average)
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Sonja**
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)
  - ATK (multiple targets, average)

### Units benefitting most from Phraesto

Phraesto provides Damage taken to single targets `low`, Energy to single targets `low`, Energy Recovery to single targets `high`, and Shield to single targets `low`.

- Vala (2.4 / 5)
- Nerion (1.9 / 5)
- Cryonaia (1.9 / 5)

### Units that can act as a replacement for Phraesto

**Best overall replacement**

- Hepler (64% `Crowd Control` `Buffs on allies`)

**Buffs on allies**

- Gunnar (100% `Shield`)
- Thador (89% `Shield` `Energy`)
- Saida (85% `Shield`)

**Similar Skills**

- Galahad (50% `ally-shielder` `aoe-damage` `hp-loss` `summoner`)
- Gunnar (48% `ally-shielder` `aoe-damage` `heal-inhibitor`)
- Pandora (40% `energy-provider` `heal-inhibitor` `hp-loss` `summoner`)

**Damage**

- Frieren (100% `Magic`)
- Aster (100% `Magic`)
- Saida (100% `Magic`)

**Debuffs on enemies**

- Alna (85% `Haste` `Vitality`)
- Aneva (72% `Vitality` `Max HP`)
- Frieren (58% `Vitality`)

**Crowd Control**

- Hepler (100% `Stun` `Taunt`)
- Antandra (95% `Stun` `Taunt`)
- Aster (60% `Stun`)

### Summary for Phraesto

#### Phraesto Provides

- Summoning — Self

#### Damage types dealt by Phraesto

- Magic — Area, Single target
- DoT — Single target
- HP loss — Single target — `low`

#### Buffs provided by Phraesto

- Damage taken — Single target — `low`
- Energy — Single target — `low`
- Energy Recovery — Single target — `high`
- Shield — Single target — `low`

#### Debuffs provided by Phraesto

- Haste — Single target — `low`
- Max HP — Multiple targets — `low`
- Vitality — Single target — `low`

#### Crowd Control provided by Phraesto

- Stun (Mythic+) — Single target — `average`
- Taunt (Mythic+) — Single target — `average`

## Pippa

### Pippa's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Wild Shift (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `backline-assassin` `backline-inhibit` `enemy-grouping` `energy-inhibitor`
- **Damage types**: Magic `high`, Max HP-based damage `average`, True damage `low`

#### Play overview

[[Pippa]] **immobilizes and teleports enemies** on ultimate, then sprays **rapid magic missiles** and seeds magical growth on **the densest enemy cluster** to damage and drain energy. Consecutive casts **scale battle haste**, random mutations can surprise on skill use, and teleported foes **take extra portal fall damage** after repositioning. She excels when **enemies group** for growth, teleport setups, and missile volleys. Sparse lines or **RNG mutations that miss** leave her damage inconsistent.

#### Counter proposal

[[Pippa]]'s teleport ultimate is the event to prepare for, since it decides where your carry stands for the rest of the exchange. Sparse lines blunt growth and portal follow-ups. Blunt the threatened carry's displacement with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]], then cancel the teleport ultimate with [[Lily May]]. Delete her early with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] before growth and haste stacks snowball.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, debuffs `average`, damage `low`

##### Ultimate

immobilize and teleport enemies

##### Skill 1

fire magic missiles at enemies in quick succession

##### Skill 2

magical growth on area with most enemies, dealing damage and draining energy

##### Legendary+

battle haste scales with controlled consecutive casts

##### Mythic+

skill casts may randomly trigger mutation

##### Supreme+

teleported targets fall through portals, taking additional damage

### Units improving Pippa

Look for units providing: `Haste`  
Common buffers are **Evie**, **Shadewing**, **Kordan**, or **Kruger**.

- **Thador**
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Pippa

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Pippa

**Best overall replacement**

- Sylphira (56% `Damage`)
- Aster (53% `Damage`)

**Similar Skills**

- Lenya (48% `backline-assassin` `backline-inhibit`)
- Reinier (40% `backline-assassin` `enemy-grouping`)
- Voracia (34% `enemy-grouping` `energy-inhibitor`)

**Damage**

- Senea (100% `Magic` `True damage`)
- Frieren (100% `Magic` `True damage`)
- Aster (100% `Magic` `True damage`)

**Debuffs on enemies**

- Saida (100% `Energy`)
- Dunlingr (100% `Energy`)
- Lily May (100% `Energy`)

**Crowd Control**

- Eironn (100% `Bind` `Displace`)
- Arden (92% `Bind`)
- Indris (86% `Bind`)

### Summary for Pippa

#### Damage types dealt by Pippa

- Magic — Area, Single target
- DoT — Area
- Max HP-based damage — Multiple targets — `average`
- True damage — Area — `low`

#### Debuffs provided by Pippa

- Energy — Area — `average`

#### Crowd Control provided by Pippa

- Unaffected — Self — On skill
- Bind — Multiple targets — `low`
- Displace — Multiple targets — `low`
- Knock down — Single target — `low`
- Bind (Mythic+) — Area — `average`
- Bind (Supreme+) — Single target — `low`

## Ravion

### Ravion's behavior

`AFK Stages [A+]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [A+]`

- **Signature skill**: Killer Flush (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-shielder` `backline-assassin` `energy-provider` `self-repositioner` `temporary-stat-buffer`
- **Ally composition**: Objectives go to the 2 rearmost allies; backline heroes receive ATK and Energy on completion
- **Damage types**: Physical `low`, Lost HP-based damage `low`

#### Play overview

[[Ravion]] assigns **objectives to allies**; completing them grants energy, ATK, and unlocks a knock-down strike for coordinated burst windows across the fight. His ultimate **scales with target HP-loss** across multi-hits, while repeated teleports **deal early jump damage** then reposition away from foes to stay safe through longer engagements. First enhanced strike **activates ATK bonus**, and unlocking it permanently **grants haste and ATK to self and allies** for a lasting team spike. Assigned tasks also give brief ATK boost and unaffected state while allies work objectives across the board. He needs **allies who finish objectives** and room to teleport safely through longer engagements. **Static teams or burst that pins him** before enhanced strikes land waste his coordination package and team buffs.

#### Counter proposal

[[Ravion]]'s threat is the lasting team spike that starts once his first enhanced strike lands, so the fight turns on stopping objective runners before that unlock. He relocates too often for a clean assassin pin, so answer with lasting wide ultimates like [[Shemira]] or [[Frieren]] and blunt his ultimate with [[Lily May]]. Pressure **objective runners** with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]] so the team-buff unlock never lands cleanly.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

multi-hit single target, dealing extra damage scaling with target's HP-loss

##### Skill 1

assign objectives to allies; completion grants energy and ATK and unlocks knock down strike

##### Skill 2

repeated teleports, dealing area damage on early jumps, then repositioning away from enemies

##### Legendary+

ATK bonus activates after first enhanced strike

##### Mythic+

enhanced strike unlocks permanent haste and ATK for self and allies

##### Supreme+

assigned ally tasks grant brief ATK boost and unaffected state

### Units improving Ravion

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rolan**.

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Ravion

Ravion provides ATK to multiple targets `high`, Energy to multiple targets `average`, Haste (Mythic+) to multiple targets `average`, Lifedrain (EX+10) to single targets `low` — conditional (rare), and Shield (EX+10) to single targets `low` — conditional (rare).

**117** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight
- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner
- **Energy at battle start** (or right after) accelerates early Ultimate access for slow-ultimate units

These are the **4** strongest pairings: 

- Frieren (5.0 / 5)
- Gwyneth (4.5 / 5)
- Cryonaia (3.9 / 5)
- Marcille (2.9 / 5)

### Units that can act as a replacement for Ravion

**Best overall replacement**

- Thador (66% `Similar Skills` `Crowd Control` `Buffs on allies` `Energy provider` `Debuffs on enemies`)
- Lyca (51% `Buffs on allies` `Energy provider` `Debuffs on enemies`)

**Buffs on allies**

- Lyca (100% `Energy`)
- Thador (85% `Energy`)
- Rowan (78% `Energy` `ATK`)

**Similar Skills**

- Thador (60% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Twins (42% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Hugin (42% `ally-shielder` `energy-provider` `temporary-stat-buffer`)

**Damage**

- Faramor (100% `Physical` `Lost HP-based damage`)
- Athalia (100% `Physical` `Lost HP-based damage`)
- Aliceth (100% `Physical` `Lost HP-based damage`)

**Debuffs on enemies**

- Zanie (100% `Phys DEF` `ATK`)
- Sinbad (100% `ATK` `Phys DEF`)
- Lyca (72% `Phys DEF`)

**Crowd Control**

- Frieren (100% `Knock down`)
- Himmel (100% `Knock down`)
- Aneva (100% `Knock down`)

### Summary for Ravion

#### Ravion Provides

- Fatal blow save (EX+10) — Multiple targets

#### Damage types dealt by Ravion

- Physical — Area, Single target
- Lost HP-based damage — Single target — `average`

#### Buffs provided by Ravion

- ATK — Multiple targets — `high`
- Energy — Multiple targets — `average`
- Haste (Mythic+) — Multiple targets — `average`
- Lifedrain (EX+10) — Single target — `low` — conditional (rare)
- Shield (EX+10) — Single target — `low` — conditional (rare)

#### Debuffs provided by Ravion

- ATK — Single target — `average`
- Phys DEF — Single target — `average`

#### Crowd Control provided by Ravion

- Unaffected — Self — On skill
- Unaffected (Supreme+) — Multiple targets — Conditional
- Knock down — Single target — `low`

## Reinier

### Reinier's behavior

`AFK Stages [B]`, `Dream Realm [S]`, `Dream Realm (Endless) [S]`, `PVP [B]`

- **Signature skill**: Dynamic Balance (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `backline-assassin` `enemy-grouping` `interrupt`
- **Ally composition**: symmetrical ally-enemy tile pairs at battle start for Dynamic Balance swaps
- **Damage types**: Magic `average`

#### Play overview

[[Reinier]] swaps **symmetrical ally-enemy positions at battle start**, disrupting enemy lines before the first cast, then can **remove himself and one foe** from the field with his ultimate dimension trip for a temporary duel outside the main fight. Multi-hit attacks **knock targets airborne**, swaps **boost ally ATK or cut enemy ATK**, wound swapped enemies to take more damage, and grant damage reduction to a swapped ally for survivability. Symmetrical allies also gain **ATK while holding position**, rewarding clean mirror setups when enemy layout matches yours across the board. He is devastating when **enemy layout mirrors yours** for clean swaps, wound chains, and dimension removal on a high-value target. Misaligned formations or **targets immune to displacement** negate his opener, wound setups, and the dimension removal that defines his late-fight control.

#### Counter proposal

[[Reinier]] is dangerous to whichever key carry he can remove from the main fight, so plan around who gets taken into the duel. Blunt the displace with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Callan]] or [[Sylphira]]; Unaffected forces Mutual Reflection into damage instead of the dimension trip. Do not bank on hitting him during that trip. After swaps settle, mid-fight [[filter:backline-inhibit]] like [[Bonnie]] or [[Nerion]] pressure the wounded line, and cancel the removal ultimate with [[Lily May]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, heal `average`
- **Ultimate**: speed `slow`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

teleport with an enemy to another dimension, removing both from battlefield

##### Skill 1

battle-start swap symmetrical ally-enemy positions

##### Skill 2

multi-hit attack knocking target into the air

##### Legendary+

position swap boosts ally ATK or reduces enemy ATK

##### Mythic+

position swap wounds enemy to take more damage, while reducing an ally's damage taken

##### Supreme+

symmetrical ally gains ATK boost while in position

### Units improving Reinier

- **Daimon**
  - ATK (single target, high)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)
- **Taichi & Agumon**
  - ATK (area, average)
- **Dunlingr**
  - ATK (single target, low)
  - ATK SPD via Haste (single target, low) `signature fuel`
- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD via Haste (single target, low) `signature fuel`

### Units benefitting most from Reinier

Reinier provides ATK to single targets `low`, Direct healing to single targets `low`, and Damage taken (EX+10) to single targets `low`.

- Eryndor (2.2 / 5)
- Cryonaia (2.0 / 5)
- Faramor (1.9 / 5)

### Units that can act as a replacement for Reinier

**Best overall replacement**

- Koko (75% `Buffs on allies` `Healing`)
- Rolan (73% `Buffs on allies` `Healing`)
- Tephesia (72% `Healing` `Buffs on allies`)

**Buffs on allies**

- Rolan (100% `Damage taken` `ATK`)
- Hugin (100% `Damage taken` `ATK`)
- Tephesia (100% `Damage taken` `ATK`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Pippa (40% `backline-assassin` `enemy-grouping`)
- Indris (25% `interrupt`)
- Salazer (25% `interrupt`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Debuffs on enemies**

- Sherlock Holmes (100% `Damage taken` `ATK`)
- Estrilda (100% `Damage taken` `ATK`)
- Sinbad (100% `Damage taken` `ATK`)

**Crowd Control**

- Estrilda (80% `Displace` `Knock down` `Knock up`)
- Lucca (60% `Interrupt` `Knock down` `Knock up`)
- Nara (60% `Displace` `Knock down` `Knock up`)

### Summary for Reinier

#### Damage types dealt by Reinier

- Magic — Multiple targets, Single target

#### Buffs provided by Reinier

- ATK — Single target — `low`
- Direct healing — Single target — `low`
- Damage taken (EX+10) — Single target — `low`

#### Debuffs provided by Reinier

- ATK (Legendary+) — Single target — `low`
- Damage taken (Mythic+) — Single target — `high`

#### Crowd Control provided by Reinier

- Displace — Multiple targets — `low`
- Interrupt — Single target — `low`
- Knock up — Single target — `low`
- Knock down (Mythic+) — Single target — `low`

## Rhys

### Rhys's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Flame Barrage (ultimate)
- **Movement**: high movement (moves while attacking); walk speed normal
- **Behavior tags**: `aoe-damage` `self-repositioner`
- **Damage types**: Physical `high`

#### Play overview

[[Rhys]] **moves while attacking**, loading **Blast Ammo** on ultimate to enhance follow-up normals into area shots that hit multiple tiles across the field. Control immunity and crit **trigger when he takes CC**, knockback clears nearby foes, and crit damage **scales with equipped splash shots** as he kites away from melee pressure on the board. Movement loads splash shots for enhanced area attacks, and immunity skill **cooldown drops** for faster recovery between control windows so he can re-engage safely. He needs **space to kite** and time to load ammo between bursts for maximum splash output on grouped targets throughout the fight. **Pinned melee lines** or fights without movement deny his splash scaling, crit ramp, and the ammo-enhanced normals that carry his sustained damage through longer trades on the field.

#### Counter proposal

The slow ammo ultimate is the moment to contest [[Rhys]]; once splash normals are loaded, he out-trades anything he can keep at range. He relocates too often for assassin pins, so use lasting wide ultimates like [[Shemira]] or [[Frieren]] that keep hitting wherever he moves and blunt the ammo ultimate with [[Lily May]]. Collapse kite space early with [[filter:enemy-grouping]] like [[Eironn]] or [[Mehira]] so splash normals never find open ground.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

Passive: move while attacking; Active: fire at enemies, loading Blast Ammo to enhance follow-up normal attacks

##### Skill 1

increase Crit and gain control immunity when taking CC

##### Skill 2

knock back nearby enemies, dealing damage

##### Legendary+

battle crit damage boost scales with splash shots equipped

##### Mythic+

movement loads splash shots for enhanced area attacks

##### Supreme+

control immunity skill cooldown reduced

### Units improving Rhys

Look for units providing: `ATK SPD / Haste` `CRIT` `CRIT DMG Boost`  
Common buffers are **Shadewing**, **Kordan**, **Kruger**, or **Tephesia**.

- **Thador**
  - Crit (single target, low)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Ravion**
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Rhys

- Niru (2.7 / 5)
- Vala (2.0 / 5)
- Alsa (1.3 / 5)

### Units that can act as a replacement for Rhys

**Best overall replacement**

- Atalanta (73% `Damage` `Similar Skills` `Crowd Control`)
- Soren (64% `Damage` `Crowd Control`)
- Perseus (62% `Damage` `Crowd Control`)

**Similar Skills**

- Atalanta (80% `aoe-damage` `self-repositioner`)
- Alsa (72% `aoe-damage` `self-repositioner`)
- Dionel (60% `aoe-damage` `self-repositioner`)

**Damage**

- Himmel (100% `Physical`)
- Alna (100% `Physical`)
- Kulu (100% `Physical`)

**Crowd Control**

- Twins (100% `Knock back`)
- Kulu (100% `Knock back`)
- Aliceth (100% `Knock back`)

### Summary for Rhys

#### Damage types dealt by Rhys

- Physical — All units, Arc, Single target

#### Crowd Control provided by Rhys

- Immune — Self — Conditional
- Knock back — Single target — `low`

## Rolan

### Rolan's behavior

`AFK Stages [S+]`, `Dream Realm [S+]`, `Dream Realm (Endless) [S+]`, `PVP [S+]`

- **Signature skill**: Oath in the Stone (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `ally-buffer` `ally-healer` `cc-immunity` `hp-loss` `non-ult-utility` `temporary-stat-buffer`
- **Damage types**: Magic `high`, HP loss `average`

#### Play overview

[[Rolan]] builds **team Morale** through battle events and converts it into broad offensive support. His ultimate **cleanses, equalizes HP, and heals allies** while adding a temporary max-HP layer. At higher Morale he protects the strongest damage dealers with **ATK, Haste, and Unaffected**. His ward can repeat allied ultimates and sustains allies caught inside it. He needs time and surviving allies to reach the ward, so early pressure or eliminating [[Rolan]] first stops his strongest effects. His faction bonus rewards a concentrated compatible lineup.

#### Counter proposal

[[Rolan]] becomes dangerous when **Morale** reaches the ward threshold and his protected carries start repeating ultimates. Pressure [[Rolan]] early so the team cannot safely build its long-fight resource. Do not rely on CC against an **Unaffected** blessing; attack the protected damage dealers after it ends, using sustained pressure such as [[Gwyneth]] or [[Frieren]] to break through healing and max-HP layers. Avoid relying on one delayed burst window while his ward is active.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `low`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

cleanse allies, equalize their HP percentage, increase max HP, and grant Morale

##### Skill 1

build Morale and bless high-damage allies with ATK and control immunity

##### Skill 2

heal allies and reduce their damage taken; at high Morale, stun enemies

##### Legendary+

create a ward that repeats allied Ultimates through radiant clones

##### Mythic+

radiant ward heals allies and damages enemies over time

##### Supreme+

start-of-battle Morale and faction-composition bonuses

### Units improving Rolan

Look for units providing: `ATK` `Haste` `Max HP` `DEF Penetration`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`

### Units benefitting most from Rolan

Rolan provides ATK to multiple targets `high`, Cleanse to all units `high`, Damage taken in an area `average`, Direct healing to all units `high`, Haste to multiple targets `high`, Max HP to all units `high`, and Healing over time (EX+15) in an area `average`.

**96** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Alsa (4.1 / 5)
- Carolina (3.2 / 5)
- Nerion (3.2 / 5)
- Lily May (2.4 / 5)

### Units that can act as a replacement for Rolan

**Healing**

- Solise (82% `Direct healing` `Healing over time` `Healing`)
- Evie (63% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Twins (54% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Alna (45% `ally-buffer` `cc-immunity` `temporary-stat-buffer`)
- Tephesia (43% `ally-buffer` `ally-healer` `cc-immunity` `temporary-stat-buffer`)

**Damage**

- Frieren (100% `Magic` `HP loss`)
- Saida (100% `Magic` `HP loss`)
- Aneva (59% `HP loss`)

**Crowd Control**

- Orion (100% `Stun`)
- Hepler (100% `Stun`)
- Aster (66% `Stun`)

### Summary for Rolan

#### Rolan Provides

- Ally empower — Multiple targets
- Stacked resource — Allies
- Ally Ultimate casts (Mythic+) — Allies
- Party composition (Supreme+) — Allies

#### Damage types dealt by Rolan

- Magic — Area
- DoT — Area
- HP loss — Area — `average`

#### Buffs provided by Rolan

- ATK — Multiple targets — `high`
- Cleanse — All units — `high`
- Damage taken — Area — `average`
- Direct healing — All units — `high`
- Haste — Multiple targets — `high`
- Max HP — All units — `high`
- Healing over time (EX+15) — Area — `average`

#### Crowd Control provided by Rolan

- Unaffected — Multiple targets — On skill
- Stun — Area — `average`

## Rowan

### Rowan's behavior

`AFK Stages [A+]`, `Dream Realm [A]`, `Dream Realm (Endless) [B]`, `PVP [A+]`

- **Signature skill**: Fatal Greed (ultimate)
- **Movement**: moving (repositions on cast); walk speed normal
- **Behavior tags**: `ally-healer` `energy-provider` `temporary-stat-buffer`
- **Damage types**: Magic `high`

#### Play overview

[[Rowan]] restores **energy to surrounding allies** on ultimate and places **consumable heals** that trigger when ally HP drops low for passive safety. His companion **drains enemy energy** while attacks restock heals when depleted, battle haste bonuses apply before first heal restock, and a **super heal permanently raises Phys and Magic DEF** on one ally. He places one extra heal at battle start for early protection. He is a **steady sustain and energy battery** for grouped teams that stay near his consumables. **Spread allies** or enemies that **burn heals before triggers** waste his consumable package.

#### Counter proposal

The first energy dump is [[Rowan]]'s tempo window: whichever carry is fueled there sets the pace of the exchange. Grouped hypercarries snowball once the battery loops. **Delete [[Rowan]] early** with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]] before the first energy dump, or inhibit him with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]]. Race opposing carries with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] so his battery never decides the tempo.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

restore energy to surrounding allies

##### Skill 1

place consumable heals triggered when ally HP drops low

##### Skill 2

companion attacks draining energy; replenishes heals when depleted

##### Legendary+

battle haste bonus before first heal restock

##### Mythic+

place a super heal that recovers HP and permanently increases the ally's Phys and Magic DEF

##### Supreme+

place one extra heal at battle start

### Units improving Rowan

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Rowan

Rowan provides Direct healing in an area `average`, Energy in an area `high`, Magic DEF (Mythic+) to single targets `average`, Phys DEF (Mythic+) to single targets `average`, and ATK (Supreme+ 2) to single targets `high`.

**87** units include this provider among their top 6 synergy partners. Why the match is common:

- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner
- **Energy at battle start** (or right after) accelerates early Ultimate access for slow-ultimate units

These are the **4** strongest pairings: 

- Thane (4.7 / 5)
- Zorya (4.5 / 5)
- Cryonaia (3.2 / 5)
- Shemira (3.2 / 5)

### Units that can act as a replacement for Rowan

**Best overall replacement**

- Fay (56% `Healing` `Similar Skills`)
- Evie (51% `Healing`)
- Thador (51% `Buffs on allies` `Healing`)

**Buffs on allies**

- Thador (92% `Energy`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Twins (100% `Direct healing` `Healing`)

**Similar Skills**

- Twins (72% `ally-healer` `energy-provider` `temporary-stat-buffer`)
- Fay (72% `ally-healer` `temporary-stat-buffer`)
- Koko (60% `ally-healer` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Frieren (100% `Magic`)
- Aster (100% `Magic`)

**Debuffs on enemies**

- Saida (100% `Energy`)
- Dunlingr (100% `Energy`)
- Lily May (100% `Energy`)

### Summary for Rowan

#### Rowan Provides

- Energy steal — Single target

#### Damage types dealt by Rowan

- Magic — Single target

#### Buffs provided by Rowan

- Direct healing — Area — `average`
- Energy — Area — `high`
- Magic DEF (Mythic+) — Single target — `average`
- Phys DEF (Mythic+) — Single target — `average`
- ATK (Supreme+ 2) — Single target — `high`

#### Debuffs provided by Rowan

- Energy — Single target — `low`

## Saida

### Saida's behavior

`AFK Stages [S+]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [S]`

- **Signature skill**: Seed Siphon (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `ally-shielder` `cheat-death` `energy-inhibitor` `high-initial-energy` `hp-loss`
- **Damage types**: Magic `high`, DoT `low`, HP loss `high`

#### Play overview

[[Saida]] teleports to an enemy, planting a **marker that deals periodic damage and drains energy** to soften and stall the target over time. Damage dealt **heals her with excess becoming shield**, strikes **trigger nearby markers on the target**, and she can **consume a marker to revive** after defeat for a second life in longer fights on the board. Damage reduction grows with active markers, each ultimate **shortens marker DoT interval**, and battle start plants markers on nearby allies to seed the field early. She blends sustain, **energy drain, and cheat-death** when markers stay live across the fight and allies keep hers planted on the board. Teams that **clear markers or burst her before planting** deny her shield loop, revival safety, and the damage reduction scaling that keeps her standing through focused burst damage.

#### Counter proposal

In PVP, [[Saida]] is beaten by denying her time: every extra second her seeds stay planted lengthens the revive and shield loop. Assassin pins **miss her hops** — answer with lasting wide ultimates like [[Shemira]] or [[Frieren]] that keep hitting wherever she lands. **Cut her Vitality or healing received** with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], with [[Satrana]] or [[Igor]] as matchup-specific recovery blockers; [[Dunlingr]]'s Curelock alone does not shut off her own sustain. Pressure [[Saida]] before seeds multiply with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]], and race the loop with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

teleport to enemy, plant marker that deals periodic damage and drains energy

##### Skill 1

Passive: heal on damage dealt, excess becomes shield; Active: damage triggers nearby markers on target

##### Skill 2

consume a planted marker to revive after defeat

##### Legendary+

damage reduction grows per active marker count

##### Mythic+

each ultimate cast shortens marker DoT interval

##### Supreme+

battle-start plant markers in nearby allies

### Units improving Saida

Look for units providing: `Max HP`  
Common buffers are **Tephesia**, **Ravion**, **Rolan**, or **Solise**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)

### Units benefitting most from Saida

Saida provides Shield (Supreme+) to multiple targets `high`.

- Bonnie (3.3 / 5)
- Carolina (1.9 / 5)
- Alsa (1.8 / 5)

### Units that can act as a replacement for Saida

**Buffs on allies**

- Himmel (100% `Shield`)
- Hugin (100% `Shield`)
- Hepler (100% `Shield`)

**Similar Skills**

- Valka (34% `ally-shielder` `high-initial-energy`)
- Hepler (33% `ally-shielder` `high-initial-energy`)
- Contess (32% `ally-shielder` `energy-inhibitor` `hp-loss`)

**Damage**

- Frieren (76% `Magic` `HP loss` `DoT`)
- Aneva (62% `HP loss` `DoT`)

**Debuffs on enemies**

- Lily May (100% `Energy`)
- Dunlingr (50% `Energy`)

**Crowd Control**

- Eironn (92% `Bind`)
- Kordan (92% `Bind`)
- Gwyneth (76% `Bind`)

### Summary for Saida

#### Saida Provides

- Cheat death — Self

#### Damage types dealt by Saida

- Magic — All units, Area, Single target
- DoT — Single target
- HP loss — Single target — `high`

#### Buffs provided by Saida

- Shield (Supreme+) — Multiple targets — `high`

#### Debuffs provided by Saida

- Energy — Single target — `average`
- Damage dealt (Mythic+) — Single target — `high`

#### Crowd Control provided by Saida

- Unaffected — Self — On skill
- Bind — Single target — `low`
- Interrupt — Single target — `low`
- Bind (EX+15) — All units — `low`

## Salazer

### Salazer's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Spirit Shackles (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `execute` `interrupt`
- **Damage types**: Physical `high`

#### Play overview

[[Salazer]] summons **flying swords** on ultimate while arc strikes **add bonus hits on low-HP targets** for finisher pressure against wounded marks. He deals **massive damage and imprisons** very low foes, gains battle damage reduction, and at battle start or after imprison **arc skill has no cooldown** with a guaranteed extra use for chained finishers. Imprisoning also **heals himself**, keeping him in the fight through execute windows when victims are caged. He is a **finisher who chains arcs** once a victim is imprisoned and the team has softened HP totals across the line. Without **wounded targets** or early imprison windows, his reset loop, bonus hits, and self-heal on cage never activate.

#### Counter proposal

Against [[Salazer]] the first cage decides the exchange, because every later execute chains off it. Keep your line **above imprison thresholds** with early sustain so his reset loop never starts. Delete him before the first cage with high-damage melee like [[Himmel]] or [[Athalia]], or blunt follow-up with lasting wide ultimates like [[Shemira]] or [[Gwyneth]] once he is committed to a mark.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`, damage `average`
- **Ultimate**: speed `fast`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

summon flying swords to deal damage to an enemy

##### Skill 1

arc strike; extra hit when target is low HP

##### Skill 2

deal massive damage to low-HP enemy and imprison them

##### Legendary+

battle damage taken reduction

##### Mythic+

arc skill has no cooldown at battle start or after imprisoning an enemy, with guaranteed extra use

##### Supreme+

heal self after imprisoning an enemy

### Units improving Salazer

Look for units providing: `ATK` `Max HP` `Shield`  
Common buffers are **Shadewing**, **Thador**, **Kruger**, or **Ravion**.

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)
- **Brutus**
  - Enemy defense via Phys DEF debuff (area, average)
- **Grezhul**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Salazer

- Carolina (1.8 / 5)
- Alsa (1.8 / 5)
- Nerion (1.8 / 5)

### Units that can act as a replacement for Salazer

**Best overall replacement**

- Cecia (73% `Damage` `Crowd Control`)
- Baden (66% `Damage`)
- Gwyneth (61% `Damage` `Crowd Control`)

**Similar Skills**

- Odie (40% `execute`)
- Indris (40% `interrupt`)
- Reinier (25% `interrupt`)

**Damage**

- Himmel (100% `Physical`)
- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)

**Crowd Control**

- Evie (100% `Bind`)
- Eironn (100% `Bind`)
- Arden (100% `Bind`)

### Summary for Salazer

#### Damage types dealt by Salazer

- Physical — Arc, Single target

#### Crowd Control provided by Salazer

- Bind — Single target — `high`

## Satrana

### Satrana's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Fiery Dance (ultimate)
- **Movement**: moving (avg attack range 1.5 tiles); walk speed normal
- **Behavior tags**: `dot-specialist` `heal-inhibitor` `invincibility` `life-drain`
- **Ally composition**: place allies within 2 tiles at battle start (Sparks grant)
- **Damage types**: Magic `high`, Max HP-based damage `low`

#### Play overview

[[Satrana]] goes **invincible during ultimate** while dealing continuous AoE, then arc attacks with **life drain** and Sparks that **ignite enemies for Vitality cuts and DoT** shared with allies. Battle damage reduction helps her stand through the burn setup, ignited foes **lower magic damage taken** for her team, and when all enemies burn her strike **has no cooldown limit**. She peaks once **ignites spread across the line** and her team can exploit the magic mitigation. **Cleanse or short fights** before full ignite leave her cooldown relief inactive.

#### Counter proposal

[[Satrana]]'s fight has two halves: an invincible Fiery Dance opening you cannot punish, then an ignite race where her Sparks partners matter as much as she does. Do **not** dump burst into Fiery Dance. After invulnerability ends, pressure [[Satrana]] and her Sparks partners with mid-fight [[filter:backline-inhibit]] like [[Bonnie]] or [[Nerion]], or lasting wide ultimates like [[Shemira]] or [[Frieren]], before every foe is ignited and her arc cooldown drops. **Cut her Life Drain** with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]] so she cannot out-sustain through the burn setup.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

invincible while dealing continuous AoE damage

##### Skill 1

arc attack gaining Life Drain

##### Skill 2

Sparks buff shared with allies ignites enemies, reducing their Vitality and dealing DoT

##### Legendary+

battle damage taken reduction

##### Mythic+

ignite enemies to reduce magic damage taken for self and allies

##### Supreme+

strike has no cooldown limit when all enemies are ignited

### Units improving Satrana

Look for units providing: `Max HP` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Satrana

- Bonnie (4.7 / 5)

### Units that can act as a replacement for Satrana

**Similar Skills**

- Shakir (57% `heal-inhibitor` `life-drain`)
- Brutus (34% `invincibility` `life-drain`)
- Voracia (34% `dot-specialist` `life-drain`)

**Damage**

- Rolan (100% `Magic`)
- Frieren (100% `Magic`)
- Aster (100% `Magic`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (100% `Vitality`)
- Gwyneth (100% `Vitality`)

**Crowd Control**

- Mehira (100% `Charm`)

### Summary for Satrana

#### Satrana Provides

- Ally DoT on enemies — Area
- Ally grant (Sparks) — Area
- Invincibility — Self

#### Damage types dealt by Satrana

- Magic — Arc, Area
- DoT — Single target
- Max HP-based damage — Arc — `low`

#### Debuffs provided by Satrana

- Vitality — Single target — `average`

#### Crowd Control provided by Satrana

- Charm — Area — `average`

## Scarlita

### Scarlita's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Divine Wrath (Mythic+)
- **Movement**: moving (brief reposition); walk speed fast
- **Behavior tags**: `ally-shielder` `aoe-damage` `execute` `non-ult-utility`
- **Damage types**: Physical `high`

#### Play overview

[[Scarlita]] slashes the ground to **send a wave that knocks foes to the edge**, then charges to **knock down survivors** for a two-step displacement combo across the battlefield. Airborne charges **build power for landing AoE stun**, weakest allies gain shields while she is airborne, and each shield sent **stacks execution potential** for later burst. Enough living allies let her **deal true damage**, and shielded allies also gain Phys and Magic DEF from her protection during air time. She needs **clustered enemies for the wave** and air time to charge before landing on grouped targets across the battlefield. **Sparse formations or burst that grounds her early** waste her knockdown follow-through, execution stacks, and true damage payoff.

#### Counter proposal

[[Scarlita]] **blinks airborne and stays invincible** for up to about 15 seconds, shielding allies and stacking execution, then descends with AoE stun — her ultimate also **knocks lines to the edge**. You **cannot burst her while airborne**. Answer the edge wave with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], and [[filter:unaffected]] like [[Sylphira]] or [[Shakir]], then punish on **descend** with [[Gwyneth]] or lasting [[Shemira]] or [[Frieren]]. Sparse formations blunt the rock wave; collapsing her living allies can force an earlier landing.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`
- **Ultimate**: speed `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

slash ground to create wide wave knocking enemies to edge, then charge to knock down targets

##### Skill 1

charge power while airborne, then descend to deal AoE damage and stun

##### Skill 2

grant weakest ally a shield while airborne, deal AoE damage on landing

##### Legendary+

gain execution stacks for each shield sent while airborne

##### Mythic+

deal true damage when enough allied heroes are alive

##### Supreme+

shielding an ally also increases their Phys and Magic DEF

### Units improving Scarlita

Look for units providing: `ATK` `Execution` `Energy`  
Common buffers are **Ravion**, **Tephesia**, **Rowan**, or **Twins**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)

### Units benefitting most from Scarlita

Scarlita provides Shield to single targets `low`.

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Scarlita

**Similar Skills**

- Ulmus (48% `ally-shielder` `aoe-damage`)
- Cyran (40% `aoe-damage` `execute`)
- Bonnie (34% `aoe-damage` `non-ult-utility`)

**Damage**

- Himmel (100% `Physical`)
- Aneva (100% `Physical`)
- Thador (100% `Physical`)

**Crowd Control**

- Estrilda (81% `Stun` `Knock up` `Knock down`)
- Aurora (68% `Stun`)
- Lorsan (64% `Stun`)

### Summary for Scarlita

#### Scarlita Provides

- Invincibility — Self

#### Damage types dealt by Scarlita

- Physical — All units, Arc, Area

#### Buffs provided by Scarlita

- Shield — Single target — `low`

#### Crowd Control provided by Scarlita

- Unaffected — Self — On skill
- Knock back — All units — `low`
- Knock down — Arc — `low`
- Knock up — Area — `low`
- Stun — Arc — `average`
- Stun — Area — `average`

## Senea

### Senea's behavior

`AFK Stages [S+]`, `Dream Realm [S+]`, `Dream Realm (Endless) [A]`, `PVP [S+]`

- **Signature skill**: Grave Crescendo (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `aoe-damage` `enemy-debuffer` `high-damage-ult` `high-initial-energy` `invincibility`
- **Damage types**: Magic `high`, Max HP-based damage `low`, True damage `average`

#### Play overview

[[Senea]] is a long-range Marksman who **mesmerizes enemies** with normal attacks, lowering their ATK, and turns defeated enemies into **spectral spectators**. Her ultimate begins from high starting Energy and runs a performance of rapid normal attacks with **max HP-based true damage** and max HP reduction. Spectators heal her, return Energy, and throw **true-damage roses** once her solo begins, while she stays **steadfast**. Extra projectiles grow with ally temporary buffs and global waves hit every enemy. She needs kills to build spectators and Energy to keep the performance going, so early burst or Energy denial cuts her output.

#### Counter proposal

[[Senea]] is stopped by denying kills, because each defeated unit feeds the spectators that keep her alive. With three spectators she keeps attacking after death and while stunned, so the window to act is **before the third spectator**. Both of her DEFs are high, so delete her early with [[filter:true-dmg-backline-assassin]] like [[Himmel]] or [[Athalia]], and lock the start of the performance with [[Lily May]] or [[Dunlingr]]. Cut her spectator sustain with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], and do not rely on a bulky tank to stall her, because the max HP reduction shreds it.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, first cast speed `fast`, buffs `average`, debuffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

Passive: normal attacks mesmerize enemies, reducing ATK, and defeated enemies become companions; Active: channel Energy into rapid normal attacks with true damage based on max HP and max HP reduction

##### Skill 1

normal attacks launch extra projectiles that grow with ally temporary buffs; Active: fire multiple projectiles dealing magic damage

##### Skill 2

repeated global AoE magic damage; each companion restores HP and Energy

##### Legendary+

ATK increases during battle, with an extra increase while enough companions are present

##### Mythic+

channeling the ultimate attracts more companions, then a solo phase with steadfast makes companions deal true damage; spirit form after defeat keeps attacking

##### Supreme+

attracts companions when battle starts

### Units improving Senea

Look for units providing: `ATK` `ATK SPD / Haste` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Senea

- Bonnie (4.3 / 5)

### Units that can act as a replacement for Senea

**Best overall replacement**

- Eryndor (62% `Similar Skills` `Debuffs on enemies`)

**Similar Skills**

- Eryndor (100% `aoe-damage` `enemy-debuffer` `high-damage-ult` `high-initial-energy`)
- Marene (53% `aoe-damage` `high-damage-ult` `high-initial-energy` `invincibility`)
- Aster (45% `aoe-damage` `enemy-debuffer` `invincibility`)

**Damage**

- Frieren (100% `Magic` `True damage`)
- Marene (94% `True damage` `Magic`)
- Aster (92% `Magic` `True damage`)

**Debuffs on enemies**

- Eryndor (100% `Max HP` `ATK`)
- Aneva (90% `Max HP`)

### Summary for Senea

#### Senea Provides

- Summoning — Self

#### Damage types dealt by Senea

- Magic — All units, Multiple targets
- Max HP-based damage — Single target — `low`
- True damage — Single target — `average`

#### Debuffs provided by Senea

- ATK — Single target — `low`
- Max HP — Single target — `high`

#### Crowd Control provided by Senea

- Steadfast (Mythic+) — Self — Conditional

## Seth

### Seth's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Shadow Strike (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `assassin` `life-drain`
- **Damage types**: Physical `low`, Lost HP-based damage `average`

#### Play overview

[[Seth]] flashes to a foe for **multi-hit ultimate damage**, then pounces on the **weakest nearby enemy** for repeated assassin pressure between casts. Low enemy HP **grants stat bonuses**, battle ATK rises, and each non-summon defeat **resets pounce cooldown and refunds energy** to chain kills across the fight. Pounce also **shreds extra Phys DEF** when he carries a specific buff, opening tankier targets for follow-up from allies. He chains **assassin resets** in fights with frequent kills and accessible weak marks on the board. Without **finishes or accessible weak targets**, his pounce loop and stat spikes stall out before he can snowball through the enemy line in longer fights.

#### Counter proposal

The first cheap kill is the one to deny: until he converts a low-HP unit, the snowball has not started and the matchup is still open. His ultimate is **invincible during the cast**, and single-target assassins **struggle to pin** him as he relocates. Answer with lasting wide ultimates like [[Shemira]] or [[Frieren]], keep your weakest target **above easy pounce range**, and deny kill chains by bursting him between pounces when he is exposed.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

flash to an enemy and deal multiple attacks

##### Skill 1

pounce on weakest nearby enemy, dealing damage

##### Skill 2

gain stat bonuses when an enemy HP is low

##### Legendary+

battle ATK increase

##### Mythic+

reset pounce cooldown and recover energy on each non-summoned enemy defeat

##### Supreme+

pounce reduces extra Phys DEF when carrying specific buff

### Units improving Seth

Look for units providing: `ATK` `Haste` `CRIT` `Energy` `Physical DEF`  
Common buffers are **Tephesia**, **Shadewing**, **Twins**, or **Kruger**.

- **Thador**
  - Crit (single target, low)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`

### Units benefitting most from Seth

- Florabelle (1.7 / 5)
- Harak (1.7 / 5)
- Gwyneth (1.7 / 5)

### Units that can act as a replacement for Seth

**Best overall replacement**

- Kordan (77% `Damage` `Crowd Control`)
- Faramor (55% `Damage`)
- Athalia (55% `Damage`)

**Similar Skills**

- Kruger (40% `life-drain`)
- Harak (40% `assassin` `life-drain`)
- Shakir (30% `life-drain`)

**Damage**

- Faramor (100% `Physical` `Lost HP-based damage`)
- Athalia (100% `Physical` `Lost HP-based damage`)
- Kordan (100% `Physical` `Lost HP-based damage`)

**Debuffs on enemies**

- Aneva (100% `Phys DEF`)
- Thador (100% `Phys DEF`)
- Velara (100% `Phys DEF`)

**Crowd Control**

- Gwyneth (100% `Bind`)
- Saida (100% `Bind`)
- Evie (100% `Bind`)

### Summary for Seth

#### Seth Provides

- Invincibility — Self

#### Damage types dealt by Seth

- Physical — Single target
- Lost HP-based damage — Single target — `high`

#### Debuffs provided by Seth

- Phys DEF (Supreme+) — Single target — `low`

#### Crowd Control provided by Seth

- Bind — Single target — `low`

## Shadewing

### Shadewing's behavior

`AFK Stages [A+]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [A+]`

- **Signature skill**: Withering Curse (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `dot-specialist` `enemy-debuffer`
- **Damage types**: Magic `low`, DoT `low`, Max HP-based damage `low`, Lost HP-based damage `low`

#### Play overview

[[Shadewing]] applies **sustained DoT scaling on target lost HP** with his ultimate, then dual strikes plus **wound DoT** while converting enemy damage taken into **curse value for a heavy lash** at threshold. Battle ATK climbs, trigger hits **build energy and permanent damage**, and at start he **drains ally HP for lasting ATK and shield** to front-load his scaling. He needs **allies willing to pay the opening HP cost** and sustained damage across the team to fill curse quickly enough for the lash to land on priority targets in longer fights. **Short fights or allies that cannot spare HP** blunt his scaling lash, energy buildup, and self-buff loop across longer fights on the board.

#### Counter proposal

This matchup is a clock: his payoff arrives only once the curse threshold fills, so the fight is won by ending it before then or by starving the damage that feeds it. Pressure [[Shadewing]] and the DoT providers that feed his curse with [[filter:backline-inhibit]] like [[Evie]] or [[Bonnie]] before the threshold fills. Do not wait for the curse threshold; race the setup with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] and finish him before the lash.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `average`, Phys DEF `low`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`, debuffs `average`
- **Ultimate**: speed `slow`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

sustained DoT per second scaling on target lost HP

##### Skill 1

dual strike then sustained wound DoT

##### Skill 2

convert continuous damage taken by enemies into curse value; at threshold, lash out for heavy damage

##### Legendary+

battle ATK increase

##### Mythic+

trigger hits build energy and permanent damage boost

##### Supreme+

drain ally HP at start for lasting ATK boost and shield

### Units improving Shadewing

Look for units providing: `ATK` `Shield` `Energy`  
Common buffers are **Ravion**, **Rowan**, **Twins**, or **Parisa**.

Shadewing also requires units **dealing continuous damage** to enemies

- **Tephesia**
  - ATK (single target, high)
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Continuous damage on enemies via DoT
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Enables Continuous damage on enemies via persistent zone
- **Rolan**
  - ATK (multiple targets, average)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Continuous damage on enemies via persistent zone
- **Daimon**
  - ATK (single target, high)
  - Enables Continuous damage on enemies via DoT
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
  - Enables Continuous damage on enemies via Ally-granted DoT
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Enables Continuous damage on enemies via DoT

### Units benefitting most from Shadewing

**30** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Eryndor (4.4 / 5)
- Bryon (4.1 / 5)
- Arden (4.1 / 5)
- Cryonaia (3.4 / 5)

### Units that can act as a replacement for Shadewing

**Similar Skills**

- Nerion (57% `dot-specialist` `enemy-debuffer`)
- Cecia (48% `dot-specialist` `enemy-debuffer`)
- Kruger (40% `enemy-debuffer`)

**Damage**

- Frieren (100% `Magic` `DoT`)
- Saida (100% `Magic` `DoT`)
- Cyran (100% `Magic` `DoT`)

**Debuffs on enemies**

- Thador (100% `Magic DEF` `Phys DEF`)
- Laios (71% `Magic DEF` `Phys DEF`)
- Evie (50% `Magic DEF`)

### Summary for Shadewing

#### Shadewing Provides

- Debuff application — Single target
- DoT conversion — Single target
- Invincibility — Self
- Damage leech from allies (Supreme+) — Single target

#### Damage types dealt by Shadewing

- Magic — Single target
- DoT — Single target
- Max HP-based damage — All units — `low`
- Lost HP-based damage — Single target — `low`

#### Debuffs provided by Shadewing

- Magic DEF — All units — `low`
- Phys DEF — All units — `average`

## Shakir

### Shakir's behavior

`AFK Stages [A]`, `Dream Realm [B]`, `Dream Realm (Endless) [B]`, `PVP [A]`

- **Signature skill**: Ravaging Claws (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `heal-inhibitor` `life-drain` `temporary-stat-buffer`
- **Damage types**: Physical `high`

#### Play overview

[[Shakir]] **transforms into Wolf Form** to reshape his combat kit, trading single-target strikes for **frontal AoE cleaves** and sustained pressure. In form he gains **Ranged DEF and Life Drain**, helping him survive ranged fire while staying on enemies. His **damage reduction scales with aura allies**, so he peaks when teammates cluster inside his influence zone. A lower **energy threshold sustains transformation** longer, keeping wolf pressure online through extended fights. Third hit also **shaves enemy vitality**, softening targets for follow-up damage. Against **spread lines** or teams that deny his landing zone, wolf uptime and aura scaling stall out.

#### Counter proposal

[[Shakir]] is decided by how tightly his allies stack around him: the carries standing inside his aura are the real target, not Shakir himself. **Shove aura receivers out of the zone** with targeted displacement from [[Lumont]] or [[Pippa]]; enemy-grouping pulls do not evict his packed allies. He is **Unaffected in Wolf Form**, so do not bank on peeling him off the cluster. **Cut Vitality or healing received** with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], with [[Satrana]] or [[Igor]] as matchup-specific recovery blockers, and pressure him with lasting wide ultimates like [[Shemira]] or [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

transform into wolf form, enhancing combat capabilities

##### Skill 1

three consecutive AoE strikes while in Wolf Form

##### Skill 2

gain Ranged DEF and Life Drain while in Wolf Form

##### Legendary+

battle damage taken reduction grows with aura allies

##### Mythic+

transformation sustained at lower energy threshold

##### Supreme+

third hit reduces target vitality

### Units improving Shakir

Look for units providing: `Haste` `Max HP` `Physical DEF`  
Common buffers are **Tephesia**, **Rolan**, **Twins**, or **Solise**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Mikola**
  - Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Phys DEF (single target, average)
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`

### Units benefitting most from Shakir

Shakir provides Damage taken in an area `low` and Haste in an area `average`.

**8** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Mikola (3.5 / 5)
- Mehira (3.4 / 5)
- Lumont (3.1 / 5)
- Soren (3.0 / 5)

### Units that can act as a replacement for Shakir

**Best overall replacement**

- Nara (56% `Damage` `Crowd Control` `Debuffs on enemies`)
- Kordan (55% `Crowd Control` `Damage`)
- Kazim (53% `Damage` `Crowd Control`)

**Buffs on allies**

- Rolan (74% `Damage taken` `Haste`)
- Smokey & Meerky (63% `Haste`)
- Lorsan (63% `Haste`)

**Similar Skills**

- Satrana (57% `heal-inhibitor` `life-drain`)
- Isabella (40% `heal-inhibitor` `temporary-stat-buffer`)
- Kruger (36% `life-drain`)

**Damage**

- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)
- Alna (100% `Physical`)

**Debuffs on enemies**

- Frieren (100% `Vitality`)
- Aneva (100% `Vitality`)
- Gwyneth (100% `Vitality`)

**Crowd Control**

- Frieren (100% `Knock up`)
- Marene (100% `Knock up`)
- Baelran (100% `Knock up`)

### Summary for Shakir

#### Shakir Provides

- Transformation — Self

#### Damage types dealt by Shakir

- Physical — Area, Single target

#### Buffs provided by Shakir

- Damage taken — Area — `low`
- Haste — Area — `average`

#### Debuffs provided by Shakir

- Vitality (Supreme+) — Single target — `average`

#### Crowd Control provided by Shakir

- Unaffected — Self — Form
- Knock up — Single target — `low`

## Shemira

### Shemira's behavior

`AFK Stages [A+]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [A]`

- **Signature skill**: Phantom Procession (ultimate)
- **Movement**: mostly stationary (avg attack range 4.0 tiles); walk speed normal
- **Behavior tags**: `high-damage-ult` `hp-scaling`
- **Damage types**: Magic `high`, Max HP-based damage `low`, True damage `low`

#### Play overview

[[Shemira]] is a short-ranged carry who **sacrifices HP to fuel damage**, firing orb lines and AoE bursts as her health falls. She **summons ghosts** that bombard random enemies, and each hero defeat adds another summon to widen pressure. Energy recovery from attacks scales with summon count, while expired summons convert their remaining power into an all-enemy burst. She needs **healing and protection** to cycle sacrifices long enough to reach her slow ultimate. She shines in long fights after her summon count grows, but early burst or denied sustain leaves her exposed.

#### Counter proposal

Her slow ultimate leaves an early window: a fight that ends before the ghost count grows is one she cannot win. End the first life early with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] when she is exposed, and use [[Lily May]] to catch the ultimate wind-up. Cut the HP recovery that funds sacrifices with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], then race the summon loop with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `low`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

summon ghosts to bombard random enemies

##### Skill 1

HP sacrifice fires orb line, dealing area damage

##### Skill 2

sacrifice HP to deal damage; sacrifice summons for extra AoE damage

##### Legendary+

battle energy recovery from attacks grows with summon count

##### Mythic+

summon expiry converts remaining power to all-enemy damage

##### Supreme+

each hero defeat spawns an extra summon

### Units improving Shemira

Look for units providing: `Shield` `Energy`  
Common buffers are **Evie**, **Shadewing**, **Kordan**, or **Kruger**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Magic DEF debuff (all units, high)
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Shemira

- Bonnie (2.5 / 5)
- Niru (2.3 / 5)
- Vala (1.8 / 5)

### Units that can act as a replacement for Shemira

**Best overall replacement**

- Senea (79% `Damage` `Debuffs on enemies`)
- Sylphira (64% `Damage` `Debuffs on enemies`)
- Lamentis (57% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Baelran (50% `hp-scaling`)
- Zorya (30% `hp-scaling`)
- Eryndor (28% `high-damage-ult`)

**Damage**

- Senea (100% `Magic` `True damage`)
- Frieren (100% `Magic` `True damage`)
- Aster (100% `Magic` `True damage`)

**Debuffs on enemies**

- Senea (100% `Max HP`)
- Aneva (100% `Max HP`)
- Sylphira (100% `Max HP`)

### Summary for Shemira

#### Damage types dealt by Shemira

- Magic — Area, Single target
- Max HP-based damage — Area, Single target — `low`
- True damage — Area, Single target — `low`

#### Debuffs provided by Shemira

- Max HP (EX+10) — Single target — `low`

## Sherlock Holmes

### Sherlock Holmes's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [A]`

- **Signature skill**: Case Closed (ultimate)
- **Movement**: stationary (avg attack range 8.0 tiles); walk speed normal
- **Behavior tags**: `ally-shielder` `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `interrupt` `invincibility` `mark-target` `summoner`
- **Damage types**: Physical `high`

#### Play overview

[[Sherlock Holmes]] settles the fight **before it starts**: a projection of himself brawls with nearby enemies, and everyone who hit it becomes a **Suspect**, with the top damage dealer named the **Culprit**. He then gathers clues every second, and a fully exposed Suspect loses **Energy recovery and basic stats**, faster for the Culprit and for controlled targets. His ultimate cuts all enemy damage and raises their damage taken, doubled on Suspects. Pipe throws blind and weaken Suspects, and Contingency Plan **shields the frontmost and weakest allies** against them. He works best against teams that fight near his mirrored tile and lean on ultimates, and he struggles when the simulation tags low-value units.

#### Counter proposal

Fast PvP fights rarely last long enough for [[Sherlock Holmes]] to finish gathering clues, so the real threat is his **opening silence or disarm** from the pre-battle simulation. Keep carries off his mirrored tile and park a sturdy frontliner there so low-value units become Suspects. Answer his battle-start lockout with **[[filter:unaffected]] like [[Callan]] or [[Ravion]]** on the opening beat (or [[Alna]] on your carry), which cleanses or bypasses silence. While a projection is on the field, Holmes is **invincible** behind the scenes—clear it first with lasting coverage from [[Frieren]] or [[Shemira]], and favor skill-based pressure like [[Ravion]] over normal-attack carries shut down by blind and disarm.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, debuffs `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

pre-battle simulation marks enemies for clue-based Energy and stat cuts; active cuts damage dealt, raises damage taken

##### Skill 1

ranged AoE damage with ATK reduction, plus blind on marked enemies

##### Skill 2

shields the frontmost and weakest allies, reducing damage taken from marked enemies

##### Legendary+

permanent Haste, with extra Haste when a marked enemy is exposed or defeated

##### Mythic+

clone fights in place of the caster, who is invincible; later cuts healing, shields, and adds HP-loss vulnerability

##### Supreme+

marked enemies are silenced or disarmed after the simulation; marked bosses take extra HP loss

### Units improving Sherlock Holmes

Look for units providing: `Haste` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`

### Units benefitting most from Sherlock Holmes

Sherlock Holmes provides Damage taken to multiple targets `average` and Shield to multiple targets `high`.

**5** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Indris (5.0 / 5)
- Alsa (3.5 / 5)
- Carolina (3.2 / 5)
- Eryndor (2.8 / 5)

### Units that can act as a replacement for Sherlock Holmes

**Buffs on allies**

- Himmel (100% `Shield`)
- Hugin (100% `Shield` `Damage taken`)
- Saida (93% `Shield`)

**Similar Skills**

- Aurora (45% `invincibility` `mark-target` `summoner`)
- Sinbad (44% `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `mark-target`)
- Baden (41% `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `invincibility` `summoner`)

**Damage**

- Himmel (100% `Physical`)
- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)

**Crowd Control**

- Pandora (86% `Blind`)

### Summary for Sherlock Holmes

#### Sherlock Holmes Provides

- Debuff application — All units
- Stacked resource — Multiple targets
- Start-of-battle cast — All units
- Summoning — Single target
- Invincibility (Mythic+) — Self

#### Damage types dealt by Sherlock Holmes

- Physical — Area

#### Buffs provided by Sherlock Holmes

- Damage taken — Multiple targets — `average`
- Shield — Multiple targets — `high`

#### Debuffs provided by Sherlock Holmes

- ATK — Area — `average`
- Basic stats — Multiple targets — `average`
- Damage dealt — All units — `low`
- Damage taken — All units — `average`
- Energy — Multiple targets — `low`
- HP loss modifier (EX+10) — Multiple targets — `low`
- Healing (EX+10) — Multiple targets — `average`
- Shield (EX+10) — Multiple targets — `average`
- HP loss modifier (Supreme+) — Single target — `average`

#### Crowd Control provided by Sherlock Holmes

- Blind — Area — `high`
- Disarm (Supreme+) — Single target — `high`
- Silence (Supreme+) — Single target — `high`

## Silven

### Silven's behavior

`AFK Stages [S+]`, `Dream Realm [S]`, `Dream Realm (Endless) [A+]`, `PVP [A]`

- **Signature skill**: Gravity Collapse (Skill 1)
- **Movement**: stationary (avg attack range 12.0 tiles); walk speed normal
- **Behavior tags**: `high-initial-energy` `mark-target` `non-ult-utility`
- **Damage types**: Magic `high`, True damage `average`

#### Play overview

[[Silven]] is a stationary ranged carry built around **flying blade summons** and marks that detonate when a knockdown lands. The ultimate launches blade volleys, while a field skill enhances their output for sustained AoE pressure. Temporary ally buffs grant [[Silven]] **Energy, Penetration, and ATK SPD**, rewarding supportive teammates. Bonus damage against high-HP-ratio targets makes the kit strong into bulky frontliners, while battle ATK SPD growth adds steady scaling. Immune or unmarked targets deny the detonation chain and leave the blade field underpowered.

#### Counter proposal

[[Silven]] cannot reposition, so the matchup is decided by reaching her early or by denying the knockdown that cashes in her marks. Delete this stationary carry before the blade field and refund loop peak with [[filter:phys-backline-assassin]] like [[Ravion]] or [[Himmel]], then pressure the buffers. Prevent marked knockdowns with [[filter:steadfast]] like [[Igor]] or [[Gunnar]] and a separate [[filter:unaffected]] like [[Shakir]] or [[Sylphira]], so the detonation condition fails. If the fight runs long, race the blade loop with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `average`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, damage `high`
- **Ultimate**: speed `fast`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

summon flying blades to attack enemies

##### Skill 1

knock down enemy and detonate marks on them

##### Skill 2

set up a field that enhances flying blades

##### Legendary+

battle ATK speed increase

##### Mythic+

receiving ally buff grants energy, penetration, and ATK SPD

##### Supreme+

deal bonus damage to enemies with high HP ratio

### Units improving Silven

Look for units providing: `ATK` `ATK SPD / Haste` `Energy` `DEF Penetration` `Physical DEF`  
Common buffers are **Shadewing**, **Kordan**, **Kruger**, or **Solise**.

Silven also requires units **buffing them**

- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - ATK SPD (single target, low) `signature fuel`
  - Phys DEF (single target, low)
  - Enables Temporary ally stat buffs via Grants 6 distinct temporary stat buffs to Silven
  - Enemy defense via Magic DEF debuff (single target, low)
- **Fay**
  - ATK (arc, low)
  - ATK SPD (arc, low) `signature fuel`
  - Phys DEF (single target, low)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Silven
  - Enemy defense via Magic DEF debuff (single target, low)
- **Mikola**
  - ATK (all units, high)
  - Phys DEF (multiple targets, average)
  - Enables Temporary ally stat buffs via Grants 4 distinct temporary stat buffs to Silven
- **Evie**
  - ATK (single target, high)
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Silven
  - Enemy defense via Magic DEF debuff (all units, high)
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Enables Temporary ally stat buffs via Grants 1 distinct temporary stat buff to Silven
  - Enemy defense via Magic DEF debuff (all units, high)
- **Koko**
  - ATK (all units, low)
  - Enables Temporary ally stat buffs via Grants 3 distinct temporary stat buffs to Silven
  - Enemy defense via Damage taken debuff (single target, low)

### Units benefitting most from Silven

- Carolina (1.5 / 5)
- Alsa (1.5 / 5)
- Nerion (1.5 / 5)

### Units that can act as a replacement for Silven

**Best overall replacement**

- Sylphira (58% `Damage` `Crowd Control`)

**Similar Skills**

- Kazim (33% `high-initial-energy` `mark-target` `non-ult-utility`)
- Karma (33% `high-initial-energy` `non-ult-utility`)
- Nazrik (30% `mark-target`)

**Damage**

- Aster (100% `Magic` `True damage` `Max HP-based damage`)
- Lamentis (100% `Magic` `True damage` `Max HP-based damage`)
- Sylphira (92% `Magic` `True damage`)

**Crowd Control**

- Frieren (100% `Knock down`)
- Himmel (100% `Knock down`)
- Aneva (100% `Knock down`)

### Summary for Silven

#### Damage types dealt by Silven

- Magic — Single target
- True damage — Single target — `low`

#### Crowd Control provided by Silven

- Knock down — Single target — `average`

## Silvina

### Silvina's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: First Strike (Skill 1)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `assassin` `battle-start-burst` `energy-inhibitor` `heal-inhibitor` `interrupt` `mark-target`
- **Self placement**: nearest symmetrical enemy at battle start (Falling Blossom / First Strike openers)
- **Damage types**: Physical `average`, Lost HP-based damage `low`

#### Play overview

[[Silvina]] opens by **dashing to the closest symmetrical enemy**, landing burst before normal pacing resumes. A brief rapid-strike state and battle-start shield help the opener survive its first exchange. Her ultimate targets the **highest-Energy enemy**, draining that target's Energy before a cast can land. Crit growth and Vitality reduction on rapid hits improve follow-up kills. She shines as an opening assassin against predictable formations, but loses value when no symmetrical target is available or the first dash cannot reach a priority unit.

#### Counter proposal

The matchup is decided at battle start by which symmetrical unit of yours she dashes to, and afterward by who holds the most Energy. Break the symmetrical setup and avoid storing Energy on an exposed backliner. Delete this melee opener early with high-damage melee like [[Himmel]] or [[Zandrok]], interrupt the ultimate with [[Lily May]], and inhibit the threatened caster with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `fast`, damage `average`
- **Ultimate**: speed `fast`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `average`

##### Ultimate

strike the highest-energy enemy, dealing damage and reducing their energy

##### Skill 1

dash to closest symmetrical enemy at battle start, dealing damage

##### Skill 2

normal attacks replaced by rapid strikes briefly at battle start

##### Legendary+

battle crit increase

##### Mythic+

gain a shield at battle start

##### Supreme+

rapid attack hits also reduce target vitality

### Units improving Silvina

Look for units providing: `ATK SPD / Haste` `Shield` `CRIT`  
Common buffers are **Thador**, **Shadewing**, **Kruger**, or **Ravion**.

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
  - Enemy defense via Damage taken debuff (single target, high)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)
- **Grezhul**
  - Shield (single target, low)
  - Enemy defense via Phys DEF debuff (area, average)
- **Aneva**
  - Enemy defense via Phys DEF debuff (area, average)

### Units benefitting most from Silvina

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Silvina

**Best overall replacement**

- Baden (95% `Damage`)
- Hodgkin (72% `Damage` `Debuffs on enemies`)
- Salazer (72% `Damage`)

**Similar Skills**

- Sinbad (57% `assassin` `energy-inhibitor` `heal-inhibitor` `mark-target`)
- Baden (52% `assassin` `battle-start-burst` `energy-inhibitor` `heal-inhibitor`)
- Dunlingr (44% `battle-start-burst` `energy-inhibitor` `heal-inhibitor` `interrupt`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Debuffs on enemies**

- Dunlingr (100% `Energy` `Vitality`)
- Pippa (100% `Energy`)
- Saida (86% `Energy`)

**Crowd Control**

- Berial (81% `Frighten`)
- Pandora (68% `Frighten`)

### Summary for Silvina

#### Silvina Provides

- Marked target (focus fire) — Single target
- Marked target (focus fire) (EX+10) — Area

#### Damage types dealt by Silvina

- Physical — Single target
- Lost HP-based damage — Single target — `low`

#### Debuffs provided by Silvina

- Energy — Single target — `high`
- Vitality (Supreme+) — Single target — `average`

#### Crowd Control provided by Silvina

- Stun — Single target — `high`
- Frighten (EX+10) — Area — `average`

## Sinbad

### Sinbad's behavior

`AFK Stages [B]`, `Dream Realm [B]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Whizzing Edge (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `assassin` `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `mark-target`
- **Damage types**: Physical `high`

#### Play overview

[[Sinbad]] marks the top attacker and top damage-taker, then focuses fire on those roles with **enhanced damage against marked targets**. His ultimate delivers multiple rapid hits to one target for concentrated burst pressure. A follow-up skill attacks twice, while his debuff adapts to the enemy's combat role on each mark. Battle ATK SPD growth keeps his rotation moving through longer fights. He shines when a clear carry can be isolated, but evenly distributed damage or mark-immune lines deny much of his priority targeting.

#### Counter proposal

He has no fixed target, so the shape of your own lineup decides whom he can press and how clean his focus is. Spread damage and avoid presenting one isolated carry; his marks are strongest when both land on the same target. His movement makes pin-burst unreliable, so use lasting coverage like [[Shemira]] or [[Frieren]] and inhibit the marked carry with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]]. Race the mark cycle with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `high`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `average`
- **Non-ultimate**: speed `fast`, debuffs `average`, damage `high`

##### Ultimate

deal multiple rapid damage hits to the enemy

##### Skill 1

mark the top attacker and top damage-taker as priority targets

##### Skill 2

attack target twice

##### Legendary+

battle ATK speed increase

##### Mythic+

debuff adapts to enemy combat role

##### Supreme+

enhanced damage against marked enemy roles

### Units improving Sinbad

Look for units providing: `ATK SPD / Haste` `Energy`  
Common buffers are **Tephesia**, **Parisa**, **Twins**, or **Rolan**.

- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`

### Units benefitting most from Sinbad

- Indris (2.3 / 5)
- Eryndor (2.0 / 5)
- Arden (1.9 / 5)

### Units that can act as a replacement for Sinbad

**Similar Skills**

- Silvina (57% `assassin` `energy-inhibitor` `heal-inhibitor` `mark-target`)
- Kafra (51% `assassin` `enemy-debuffer` `mark-target`)
- Sherlock Holmes (44% `enemy-debuffer` `energy-inhibitor` `heal-inhibitor` `mark-target`)

**Damage**

- Himmel (100% `Physical`)
- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)

**Debuffs on enemies**

- Aneva (51% `ATK SPD` `Vitality` `Phys DEF`)
- Dunlingr (51% `ATK SPD` `Energy` `Vitality`)

### Summary for Sinbad

#### Sinbad Provides

- Marked target (focus fire) — Single target

#### Damage types dealt by Sinbad

- Physical — Single target

#### Debuffs provided by Sinbad

- ATK — Single target — `high`
- Damage taken — Single target — `high`
- ATK SPD (Mythic+) — Single target — `average`
- Energy (Mythic+) — Single target — `low`
- Magic DEF (Mythic+) — Single target — `average`
- Phys DEF (Mythic+) — Single target — `average`
- Vitality (Mythic+) — Single target — `average`

#### Crowd Control provided by Sinbad

- Unaffected — Self — Conditional

## Smokey & Meerky

### Smokey & Meerky's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [A]`, `PVP [C]`

- **Signature skill**: Special Aroma (ultimate)
- **Movement**: stationary (no finite attack range); walk speed slow
- **Behavior tags**: `ally-healer` `aoe-healing` `temporary-stat-buffer`
- **Damage types**: Magic `low`, HP loss `low`

#### Play overview

[[Smokey & Meerky]] anchor fights with a **continuous healing aura** that levels up with each active cast. Allies inside gain ATK and Energy recovery, while another skill instantly heals everyone in the zone. The ATK boost grows with ally count inside the aura, rewarding formations that can stay nearby. A later aura upgrade also increases damage dealt to enemies, blending offense with sustain. The pair underperforms when allies cannot stay inside the zone or when the fight ends before aroma levels build.

#### Counter proposal

Their aroma only helps while the channel keeps running, and control that drops it forces a four-second recreate lockout, which is the window to punish. Break the channel with [[Lily May]] or stun/sleep CC, then shove receivers out of the moving aura with targeted displacement from [[Mehira]] or [[Reinier]]. Use [[Dunlingr]]'s Curelock with [[Ravion]] or [[Himmel]] when ally healing is the snowball lever, and race the long channel with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `average`, Haste `average`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `average`, heal `average`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

create continuous healing aura, each active cast leveling up the aroma

##### Skill 1

boost ATK and recover energy for allies within the aura

##### Skill 2

instant heal all allies inside aura

##### Legendary+

ATK boost grows with more allies inside aura

##### Mythic+

third aura upgrade increases damage dealt to enemies

##### Supreme+

extra healing on each aura use

### Units improving Smokey & Meerky

Look for units providing: `ATK` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Twins**, or **Rolan**.

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Smokey & Meerky

Smokey & Meerky provides ATK in an area `average`, Direct healing in an area `high`, Haste in an area `average`, and Healing over time in an area `high`.

**48** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Alsa (3.4 / 5)
- Dionel (3.1 / 5)
- Lily May (2.7 / 5)
- Silven (2.6 / 5)

### Units that can act as a replacement for Smokey & Meerky

**Best overall replacement**

- Rolan (69% `Healing` `Crowd Control`)

**Buffs on allies**

- Tephesia (64% `Haste` `ATK`)
- Twins (59% `Haste` `ATK`)

**Healing**

- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Solise (100% `Direct healing` `Healing over time` `Healing`)
- Evie (100% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Hewynn (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Fay (100% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Velara (72% `ally-healer` `aoe-healing` `temporary-stat-buffer`)

**Crowd Control**

- Contess (100% `Stun`)
- Rolan (100% `Stun`)
- Frieren (100% `Stun`)

### Summary for Smokey & Meerky

#### Damage types dealt by Smokey & Meerky

- DoT — Area
- HP loss — Area — `low`

#### Buffs provided by Smokey & Meerky

- ATK — Area — `average`
- Direct healing — Area — `high`
- Haste — Area — `average`
- Healing over time — Area — `high`

#### Crowd Control provided by Smokey & Meerky

- Stun (EX+10) — Area — `low`

## Solise

### Solise's behavior

`AFK Stages [A+]`, `Dream Realm [S]`, `Dream Realm (Endless) [A+]`, `PVP [S]`

- **Signature skill**: Life's Embrace (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-healer` `ally-shielder` `aoe-healing`
- **Damage types**: Magic `low`

#### Play overview

[[Solise]] attaches **healing companions** to each non-summoned ally, then blooms them into enhanced forms for extra pressure. Her ultimate continuously heals all allies while companions damage every enemy. Weakest allies receive direct heals and shields when a companion is present, and excess healing is absorbed to unlock additional buffs. Companion damage scales with stored overheal, turning recovery into offense. She needs **clustered allies and fight time**; spread lines or early burst waste the companion setup.

#### Counter proposal

The deciding window is early, before companions bloom; once she channels her ultimate it cannot be interrupted, and the healing engine outpaces most pressure. Break the healing engine with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], then delete her with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]] before blooms mature. Use [[Dunlingr]]'s Curelock with [[Ravion]] or [[Himmel]] when ally healing is the snowball lever; spread so fewer companions benefit from shared recovery. Race a sped-up carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] if the team cannot finish early.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `low`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

continuously heal all allies; companions deal damage to all enemies

##### Skill 1

attach healing companion to each non-summoned ally, which can bloom into enhanced form

##### Skill 2

heal weakest allies; grant shield if companion is present

##### Legendary+

ATK increased further when companion present

##### Mythic+

companion absorbs excess healing to unlock additional buffs for host

##### Supreme+

companion damage scales on stored excess healing

### Units improving Solise

Look for units providing: `ATK`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Contess**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Pang**
  - ATK (multiple targets, average)
- **Sonja**
  - ATK (multiple targets, average)

### Units benefitting most from Solise

Solise provides ATK to single targets `average`, Direct healing to all units `high`, Healing over time to all units `average`, Shield to multiple targets `average`, DEF (Mythic+) to single targets `low`, and Max HP (Mythic+) to single targets `high`.

**34** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Bonnie (5.0 / 5)
- Tephesia (3.7 / 5)
- Phraesto (3.4 / 5)
- Himmel (3.4 / 5)

### Units that can act as a replacement for Solise

**Best overall replacement**

- Rolan (56% `Healing` `Buffs on allies`)

**Buffs on allies**

- Himmel (100% `Shield` `Max HP`)
- Velara (69% `Shield`)
- Rolan (61% `Max HP` `ATK`)

**Healing**

- Rolan (100% `Direct healing` `Healing over time` `Healing`)
- Evie (93% `Direct healing` `Healing over time` `Healing`)
- Smokey & Meerky (79% `Direct healing` `Healing over time` `Healing`)

**Similar Skills**

- Velara (86% `ally-healer` `ally-shielder` `aoe-healing`)
- Ludovic (60% `ally-healer` `aoe-healing`)
- Smokey & Meerky (60% `ally-healer` `aoe-healing`)

**Damage**

- Senea (100% `Magic`)
- Frieren (100% `Magic`)
- Marene (100% `Magic`)

### Summary for Solise

#### Solise Provides

- Ally blessing (Mythic+) — Single target

#### Damage types dealt by Solise

- Magic — All units

#### Buffs provided by Solise

- ATK — Single target — `average`
- Direct healing — All units — `high`
- Healing over time — All units — `average`
- Shield — Multiple targets — `average`
- DEF (Mythic+) — Single target — `low`
- Max HP (Mythic+) — Single target — `high`

#### Crowd Control provided by Solise

- Unaffected — Self — On skill

## Sonja

### Sonja's behavior

`AFK Stages [B]`, `Dream Realm [A]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Crimson Covenant (Skill 1)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `ally-buffer` `aoe-damage` `temporary-stat-buffer`
- **Ally composition**: place allies on left and right at battle start (Crimson Covenant buffs; prioritizes front row)
- **Damage types**: Physical `average`

#### Play overview

[[Sonja]] forms a **battle-start pact with her left and right allies**, continuously raising their stats while all three remain alive. Her ultimate delivers multi-hit damage, then charges through a frontal area while converting part of its damage into self-healing. An area skill stuns nearby enemies twice for soft control at the front. The enhanced bond accumulates bonuses while the partners survive, and battle Haste growth keeps her rotation fluid. She is a frontline buffer who needs flanking allies and dense enemy clusters; without them, her buffs and stun swings underwhelm.

#### Counter proposal

The matchup is about her two flank neighbors more than about her: the pact pays only while all three stand, so the easiest neighbor to reach is the real target. Priority-delete the pact partners with high-damage melee like [[Himmel]] or [[Zandrok]], or inhibit a rear partner with [[filter:backline-inhibit]] like [[Bonnie]]. Do not cluster into her ultimate charge, and do not rely on ult-cancel during its control-immune cast. Race your carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] before Haste growth locks the front.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `fast`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `low`

##### Ultimate

multi-hit then charge through frontal area

##### Skill 1

form pact with left and right allies at battle start, continuously increasing their stats

##### Skill 2

deal damage and stun nearby enemies twice

##### Legendary+

battle haste increase

##### Mythic+

enhanced bond continuously accumulates bonuses while partners live

##### Supreme+

ultimate converts portion of damage dealt to self-healing

### Units improving Sonja

Look for units providing: `ATK` `Haste` `Max HP`  
Common buffers are **Tephesia**, **Rolan**, **Ravion**, or **Twins**.

- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`

### Units benefitting most from Sonja

Sonja provides ATK to multiple targets `average`, DEF to multiple targets `average`, and Magic DEF to multiple targets `low`.

**12** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Hepler (3.3 / 5)
- Silven (2.6 / 5)
- Lily May (2.6 / 5)
- Faramor (2.3 / 5)

### Units that can act as a replacement for Sonja

**Best overall replacement**

- Perseus (68% `Buffs on allies` `Similar Skills` `Crowd Control`)

**Buffs on allies**

- Mikola (76% `Magic DEF` `ATK`)
- Perseus (65% `Magic DEF` `ATK`)
- Rowan (65% `Magic DEF` `ATK`)

**Similar Skills**

- Perseus (100% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Parisa (75% `ally-buffer` `aoe-damage` `temporary-stat-buffer`)
- Tilaya (66% `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Sonja

#### Damage types dealt by Sonja

- Physical — Area

#### Buffs provided by Sonja

- ATK — Multiple targets — `average`
- DEF — Multiple targets — `average`
- Magic DEF — Multiple targets — `low`

#### Crowd Control provided by Sonja

- Immune — Self — On skill
- Stun — Area — `low`

## Soren

### Soren's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Whirlwind Swing (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `counterattack` `self-repositioner`
- **Damage types**: Physical `high`

#### Play overview

[[Soren]] rushes targets with **knockback and stun on collision**, using melee strikes to shove enemies into walls or allies for extra damage and control. His block skill absorbs a powerful incoming attack and resets knockback cooldown, enabling repeated displacement chains. Low HP triggers a Haste boost plus HP and Energy recovery, helping him stay in the brawl after heavy trades. When block triggers, his next melee skill gains extended knockback and bonus damage for a punishing follow-up on clustered foes. Battle Haste growth keeps his repositioning active through longer engagements. He struggles against knockback-immune targets or burst that lands before the block cycle activates.

#### Counter proposal

His damage depends on what stands behind your units, so line position near walls and neighbors decides how much each shove is worth. Keep key units in [[filter:steadfast]] like [[Igor]] or [[Gunnar]], with a separate timing-matched [[filter:unaffected]] like [[Shakir]] or [[Sylphira]] for active charges. Do not cluster into walls; burst this melee frontliner with high-damage melee like [[Himmel]] or [[Zandrok]] before low-HP Haste and recovery turn the trade. If he survives, lasting coverage like [[Shemira]] or [[Gwyneth]] punishes the exposed recovery window.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `average`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

rush to target, knocking back nearby enemies and stunning them on collision

##### Skill 1

melee knock back; collision deals extra damage and stuns

##### Skill 2

block a powerful attack, resetting the knock back skill cooldown

##### Legendary+

combat haste increase

##### Mythic+

low HP triggers haste boost and HP and energy recovery

##### Supreme+

extended knock back on next melee skill when block triggers, dealing extra damage

### Units improving Soren

Look for units providing: `Haste` `Max HP` `Shield` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Twins**, or **Lorsan**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Damian**
  - Haste (multiple targets, high, conditional (frequent)) `signature fuel`
  - ATK SPD via Haste (multiple targets, high, conditional (frequent)) `signature fuel`

### Units benefitting most from Soren

- Carolina (2.1 / 5)
- Alsa (2.0 / 5)
- Nerion (2.0 / 5)

### Units that can act as a replacement for Soren

**Similar Skills**

- Lenya (50% `counterattack` `self-repositioner`)
- Marilee (50% `self-repositioner`)
- Kulu (40% `self-repositioner`)

**Damage**

- Himmel (100% `Physical`)
- Aneva (100% `Physical`)
- Gwyneth (100% `Physical`)

**Crowd Control**

- Perseus (100% `Stun` `Knock back`)
- Scarlita (100% `Stun` `Knock back`)
- Lumont (93% `Stun` `Knock back`)

### Summary for Soren

#### Damage types dealt by Soren

- Physical — Area, Single target

#### Crowd Control provided by Soren

- Cleanse (EX+5) — Self — Conditional
- Knock back — Area — `low`
- Knock back — Single target — `low`
- Stun — Multiple targets — `average`
- Stun — Single target — `average`

## Sylphira

### Sylphira's behavior

`AFK Stages [A]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [S+]`

- **Signature skill**: Grand Finale (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `energy-inhibitor` `high-initial-energy` `interrupt` `life-drain` `mass-cc`
- **Damage types**: Magic `high`, Max HP-based damage `high`

#### Play overview

[[Sylphira]] builds an **active score** that raises ATK and Haste, then unleashes a silencing domain followed by multi-hit strikes. A three-hit skill drains enemy Energy on each connect, while another skill chains control into an area knockdown. Once the score activates, automatic plays cleanse debuffs and recover HP and Energy, keeping [[Sylphira]] self-sufficient through extended fights. Enhanced attacks add true damage and Life Drain between ultimate windows. She combines control, silence, and sustain, but unaffected or silence-immune foes deny much of that disruption.

#### Counter proposal

The fight is decided by how long her score takes to come online: pressure before then can win, while attrition afterward does not. Do not bank on CC or an ult interrupt during her Unaffected or control-immune casts. Pressure the pre-score window with high-damage melee like [[Himmel]] or [[Zandrok]], then cut recovery with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]. If she reaches score, use lasting damage and pressure support rather than feeding a control chain.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

Passive: active score increases ATK and Haste; Active: create silencing domain, then multi-hit target

##### Skill 1

three-hit strike dealing damage and draining enemy energy

##### Skill 2

control then area knock down burst

##### Legendary+

battle haste increase

##### Mythic+

once score activates, auto-play cleanses debuffs and recovers HP and energy

##### Supreme+

enhanced attacks true damage life drain

### Units improving Sylphira

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Ravion**, **Tephesia**, **Twins**, or **Rowan**.

- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Daimon**
  - ATK (single target, high)
- **Shakir**
  - Haste (area, average) `signature fuel`
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)

### Units benefitting most from Sylphira

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Sylphira

**Best overall replacement**

- Baden (53% `Damage` `Debuffs on enemies`)

**Similar Skills**

- Natsu (34% `high-initial-energy` `mass-cc`)
- Lucca (33% `high-initial-energy` `interrupt`)
- Bryon (30% `energy-inhibitor` `high-initial-energy`)

**Damage**

- Athalia (89% `True damage`)
- Lamentis (84% `Magic` `True damage`)
- Marene (81% `Magic` `True damage`)

**Debuffs on enemies**

- Dunlingr (100% `Energy`)
- Baden (100% `Energy` `Max HP`)
- Vala (100% `Energy`)

**Crowd Control**

- Baelran (80% `Knock down`)
- Voracia (80% `Knock down`)
- Himmel (50% `Knock down`)

### Summary for Sylphira

#### Damage types dealt by Sylphira

- Magic — Area, Single target
- Max HP-based damage — Multiple targets, Single target — `high`

#### Debuffs provided by Sylphira

- Energy — Single target — `average`
- Max HP — Single target — `low`

#### Crowd Control provided by Sylphira

- Immune — Self — On skill
- Unaffected — Self — On skill
- Cleanse (Mythic+) — Self — On skill
- Knock down — Area — `average`
- Silence — Area — `low`

## Taichi & Agumon

### Taichi & Agumon's behavior

- **Signature skill**: Gaia Force (ultimate)
- **Movement**: high movement (repositioning skills); walk speed veryfast
- **Behavior tags**: `execute` `high-damage-ult` `hp-loss` `invincibility` `non-ult-utility` `temporary-stat-buffer`
- **Damage types**: Physical `high`, HP loss `high`, Lost HP-based damage `average`

#### Play overview

[[Taichi & Agumon]] keeps the human partner off-field while the companion gains Energy and prepares the first transformation. After transforming, the duo combines repeated area damage with an invincible path through the enemy team. A large temporary shield provides an Unaffected recovery window before converting into healing. The execute gives strong finishing pressure when only one weak enemy remains, while the team-facing ATK bonus rewards allies positioned behind the transformed fighter. Early control or burst before the first ultimate delays the transformation and removes much of the kit.

#### Counter proposal

Pressure has to land before the first transformation: afterward the duo spends much of the fight invincible or Unaffected, so control and burst have little to hit. Deny or delay that transformation with [[Dunlingr]]'s ultimate lockout, then pressure the duo early with [[filter:backline-assassin]] like [[Ravion]] or [[Himmel]]. Do not dump CC into the invincible path or shield window, and keep a durable second target alive so the execute cannot close the fight. Race the first ultimate with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, damage `high`
- **Non-ultimate**: speed `slow`, heal `average`, buffs `average`, damage `average`

##### Ultimate

Passive energy recovery; transformation unlocks repeated area damage and battle stat growth.

##### Skill 1

Dash through all enemies, dealing damage and stun while invincible.

##### Skill 2

Gain a temporary shield and unaffected status, then recover HP from its remainder.

##### Legendary+

Permanently increase ATK after assists or defeats.

##### Mythic+

Inflict HP-loss with an execute against a lone weakened enemy.

##### Supreme+

Temporarily increase allied ATK behind the caster and grant a named ally Energy.

### Units improving Taichi & Agumon

Look for units providing: `ATK` `Max HP` `Shield` `Energy` `DEF Penetration`  
Common buffers are **Ravion**, **Tephesia**, **Rowan**, or **Rolan**.

- **Kordan**
  - ATK (area, average)
  - DEF Penetration (area, high)
  - Enables Buff zone (frontline) via Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`

### Units benefitting most from Taichi & Agumon

Taichi & Agumon provides ATK (Supreme+) in an area `high`.

- Alsa (2.9 / 5)
- Nerion (2.8 / 5)
- Carolina (2.8 / 5)

### Units that can act as a replacement for Taichi & Agumon

**Best overall replacement**

- Perseus (55% `Crowd Control` `Buffs on allies`)
- Estrilda (51% `Crowd Control` `Buffs on allies`)
- Aneva (50% `Damage`)

**Buffs on allies**

- Estrilda (100% `ATK`)
- Evie (100% `ATK`)
- Mikola (100% `ATK`)

**Similar Skills**

- Cryonaia (51% `execute` `high-damage-ult` `invincibility`)
- Rolan (33% `hp-loss` `non-ult-utility` `temporary-stat-buffer`)
- Marene (32% `execute` `high-damage-ult` `invincibility`)

**Damage**

- Aneva (100% `Physical` `HP loss`)
- Yamato & Gabumon (83% `HP loss`)
- Frieren (69% `HP loss`)

**Crowd Control**

- Antandra (100% `Stun`)
- Aster (100% `Stun`)
- Atalanta (100% `Stun`)

### Summary for Taichi & Agumon

#### Taichi & Agumon Provides

- Invincibility — Self

#### Damage types dealt by Taichi & Agumon

- Physical — Area, Single target
- HP loss — Area — `high`
- Lost HP-based damage — Area — `average`

#### Buffs provided by Taichi & Agumon

- ATK (Supreme+) — Area — `high`

#### Crowd Control provided by Taichi & Agumon

- Unaffected — Self — On skill
- Stun — Area — `average`

## Talene

### Talene's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [A+]`, `PVP [B]`

- **Signature skill**: Divine Conflagration (ultimate)
- **Movement**: moving (avg attack range 3.0 tiles); walk speed normal
- **Behavior tags**: `ally-healer` `aoe-damage` `cheat-death`
- **Ally composition**: frontmost ally carries Pyre of Renewal (AoE damage and healing)
- **Damage types**: Magic `high`, Lost HP-based damage `low`

#### Play overview

[[Talene]] consumes HP to shoot flames, and ATK scales with cumulative HP spent over the fight. HP loss heals allies while damaging enemies, turning self-harm into team value whenever the flame cycle continues. On defeat, [[Talene]] transforms and regenerates to resurrect, with faster recovery on the first fall. She also enhances the frontmost ally to deal sustained damage to adjacent enemies. This self-sacrificing specialist needs reliable healing and enough time to repeat flame bursts; without either, scaling and ally enhancement stay modest.

#### Counter proposal

Choose your targets early: her first life and the enhanced frontmost ally carry the fight, while the resurrected flame form cannot be hit. Do not spend burst into that post-defeat form; win the first life and keep the enhanced frontmost ally from carrying the fight. Cut self-recovery with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], while using [[Dunlingr]]'s Curelock with [[Ravion]] or [[Himmel]] to stop the ally-heal snowball. Delete [[Talene]] early with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]] before repeated HP costs scale her ATK, then finish after the flame expires.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `high`

##### Ultimate

consume HP to shoot flames at enemies

##### Skill 1

Passive: HP-loss heals allies, being healed damages enemies; Active: deal damage to enemies

##### Skill 2

transformation on defeat; regeneration to resurrect

##### Legendary+

ATK scales with cumulative HP consumed

##### Mythic+

enhance frontmost ally to deal sustained damage to adjacent enemies

##### Supreme+

regeneration rate increased when defeated for the first time

### Units improving Talene

Look for units providing: `ATK` `Max HP` `Healing`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Smokey & Meerky**.

- **Pandora**
  - ATK (single target, high)
  - Direct healing (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Direct healing (single target, average)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Isabella**
  - ATK (single target, low, conditional (frequent))
  - Direct healing (single target, high)
  - ATK SPD via Haste (single target, low) `signature fuel`
- **Hepler**
  - Max HP (single target, average)
  - Healing over time (multiple targets, high)
- **Hewynn**
  - Healing over time (all units, high)
  - ATK SPD via Haste (single target, average) `signature fuel`

### Units benefitting most from Talene

Talene provides Direct healing to single targets `low`.

- Bonnie (4.3 / 5)

### Units that can act as a replacement for Talene

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Ulmus (60% `aoe-damage` `cheat-death`)
- Tasi (48% `aoe-damage` `cheat-death`)
- Lucius (40% `ally-healer` `aoe-damage`)

**Damage**

- Frieren (100% `Magic`)
- Saida (100% `Magic`)
- Galahad (100% `Magic`)

**Crowd Control**

- Twins (100% `Knock back`)
- Kordan (100% `Knock back`)
- Perseus (100% `Knock back`)

### Summary for Talene

#### Talene Provides

- Cheat death — Self
- Transformation — Self
- Ally DoT on enemies (Mythic+) — Area
- Stacking (Mythic+) — Single target

#### Damage types dealt by Talene

- Magic — All units, Area, Single target
- Lost HP-based damage — All units — `low`

#### Buffs provided by Talene

- Direct healing — Single target — `low`

#### Crowd Control provided by Talene

- Knock back — Area — `low`

## Tasi

### Tasi's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Eternal Dreamscape (ultimate)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `cheat-death` `mass-cc` `self-repositioner`
- **Damage types**: Magic `average`, DoT `average`

#### Play overview

[[Tasi]] opens with AoE sleep that damages all enemies, then leaps to a distant foe for another damage-and-stun sequence. HP sacrifice triggers a transformation that recovers HP while damaging nearby enemies in the alternate form. ATK grows after sleep casts, and post-ultimate Haste tightens the rotation between cycles. Assists or kills grant extra secondary-form uses for longer pressure windows. Sleep-immune targets stall her control package before the forms can cycle.

#### Counter proposal

She is hard to pin all fight long, so the matchup rewards coverage that stays on her wherever she lands rather than burst aimed at one tile. At half HP she transforms into an invincible butterfly, so do not dump burst into that form; single-target pins also struggle as she relocates. Use lasting wide ultimates like [[Shemira]] or [[Frieren]], and catch the sleep wind-up with [[Lily May]] when it becomes interruptible. Cut butterfly recovery with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

AoE sleep all enemies with sustained damage

##### Skill 1

consume HP to stun nearby enemies, then leap to distant enemy to deal damage and stun again

##### Skill 2

transform on HP-loss threshold, recovering HP while dealing damage to nearby enemies

##### Legendary+

ATK grows after sleep cast is active

##### Mythic+

post-ultimate haste and damage reduction, with reduced cooldown on HP-sacrifice skill

##### Supreme+

extra secondary form use gained per assist or kill

### Units improving Tasi

Look for units providing: `ATK` `Haste` `Max HP`  
Common buffers are **Tephesia**, **Rolan**, **Twins**, or **Hugin**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`

### Units benefitting most from Tasi

- Carolina (2.8 / 5)
- Alsa (2.7 / 5)
- Nerion (2.7 / 5)

### Units that can act as a replacement for Tasi

**Similar Skills**

- Ulmus (57% `aoe-damage` `cheat-death`)
- Igor (51% `aoe-damage` `cheat-death` `self-repositioner`)
- Temesia (51% `aoe-damage` `mass-cc` `self-repositioner`)

**Damage**

- Frieren (100% `DoT` `Magic`)
- Thador (100% `DoT`)
- Cyran (100% `DoT` `Magic`)

### Summary for Tasi

#### Tasi Provides

- Invincibility — Self
- Sleep (area) — All units
- Transformation — Self

#### Damage types dealt by Tasi

- Magic — Area
- DoT — All units, Area

#### Crowd Control provided by Tasi

- Sleep — All units — `average`
- Stun — Area — `low`

## Temesia

### Temesia's behavior

`AFK Stages [C]`, `Dream Realm [B]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Knight's Heart (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `aoe-damage` `backline-inhibit` `enemy-debuffer` `interrupt` `mass-cc` `self-repositioner`
- **Damage types**: Physical `high`, Max HP-based damage `high`

#### Play overview

[[Temesia]] charges through the field, dealing path damage and knocking down enemies on her mounted leap ultimate. Direction changes trigger interrupting kicks that weaken foes in her path. Adjacent sword attacks scale on the target's ATK, punishing high-damage frontliners. Repeated charges grant Unaffected status and true damage, while charge hits reduce enemy Phys DEF. Battle ATK grows after the first ultimate, but blocked paths or knockdown resistance blunt her momentum.

#### Counter proposal

She is beatable mainly in her opening charges, before repeated charging locks in Unaffected and she stops respecting control. She relocates too often for assassin pins, and late Unaffected wastes generic CC. Use lasting wide ultimates like [[Shemira]] or [[Frieren]], catch the leap wind-up with [[Lily May]], and answer knockdown with [[filter:steadfast]] like [[Igor]] or [[Gunnar]]. A separate [[filter:unaffected]] like [[Shakir]] or [[Sylphira]] helps only when its window overlaps the leap; end the fight before her charge count locks Unaffected. She takes **reduced damage while charging**, so wait for the landing rather than trading into the charge.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `low`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, buffs `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, debuffs `average`, damage `low`

##### Ultimate

Passive: charge path damage; Active: mount leap knock down and charge speed boost

##### Skill 1

kick interrupts and weakens when charge direction changes

##### Skill 2

sword attacks adjacent scaling on target ATK

##### Legendary+

battle ATK grows after first ultimate activation

##### Mythic+

permanent unaffected and true damage after repeated charges

##### Supreme+

charge hits reduce target Phys DEF

### Units improving Temesia

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `Shield` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Lyca**
  - ATK SPD (all units, average) `signature fuel`
  - Energy (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Temesia

- Indris (2.0 / 5)
- Carolina (1.7 / 5)
- Alsa (1.7 / 5)

### Units that can act as a replacement for Temesia

**Best overall replacement**

- Aneva (50% `Damage` `Crowd Control`)
- Estrilda (50% `Crowd Control`)

**Similar Skills**

- Estrilda (57% `aoe-damage` `enemy-debuffer` `mass-cc` `self-repositioner`)
- Tasi (51% `aoe-damage` `mass-cc` `self-repositioner`)
- Bonnie (45% `aoe-damage` `backline-inhibit` `enemy-debuffer`)

**Damage**

- Himmel (100% `Physical` `True damage`)
- Aneva (100% `Physical` `True damage`)
- Faramor (100% `Physical` `True damage`)

**Debuffs on enemies**

- Saida (100% `Damage dealt`)
- Evie (100% `Damage dealt`)
- Parisa (100% `Damage dealt`)

**Crowd Control**

- Estrilda (100% `Knock down`)
- Lucca (100% `Knock down` `Interrupt`)
- Aneva (87% `Knock down`)

### Summary for Temesia

#### Temesia Provides

- Stacking — Single target
- Execution scaling (Mythic+) — Self

#### Damage types dealt by Temesia

- Physical — Area, Single target
- Max HP-based damage — Single target — `high`

#### Debuffs provided by Temesia

- Damage dealt — Single target — `low`
- Phys DEF (Supreme+) — Area — `low`
- Phys DEF (Supreme+) — Single target — `low`

#### Crowd Control provided by Temesia

- Unaffected (Mythic+) — Self — Conditional
- Interrupt — Single target — `low`
- Knock down — Area — `low`

## Tephesia

### Tephesia's behavior

`AFK Stages [A]`, `Dream Realm [S]`, `Dream Realm (Endless) [S+]`, `PVP [A+]`

- **Signature skill**: Crimson Blessing (ultimate)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed slow
- **Behavior tags**: `ally-buffer` `ally-healer` `aoe-damage` `cc-immunity` `dot-specialist` `enemy-debuffer` `life-drain` `temporary-stat-buffer` `untargetable`
- **Damage types**: Magic `high`, DoT `average`, True damage `average`

#### Play overview

[[Tephesia]] turns the **ally directly in front of her** into a **melee-range vampire thrall**, granting bonus ATK, max HP, damage reduction, and permanent **Unaffected** status while sharing healing from her damage. Because the thrall's range locks to one tile and it receives minimal healing from outside her faction, she pairs best with a **frontline melee carry** who already wants to stay in the thick of combat. Her ultimate deploys a blood circle around the thrall that ticks magic damage, detonates for **scaling true damage** fueled by enemy HP loss, and radiates a permanent **Haste and Life Drain aura** to nearby allies while boosting their melee HP loss. She opens untargetable while the thrall lives, pressures clusters with latched bat DoT, and cripples whoever damages her thrall most with heavy **Haste, ATK, and slow debuffs**. She struggles if the **thrall falls early** or if her team spreads too far from the front line to benefit from the aura.

#### Counter proposal

Matchups against [[Tephesia]] turn on denying her **first ultimate**, because losing her before one cast stops the permanent aura entirely. Her opening untargetable window does **not** block AoE or splash damage, so punish her early with wide pressure like [[Eryndor]] or [[Frieren]], or shut down the cast with [[Dunlingr]] (non-C/H: [[Lily May]]). Skip wasting CC on her Unaffected thrall—[[Contess]]'s expel is the main exception—and cut its self-sustain with **[[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]**. Burn down the melee partner with [[Himmel]] or [[Sylphira]], or shove nearby allies out of her aura with [[Lumont]] or [[Pippa]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `high`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `high`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `average`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

Passive: empowers ally ahead with stats and shared heal; Active: AoE DoT zone, true-damage burst, Haste, and Life Drain

##### Skill 1

sacrifices HP to deal AoE magic damage and attach lingering DoT around the empowered ally

##### Skill 2

marks the top attacker against the empowered ally for magic damage plus Haste, ATK, and movement speed debuffs

##### Legendary+

gains extra Energy while attacking, increased while the empowered ally has high HP

##### Mythic+

makes haste buff a permanent aura with orb healing, grants partner permanent unaffected, and opens untargetable

##### Supreme+

boosts melee HP-loss dealt by allies inside the haste aura

### Units improving Tephesia

Look for units providing: `Max HP` `Healing` `Energy`  
Common buffers are **Rolan**, **Smokey & Meerky**, **Solise**, or **Twins**.

- **Pandora**
  - Direct healing (single target, high)
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Direct healing (single target, average)
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Ravion**
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Daimon**
  - Lifedrain (single target, low)
  - ATK (single target, high)
- **Thador**
  - Direct healing (all units, low)
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Isabella**
  - Direct healing (single target, high)
  - ATK (single target, low, conditional (frequent))
  - ATK SPD via Haste (single target, low) `signature fuel`

### Units benefitting most from Tephesia

Tephesia provides ATK to single targets `high`, Damage taken to single targets `low`, Haste in an area `high`, Life Drain in an area `high`, Max HP to single targets `high`, Direct healing (Mythic+) to single targets `high`, and HP loss modifier (Supreme+) in an area `average`.

**115** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on multiple allies fuel slow signature skills via the signature-fuel weight

These are the **4** strongest pairings: 

- Himmel (5.0 / 5)
- Vala (4.8 / 5)
- Lenya (3.6 / 5)
- Cryonaia (3.1 / 5)

### Units that can act as a replacement for Tephesia

**Best overall replacement**

- Rolan (52% `Healing`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Rolan (43% `ally-buffer` `ally-healer` `cc-immunity` `temporary-stat-buffer`)
- Alna (40% `ally-buffer` `aoe-damage` `cc-immunity` `temporary-stat-buffer`)
- Faramor (40% `ally-buffer` `aoe-damage` `dot-specialist` `temporary-stat-buffer`)

**Damage**

- Frieren (100% `Magic` `DoT` `True damage`)
- Aster (100% `Magic` `DoT` `True damage`)
- Cyran (100% `Magic` `DoT` `True damage`)

**Debuffs on enemies**

- Bonnie (88% `Haste` `ATK`)
- Zorya (88% `Haste` `Movement speed`)
- Aster (73% `Haste` `ATK`)

### Summary for Tephesia

#### Tephesia Provides

- Ally empower — Single target

#### Damage types dealt by Tephesia

- Magic — Area, Single target
- DoT — Area
- True damage — Area — `average`

#### Buffs provided by Tephesia

- ATK — Single target — `high`
- Damage taken — Single target — `low`
- Haste — Area — `high`
- Life Drain — Area — `high`
- Max HP — Single target — `high`
- Direct healing (Mythic+) — Single target — `high`
- HP loss modifier (Supreme+) — Area — `average`

#### Debuffs provided by Tephesia

- ATK — Single target — `high`
- Haste — Single target — `high`
- Movement speed — Single target — `low`

#### Crowd Control provided by Tephesia

- Unaffected (EX+10) — Single target — Permanent
- Untargetable (EX+10) — Self — Start of battle

## Thador

### Thador's behavior

`AFK Stages [S]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [S]`

- **Signature skill**: Darkmoon Pact (Skill 1)
- **Movement**: moving (avg attack range 0.2 tiles); walk speed fast
- **Behavior tags**: `ally-shielder` `enemy-debuffer` `energy-provider` `temporary-stat-buffer`
- **Ally composition**: place lieutenant 1 tile behind at battle prep (Crit + shared shields)
- **Damage types**: Physical `average`, DoT `high`

#### Play overview

[[Thador]] designates a **rear ally bond** that grants Crit, then shields both partners when his active skill fires. His ultimate deals AoE damage and ritual debuffs across the affected line. A frontal arc skill knocks down nearby foes, while battle damage-taken reduction keeps this frontliner standing. When the bonded ally casts an ultimate, [[Thador]] triggers AoE damage plus Phys DEF and Magic DEF reduction on all enemies. HP regeneration continues while the bonded ally lives, so the kit needs a reliable rear partner to realize its shielding, Crit, and debuff payoff.

#### Counter proposal

He is a durable frontliner that is poor value to attack directly, so the matchup is decided by the partner standing behind him. Kill or delay the bonded carry before the partner's ultimate lands instead of focusing [[Thador]] alone. Priority-delete the partner with [[filter:backline-assassin]] like [[Ravion]] or inhibit it with [[filter:backline-inhibit]] like [[Bonnie]], and use [[Lily May]] for [[Thador]]'s own ultimate if it is the win button. Race your carry with [[filter:energy-provider]] like [[Hugin]] or [[Rowan]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `low`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill**: speed `average`, first cast speed `fast`, buffs `average`
- **Ultimate**: speed `slow`, heal `average`, debuffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `high`

##### Ultimate

AoE damage and perform ritual inflicting debuffs on affected enemies

##### Skill 1

Passive: designate rear ally bond granting crit; Active: shield both

##### Skill 2

frontal arc knock down

##### Legendary+

battle damage taken reduction

##### Mythic+

bonded ally casting ultimate triggers AoE damage and Phys and Magic DEF reduction on all enemies

##### Supreme+

passive HP regeneration while bonded ally is alive

### Units improving Thador

Look for units providing: `Max HP` `CRIT`  
Common buffers are **Tephesia**, **Rolan**, **Rowan**, or **Solise**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)

### Units benefitting most from Thador

Thador provides Crit to single targets `low`, Direct healing to all units `average`, Shield to multiple targets `average`, and Energy (EX+10) to single targets `high`.

**46** units include this provider among their top 6 synergy partners. Why the match is common:

- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner
- **Energy at battle start** (or right after) accelerates early Ultimate access for slow-ultimate units

These are the **4** strongest pairings: 

- Cryonaia (5.0 / 5)
- Shemira (5.0 / 5)
- Eryndor (4.4 / 5)
- Marcille (3.9 / 5)

### Units that can act as a replacement for Thador

**Best overall replacement**

- Himmel (52% `Crowd Control` `Healing`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Twins (100% `Direct healing` `Healing`)

**Similar Skills**

- Ravion (60% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Twins (50% `ally-shielder` `energy-provider` `temporary-stat-buffer`)
- Hugin (50% `ally-shielder` `energy-provider` `temporary-stat-buffer`)

**Damage**

- Alna (100% `DoT` `Physical`)
- Faramor (100% `DoT` `Physical`)
- Aneva (96% `DoT` `Physical`)

**Crowd Control**

- Himmel (100% `Knock down`)
- Sylphira (100% `Knock down`)
- Baelran (100% `Knock down`)

### Summary for Thador

#### Damage types dealt by Thador

- Physical — All units, Arc, Area, Single target
- DoT — All units

#### Buffs provided by Thador

- Crit — Single target — `low`
- Direct healing — All units — `average`
- Shield — Multiple targets — `average`
- Energy (EX+10) — Single target — `high`

#### Debuffs provided by Thador

- Crit DMG DEF — Area — `average`
- Magic DEF (Mythic+) — All units — `high`
- Phys DEF (Mythic+) — All units — `high`

#### Crowd Control provided by Thador

- Knock down — Arc — `low`

## Thane

### Thane's behavior

`AFK Stages [B]`, `Dream Realm [A]`, `Dream Realm (Endless) [A+]`, `PVP [A+]`

- **Signature skill**: Thousandfold Edge (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `backline-inhibit` `cc-immunity` `counterattack` `high-damage-ult` `invincibility` `self-repositioner`
- **Damage types**: Physical `average`, True damage `high`

#### Play overview

[[Thane]] opens the fight by **blinking to the rearmost enemy** in each column and forcing a short duel. While dueling he is **unaffected**, and every duel he survives with enough HP heals him and **permanently raises his stats**. Each completed duel also adds hits to his **invincible ultimate**, which marks random enemies and detonates the marks for AoE true damage. Between duels his line slashes keep pressure on the front. He shines against a rear line that cannot burst him early, and he wants **all duels completed with HP to spare**. He struggles when he is **burst below the duel threshold** or when enemies ignore the taunt and finish him first.

#### Counter proposal

[[Thane]] snowballs only if he leaves each duel above its HP threshold, so the matchup is settled in the opening seconds. The rearmost unit in each column is taunted and silenced for the duel, so put a sturdy unit there instead of your carry. Skills and CC will not stop him while he is **unaffected**, so burst him below the survival threshold during the duel with [[Himmel]] or [[Shakir]]. Once his duels are done his ultimate runs while he is **invincible**, so hold burst until it ends instead of spending it mid-cast. Cut the heal that each duel grants with [[filter:heal-inhibitor]] like [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

invincible barrage of physical hits on random enemies that applies marks, then detonates them for AoE true damage; more hits per completed duel

##### Skill 1

battle-start teleport duels against the rearmost enemy in each column: taunt and silence, unaffected, with heal and permanent stat gain on success

##### Skill 2

line AoE multi-hit physical damage that counts as a normal attack; cooldown resets when a duel starts

##### Legendary+

battle ATK SPD increase, higher after a completed duel

##### Mythic+

reduced damage from non-normal attacks with a counterattack, stronger with duel-scaled extra hits that deal true damage and guarantee crits

##### Supreme+

damage dealt increase and damage taken reduction against attacked enemies, which also take extra damage from normal attacks

### Units improving Thane

Look for units providing: `ATK` `ATK SPD / Haste` `Max HP` `Physical DEF` `Magic DEF`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Phys DEF (single target, average)
  - Magic DEF (single target, average)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Phys DEF (multiple targets, average)
  - Magic DEF (multiple targets, average)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Tilaya**
  - Max HP (area, average)
  - DEF (area, high)
  - DEF (area, high)
- **Sonja**
  - ATK (multiple targets, average)
  - DEF (multiple targets, average)
  - DEF (multiple targets, average)

### Units benefitting most from Thane

- Alsa (1.8 / 5)
- Eryndor (1.7 / 5)
- Arden (1.6 / 5)

### Units that can act as a replacement for Thane

**Best overall replacement**

- Faramor (55% `Damage`)
- Aneva (54% `Damage`)
- Baden (52% `Damage`)

**Similar Skills**

- Cryonaia (51% `cc-immunity` `high-damage-ult` `invincibility`)
- Lenya (51% `backline-inhibit` `counterattack` `self-repositioner`)
- Lily May (33% `cc-immunity` `invincibility` `self-repositioner`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)

**Debuffs on enemies**

- Mehira (100% `Damage taken`)
- Kulu (100% `Damage taken`)
- Reinier (100% `Damage taken`)

**Crowd Control**

- Evie (60% `Silence`)
- Indris (60% `Silence`)
- Orion (54% `Silence`)

### Summary for Thane

#### Thane Provides

- Invincibility — Self

#### Damage types dealt by Thane

- Physical — Area, Multiple targets, Single target
- True damage — Area, Single target — `high`

#### Debuffs provided by Thane

- Damage taken (Supreme+) — Single target — `average`

#### Crowd Control provided by Thane

- Unaffected — Self — On ultimate
- Silence — Single target — `average`
- Taunt — Single target — `average`

## Thoran

### Thoran's behavior

`AFK Stages [B]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A]`, `PVP [B]`

- **Signature skill**: Resurrection (Skill 2)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `cheat-death` `counterattack` `hp-loss` `life-drain`
- **Ally composition**: place ally 1 tile behind at battle prep (Soul Pact damage share and revive)
- **Damage types**: Physical `low`, HP loss `low`

#### Play overview

[[Thoran]] charges a slash that adds part of the damage taken during the charge, then gains Life Drain on release. He drains HP from the highest-HP enemy to swell his own pool and revives once at partial HP after his first defeat. Attack-based Energy recovery is higher before the revive, fueling faster early ultimates. He absorbs part of the damage for a bonded ally, and that ally can sacrifice HP to revive him after defeat. This durable frontliner underperforms when enemies deny drain targets or burst through the first life before the revive matters.

#### Counter proposal

[[Thoran]] is Unaffected while charging his ultimate, so do not bank on interrupting that channel; the matchup is decided by how your team handles his first life and the revive. A pact ally behind him can also spend HP to bring [[Thoran]] back once. Cut Vitality or healing received with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]] through both recovery windows, then delete the pact partner with [[filter:backline-assassin]] like [[Ravion]] or inhibit it with [[filter:backline-inhibit]] like [[Bonnie]]. Burst this frontliner with high-damage melee like [[Himmel]] or [[Zandrok]] before revive pays off, and avoid feeding Soul Plunder with your highest-HP unit.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `high`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `fast`, heal `average`, buffs `average`
- **Ultimate**: speed `fast`, buffs `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`

##### Ultimate

charge up, slash in range for damage plus a portion of damage taken during charge, gaining life drain

##### Skill 1

drain HP from highest HP enemy, increasing own HP

##### Skill 2

revive once at partial HP after defeat

##### Legendary+

energy recovery from attacks; higher before revive triggers

##### Mythic+

absorb a portion of damage for bonded ally; on defeat, bonded ally sacrifices HP to revive self

##### Supreme+

ultimate additionally drains HP from enemy

### Units improving Thoran

Look for units providing: `Max HP` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Rowan**, or **Solise**.

- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)

### Units benefitting most from Thoran

- Eryndor (1.7 / 5)
- Bryon (1.6 / 5)
- Arden (1.6 / 5)

### Units that can act as a replacement for Thoran

**Similar Skills**

- Zorya (48% `cheat-death` `life-drain`)
- Brutus (34% `cheat-death` `life-drain`)
- Viperian (34% `hp-loss` `life-drain`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Debuffs on enemies**

- Mehira (100% `Damage taken`)
- Kulu (100% `Damage taken`)
- Thane (100% `Damage taken`)

### Summary for Thoran

#### Thoran Provides

- Cheat death — Self
- Ally positioning link (Mythic+) — Single target

#### Damage types dealt by Thoran

- Physical — Area
- HP loss — Multiple targets, Single target — `low`

#### Debuffs provided by Thoran

- Damage taken — Single target — `average`

#### Crowd Control provided by Thoran

- Unaffected — Self — On skill

## Tilaya

### Tilaya's behavior

`AFK Stages [A]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Wrath of the Wilds (ultimate)
- **Movement**: high movement (repositioning skills); walk speed normal
- **Behavior tags**: `aoe-damage` `temporary-stat-buffer`
- **Damage types**: Physical `average`

#### Play overview

[[Tilaya]] fights behind an **auto-regenerating shield** that fuels both defense and offense. Her ultimate delivers repeated frontal greatsword attacks, and shield regeneration speeds up while casting. A powerful strike restores shield value, while normal attacks gain damage proportional to the current shield. The first shield break permanently improves shield recovery, and battle Vitality growth keeps this tank standing through long trades. [[Tilaya]] peaks when allowed to rebuild the barrier repeatedly; strip or bypass the shield to flatten both her damage and sustain.

#### Counter proposal

She cannot be controlled while the shield stands, so the matchup is decided by how fast it is stripped and what hits the short recovery gap. Do not rely on CC during the barrier or trade into a fully rebuilding Ward. Strip the shield with high-damage melee like [[Himmel]] or [[Zandrok]], or use lasting wide coverage like [[Shemira]] or [[Gwyneth]], then punish the brief recovery gap. Race a carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]] before shield recovery accelerates.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `low`, Defensive Stats `average`, Other Stats `high`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

Passive: gain auto-regenerating shield; Active: repeated frontal greatsword attacks

##### Skill 1

powerful strike that also restores shield value

##### Skill 2

attacks gain extra damage proportional to current shield value

##### Legendary+

battle vitality increase

##### Mythic+

first shield break permanently increases shield recovery amount

##### Supreme+

shield regeneration speed increases while casting ultimate

### Units improving Tilaya

Look for units providing: `ATK` `Max HP` `Shield`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Tilaya

Tilaya provides DEF (EX+10) in an area `high` and Max HP (EX+10) in an area `average`.

**6** units include this provider among their top 6 synergy partners. Why the match is common:

- ally buffs or enablers that match many receivers' benefit stats or Requires labels

These are the **4** strongest pairings: 

- Alna (3.8 / 5)
- Karma (3.5 / 5)
- Hepler (3.3 / 5)
- Laios (2.9 / 5)

### Units that can act as a replacement for Tilaya

**Buffs on allies**

- Solise (82% `Max HP` `Magic DEF` `Physical DEF`)
- Alna (80% `Max HP`)
- Rolan (66% `Max HP`)

**Similar Skills**

- Lorsan (80% `aoe-damage` `temporary-stat-buffer`)
- Sonja (66% `aoe-damage` `temporary-stat-buffer`)
- Perseus (66% `aoe-damage` `temporary-stat-buffer`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

### Summary for Tilaya

#### Tilaya Provides

- Damage absorption (allies) — Self
- Form or stance active — Self

#### Damage types dealt by Tilaya

- Physical — Arc, Single target

#### Buffs provided by Tilaya

- DEF (EX+10) — Area — `high`
- Max HP (EX+10) — Area — `average`

#### Crowd Control provided by Tilaya

- Unaffected — Self — Conditional

## Twins

### Twins's behavior

`AFK Stages [A+]`, `Dream Realm [S+]`, `Dream Realm (Endless) [S+]`, `PVP [S]`

- **Signature skill**: Starlight Waltz (ultimate)
- **Movement**: moving / stationary (two units); walk speed normal
- **Behavior tags**: `ally-buffer` `ally-healer` `ally-shielder` `energy-provider` `temporary-stat-buffer`
- **Ally composition**: place allies on the Stellar Bond line between Elijah and Lailah
- **Damage types**: Magic `low`

#### Play overview

[[Twins]] inspire allied Haste through a linked duo performance, and linked allies become Unaffected during the ultimate. Line links recover linked allies' Energy and HP over sustained casts. One twin shields allies while the other damages and blinds nearby enemies in the same beat. Linked allies borrow each other's best stats, and Haste grows with each repeated performance. [[Twins]] need multiple linked partners in formation; sparse lineups waste their buff and healing channels.

#### Counter proposal

[[Twins]] multiply whoever stands in their link line, so the linked carry, not the pair, is the unit to beat. Race the linked carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]], and inhibit that carry with [[filter:backline-inhibit]] like [[Bonnie]] before the performance completes. Use [[Lily May]] to catch the performance wind-up, not generic CC during its Unaffected window. If a partner is isolated, remove that carry rather than trying to break every bond.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `low`

##### Ultimate

linked duo performance inspires allied haste; linked allies become unaffected

##### Skill 1

form line link channeling blessings to recover linked allies' energy and HP

##### Skill 2

one twin shields allies; the other damages and blinds nearby enemies

##### Legendary+

haste grows each time the performance is repeated

##### Mythic+

same-faction link strengthens bond; permanently enhanced when all linked allies cast ultimate

##### Supreme+

linked allies borrow best stats from each other

### Units improving Twins

Look for units providing: `Haste` `Max HP` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Rolan**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`
- **Kazim**
  - Haste (all units, average) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Twins

Twins provides ATK to multiple targets `high`, Direct healing to multiple targets `average`, Energy to multiple targets `low`, Haste to all units `high`, Shield to multiple targets `low`, Vitality (Mythic+) to multiple targets `high`, Magic DEF (Supreme+) to single targets `low`, and Phys DEF (Supreme+) to single targets `low`.

**92** units include this provider among their top 6 synergy partners. Why the match is common:

- **Haste** / **ATK SPD** buffs on all allies fuel slow signature skills via the signature-fuel weight
- **Energy recovery** helps slow-ultimate units reach their first Ultimate sooner

These are the **4** strongest pairings: 

- Vala (4.0 / 5)
- Alsa (3.7 / 5)
- Nerion (3.3 / 5)
- Carolina (3.3 / 5)

### Units that can act as a replacement for Twins

**Best overall replacement**

- Rolan (62% `Healing`)
- Contess (58% `Healing`)
- Solise (58% `Healing`)

**Buffs on allies**

- Hugin (76% `Shield` `Energy` `Haste` `ATK`)
- Contess (53% `Shield` `ATK`)
- Thador (50% `Shield` `Energy`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Solise (100% `Direct healing` `Healing`)

**Similar Skills**

- Rowan (72% `ally-healer` `energy-provider` `temporary-stat-buffer`)
- Koko (72% `ally-buffer` `ally-healer` `temporary-stat-buffer`)
- Rolan (54% `ally-buffer` `ally-healer` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Crowd Control**

- Pandora (96% `Blind`)
- Aliceth (81% `Blind` `Knock back`)
- Hepler (80% `Blind`)

### Summary for Twins

#### Twins Provides

- Ally positioning link — Multiple targets
- Ally positioning link — Single target
- Ally positioning link — Area
- Shared HP and Energy — Single target
- Ally positioning link (Legendary+) — All units

#### Damage types dealt by Twins

- Magic — Area

#### Buffs provided by Twins

- ATK — Multiple targets — `high`
- Direct healing — Multiple targets — `average`
- Energy — Multiple targets — `low`
- Haste — All units — `high`
- Shield — Multiple targets — `low`
- Vitality (Mythic+) — Multiple targets — `high`
- Magic DEF (Supreme+) — Single target — `low`
- Phys DEF (Supreme+) — Single target — `low`

#### Crowd Control provided by Twins

- Unaffected — Multiple targets — On ultimate
- Unaffected — Self — On skill
- Blind — Area — `average`
- Knock back — Area — `low`

## Ulmus

### Ulmus's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A]`

- **Signature skill**: Way of the Forest (Skill 2)
- **Movement**: moving (stationary when rooted); walk speed slow
- **Behavior tags**: `ally-shielder` `aoe-damage` `cheat-death`
- **Ally composition**: when rooted, shields frontmost ally instead of self
- **Damage types**: Physical `average`, Max HP-based damage `low`

#### Play overview

[[Ulmus]] gains a **shield that damages surrounding enemies when it breaks**, then retreats to take root at low HP. While rooted, he shifts to Energy regeneration and grants a shield to the frontmost ally after his own barrier breaks. His ultimate knocks up a target and adjacent enemies, while displacement extends knockdown duration with bonus damage. Battle Max HP growth adds durability, and shield break knocks back adjacent foes for extra control. He blends tanking, control, and ally protection, but struggles when focused before rooting or when displacement setups fail.

#### Counter proposal

He is hardest to handle while his shield stands and weakest once planted: he is Unaffected while rooted but can still take damage. Do not waste CC on the rooted phase. Answer his knock-up and shield-break shoves with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], plus a separate [[filter:unaffected]] like [[Shakir]] or [[Sylphira]] when the timing overlaps. Burst him before the root with high-damage melee like [[Himmel]] or [[Zandrok]], or finish the planted phase with lasting coverage like [[Shemira]] or [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `high`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, heal `average`, buffs `average`
- **Ultimate**: speed `fast`, heal `average`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, damage `average`

##### Ultimate

Passive: retreat to initial tile and take root when HP is low; Active: knock up target and adjacent enemies

##### Skill 1

gain shield that damages surrounding enemies when it breaks; after rooting, grant shield to frontmost ally instead

##### Skill 2

passive HP regeneration; energy regeneration when rooted instead

##### Legendary+

battle max HP increase

##### Mythic+

displacement extends knock down duration with bonus damage

##### Supreme+

shield break knock back adjacent enemies

### Units improving Ulmus

Look for units providing: `Max HP` `Shield` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Ravion**, or **Solise**.

- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Daimon**
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Perseus**
  - ATK (multiple targets, average)
  - Enables Buff zone (frontline) via Magic DEF (multiple targets, low), Phys DEF (multiple targets, low)

### Units benefitting most from Ulmus

- Kazim (2.9 / 5)

### Units that can act as a replacement for Ulmus

**Best overall replacement**

- Scarlita (54% `Damage` `Crowd Control`)

**Similar Skills**

- Talene (60% `aoe-damage` `cheat-death`)
- Tasi (57% `aoe-damage` `cheat-death`)
- Scarlita (48% `ally-shielder` `aoe-damage`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Crowd Control**

- Scarlita (100% `Knock back` `Knock up`)
- Kordan (88% `Knock back` `Bind` `Knock up`)
- Lumont (84% `Knock back` `Knock up`)

### Summary for Ulmus

#### Ulmus Provides

- Cheat death — Self

#### Damage types dealt by Ulmus

- Physical — Area, Single target
- Max HP-based damage — Area — `low`

#### Crowd Control provided by Ulmus

- Unaffected — Self — Conditional
- Knock up — Area — `low`
- Bind (Mythic+) — Single target — `low`
- Knock back (Supreme+) — Area — `low`

## Vala

### Vala's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: Swift Shift (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `assassin` `energy-inhibitor` `hp-scaling` `mark-target` `self-repositioner` `stealth` `untargetable`
- **Damage types**: Physical `average`, Lost HP-based damage `average`, True damage `average`

#### Play overview

[[Vala]] marks an enemy and prioritizes it, absorbing Energy on each focused attack to starve its rotation. Her ultimate switches between ranged stun and melee true-damage modes as positioning changes. Mode-based skills either reduce enemy Haste or deliver multi-hit burst for flexible offense. ATK grows with each non-summoned enemy defeated, and a marked kill boosts movement speed and Haste. [[Vala]] excels at focused pressure on priority carries, but mark-immune or stealth-heavy lines deny much of her Energy drain and mode switching.

#### Counter proposal

The matchup turns on which of your carries stands farthest back, since that unit takes her battle-start mark and the Energy drain. After a marked kill she becomes untargetable, so do not dump burst into that window. Use lasting coverage like [[Shemira]] or [[Frieren]], catch the stun-mode ultimate with [[Lily May]], and inhibit the marked carry with [[filter:backline-inhibit]] like [[Bonnie]] or [[Evie]]. Race the drain cycle with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `low`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, damage `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `low`

##### Ultimate

switch to ranged mode dealing damage and stun, or melee mode dealing true damage

##### Skill 1

mark an enemy, prioritizing attacks on them and absorbing their energy

##### Skill 2

mode-based: damage and haste reduction, or multi-hit attack

##### Legendary+

ATK grows with each non-summoned enemy defeated

##### Mythic+

marked enemy defeat increases movement speed and haste

##### Supreme+

deal bonus damage to marked enemy

### Units improving Vala

Look for units providing: `ATK` `Haste` `Execution` `Energy`  
Common buffers are **Smokey & Meerky**, **Lorsan**, **Contess**, or **Evie**.

Vala also requires enemies **to be defeated**

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enables Enemy defeat via AoE physical (kills)
- **Tephesia**
  - ATK (single target, high)
  - Haste (area, high) `signature fuel`
  - ATK SPD via Haste (area, high) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Twins**
  - ATK (multiple targets, average)
  - Haste (all units, average) `signature fuel`
  - Energy (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Rolan**
  - ATK (multiple targets, average)
  - Haste (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Enemy defeat via AoE magic (kills)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`

### Units benefitting most from Vala

- Indris (1.7 / 5)
- Carolina (1.5 / 5)
- Alsa (1.5 / 5)

### Units that can act as a replacement for Vala

**Best overall replacement**

- Baden (73% `Damage` `Crowd Control` `Debuffs on enemies`)
- Nazrik (63% `Damage` `Crowd Control`)
- Thane (58% `Damage`)

**Similar Skills**

- Sinbad (40% `assassin` `energy-inhibitor` `mark-target`)
- Berial (40% `assassin` `energy-inhibitor` `stealth`)
- Silvina (36% `assassin` `energy-inhibitor` `mark-target`)

**Damage**

- Himmel (100% `True damage` `Physical`)
- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)

**Debuffs on enemies**

- Granny Dahnie (78% `Energy` `Haste`)
- Berial (78% `Energy` `Damage dealt`)
- Dunlingr (76% `Energy` `Haste`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Vala

#### Vala Provides

- Form or stance active — Self
- Marked target (focus fire) — Single target
- Marked target (focus fire) (Mythic+) — Self

#### Damage types dealt by Vala

- Physical — Single target
- Lost HP-based damage — Single target — `average`
- True damage — Single target — `average`

#### Debuffs provided by Vala

- Energy — Single target — `average`
- Haste — Single target — `high`
- Marked target (focus fire) — Single target — `average`
- Damage dealt (Supreme+ 2) — Single target — `average`

#### Crowd Control provided by Vala

- Untargetable (Mythic+) — Self — Conditional
- Stun — Single target — `average`

## Valen

### Valen's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Thunder Swordwork (ultimate)
- **Movement**: moving (avg attack range 1.4 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `high-initial-energy` `mass-cc`
- **Damage types**: Physical `average`

#### Play overview

[[Valen]] launches multiple strikes within range, then enters a permanent **Invigoration state** that defines his rotation. Three-hit strikes chain lightning to nearby foes while buffed, and another skill delivers AoE lightning only during that state. Repeated buff activations stack ATK, compounding personal damage through the fight, while the lightning AoE adds stun control. [[Valen]] is a buff-gated damage dealer who needs Invigoration uptime and grouped enemies; spread lines shrink both the chain and stun payoff.

#### Counter proposal

[[Valen]] is untouchable during his opening strikes, so the real fight starts only when that window ends. Do not burst during the invincible cast; spread so forked lightning wastes targets and wait for the soft window after it ends. Catch the ultimate wind-up with [[Lily May]], then pressure [[Valen]] with Magic melee like [[Eironn]] or lasting coverage like [[Shemira]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `low`, ATK `average`, Phys DEF `average`, Magic DEF `low`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`, damage `low`
- **Non-ultimate**: speed `fast`, damage `average`

##### Ultimate

launch multiple strikes within range and gain Invigoration buff state

##### Skill 1

three-hit consecutive strikes; chain lightning to nearby during buff

##### Skill 2

AoE lightning burst available only while buffed

##### Legendary+

battle ATK increase

##### Mythic+

permanent buff state; buff activations stack ATK bonus

##### Supreme+

lightning AoE also stuns enemies

### Units improving Valen

Look for units providing: `ATK` `Energy`  
Common buffers are **Shadewing**, **Kruger**, **Tephesia**, or **Twins**.

- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, high)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
  - Enemy defense via DEF Penetration (area, high)
- **Laios**
  - Enemy defense via Phys DEF debuff (area, high)
- **Ravion**
  - ATK (multiple targets, high)
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Enemy defense via Phys DEF debuff (single target, average)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Energy via Energy recovery (120 at battle start, all units) `signature fuel`
  - Enemy defense via Phys DEF debuff (all units, low)
- **Atalanta**
  - Enemy defense via Phys DEF debuff (multiple targets, high)

### Units benefitting most from Valen

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Valen

**Best overall replacement**

- Perseus (92% `Damage` `Crowd Control`)
- Estrilda (84% `Damage` `Crowd Control`)
- Hepler (77% `Damage` `Crowd Control`)

**Similar Skills**

- Natsu (90% `aoe-damage` `high-initial-energy` `mass-cc`)
- Lamentis (60% `aoe-damage` `high-initial-energy` `mass-cc`)
- Arden (60% `aoe-damage` `mass-cc`)

**Damage**

- Gunnar (100% `Physical`)
- Himmel (100% `Physical`)
- Aneva (100% `Physical`)

**Debuffs on enemies**

- Tephesia (100% `Movement speed` `Haste`)
- Galahad (100% `Movement speed` `Haste`)
- Zorya (100% `Movement speed` `Haste`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aurora (100% `Stun`)
- Koko (100% `Stun`)

### Summary for Valen

#### Valen Provides

- Form or stance active — Self
- Invincibility — Self
- Stacking (Mythic+) — Self

#### Damage types dealt by Valen

- Physical — Area, Single target

#### Debuffs provided by Valen

- Haste (Supreme+ 2) — Single target — `low`
- Movement speed (Supreme+ 2) — Single target — `low`

#### Crowd Control provided by Valen

- Stun (Supreme+) — Area — `average`

## Valka

### Valka's behavior

`AFK Stages [C]`, `Dream Realm [A]`, `Dream Realm (Endless) [B]`, `PVP [B]`

- **Signature skill**: Phantom Slasher (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `ally-buffer` `ally-shielder` `counterattack` `high-initial-energy`
- **Damage types**: Physical `high`, Max HP-based damage `low`, True damage `high`

#### Play overview

[[Valka]] applies Panic stacks through normal attacks, then slashes panicked targets for damage and self-healing on ultimate. Multiple sword techniques cost Energy and give flexible offense from melee to mid-range. At battle start, a shield and ally ATK SPD boost support nearby partners while [[Valka]] pressures enemies. Battle ATK SPD growth keeps the rotation fluid, and a free parry counter punishes incoming ultimate damage. While shielded, normal attacks recover bonus Energy; enemies that deny Panic buildup or burst through the shield blunt her kit.

#### Counter proposal

The decisive moment is her ultimate: it arrives quickly once Panic builds, and she is Unaffected while casting it. Do not interrupt that cast or feed Soulshock Riposte with ultimates into her range. Catch the ultimate with [[Lily May]], delete [[Valka]] before Panic completes with true-damage melee like [[Himmel]] or [[Zorya]], and cut self-healing with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]]. Lasting [[Shemira]] pressure from outside riposte range is safer than repeated ultimates into her parry.

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `average`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `low`, ATK `low`, Phys DEF `high`, Magic DEF `high`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, debuffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

Passive: normal attacks apply Panic stacks to target; Active: slash panicked target, dealing damage and self-healing

##### Skill 1

multiple sword techniques at appropriate range cost energy

##### Skill 2

gain a shield and increase ally ATK SPD at battle start

##### Legendary+

battle ATK speed increase

##### Mythic+

counter incoming ultimate damage with free parry counter

##### Supreme+

while shielded gain bonus energy from normal attacks

### Units improving Valka

Look for units providing: `ATK SPD / Haste` `Shield` `Energy`  
Common buffers are **Ravion**, **Contess**, **Tephesia**, or **Rowan**.

- **Mikola**
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - ATK (all units, high)
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Hepler**
  - Shield (multiple targets, high)
  - Protection via Invincibility (single target, once)
- **Daimon**
  - Shield (multiple targets, low)
  - ATK (single target, high)
- **Estrilda**
  - ATK (area, high)
  - Enables Buff zone (enemy backline) via Damage taken (area, average)

### Units benefitting most from Valka

Valka provides ATK SPD to multiple targets `average`.

- Nerion (2.1 / 5)
- Carolina (1.9 / 5)
- Alsa (1.9 / 5)

### Units that can act as a replacement for Valka

**Buffs on allies**

- Dunlingr (100% `ATK SPD`)
- Lyca (100% `ATK SPD`)
- Parisa (62% `ATK SPD`)

**Similar Skills**

- Peggy (60% `ally-buffer` `ally-shielder` `high-initial-energy`)
- Hepler (40% `ally-shielder` `high-initial-energy`)
- Lucca (40% `ally-shielder` `high-initial-energy`)

**Damage**

- Aneva (100% `True damage` `Physical`)
- Faramor (100% `True damage` `Physical`)
- Nara (100% `True damage` `Physical`)

**Debuffs on enemies**

- Aster (100% `Haste`)
- Tephesia (100% `Haste`)
- Velara (100% `Haste`)

**Crowd Control**

- Callan (100% `Knock down` `Stun`)
- Estrilda (100% `Knock down` `Stun`)
- Zorya (100% `Knock down` `Stun`)

### Summary for Valka

#### Damage types dealt by Valka

- Physical — Area
- Max HP-based damage — Single target — `low`
- True damage — Single target — `high`

#### Buffs provided by Valka

- ATK SPD — Multiple targets — `average`

#### Debuffs provided by Valka

- Haste — Single target — `low`

#### Crowd Control provided by Valka

- Unaffected — Self — On skill
- Knock down — Single target — `low`
- Knock down — Area — `low`
- Stun — Single target — `low`

## Velara

### Velara's behavior

`AFK Stages [S+]`, `Dream Realm [S]`, `Dream Realm (Endless) [A+]`, `PVP [B]`

- **Signature skill**: Ruthless Rite (ultimate)
- **Movement**: stationary (no finite attack range); walk speed normal
- **Behavior tags**: `ally-healer` `ally-shielder` `aoe-healing` `backline-inhibit` `temporary-stat-buffer`
- **Damage types**: Magic `average`

#### Play overview

[[Velara]] summons magic circles that awaken around the field, extending to full battlefield coverage once every circle is active. She immobilizes the highest cumulative damage dealer and reduces that target's stats, blunting the main damage source early. One circle awakens at battle start, while nearby debuffed enemies charge circle Energy faster. Haste grows with awakened-circle count, and the circles periodically heal and protect weak allies. Full awakening grants allies Unaffected status and boosts their damage, so fast burst and separated formations deny her best scaling.

#### Counter proposal

Your highest-damage unit is the first thing she locks down, so the fight is decided by whether a second source of damage is ready before the circles awaken. Her allies' debuffs charge nearby circles faster, so pressure [[Velara]] and those providers rather than changing your own damage type. End the setup with [[filter:heal-inhibitor]] like [[Dunlingr]] paired with [[filter:backline-assassin]] like [[Ravion]] or [[Evie]], or race a carry with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `low`
- **Stats**: HP `low`, ATK `high`, Phys DEF `low`, Magic DEF `low`, Haste `high`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, heal `average`, buffs `average`, debuffs `average`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

summon magic circles that awaken to affect nearby units; all circles awakened extends effects to entire battlefield

##### Skill 1

immobilize the highest cumulative damage dealer and reduce their stats

##### Skill 2

awaken one magic circle at battle start; nearby enemies with stat reductions charge circle energy

##### Legendary+

battle haste grows with awakened circle count

##### Mythic+

awakened circles periodically apply effects to the weakest units

##### Supreme+

all circles awakened extends battlefield coverage; subsequent casts make allies unaffected and boost their damage

### Units improving Velara

Look for units providing: `Haste` `Shield` `Energy`  
Common buffers are **Tephesia**, **Hugin**, **Smokey & Meerky**, or **Twins**.

- **Ravion**
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Pandora**
  - Energy (single target, low) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - Energy (area, high) `signature fuel`
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Energy (single target, high) `signature fuel`
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`
- **Daimon**
  - ATK (single target, high)
- **Hewynn**
  - Haste (single target, average) `signature fuel`
  - ATK SPD via Haste (single target, average) `signature fuel`

### Units benefitting most from Velara

Velara provides Basic stats to all units `average`, Direct healing to multiple targets `average`, Shield (Mythic+) to single targets `high`, and Damage dealt (Supreme+) to all units `low`.

- Indris (3.5 / 5)

### Units that can act as a replacement for Velara

**Best overall replacement**

- Solise (95% `Healing` `Buffs on allies` `Similar Skills`)
- Thador (78% `Healing` `Buffs on allies`)
- Himmel (72% `Healing` `Buffs on allies`)

**Buffs on allies**

- Himmel (100% `Shield` `Basic stats`)
- Solise (100% `Shield`)
- Thador (100% `Shield`)

**Healing**

- Contess (100% `Direct healing` `Healing`)
- Rolan (100% `Direct healing` `Healing`)
- Himmel (100% `Direct healing` `Healing`)

**Similar Skills**

- Solise (86% `ally-healer` `ally-shielder` `aoe-healing`)
- Hewynn (86% `ally-healer` `aoe-healing` `temporary-stat-buffer`)
- Smokey & Meerky (72% `ally-healer` `aoe-healing` `temporary-stat-buffer`)

**Damage**

- Rolan (100% `Magic`)
- Senea (100% `Magic`)
- Frieren (100% `Magic`)

**Debuffs on enemies**

- Eironn (56% `Haste` `Magic DEF`)
- Kafra (56% `Haste` `Phys DEF`)

**Crowd Control**

- Gwyneth (100% `Bind`)
- Evie (100% `Bind`)
- Alna (100% `Bind`)

### Summary for Velara

#### Damage types dealt by Velara

- Magic — Single target

#### Buffs provided by Velara

- Basic stats — All units — `average`
- Direct healing — Multiple targets — `average`
- Shield (Mythic+) — Single target — `high`
- Damage dealt (Supreme+) — All units — `low`

#### Debuffs provided by Velara

- Basic stats — All units — `average`
- Haste — Multiple targets — `average`
- Haste — Single target — `high`
- Magic DEF — Single target — `high`
- Phys DEF — Single target — `high`

#### Crowd Control provided by Velara

- Unaffected (Supreme+) — All units — On skill
- Bind — Single target — `high`

## Viperian

### Viperian's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Crimson Waltz (Mythic+)
- **Movement**: mostly stationary (avg attack range 5.0 tiles); walk speed slow
- **Behavior tags**: `aoe-damage` `dot-specialist` `energy-inhibitor` `hp-loss` `life-drain`
- **Damage types**: Magic `average`, HP loss `low`

#### Play overview

[[Viperian]] spends HP to send possessing summons onto every enemy, spreading pressure across the whole line. She drains HP from the healthiest foe to refill herself, while possessed summons periodically damage their hosts for sustained DoT attrition. A high-HP threshold triggers a large AoE burst, punishing healthy formations. Haste growth keeps the rotation moving, and defeated possessed enemies return summons that restore HP and Energy. This DoT and Life Drain specialist needs healing and long fights; without either, the possession loop never fully activates.

#### Counter proposal

[[Viperian]] is Unaffected at battle start and again during her later burst, so control and opener damage have no value in those two windows. Do not dump opener damage into either window. Cut Vitality or healing received with [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]], then delete her after possession deploys with [[filter:backline-assassin]] like [[Ravion]] or [[Nerion]]. Lasting coverage like [[Shemira]] or [[Gwyneth]] keeps pressure on before the burst lands.

#### Stats overview

- **Categories**: Basic Stats `low`, Offensive Stats `average`, Defensive Stats `low`, Other Stats `low`
- **Stats**: HP `high`, ATK `average`, Phys DEF `low`, Magic DEF `low`, Haste `low`, ATK SPD `low`


#### Skill overview

- **Signature skill**: speed `slow`, damage `average`
- **Ultimate**: speed `fast`, heal `average`, damage `average`
- **Non-ultimate**: speed `average`, heal `average`, debuffs `average`, damage `average`

##### Ultimate

spend HP to send possessing summons onto all enemies

##### Skill 1

drain HP from the healthiest enemy

##### Skill 2

possessed summons periodically deal damage to their hosts

##### Legendary+

battle haste increase

##### Mythic+

high HP threshold triggers large AoE damage burst

##### Supreme+

summons return on possessed enemy defeat, restoring HP and energy

### Units improving Viperian

Look for units providing: `Haste` `Energy`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Kordan**.

- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Cassadee**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)
- **Reinier**
  - ATK (single target, low)
  - Enemy defense via Damage taken debuff (single target, high)

### Units benefitting most from Viperian

- Bonnie (3.3 / 5)
- Shadewing (3.3 / 5)
- Niru (2.7 / 5)

### Units that can act as a replacement for Viperian

**Best overall replacement**

- Saida (59% `Damage` `Debuffs on enemies`)
- Ludovic (50% `Damage`)

**Similar Skills**

- Voracia (80% `aoe-damage` `dot-specialist` `energy-inhibitor` `life-drain`)
- Arden (40% `aoe-damage` `dot-specialist`)
- Thoran (34% `hp-loss` `life-drain`)

**Damage**

- Frieren (100% `Magic` `HP loss`)
- Saida (100% `Magic` `HP loss`)
- Ludovic (100% `Magic` `HP loss`)

**Debuffs on enemies**

- Saida (100% `Energy`)
- Rowan (100% `Energy`)
- Dunlingr (100% `Energy`)

### Summary for Viperian

#### Damage types dealt by Viperian

- Magic — All units, Single target
- DoT — All units
- HP loss — All units — `low`

#### Debuffs provided by Viperian

- Energy — Single target — `average`

#### Crowd Control provided by Viperian

- Unaffected — Self — On skill

## Voracia

### Voracia's behavior

`AFK Stages [B]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [B]`

- **Signature skill**: The Main Course (ultimate)
- **Movement**: stationary (avg attack range 10.0 tiles); walk speed normal
- **Behavior tags**: `aoe-damage` `dot-specialist` `enemy-grouping` `energy-inhibitor` `life-drain`
- **Damage types**: Magic `high`, DoT `high`

#### Play overview

[[Voracia]] wants enemies packed together so skills gain **Fervor** and unlock stronger follow-ups. Her ultimate pulls foes to a target point, knocks them down, and converts damage into self-healing. Wide slashes and a persistent damaging zone maintain area pressure, while Devour eventually steals stats and Energy from a high-output enemy. Spread targets, control immunity, and early focus make Fervor difficult to build. [[Voracia]] is strongest when allies keep enemies clustered inside her damage areas.

#### Counter proposal

Two moments decide her fights, the opening pull and the later Devour; stop either one and her zones lose most of their value. Resist the opening pull with [[filter:steadfast]] like [[Igor]] or [[Gunnar]], plus a separate opening [[filter:unaffected]] like [[Callan]], then spread to deny the area follow-up. Pressure the Devour window with [[Lily May]] or [[Dunlingr]]'s ultimate lockout, and use lasting coverage like [[Shemira]] or [[Frieren]] instead of a pin. Cut damage-based recovery with [[filter:heal-inhibitor]] like [[Gwyneth]] or [[Frieren]].

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `high`
- **Stats**: HP `high`, ATK `high`, Phys DEF `high`, Magic DEF `high`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, heal `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, buffs `average`, damage `high`

##### Ultimate

pull enemies together, knock them down, deal area damage, and heal herself

##### Skill 1

slash enemies in the area with an extra Fervor slash

##### Skill 2

roast enemies in an area with continuous magic damage

##### Legendary+

devour the highest-damage enemy to absorb stats and drain Energy

##### Mythic+

devour an enemy and reduce its max HP when The Main Course deals damage

##### Supreme+

increase ATK, with an extra increase after appetite awakens

### Units improving Voracia

Look for units providing: `ATK` `Max HP` `DEF Penetration` `Physical DEF` `Magic DEF`  
Common buffers are **Evie**, **Thador**, **Shadewing**, or **Gunnar**.

- **Alna**
  - Max HP (single target, high)
  - Protection via DMG+CC immunity (single target, recurring)
- **Cassadee**
  - DEF Penetration (single target, average)
  - Enemy defense via Magic DEF debuff (area, average)
- **Eironn**
  - Enemy defense via Magic DEF debuff (multiple targets, high)
- **Alsa**
  - Enemy defense via Magic DEF debuff (area, average)
- **Carolina**
  - Enemy defense via Magic DEF debuff (area, average)
- **Laios**
  - Enemy defense via Magic DEF debuff (area, average)

### Units benefitting most from Voracia

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Voracia

**Similar Skills**

- Viperian (80% `aoe-damage` `dot-specialist` `energy-inhibitor` `life-drain`)
- Aster (45% `aoe-damage` `dot-specialist` `enemy-grouping`)
- Arden (40% `aoe-damage` `dot-specialist`)

**Damage**

- Marene (99% `DoT` `Magic`)
- Gwyneth (96% `DoT`)
- Cryonaia (91% `DoT` `Magic`)

**Debuffs on enemies**

- Aneva (100% `Max HP`)
- Eryndor (100% `Max HP`)
- Baden (100% `Max HP`)

**Crowd Control**

- Estrilda (80% `Knock down` `Displace`)

### Summary for Voracia

#### Voracia Provides

- Enemy grouping — Enemies
- Enhanced form — Self
- Energy steal (Mythic+) — Enemies
- Stat steal (Mythic+) — Self

#### Damage types dealt by Voracia

- Magic — Area
- DoT — Area

#### Debuffs provided by Voracia

- Max HP (Supreme+) — Area — `average`

#### Crowd Control provided by Voracia

- Unaffected — Self — On skill
- Displace — Area — `low`
- Knock down — Area — `average`

## Walker

### Walker's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [C]`

- **Signature skill**: Six-Shot (ultimate)
- **Movement**: moving (avg attack range 2.0 tiles); walk speed slow
- **Behavior tags**: `aoe-damage` `battle-start-burst` `life-drain` `mark-target` `mass-cc` `non-ult-utility`
- **Damage types**: Physical `average`, Max HP-based damage `low`, Lost HP-based damage `low`

#### Play overview

[[Walker]] fires sequential frontal shots that stun each target hit, while normal attacks deal AoE damage for spread pressure. He prioritizes the highest-damage-dealt enemy, gains a buff on that focus, and throws battle-start grenades for AoE damage and stun. Crit DMG growth adds scaling, and the first hit against the marked target grants a shield. He excels as an opening-burst specialist with sustained stun pressure on a priority target, but stun immunity or poor grenade angles stalls the control chain.

#### Counter proposal

The first seconds decide this matchup, since his grenades also shred Phys DEF and the bounty lands on your top damage dealer. The opening chain can decide whether a carry acts. Blunt the ultimate with [[Lily May]], delete [[Walker]] early with high-damage melee like [[Shakir]] or [[Himmel]], and inhibit the marked carry with [[filter:backline-inhibit]] like [[Evie]] or [[Nerion]]. Race the bounty cycle with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `low`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `low`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `fast`, damage `low`
- **Non-ultimate**: speed `fast`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

fire sequential shots at frontal enemies, stunning each

##### Skill 1

normal attacks deal AoE damage

##### Skill 2

prioritize attacking highest-damage-dealt enemy, gaining a buff

##### Legendary+

battle crit damage boost

##### Mythic+

throw grenades at battle start, dealing AoE damage and stunning enemies

##### Supreme+

gain a shield on first hit against the marked target

### Units improving Walker

Look for units providing: `ATK` `Max HP` `Shield` `CRIT`  
Common buffers are **Tephesia**, **Rolan**, **Solise**, or **Twins**.

- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Kordan**
  - ATK (area, average)
  - Enables Buff zone (frontline) via DEF Penetration (area, high), Damage dealt (area, average), Lifedrain (area, average)
- **Mikola**
  - ATK (all units, high)
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Thador**
  - Crit (single target, low)
  - Energy via Energy recovery (350 at battle start, lieutenant) `signature fuel`

### Units benefitting most from Walker

- Carolina (2.1 / 5)
- Alsa (2.0 / 5)
- Nerion (2.0 / 5)

### Units that can act as a replacement for Walker

**Similar Skills**

- Kazim (60% `aoe-damage` `battle-start-burst` `mark-target` `mass-cc` `non-ult-utility`)
- Bonnie (45% `aoe-damage` `battle-start-burst` `non-ult-utility`)
- Eironn (45% `aoe-damage` `battle-start-burst` `mass-cc`)

**Damage**

- Faramor (100% `Physical` `Lost HP-based damage`)
- Ravion (100% `Physical` `Lost HP-based damage`)
- Athalia (100% `Physical` `Lost HP-based damage`)

**Debuffs on enemies**

- Kafra (72% `Phys DEF` `Marked target (focus fire)`)
- Zanie (57% `Phys DEF`)
- Sinbad (57% `Phys DEF`)

**Crowd Control**

- Rolan (100% `Stun`)
- Aster (100% `Stun`)
- Phraesto (100% `Stun`)

### Summary for Walker

#### Damage types dealt by Walker

- Physical — Arc, Single target
- Max HP-based damage — Single target — `low`
- Lost HP-based damage — Single target — `low`

#### Debuffs provided by Walker

- Marked target (focus fire) — Single target — `average`
- Crit Resist (Mythic+) — Arc — `low`
- Phys DEF (Mythic+) — Arc — `low`

#### Crowd Control provided by Walker

- Stun — Single target — `average`
- Stun (Mythic+) — Arc — `average`

## Yamato & Gabumon

### Yamato & Gabumon's behavior

- **Signature skill**: Cocytus Breath (ultimate)
- **Movement**: high movement (repositioning skills); walk speed fast
- **Behavior tags**: `aoe-damage` `aoe-healing` `hp-loss` `mass-cc` `non-ult-utility` `self-repositioner`
- **Damage types**: Magic `high`, DoT `high`, HP loss `high`

#### Play overview

[[Yamato & Gabumon]] supports from the sidelines while the partner transforms after the first ultimate. The transformed form jumps into position to create a damaging area that binds enemies and applies repeated HP-loss. Repeated missiles add broad splash pressure and can lock down a focused target. Nearby allies receive a healing-over-time window after transformation. The duo is strongest after transformation and against grouped enemies, while early burst or spacing that limits missile splash reduces control and sustained area damage.

#### Counter proposal

The duo's threat is locked behind its first ultimate, and afterward the jump zone punishes whichever of your units stands nearest to it. Delay that first cast with [[Dunlingr]]'s ultimate lockout, then pressure the duo early with high-damage melee like [[Himmel]] or [[Zandrok]]. Spread key units so splash and the breath area cover fewer targets, then use cleanse or control immunity to limit the bind. Race the transformation with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Skill overview

- **Signature skill (ult)**: speed `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `average`, first cast speed `fast`, buffs `average`, damage `high`

##### Ultimate

Transform, then leap to an area that inflicts recurring HP-loss and bind.

##### Skill 1

Deal heavy single-target magic damage with smaller adjacent splash damage.

##### Skill 2

Temporarily increase self ATK and Haste.

##### Legendary+

Permanently increase Energy regeneration from attacks after transformation.

##### Mythic+

Distribute area missiles that eventually bind repeatedly hit targets.

##### Supreme+

Heal nearby allies over time after transformation and gain permanent ATK per ally.

### Units improving Yamato & Gabumon

Look for units providing: `ATK` `Haste` `Energy`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Twins**, or **Rolan**.

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
  - Protection via Fatal blow save (multiple targets, once)
- **Alna**
  - Protection via DMG+CC immunity (single target, recurring)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Aliceth**
  - Protection via Fatal blow save (single target, once)
- **Hepler**
  - Protection via Invincibility (single target, once)

### Units benefitting most from Yamato & Gabumon

Yamato & Gabumon provides Healing over time (Supreme+) in an area `high`.

- Bonnie (4.0 / 5)
- Carolina (2.4 / 5)
- Alsa (2.4 / 5)

### Units that can act as a replacement for Yamato & Gabumon

**Healing**

- Evie (91% `Healing over time` `Healing`)
- Smokey & Meerky (83% `Healing over time` `Healing`)
- Solise (74% `Healing over time` `Healing`)

**Similar Skills**

- Tasi (42% `aoe-damage` `mass-cc` `self-repositioner`)
- Rhys (40% `aoe-damage` `self-repositioner`)
- Grezhul (36% `aoe-damage` `hp-loss` `self-repositioner`)

**Damage**

- Frieren (100% `HP loss` `DoT` `Magic`)
- Cryonaia (60% `Magic` `DoT`)
- Voracia (60% `Magic` `DoT`)

**Crowd Control**

- Arden (100% `Bind`)
- Carolina (100% `Bind`)
- Eironn (100% `Bind`)

### Summary for Yamato & Gabumon

#### Damage types dealt by Yamato & Gabumon

- Magic — Area, Single target
- DoT — Area
- HP loss — Area — `high`

#### Buffs provided by Yamato & Gabumon

- Healing over time (Supreme+) — Area — `high`

#### Crowd Control provided by Yamato & Gabumon

- Bind — Area — `average`
- Bind (Mythic+) — Single target — `average`

## Zandrok

### Zandrok's behavior

`AFK Stages [A+]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Rallying Roar (Skill 1)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed fast
- **Behavior tags**: `aoe-damage` `battlefield-modification` `hp-scaling` `temporary-stat-buffer`
- **Damage types**: Physical `low`, Max HP-based damage `low`

#### Play overview

At battle start, [[Zandrok]] sends illusions charging forward that destroy obstacles and inspire passing allies with Max HP, Life Drain, and Haste. His axe slam clears leftover obstacles near the target while dealing HP-based area damage. A ground stomp hits adjacent enemies with damage that scales on Max HP, and [[Zandrok]]'s Max HP grows over the fight while inspire buffs are active. Normal attacks gain bonus damage from Max HP, and excess healing converts into permanent Max HP. He peaks on obstacle-heavy fields with healing support, but open boards waste much of the terrain value and illusion pathing.

#### Counter proposal

[[Zandrok]] is a frontliner whose health pool only grows, so the pool you face in the early fight is the smallest you will see. Pressure [[Zandrok]] and the heal providers before the pool grows; use [[filter:heal-inhibitor]] like [[Frieren]] or [[Gwyneth]] to cut recovery. Delete this melee frontliner with high-damage melee like [[Himmel]] or [[Perseus]], not a single-target rear pin, then finish with lasting coverage like [[Shemira]] or [[Gwyneth]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `low`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `high`, ATK `low`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill**: speed `fast`, buffs `average`
- **Ultimate**: speed `average`
- **Non-ultimate**: speed `fast`, buffs `average`

##### Ultimate

slam axe down, destroying all obstacles in the area

##### Skill 1

summon illusions that destroy obstacles in their path

##### Skill 2

stomp the ground to strike nearby enemies

##### Legendary+

battle max HP increase, further boosted while buff state is active

##### Mythic+

normal attacks deal bonus damage scaling on max HP

##### Supreme+

excess healing converts to permanent max HP gain

### Units improving Zandrok

Look for units providing: `Max HP`  
Common buffers are **Rolan**, **Tephesia**, **Solise**, or **Lorsan**.

- **Kordan**
  - Enables Buff zone (frontline) via DEF Penetration (area, high), ATK (area, average), Damage dealt (area, average), Lifedrain (area, average)
- **Alna**
  - Max HP (single target, high)
- **Shakir**
  - ATK SPD via Haste (area, average) `signature fuel`
  - Enables Buff zone (frontline) via Damage taken (area, high)
- **Hepler**
  - Max HP (single target, average)
- **Himmel**
  - Max HP (multiple targets, average)
- **Tilaya**
  - Max HP (area, average)

### Units benefitting most from Zandrok

Zandrok provides Haste in an area `low` — conditional (frequent), Lifedrain in an area `average` — conditional (frequent), Max HP to multiple targets `low`, and Movement speed in an area `high` — conditional (frequent).

- Kazim (3.0 / 5)
- Zorya (2.7 / 5)
- Dionel (2.7 / 5)
- Lily May (2.6 / 5)

### Units that can act as a replacement for Zandrok

**Similar Skills**

- Tilaya (50% `aoe-damage` `temporary-stat-buffer`)
- Lorsan (48% `aoe-damage` `temporary-stat-buffer`)
- Kordan (41% `hp-scaling` `temporary-stat-buffer`)

**Crowd Control**

- Estrilda (100% `Stun` `Knock up`)
- Scarlita (100% `Stun` `Knock up`)
- Lucca (100% `Stun` `Knock up`)

### Summary for Zandrok

#### Zandrok Provides

- Start-of-battle cast — Allies
- Stacking (Supreme+) — Self

#### Damage types dealt by Zandrok

- Max HP-based damage — Area, Single target — `low`

#### Buffs provided by Zandrok

- Haste — Area — `low` — conditional (frequent)
- Lifedrain — Area — `average` — conditional (frequent)
- Max HP — Multiple targets — `low`
- Movement speed — Area — `high` — conditional (frequent)

#### Crowd Control provided by Zandrok

- Knock up — Area — `low`
- Stun — Area — `low`

## Zanie

### Zanie's behavior

`AFK Stages [A+]`, `Dream Realm [A+]`, `Dream Realm (Endless) [A+]`, `PVP [B]`

- **Signature skill**: Vein Pulse (ultimate)
- **Movement**: moving (avg attack range 1.0 tiles); walk speed normal
- **Behavior tags**: `summoner`
- **Damage types**: Physical `low`

#### Play overview

[[Zanie]] trades part of her Max HP to deploy laser turrets, then boosts ATK and ATK SPD for herself and the turrets on ultimate. A gun turret targets enemies near the laser turrets at battle start, while repairs restore turret HP and grant shields. One turret can be upgraded, and laser attacks apply burn for steady pressure. Battle DEF Penetration growth improves damage over time. This summon-dependent specialist needs turrets alive; early turret destruction or a denied setup window leaves [[Zanie]] weakened.

#### Counter proposal

Her turrets act as bodies on the board, so the fight is decided by how quickly area damage clears them rather than by reaching her directly. Collapse the turrets before linked lasers and burn scale; lasting wide coverage like [[Shemira]] or [[Frieren]] clears bodies without chasing a pin. Then delete [[Zanie]] with [[filter:assassin-delete]] like [[Ravion]] or [[Himmel]], and catch the buff ultimate with [[Lily May]] if it is the win condition. Race the setup with [[filter:energy-provider]] like [[Thador]] or [[Hugin]].

#### Stats overview

- **Categories**: Basic Stats `average`, Offensive Stats `high`, Defensive Stats `average`, Other Stats `average`
- **Stats**: HP `average`, ATK `low`, Phys DEF `low`, Magic DEF `low`, Haste `average`, ATK SPD `high`


#### Skill overview

- **Signature skill (ult)**: speed `slow`, buffs `average`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`

##### Ultimate

Passive: reduce max HP to deploy laser turrets; Active: boost ATK and ATK speed for self and turrets

##### Skill 1

battle-start deploy gun turret that targets enemies near laser turrets

##### Skill 2

repair turrets restoring HP and granting shields

##### Legendary+

battle penetration increase

##### Mythic+

upgrade a turret to make it more powerful

##### Supreme+

laser turret attacks apply burn to enemies hit

### Units improving Zanie

Look for units providing: `ATK` `ATK SPD / Haste` `DEF Penetration`  
Common buffers are **Tephesia**, **Smokey & Meerky**, **Parisa**, or **Twins**.

- **Peggy**
  - ATK (all summons, high)
  - DEF via DEF (all summons, high)
  - Damage dealt via Damage dealt (all summons, average)
  - Ranged damage via Ranged damage (all summons, average)
- **Pandora**
  - ATK (single target, high)
  - Energy via Energy recovery (1000 at battle start, single target) `signature fuel`
- **Aurora**
  - Haste (all summons, high)
  - Damage dealt via Damage dealt (all summons, low)
  - Damage taken via Damage taken (all summons, low)
- **Ravion**
  - ATK (multiple targets, high)
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Energy via Energy recovery (150 early objective, multiple targets) `signature fuel`
- **Rowan**
  - ATK (single target, high)
  - Energy via Energy recovery (energy potion, start of battle) `signature fuel`
- **Daimon**
  - ATK (single target, high)

### Units benefitting most from Zanie

- Florabelle (1.7 / 5)
- Harak (1.7 / 5)
- Gwyneth (1.7 / 5)

### Units that can act as a replacement for Zanie

**Similar Skills**

- Florabelle (50% `summoner`)
- Aurora (33% `summoner`)
- Hodgkin (30% `summoner`)

**Debuffs on enemies**

- Ravion (100% `Phys DEF` `ATK`)
- Sinbad (100% `Phys DEF` `ATK`)
- Atalanta (96% `Phys DEF` `ATK`)

**Crowd Control**

- Aliceth (100% `Knock back` `Stun`)
- Nerion (100% `Knock back` `Stun`)
- Perseus (100% `Knock back` `Stun`)

### Summary for Zanie

#### Zanie Provides

- Summoning — Self
- Summoning — Single target

#### Damage types dealt by Zanie

- Physical — Single target
- DoT — Single target

#### Debuffs provided by Zanie

- ATK (Supreme+) — Single target — `average`
- Phys DEF (Supreme+) — Single target — `average`

#### Crowd Control provided by Zanie

- Knock back — Single target — `low`
- Stun — Single target — `low`

## Zorya

### Zorya's behavior

`AFK Stages [C]`, `Dream Realm [C]`, `Dream Realm (Endless) [C]`, `PVP [A+]`

- **Signature skill**: Guardian's Ring (ultimate)
- **Movement**: moving (inactive while dormant); walk speed slow
- **Behavior tags**: `cheat-death` `hp-scaling` `life-drain`
- **Damage types**: Magic `high`, Lost HP-based damage `average`

#### Play overview

[[Zorya]] cycles dormant and awake states, jumping to nearby enemies for AoE damage on each awakening. While awake she gains Life Drain and damage reduction, and her aura slows enemy Haste while boosting her own. Damage scales with nearby enemy count, rewarding clustered foes. A fatal blow forces immediate dormancy and ends the active window. [[Zorya]] needs clustered enemies; spread lines waste her cycles and delay the pressure loop.

#### Counter proposal

She cannot be hurt while dormant, so the fight is decided by the delayed window after she wakes and her stone skin fades. Do not attack during dormancy or dump opener burst into her fading stone skin; the real delete window starts after that reduction expires. Use sustained coverage from [[Gwyneth]], [[Shemira]], or amp'd [[Frieren]] then, and spread so nearby-enemy scaling and repeated jumps hit fewer units. Her fatal-blow trigger returns her to dormancy, so treat that reset as a second delayed vulnerability.

#### Stats overview

- **Categories**: Basic Stats `high`, Offensive Stats `average`, Defensive Stats `high`, Other Stats `average`
- **Stats**: HP `average`, ATK `average`, Phys DEF `average`, Magic DEF `average`, Haste `average`, ATK SPD `average`


#### Skill overview

- **Signature skill (ult)**: speed `average`, heal `average`, buffs `average`, damage `high`
- **Non-ultimate**: speed `fast`, heal `average`, buffs `average`, debuffs `average`, damage `average`

##### Ultimate

alternate dormant and awake states; each awakening jumps to nearby enemies, dealing damage

##### Skill 1

Passive: reduce damage taken on awaken; Active: knock down enemies in front

##### Skill 2

Passive: awaken increases life drain; Active: deal multiple hits to nearby enemies

##### Legendary+

battle damage dealt grows with surrounding enemy count

##### Mythic+

awaken creates aura reducing enemy haste and movement speed, boosting own haste

##### Supreme+

fatal blow triggers immediate transition to dormant state

### Units improving Zorya

Look for units providing: `ATK` `Haste` `Max HP` `Energy`  
Common buffers are **Tephesia**, **Rolan**, **Lorsan**, or **Solise**.

Zorya also requires allies **casting ultimates**

- **Ravion**
  - ATK (multiple targets, high)
  - Haste (multiple targets, average) `signature fuel`
  - Energy (multiple targets, average) `signature fuel`
  - ATK SPD via Haste (multiple targets, average) `signature fuel`
  - Enables Ally Ultimate casts via Energy recovery (Ultimate pace)
  - Protection via Fatal blow save (multiple targets, once)
- **Rowan**
  - ATK (single target, high)
  - Energy (area, high) `signature fuel`
  - Enables Ally Ultimate casts via Energy recovery (Ultimate pace)
- **Twins**
  - ATK (multiple targets, average)
  - Haste (all units, average) `signature fuel`
  - Energy (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (all units, average) `signature fuel`
  - Enables Ally Ultimate casts via Energy recovery (Ultimate pace)
- **Lyca**
  - Energy (all units, average) `signature fuel`
  - ATK SPD (all units, average) `signature fuel`
  - Enables Ally Ultimate casts via Energy recovery (Ultimate pace)
- **Mikola**
  - ATK (all units, high)
  - Haste (multiple targets, low) `signature fuel`
  - ATK SPD via Haste (multiple targets, low) `signature fuel`
  - Enables Buff zone (frontline) via Ranged DEF (multiple targets, average), Direct healing (multiple targets, low)
- **Pandora**
  - ATK (single target, high)
  - Energy (single target, low) `signature fuel`
  - Enables Ally Ultimate casts via Energy recovery (Ultimate pace)

### Units benefitting most from Zorya

- Carolina (2.4 / 5)
- Alsa (2.4 / 5)
- Nerion (2.4 / 5)

### Units that can act as a replacement for Zorya

**Similar Skills**

- Thoran (48% `cheat-death` `life-drain`)
- Igor (41% `cheat-death` `life-drain`)
- Baelran (40% `hp-scaling`)

**Damage**

- Kordan (96% `Lost HP-based damage`)
- Faramor (80% `Lost HP-based damage`)
- Athalia (80% `Lost HP-based damage`)

**Debuffs on enemies**

- Galahad (100% `Movement speed` `Haste`)
- Aneva (68% `Movement speed`)
- Bonnie (61% `Haste`)

**Crowd Control**

- Callan (100% `Stun` `Knock down`)
- Estrilda (100% `Stun` `Knock down`)
- Scarlita (94% `Stun` `Knock down`)

### Summary for Zorya

#### Zorya Provides

- Invincibility — Self
- Cheat death (Supreme+) — Self

#### Damage types dealt by Zorya

- Magic — Arc, Area
- Lost HP-based damage — Area — `high`

#### Debuffs provided by Zorya

- Haste (Mythic+) — Area — `high`
- Movement speed (Mythic+) — Area — `high`

#### Crowd Control provided by Zorya

- Steadfast — Self — Form
- Unaffected (EX+10) — Self — Conditional
- Knock down — Arc — `average`
- Stun — Area — `average`
