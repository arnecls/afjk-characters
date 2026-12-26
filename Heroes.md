# AFK Journey Heroes

Skill data sourced from [AFK Journey Wiki](https://afk-journey.fandom.com/wiki/Hero/List), with gaps filled from [Yaphalla Heroes](https://www.yaphalla.com/heroes).
Meta tiers from [Prydwen tier list](https://www.prydwen.gg/afk-journey/tier-list).
Summaries live in [heroes-overview.md](heroes-overview.md) (see `scripts/generate-heroes-overview.py`).

## Aliceth - Radiant Wings

*Celestial · Marksman · Physical*

A Marksman who transforms her wings into a mighty bow and empowers an ally with divine power to strike enemies under her mark.

### Ultimate

**Radiant Rain**
*Unlocks at Level 1*

- Skill Range: 8 tiles
- Initial Energy: 0

Aliceth flies into the air and fires 6 volleys of 3 arrows in rapid succession at an enemy. Each arrow deals 100% (ATK-based) + 10% (SP-based) damage, plus extra damage equal to 5% of the enemy's lost HP. The extra damage cannot exceed 50% (ATK-based). Aliceth remains invincible while airborne.

- Level 2 — Unlocks at Level 51: Increases the base damage of each arrow to 105% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the base damage of each arrow to 110% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the base damage of each arrow to 115% (ATK-based) + 10% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the base damage of each arrow to 120% (ATK-based) + 10% (SP-based).

### Skill1

**Guiding Light**
*Unlocks at Level 11*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: 8 tiles

Passive. Aliceth grants an ally Brightfeather, prioritizing the nearest ally in her row. After that, ally deals ranged damage 3 times, they unleash a feather for an additional strike, dealing 120% (ATK-based) + 20% (SP-based) damage. This strike can occur once every 0.5s. If the ally granted Brightfeather is a ranged unit, their normal attack range is increased by 5 tiles. The ally loses Brightfeather if they are defeated. Active. Aliceth shoots a charged arrow at enemy, dealing 380% (ATK-based) + 50% (SP-based) damage, knocking them back 6 tiles, and stunning them for 2.5s.

- Level 2 — Unlocks at Level 71: Increases the damage of the charged arrow to 420% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage of the charged arrow to 460% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage of the charged arrow to 500% (ATK-based) + 50% (SP-based).

### Skill2

**Sealed Fate**
*Unlocks at Level 31*

- Skill Range: Global

When a battle starts, Aliceth places her Mark of Judgement on the farthest enemy. She and allies with Brightfeather both prioritize attacking the marked enemy, and their attacks against that enemy gain an extra 35 + 5 (SP-based) Penetration. Passive. After Aliceth locks on the same enemy for 6s or casts her Ultimte, the Mark of Judgement is enhanced. The enchanted mark allows her to instantly defeat the marked enemy if her attack reduces the enemy's HP below 300% (ATK-based) + 30% (SP-based). If the marked enemy is defeated or becomes untargetable, Aliceth shifts the mark to a new enemy, resetting the mark's duration counter.

- Level 2 — Unlocks at Level 91: Increases the extra Penetration applied to Aliceth and her ally's attacks against the marked enemy by 40 + 5 (SP-based).
- Level 3 — Unlocks at Level 151: Increases the extra Penetration applied to Aliceth and her ally's attacks against the marked enemy by 45 + 5 (SP-based).
- Level 4 — Unlocks at Level 211: Increases the extra Penetration applied to Aliceth and her ally's attacks against the marked enemy by 50 + 5 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Aliceth increases her ATK by 9% in battle. After the first enemy affected by her Mark of Judgement is defeated, Aliceth and allies with Brightfeather gain an extra 6% ATK.

- Level 2: Aliceth increases her ATK by 13% in battle. After the first enemy affected by her Mark of Judgement is defeated or becomes untargetable, Aliceth and allies with Brightfeather gain an extra 8% ATK.
- Level 3: Aliceth increases her ATK by 16% in battle. After the first enemy affected by her Mark of Judgement is defeated or becomes untargetable, Aliceth and allies with Brightfeather gain an extra 10% ATK.

### Ex. Skill

**Aegis Wings**
*Unlocks at Mythic+*

- Skill Range: 4 tiles

The first time Aliceth or an ally with Brightfeather takes a fatal blow, Aliceth prevents their defeat. The affected hero instead becomes invincible for 1.5s and recovers 30% (HP-based). Afterward, Aliceth or the ally is moved to a safe spot within 4 tiles. But allies who are unaffected or steadfast will not be moved. This skill can trigger once per hero.

- Level 2 — Unlocks at EX. +5: The affected hero recovers 35% (HP-based).
- Level 3 — Unlocks at EX. +10: The affected hero recovers 40% (HP-based).
- Level 4 — Unlocks at EX. +15: For every 4 feather unleashed by an ally with Brightfeather, a burst of light erupts, dealing 330% (ATK-based) damage to adjacent enemies and blinding them for 3s. Blinded enemies lose 40% (ATK-based) HP per second.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

For every 4 feathers unleashed by an ally with Brightfeather, Aliceth's Radiant Rain is enhanced to fire 1 extra arrow volley for the rest of the battle. Through this, she can fire up to 6 extra arrow volleys in total.

## Alna - Frozen Mother

*Celestial · Tank · Physical*

A stalwart Tank who summons swirling snowstorms to shield allies from incoming damage.

### Ultimate

**Winter Anthem**
*Unlocks at Level 1*

- Skill Range: Global

Passive. When a battle starts, Alna blankets the battlefield in frost, reducing Haste by 40 and range by 2 tiles for all units except herself. Active. Alna lets out a battle cry and summons a blizzard, which removes the Haste buffs from all enemies and deals 40% (ATK-based) + 6% (SP-based) damage to each enemy every 0.5s for 8s. While the blizzard is active, when Alna or the Winter Warrior takes damage, they recover 50% + 5% (SP-based) of the HP lost from that damage over the next 10s.

- Level 2 — Unlocks at Level 51: Increases the impact damage to 45% (ATK-based) + 6% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the impact damage to 50% (ATK-based) + 6% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the impact damage to 55% (ATK-based) + 6% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the impact damage to 60% (ATK-based) + 6% (SP-based).

### Skill1

**Shared Resolve**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 1s
- Skill Range: 1 tile

During battle preparation, Alna selects an ally placed in the same row as herself to become the Winter Warrior. That ally is immune to Winter Anthem's Haste reduction effect, and their max HP is permanently increased by 15% + 1.5% (SP-based). Active. Alna thrusts her spear to deal 340% (ATK-based) + 40% (SP-based) damage to enemies, restoring 100% + 10% (SP-based) HP to herself and the Winter Warrior.

- Level 2 — Unlocks at Level 71: Increases the impact damage to 360% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the impact damage to 380% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the impact damage to 400% (ATK-based) + 40% (SP-based).

### Skill2

**Wild Whirl**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Alna repeatedly swings her spear, striking enemies within a 1-tile arc in front of her twice, with each hit dealing 120% (ATK-based) + 15% (SP-based) damage. She then sweeps her spear around, dealing 240% (ATK-based) + 30% (SP-based) damage to all surrounding enemies and reducing their Haste by 50 for 8s.

- Level 2 — Unlocks at Level 91: Increases the damage of the first 2 strikes to 130% (ATK-based) + 15% (SP-based), and the final strike to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of the first 2 strikes to 140% (ATK-based) + 15% (SP-based), and the final strike to 260% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of the first 2 strikes to 150% (ATK-based) + 15% (SP-based), and the final strike to 260% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Reduces the damage taken by 10% during battle. For every 10s the battle lasts, the damage reduction increases by 5%, stacking up to 5 times.

- Level 2: Reduces damage taken by 14% during battle. For every 10 s the battle lasts, the damage reduction increases by 6%, stacking up to 5 times.
- Level 3: Reduces damage taken by 18% during battle. For every 10 s the battle lasts, the damage reduction increases by 7%, stacking up to 5 times.

### Ex. Skill

**Chilling Presence**
*Unlocks at Mythic+*

- Cooldown: 20s
- Skill Range: Global

When a battle starts and every 20s thereafter, Alna envelops herself in icy winds, becoming immune to damage and control effects for 4s.

- Level 2 — Unlocks at EX. +5: Extends this skill's damage and control immunity to 5s.
- Level 3 — Unlocks at EX. +10: Extends this skill's damage and control immunity to 6s.
- Level 4 — Unlocks at EX. +15: After casting Chilling Presence, Alna also grants the Winter Warrior the same immunity effects. The first time either Alna's or the Winter Warrior's HP drops bellow 50% in battle, Chilling Presence triggers automatically for both. This effect can only be triggered 1 time per hero per battle.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Alna and her Winter Warrior gain a 15% increase to their basic stats until one of them is defeated. The first time either of them leaves the Chilling Presence state, Alna or the Winter Warior will freeze enemies within 1 tile for 2s and reduce those enemies' Vitality by 50 for 10s.

## Alsa - Desert Flare

*Mauler · Mage · Magic*

A graceful Mage skilled at outmaneuvering opponents.

### Ultimate

**Twirling Rocks**
*Unlocks at Level 1*

- Skill Range: 6 tiles
- Initial Energy: 300

Alsa curls into a ball and moves to the target tile, dealing 300% (ATK-based) + 20% (SP-based) damage to adjacent enemies, then enters Combat Stance until the battle ends. In Combat Stance, Alsa consumes 500 Energy to cast Vigorous Slam and hits the targets, then returns to her original spot, dealing 260% (ATK-based) + 20% (SP-based) damage and stunning them for 2s. Alsa prioritizes casting Swift Evasion to deal 150% (ATK-based) + 5% (SP-based) damage to adjacent enemies when taking damage from them, reducing their movement speed by 60% for 2s. Alsa rolls away from attackers afterward, gaining a shield equal to 25% of max HP for 7s. This effect can trigger once every 7s at most. Alsa becomes immune to control effects when curling into a ball.

- Level 2: Increases Vigorous Slam damage to 270% (ATK-based) + 20% (SP-based).
- Level 3: Increases Vigorous Slam damage to 280% (ATK-based) + 20% (SP-based).
- Level 4: Increases Vigorous Slam damage to 290% (ATK-based) + 20% (SP-based).
- Level 5: Increases Vigorous Slam damage to 300% (ATK-based) + 20% (SP-based).

### Skill1

**Stone Barrier**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 6 tiles

Alsa channels the power of Earth Force to blast the nearest enemy target, dealing 270% (ATK-based) + 25% (SP-based) damage and stunning them for 2 + 0.25 (SP-based)s. The blast creates earth pillars 3 tiles behind this target and knocks back enemies on those tiles by 1 tile. A maximum of 6 pillars can be present on the field.

- Level 2: Increases damage to 280% (ATK-based) + 25% (SP-based).
- Level 3: Increases damage to 290% (ATK-based) + 25% (SP-based).
- Level 4: Increases damage to 300% (ATK-based) + 25% (SP-based).

### Skill2

**Rolling Boulder**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 6s
- Skill Range: 6 tiles

Alsa senses the vibrations of leylines to locate all enemies recently affected by control effects, then drops boulders on them, dealing 250% (ATK-based) + 25% (SP-based) damage.

- Level 2: Increases damage to 260% (ATK-based) + 25% (SP-based).
- Level 3: Increases damage to 270% (ATK-based) + 25% (SP-based).
- Level 4: Increases damage to 280% (ATK-based) + 25% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 10 during battles, gaining an extra 6 Haste after entering the Combat Stance status.

- Level 2: Increases Haste by 14 during battles, gaining an extra 7 Haste after entering the Combat Stance status.
- Level 3: Increases Haste by 18 during battles, gaining an extra 8 Haste after entering the Combat Stance status.

### Ex. Skill

**Don of Terra**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Alsa increases the damage of Vigorous Slam by 50% (ATK-based) after dealing damage with the skill, stacking up to 2 times. She also increases the shield value of Swift Evasion by 5% of her max HP after casting it, stacking up to 2 times.

- Level 2: Unlocks at Exclusive Weapon Level 5: Reduces the Energy cost to 400 when the Vigorous Slam buff is stacked to its maximum.
- Level 3 — Unlocks at EX. +10: Reduces the cooldown to 6s when the Swift Evasion buff is stacked to its maximum.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt by the next Vigorous Slam by 55% (ATK-based). This effect can stack up to 2 times.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Rolling Boulder deals an extra 180% (ATK-based) damage to enemies recently affected by multiple control effects.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Every time Rolling Boulder triggers on a total of 4 enemies, Alsa summons a massive boulder that crashes into the 2-tile area with the most enemies, dealing 250% (ATK-based) damage and reducing the Magic DEF of enemies hit by 30% for 10s.

## Antandra - Desert Fury

*Mauler · Tank · Physical*

A brave Tank to provide an ally sustained protection in a battle.

### Ultimate

**Shield Assault**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Skill Range: 1 tile
- Initial Energy: 300

Antandra sets her shield up and taunts enemies within 2 tiles for 1s, reducing her damage taken by 60%and becoming Unaffected for 5s. Afterward, she raises the shield to stun adjacent enemies for 2s and swings the spear, dealing 400% (ATK-based) damage to adjacent enemies and knocking them down, recovering 20% (HP-based) HР + 5% (SP-based) HP. Each enemy hit recovers her an extra 8% (HP-based) + 2% (SP-based).

- Level 2: Unlocks at level 51: Increases damage to 420% (ATK-based).
- Level 3: Unlocks at level 111: Increases damage to 440% (ATK-based)
- Level 4: Unlocks at level 171: Increases damage to 450% (ATK-based).
- Level 5: Unlocks at level 231: Increases damage to 460% (ATK-based).

### Skill1

**Shield Formation**
*Unlocks at Level 11*

- Cooldown: 15s
- Skill Range: Global

Antandra selects the frontmost ally (except herself) as the guarded ally when a battle starts. Antandra grants herself and the guarded ally shields that block damage equal to 15% + 5% (SP-based) of the ally's max HP for 5s, and the shield value is up to 500% (ATK-based) of her ATK. Antandra reselects another front-most all (except herself) as the guarded ally if the previous one is defeated.

- Level 2: Unlocks at level 71: Reduces the skill cooldown by 3s whenever the guarded ally loses 10% (HP-based) max HP.
- Level 3: Unlocks at level 131: Increases the shield value to 20% + 5% (SP-based) of the guarded ally's max HP.
- Level 4: Unlocks at level 191: Increases the shield value to 25% + 5% (SP-based) of the guarded ally's max HP.

### Skill2

**Spear Barrage**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Antandra attacks the frontal area within 1-tile arc 3 times and reduces the targets' ATK by 20% for 6s + 1 (SP-based)s, with the first 2 hits dealing 100% (ATK-based) damage and the third hit dealing 120% (ATK-based) damage.

- Level 2: Unlocks at level 91: Increases the damage of 3rd attack to 140% (ATK-based).
- Level 3: Unlocks at level 151: Increases the damage of 3rd attack to 160% (ATK-based).
- Level 4: Unlocks at level 211: Increases the damage of 3rd attack to 180% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Antandra increases her Max HP by 17% during battle.

- Level 2: Antandra increases her Max HP by 23% during battle.
- Level 3: Antandra increases her Max HP by 29% during battle.

### Ex. Skill

**Gale Barrier**
*Unlocks at Mythic+*

- Skill Range: Global

Antandra rushes next to the guarded ally when their HP ratio drops below 50% for the first time, reducing their damage taken by 40% for 10s. This skill can only be used once for each guarded ally per battle.

- Level 2: Unlocks at Exclusive Weapon level 5: Rushes next to the guarded ally, recovering their Energy by 100 per second for 4s.
- Level 3: Unlocks at Exclusive Weapon level 10: Rushes next to the guarded ally, reducing their damage taken by 50%.
- Level 4: Unlocks at Exclusive Weapon level 15: Rushes next to the guarded ally, reducing their damage taken by 60%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Each enemy hit by Shield Assault increases 10% of Antandra's Phys DEF, up to 6 stacks.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Antandra increases the shield value her guarded ally receives from Shield Formation by 40% of her current HP. While the shield is active, the guarded ally also heals Antandra for 60% of the damage they deal.

## Arden - Oak Sage

*Wilder · Mage · Magic*

A wise Mage who can summon lightning to attack enemies under control effects.

### Ultimate

**Force of Nature**
*Unlocks at Level 1*

- Cooldown: 3s
- Initial Cooldown: 1.25s
- Skill Range: Global
- Initial Energy: 200

Arden selects a tile and casts lightning strikes on all surrounding enemies within 2 tiles, dealing 160% (ATK-based) + 20% (SP-based) damage and creating dark cloud that cover the area for 7s. The dark cloud will repeatedly strike controlled enemies below with lightning, dealing 80% (ATK-based) + 10% (SP-based) damage each time. An enemy can only be struck once every 2s. Arden prioritizes selecting the tile with the most surrounding enemies when casting the lightning strikes.

- Level 2 — Unlocks at Level 51: Deals 180% (ATK-based) + 20% (SP-based) damage with the first lightning strike, and 90% (ATK-based) + 10% (SP-based) damage with the subsequent lightning strike.
- Level 3 — Unlocks at Level 111: Deals 190% (ATK-based) + 20% (SP-based) damage with the first lightning strike, and 95% (ATK-based) + 10% (SP-based) damage with the subsequent lightning strike.
- Level 4 — Unlocks at Level 171: Deals 200% (ATK-based) + 20% (SP-based) damage with the first lightning strike, and 100% (ATK-based) + 10% (SP-based) damage with the subsequent lightning strike.
- Level 5 — Unlocks at Level 231: Deals 210% (ATK-based) + 20% (SP-based) damage with the first lightning strike, and 110% (ATK-based) + 10% (SP-based) damage with the subsequent lightning strike.

### Skill1

**Entangling Vines**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 1.25s
- Skill Range: Global

Arden summons vines to entangle 2 closest enemies for 2 + 0.25 (SP-based)s, making them unable to move or act while dealing 50% (ATK-based) damage every 1s. Arden prioritizes enemies under the dark cloud.

- Level 2 — Unlocks at Level 71: Increases damage to 55% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases damage to 60% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases damage to 65% (ATK-based).

### Skill2

**Nature's Resilience**
*Unlocks at Level 31*

- Skill Range: Global

Arden recovers 12 + 3 (SP-based) Energy whenever a non-summoned enemy is controlled. This effect can trigger once per enemy every 2s.

- Level 2 — Unlocks at Level 91: Triggers once per enemy every 1.5s.
- Level 3 — Unlocks at Level 151: Triggers once per enemy every 1s.
- Level 4 — Unlocks at Level 211: Arden recovers 15 + 3 (SP-based) Energy.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Spring Thunderstorm**
*Unlocks at Mythic+*

- Skill Range: Global

Arden casts Entangling Vines on all enemies under the dark cloud once after casting Force of Nature.

- Level 2 — Unlocks at EX. +5: Increases the range of Force of Nature to 3 tiles.
- Level 3 — Unlocks at EX. +10: Increases the duration of Entangling Vines to 3s.
- Level 4 — Unlocks at EX. +15: Increases the duration of Entangling Vines to 3.5s.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Arden reduces the lightning strike interval of Force of Nature for the same enemy by 1s.

## Atalanta - Fortune Finder

*Lightbearer · Marksman · Physical*

A nimble Marksman who knows how to deal AoE damage at medium and short-range distances.

### Ultimate

**Wild Sniper**
*Unlocks at Level 1*

- Skill Range: 3 tiles
- Initial Energy: 0

Atalanta selects a tile and dashes there, shooting a powerful penetrative bolt in the target direction, dealing 280% (ATK-based) + 30% (SP-based) damage to all enemies along a 1-tile wide path and stunning them for 2s.

- Level 2 — Unlocks at Level 51: Increases damage to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: When Atalanta hits an enemy with this skill, she triggers the explosion of Scorching Gift at the target's location, dealing 75% of the skill's damage. Scorching Gift can only deal damage 3 times to an enemy in this way each time Atalanta casts her Ultimate.
- Level 4 — Unlocks at Level 171: Increases damage to 320% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 340% (ATK-based) + 30% (SP-based).

### Skill1

**Sweet Encounter**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: 4 tiles

Atalanta swings her whip at an enemy, dealing 130% (ATK-based) + 15% (SP-based) damage, knocking them back 2 tiles, and immobilizing them for 3s. If there is another enemy behind the target within range, Atalanta will instead knock the target towards that enemy, dealing damage and immobilizing both of them.

- Level 2 — Unlocks at Level 71: If Atalanta knocks the target into another enemy, the two enemies take damage from each other. The damage received is equal to 150% of the other side's ATK, up to 300% of Atalanta's ATK.
- Level 3 — Unlocks at Level 131: Increases damage to 140% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 150% (ATK-based) + 15% (SP-based).

### Skill2

**Scorching Gift**
*Unlocks at Level 31*

- Cooldown: 8s
- Initial Cooldown: 2s
- Skill Range: 4 tiles

Atalanta shoots an explosive bolt that explodes upon hitting an enemy, dealing 190% (ATK-based) + 20% (SP-based) damage to the target and adjacent enemies.

- Level 2 — Unlocks at Level 91: Increases damage to 200% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: The explosion range is increases to 2 tiles. However, enemies in the outermost circle of the explosion only take 60% of the original damage.
- Level 4 — Unlocks at Level 211: Increases damage to 210% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Atalanta increases her Haste by 12 during battle. She gains an extra 2 Haste after dealing damage to 3 different enemies within 3s.

- Level 2: Atalanta increases her Haste by 15 during battle. She gains an extra 4 Haste after dealing damage to 3 different enemies within 3s.
- Level 3: Atalanta increases her Haste by 18 during battle. She gains an extra 6 Haste after dealing damage to 3 different enemies within 3s.

### Ex. Skill

**Sleight of Hand**
*Unlocks at Mythic+*

- Skill Range: 4 tiles

Sweet Encounter can be cast 2 times in a row when a battle starts, prioritizing different targets. Passive. The damage dealt by Sweet Encounter is increased by 6%.

- Level 2 — Unlocks at EX. +5: The bonus damage ratio of Sweet Encounter is increased to 8%.
- Level 3 — Unlocks at EX. +10: Atalanta steals 10% ATK and 10% Phys DEF from the target every time she hits her main target with Sweet Encounter. This effect cannot be stacked on the same target, and the stolen stats will be returned in 8s.
- Level 4 — Unlocks at EX. +15: The bonus damage ratio of Sweet Encounter is increased to 10%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Atalanta recovers 10% of max HP every time an enemy is directly hit by Wild Sniper.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): While casting Sweet Encounter, makes Atalanta unaffected and increases her Haste by 60. If Sweet Encounter knocks the target enemy into another, reduces both enemies' Phys DEF by 40% for 8s.

## Athalia - Harbinger of Justice

*Celestial · Rogue · Physical*

A master Rogue wielding a sword lance with unmatched skill, specializes in eliminating the enemy's top damage dealer with devastating, pinpoint strikes.

### Ultimate

**Unbroken Retribution**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Passive. When Athalia is defeated, her unyielding resolve manifests as a lance that continues to attack enemies on the battlefield, with her ATK reduced by 35%. Active. Athalia leaps into the air and strikes the enemy with the highest cumulative damage dealt, dealing 150% (ATK-based) + 27% (SP-based) true damage plus extra true damage equal to 30% + 3% (SP-based) of all enemies' total HP lost she has recorded. The extra true damage cannot exceed 1500% (ATK-based) + 150% (SP-based). Enemies hit are knocked down for 0.5s, and Athalia remains invincible while casting this skill. After using this skill, she resets her record of enemies' HP loss to zero.

- Level 2 — Unlocks at Level 51: Increases the true damage dealt to 180% (ATK-based) + 27% (SP-based) when the skill is used actively.
- Level 3 — Unlocks at Level 111: Increases the true damage dealt to 210% (ATK-based) + 27% (SP-based) when the skill is used actively.
- Level 4 — Unlocks at Level 171: Increases the true damage dealt to 240% (ATK-based) + 27% (SP-based) when the skill is used actively.
- Level 5 — Unlocks at Level 231: Increases the true damage dealt to 270% (ATK-based) + 27% (SP-based) when the skill is used actively.

### Skill1

**Vengeance Charge**
*Unlocks at Level 11*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: Global

Athalia targets the enemy with the highest cumulative damage dealt and dashes to the tile behind them. The dash deals 360% (ATK-based) + 40% (SP-based) damage to the target and 280% (ATK-based) + 30% (SP-based) damage to enemies in its path. Athalia is invincible during the dash.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to the target to 400% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to the target to 440% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to the target to 480% (ATK-based) + 40% (SP-based).

### Skill2

**Vanguard's Renewal**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 5s
- Skill Range: 1 tile

Athalia transforms into a lance, striking adjacent enemies 6 times, with each hit dealing 20% (ATK-based) + 3% (SP-based) damage. While casting this skill, Athalia becomes unaffected, reduces damage taken by 60% + 2% (SP-based), and recovers 150% (ATK-based) + 15% (SP-based) HP.

- Level 2 — Unlocks at Level 91: Each hit deals 25% (ATK-based) + 3% (SP-based) damage.
- Level 3 — Unlocks at Level 151: Each hit deals 30% (ATK-based) + 3% (SP-based) damage.
- Level 4 — Unlocks at Level 211: Each hit deals 35% (ATK-based) + 3% (SP-based) damage.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Crit by 12 during battle. When dealing damage to the enemy with the highest cumulative damage dealt, Crit is further increased by 30.

- Level 2: Increases Crit by 16 during battle. When dealing damage to the enemy with the highest cumulative damage dealt, Crit is further increased by 40.
- Level 3: Increases Crit by 20 during battle. When dealing damage to the enemy with the highest cumulative damage dealt, Crit is further increased by 50.

### Ex. Skill

**Divine Verdict**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Every second use of Vengeance Charge, Athalia's dash simultaneously unleashes Sacred Slashes, striking the two straight paths with the most enemies. Each slash deals 200% (ATK-based) damage to all enemies in its paths. These slashes prioritize straight paths that do not overlap with the dash path of the Vengeance Charge that triggers them.

- Level 2 — Unlocks at EX. +5: Increases skill damage to 240% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases skill damage to 280% (ATK-based).
- Level 4 — Unlocks at EX. +15: When casting Vengeance Charge, Athalia increases her Execution by 50. Whenever she assists or defeats an enemy or uses her Ultimate, the cooldown of Vengeance Charge resets.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Vengeance Charge and Sacred Slash can reduce the target's shield value, up to 800% (ATK-based).

## Aurora - Celestial of Dreams

*Celestial · Mage · Magic*

A Celestial Mage who governs the realm of dreams and has the power to turn them into reality.

### Ultimate

**Starlit Slumber**
*Unlocks at Level 1*

- Skill Range: Global

Aurora summons her unicorn Sonny to her side and drifts into a deep sleep. Sonny inherits 140% + 20% (SP-based) of Aurora's HP and 120% + 10% (SP-based) of her other basic stats, then creates a rainbow aura that inspires allies. All inspired allied summons gain 50 Haste, and their movement becomes smoother, letting them move past enemies and obstacles more easily. This skill can be cast even when Aurora is under control effects. While asleep, Aurora stays invincible. For normal attacks, she conjures objects from her dreams and hurls them at enemies to deal 320% (ATK-based) damage. If Sonny gets defeated in battle, Aurora jolts awake. Once awaken, she becomes vulnerable to enemy attacks and can't use any skills except her Ultimate. Passive. When a battle starts, Aurora immediately falls asleep, and Sonny appears at her side. The frontmost enemy hero gets marked as the Nightmare. The mark reduces their Haste by 40, but increases their ATK 2%. Sonny rallies all allied summons to focus their attacks on the Nightmare.

- Level 2 — Unlocks at Level 51: Sonny inherits 160% + 20% (SP-based) of Aurora's HP.
- Level 3 — Unlocks at Level 111: Sonny inherits 180% + 20% (SP-based) of Aurora's HP.
- Level 4 — Unlocks at Level 171: Sonny inherits 200% + 20% (SP-based) of Aurora's HP.
- Level 5 — Unlocks at Level 231: Sonny inherits 220% + 20% (SP-based) of Aurora's HP.

### Skill1

**Dreamspark Bunny**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 1.5s
- Skill Range: Global

This skill can only be used while Aurora is asleep. Aurora summons a magical bunny beside her that lasts for up to 12s. The magical bunny inherits 100% + 10% (SP-based) of Aurora's HP and 80% + 8% (SP-based) of her other basic stats, and deals 100% (ATK-based) damage with its normal attacks. When the magical bunny's duration ends, it leaps at the nearest enemy within 2 tiles and detonates, dealing 340% (ATK-based) + 40% (SP-based) damage to all adjacent enemies.

- Level 2 — Unlocks at Level 71: Increases the bunny's detonation damage to 370% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the bunny's detonation damage to 400% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the bunny's detonation damage to 430% (ATK-based) + 40% (SP-based).

### Skill2

**Plushification**
*Unlocks at Level 31*

- Skill Range: 3 tiles

While Aurora is dreaming, reality within 2 tiles around her slowly gets overtaken by her dream. If an enemy stays in that area for 12s, they will be transformed into a unicorn plushie, leaving them unable to move or attack for 1 + 0.125 (SP-based)s. The longer an enemy remains in the area, the faster each subsequent transformation triggers (minimum 6s. This effect does not apply to unaffected enemies.

- Level 2 — Unlocks at Level 91: Extends the unicorn plushie transformation duration to 1.5 + 0.125 (SP-based)s.
- Level 3 — Unlocks at Level 151: Extends the unicorn plushie transformation duration to 5 + 0.125 (SP-based)s.
- Level 4 — Unlocks at Level 211: Extends the unicorn plushie transformation duration to 2.5 + 0.125 (SP-based)s.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

Aurora increases her ATK by 10% during battle. For every allied summon from a different ally on the battlefield, her ATK increases further by 1%, up to 5 times.

- Level 2: Aurora increases her ATK by 10% during battle. For every allied summon from a different ally on the battlefield, her ATK increases further by 1.5%, up to 5 times.
- Level 3: Aurora increases her ATK by 16% during battle. For every allied summon from a different ally on the battlefield, her ATK increases further by 2%, up to 5 times.

### Ex. Skill

**Dream Veil**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

While asleep, Aurora opens her whimsical Dream Theater, boosting the damage of all allied summons by 4% and casting them in special roles. Melee summons all take on the role of powerful Knights and take 25% less damage. Ranged summons take on the role of graceful Princesses, allowing their normal attacks to deal extra damage equal to 20% of Aurora's ATK. As for Sonny, Aurora's unicorn friend, he plays the role of the Prince. He gets both the Knight's and Princess' buff and becomes unaffected.

- Level 2 — Unlocks at EX. +5: Increase all allied summons' damage dealt by 8%.
- Level 3 — Unlocks at EX. +10: Increase all allied summons' damage dealt by 12%.
- Level 4 — Unlocks at EX. +15: When allied summons deal damage to the enemy marked as Nightmare, 50% of the damage dealt ignores all enemy Phys & Magic DEF.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

If Aurora's Energy is above 500 while she's asleep, she enters a deeper sleep, expanding the range of Plushification to a 3-tile radius.

## Baelran - Dawnblade

*Celestial · Warrior · Physical*

A noble, fearless Warrior who grows stronger as the battle goes on.

### Ultimate

**Celestial Rise**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 0

Passive. When a battle starts, Baelran gains a shield equal to 80% + 5% (SP-based) of his initial HP and receives 300% (HP-based) bonus max HP. This bonus max HP does not raise Baelran's current HP and decreases by 2% every second. When Baelran is restored to his max HP, he spreads his wings, deals 10% (HP-based) damage to enemies within 2 tiles, and enters Celestial Form. While in Celestial Form, the bonus max HP no longer decreases, and his normal attacks all strike enemies within a 1-tile arc in front of him. Baelran is unaffected while receiving bonus max HP and while transitioning into Celestial Form. Active. Baelran channels divine power into his blade, dealing 280% (ATK-based) + 40% (SP-based) true damage to all enemies within a 3-tile arc in front of him. He then restores HP equal to 40% of the damage dealt by the active strike.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by the active strike to 300% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by the active strike to 320% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by the active strike to 340% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by the active strike to 360% (ATK-based) + 40% (SP-based).

### Skill1

**Sanctified Surge**
*Unlocks at Level 11*

- Initial Cooldown: 9999s
- Skill Range: Global

Passive. Baelran restores 2% (HP-based) HP every second. While in Celestial Form, his blade is permanently imbued with Divine Light, dealing an extra 1.5% (HP-based) + 0.3% (SP-based) true damage with each hit.

- Level 2 — Unlocks at Level 71: Increases the extra damage grated by Divine Light to 1.8% (HP-based) + 0.3% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the extra damage grated by Divine Light to 2.1% (HP-based) + 0.3% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the extra damage grated by Divine Light to 2.5% (HP-based) + 0.3% (SP-based).

### Skill2

**Wrath Cleave**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 4a
- Skill Range: 1 tile

Baelran knocks his target into the air with an upward slash, dealing 180% (ATK-based) + 20% (SP-based) damage. He then slams his sword down, dealing 300% (ATK-based) + 40% (SP-based) damage to enemies within a 3-tile rectangular area in front of him, knocking them down for 2s.

- Level 2 — Unlocks at Level 91: Increase the slam damage to 320% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increase the slam damage to 340% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increase the slam damage to 360% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Baelran increases his Haste by 9 during battle, and further increases it by 3 when he enters Celestial Form or enhanced Celestial Form.

- Level 2: Baelran increases his Haste by 12 during battle, and further increases it by 4 when he enters Celestial Form or enhanced Celestial Form.
- Level 3: Baelran increases his Haste by 15 during battle, and further increases it by 5 when he enters Celestial Form or enhanced Celestial Form.

### Ex. Skill

**Divine Dominance**
*Unlocks at Mythic+*

- Skill Range: Global

When Baelran enters Celestial Form, he fully regains the bonus max HP granted by Celestial Rise. If he is restored to max HP again, he enters an enhanced Celestial Form, dealing 10% (HP-based) true damage to enemies within 2 tiles and becoming unaffected permanently. When casting Celestial Rise, Baelran calls down Divine Light strikes on every tile within the affected area, dealing 6% (HP-based) true damage per strike. If an enemy is hit multiple times, the damage they take from each successive strike is reduced by 10%.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by each Divine Light strike to 8% (HP-based).
- Level 3 — Unlocks at EX. +10: Increases the damage dealt by each Divine Light strike to 10% (HP-based).
- Level 4 — Unlocks at EX. +15: When Baelran enters Celestial Form, he dispels all debuffs on himself an permanently increases his ATK by 10%. Upon entering enhanced Celestial Form, Baelran calls down Divine Light strikes on every tile within 2 tiles of him, dealing 10% (HP-based) true damage per strike to enemies hit.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

The extra damage from Baelran's Sanctified Surge can also reduce the max HP of non-boss enemies by 70% of the damage dealt. This max HP reduction cannot exceed 40% of the target's max HP or 800% (ATK-based) of Baelran's ATK, whichever is lower. When fighting against boss enemies, this skill does not reduce max HP; instead, it causes them to lose 0.7% (HP-based) HP.

## Berial - Sinister Jester

*Hypogean · Rogue · Magic*

An Assassin excels at dodging damage by hiding in shadow and dealing damage to the isolated target.

### Ultimate

**Scared Swamp**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 10 tiles
- Initial Energy: 0

Berial flies beneath the enemy, hiding within their shadow and dealing 36% (ATK-based) damage every 0.25s, absorbing 15 + 5 (SP-based) Energy, lasting up to 5s. Berial is Invincible during the effect. Then he jumps out from the shadow, dealing 320% (ATK-based) + 30% (SP-based) damage to adjacent enemies and frightening them for 4s.

- Level 2: Unlocks at level 51: Deals 38% (ATK-based) damage to enemies every 0.25s when hiding in the shadow.
- Level 3: Unlocks at level 111: Deals 40% (ATK-based) damage to enemies every 0.25s when hiding in the shadow.
- Level 4: Unlocks at level 171: Deals 42% (ATK-based) damage to enemies every 0.25s when hiding in the shadow..
- Level 5: Unlocks at level 231: Deals 45% (ATK-based) damage to enemies every 0.25s when hiding in the shadow.

### Skill1

**Shadow Trick**
*Unlocks at Level 11*

- Cooldown: 20s
- Skill Range: 10 tiles

Berial hides within the shadow, and becomes Invincible while hidden. If there are isolated enemies on the battlefield, Berial will move to each isolated target in turn, dealing 300% (ATK-based) + 30% (SP-based) damage to each target. Otherwise, he will stay in the shadow, recover a total of 300% (ATK-based) HP before returning to his original tile.

- Level 2: Unlocks at level 71: Increases the damage dealt to the isolated targets to 310% (ATK-based) + 30% (SP-based).
- Level 3: Unlocks at level 131: Increases the damage dealt to the isolated targets to 320% (ATK-based) + 30% (SP-based).
- Level 4: Unlocks at level 191: Increases the damage dealt to the isolated targets to 350% (ATK-based) + 30% (SP-based).

### Skill2

**Devil's Contract**
*Unlocks at Level 31*

- Skill Range: 1 tile

Berial hides within the shadow for 10s after being defeated. However, during which, if a non-summoned enemy is taken down, Berial will revive from the vanquished enemy and return to the battlefield with 40% (HP-based) + 6% (SP-based) HP. This effect can only be triggered once per battle.

- Level 2: Unlocks at level 91: Increases Berial's restored HP to 45% (HP-based) + 6% (SP-based) of his max HP after revival.
- Level 3: Unlocks at level 151: Increases Berial's restored HP to 50% (HP-based) + 6% (SP-based) of his max HP after revival.
- Level 4: Unlocks at level 211: Increases Berial's restored HP to 60% (HP-based) + 6% (SP-based) of his max HP after revival.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Berial reduces the damage dealt by an isolated enemy by 6% and increases their damage taken by 3%.

- Level 2: Berial reduces the damage dealt by an isolated enemy by 8% and increases their damage taken by 4%.
- Level 3: Berial reduces the damage dealt by an isolated enemy by 10% and increases their damage taken by 5%.

### Ex. Skill

**Shadow Reflection**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

If non-summoned enemies remain isolated for over 3s, they lose 180 Energy and generate a Silhouette that inherits 50% of Berial's ATK, HP and 100% of other stats. This Silhouette loses 8% of its max HP per second. This effect can only be triggered once on the same target within 20s, and the Silhouette can only deal damage by normal attacks.

- Level 2: Unlocks at Exclusive Weapon level 5: The Silhouette inherits 70% of Berial's ATK and HP.
- Level 3: Unlocks at Exclusive Weapon level 10: Enemies lose 40 Energy when they receive damage from the Silhouette.
- Level 4: Unlocks at Exclusive Weapon level 15: The Silhouette inherits 80% of Berial's ATK and HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Increases the hiding duration after being defeated by 10s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Berial reduces the per-enemy cooldown of Silhouette summons from Shadow Reflection to 8s. After summoning his first Silhouette, the Energy loss inflicted by Berial and his Silhouettes increases by 50%. Once 3 Silhouettes have been summoned, they no longer lose HP over time.

## Bonnie - Obsidian Claws

*Graveborn · Marksman · Magic*

A Marksman skilled at using dark magic to weaken enemies and transforming into mist to avoid danger.

### Ultimate

**Deathmark Arrow**
*Unlocks at Level 1*

- Skill Range: 10 Tiles
- Initial Energy: 0

Bonnie fires magic arrows, dealing 180% (ATK-based) + 20% (SP-based) damage to each enemy twice. The magic arrrow deals 30% more damage to enemies afflicted by Aging and stuns them for 3 + 0.25 (SP-based)s.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to 190% (ATK-based) + 20% (SP-based)
- Level 3 — Unlocks at Level 111: Increases the damage dealt to 200% (ATK-based) + 20% (SP-based)
- Level 4 — Unlocks at Level 171: Increases the damage dealt to 210% (ATK-based) + 20% (SP-based)
- Level 5 — Unlocks at Level 231: Increases the damage dealt to 220% (ATK-based) + 20% (SP-based)

### Skill1

**Decay's Reach**
*Unlocks at Level 11*

- Skill Range: 10 Tiles

When a battle starts, Bonnie casts the Aging magic on the rearmost enemy, dealing 150% (ATK-based) + 10% (SP-based) damage and reducing their Haste by 30 until the battle ends. Bonnie prioritizes attacking this target afflicted by Aging. Whenever an allied hero deals magic damage to the enemy afflicted by aging, the effect is further enhanced, reducing their Haste by an extra 10. Each ally can only trigger the enhancement once, and the Aging magic can be enhanced up to 2 times. Once the Aging effect reaches its maximum stack, the afflicted enemy suffers a 30% + 3% (SP-based) reduction in their ATK and takes 100% damage every 1s.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 160% (ATK-based) + 10% (SP-based)
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 170% (ATK-based) + 10% (SP-based)
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 180% (ATK-based) + 10% (SP-based)

### Skill2

**Nightfall Shift**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: Global

Bonnie transforms into a black mist, moving to a safe spot within 4 tiles and firing 6 arrows, each daling 35% (ATK-based) + 5% (SP-based) damage to an enemy. While in black mist form, Bonnie is invincible.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 40% (ATK-based) + 5% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 45% (ATK-based) + 5% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 50% (ATK-based) + 5% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Blight Surge**
*Unlocks at Mythic+*

- Skill Range: 3 Tiles

When Aging reaches its maximum stack or an Aged enemy is defeated, the effect spreads to the nearest 1 unafflicted enemy, dealing 260% (ATK-based) damage to each.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by the spread of Aging to 270% (ATK-based)
- Level 3 — Unlocks at EX. +10: When Aging reaches its maximum stack or an Aged enemy is defeated, the effect spreads to the nearest 2 unafflicted enemies.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt by the spread of Aging to 280% (ATK-based)

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When the Aging effect reaches its maximum stack on an enemy, their magic damage taken is increased by 10%, with an extra 20% increase for magic damage taken from Ultimates.

## Brutus - Blood Claw

*Mauler · Warrior · Physical*

A valiant warrior who is indomitable in the front line.

### Ultimate

**Whirlwind Wrath**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Skill Range: 1 tile
- Initial Energy: 0

Brutus spins Mountain's Roar at high speed and deals 110% (ATK-based) + 15% (SP-based) damage every second to adjacent enemies within 1 tile for 4s. He is unaffected while spinning.

- Level 2: Unlocks at level 51: Increases damage to 120% (ATK-based) + 15% (SP-based)
- Level 3: Unlocks at level 111: Brutus is immune to control effects while spinning. This skill's duration stacks with the duration of his other damage immunities.
- Level 4: Unlocks at level 171: Increases damage to 130% (ATK-based) + 15% (SP-based)
- Level 5: Unlocks at level 231: Increases damage to 140% (ATK-based) + 15% (SP-based)

### Skill1

**Ferocious Roar**
*Unlocks at Level 11*

- Cooldown: 15s
- Initial Cooldown: 1.25s
- Skill Range: 1 tile

Brutus roars with rage, taunting surrounding enemies within 2 tiles for 1.5 + 0.5 (SP-based)s and reducing their Phys DEF by 15% for 9s.

- Level 2: Unlocks at level 71: Reduces surrounding enemies' Phys DEF by 20%.
- Level 3: Unlocks at level 131: Reduces surrounding enemies' Phys DEF by 25%.
- Level 4: Unlocks at level 191: Reduces surrounding enemies' Phys DEF by 30%.

### Skill2

**Indomitable**
*Unlocks at Level 31*

- Skill Range: Global

Brutus is immune to the first fatal blow he receives. He is then immune to all damage and becomes unaffected for 5 + 1 (SP-based)s.

- Level 2: Unlocks at level 91: Immunity grants 25 Life Drain and 25% ATK.
- Level 3: Unlocks at level 151: Immunity grants 35 Life Drain and 30% ATK.
- Level 4: Unlocks at level 211: Immunity grants 35 Life Drain and 35% ATK.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Brutus increases his Life Drain by 10 during battle. He gains an extra 5 Life Drain during his Ultimate.

- Level 2: Brutus increases his Life Drain by 13 during battle. He gains an extra 7 Life Drain during his Ultimate.
- Level 3: Brutus increases his Life Drain by 16 during battle. He gains an extra 8 Life Drain during his Ultimate.

### Ex. Skill

**Cleaving Strike**
*Unlocks at Mythic+*

- Cooldown: 5s
- Initial Cooldown: 1.25s
- Skill Range: 1 tile

Brutus cleaves with all his might to enemies within 1-tile arc in front after receiving physical damage 10 times from adjacent enemies, dealing 200% (ATK-based) damage plus 12% of the target's max HP. The total damage cannot exceed 750% (ATK-based). Brutus also gains 30% Life Drain. This skill can be triggered once every 5s.

- Level 2: Unlocks at Exclusive Weapon level 5: Brutus deals 230% (ATK-based) damage plus 12% of the target's max HP with this skill (the total damage cannot exceed 780% of his ATK).
- Level 3: Unlocks at Exclusive Weapon level 10: Removes the cooldown limit for this skill. Brutus can cast this skill for every 10 physical damage attacks he takes from adjacent enemies.
- Level 4: Unlocks at Exclusive Weapon level 15: Brutus deals 260% (ATK-based) damage plus 12% of the target's max HP with this skill (the total damage cannot exceed 780% of his ATK).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

The duration of damage immunity and unaffected status from Indomitable is increased by 1s.

## Bryon - Evergreen Sentinel

*Wilder · Marksman · Magic*

A magical Marksman who is gifted with extraordinary perception and has a falcon to fight with.

### Ultimate

**Falcon Raid**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 1000

Passive. When a battle starts, Bryon gains 1000 Energy and summons his falcon Elona. Active. Bryon consumes 300 - 80 (SP-based) Energy, calling Elona to deal 320% (ATK-based) damage to his current target. Elona remains on the battlefield, consuming increasing amounts of Energy over time. When she runs out of Energy or Bryon is defeated, Elona leaves the battlefield. Elona cannot be attacked and will ignore the terrain and prioritizes Bryon's target. Elona's normal attack deals 90% (ATK-based) damage.

- Level 2 — Unlocks at Level 51: Elona gains enhanced effects after 8s into a battle. Normal attack damage is increased by 20%, and Haste is increased by 40. The enhancements are reset when Elona leaves the battlefield.
- Level 3 — Unlocks at Level 111: Elona gains enhanced thunderbolt effects after 18s into a battle, reducing Haste of adjacent enemies by 30 and dealing 40% (ATK-based) damage per second. The enhancements are reset when Elona leaves the battlefield.
- Level 4 — Unlocks at Level 171: Elona's normal attack damage is increased to 100% (ATK-based).
- Level 5 — Unlocks at Level 231: Elona's normal attack damage is increased to 110% (ATK-based).

### Skill1

**Leafblade Gale**
*Unlocks at Level 11*

- Cooldown: 14s
- Initial Cooldown: 0.125s
- Skill Range: 5 tiles

Bryon summons 4 magic leaves to attack the target. Each leaf deals 90% (ATK-based) + 10% (SP-based) damage.

- Level 2 — Unlocks at Level 71: The damage dealt by each leaf is increased to 93% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: The damage dealt by each leaf is increased to 96% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: The damage dealt by each leaf is increased to 100% (ATK-based) + 10% (SP-based).

### Skill2

**Shadow Flash**
*Unlocks at Level 31*

- Cooldown: 16s
- Initial Cooldown: 0.125s
- Skill Range: 5 tiles

Passive. Bryon's normal attacks and skills deal damage 2 times, absorbing targets' 50 Energy. Active. Bryon deals 190% (ATK-based) damage 2 times.

- Level 2 — Unlocks at Level 91: Bryon's normal attacks and skills deal damage 2 times, granting Elona's next normal attack with thunderbolts, dealing additional damage equal to 4% + 0,5% (SP-based) of enemy's current HP, along with a skill interruption effect. The extra damage cannot exceed 240% + 15% (SP-based) of Bryon's ATK, up to 3 stacks.
- Level 3 — Unlocks at Level 151: Active. Each damage dealt is increased to 195% (ATK-based).
- Level 4 — Unlocks at Level 211: Active. Each damage dealt is increased to 200% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Bryon increases his Haste by 10 during battle. He gains an extra 3 Haste when Elona is on the battlefield.

- Level 2: Bryon increases his Haste by 13 during battle. He gains an extra 4 Haste when Elona is on the battlefield.
- Level 3: Bryon increases his Haste by 17 during battle. He gains an extra 5 Haste when Elona is on the battlefield.

### Ex. Skill

**Tacit Strike**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Elona deals 350% (ATK-based) damage to the enemy and stuns them for 3s when Bryon is being controlled or receives damage exceeding 15% of his max HP from a single hit. This skill takes effect once every 20s and can only be triggered when Elona is on the field.

- Level 2 — Unlocks at EX. +5: When Bryon takes a fatal blow for the first time, Elona consumes all the Energy to block the fatal damage and restores 200% (ATK-based) HP for Bryon. For the next 5s, Bryon cannot be targeted and recovers 40% (ATK-based) HP per second. Then Elona departs from the battlefield and cannot be summoned for 10s.
- Level 3 — Unlocks at EX. +10: Elona's counterattack damage is increased to 400% (ATK-based).
- Level 4 — Unlocks at EX. +15: Elona's counterattack damage is increased to 450% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Bryon generates two leaves beside Elona if the falcon is on the battlefield when Leafblade Gale is cast.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Elona's thunderbolt attacks now jump to 2 enemies within 2 tiles. Each time Elona lands 3 hits with her normal attacks or skills, Bryon's Haste permanently increases by 15, up to a maximum of 120.

## Callan - Grim Soulkeeper

*Graveborn · Tank · Magic*

A steadfast Tank, masterfully wielding his shield to defend his allies with unwavering strength.

### Ultimate

**Restless Guardian**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

When a battle starts, Callan gains a 200% (HP-based) shield and becomes unaffected. While the shield is active, Callan cannot move or act. The shield's value drops by 20% per second and can absorb 50% physical and magic damage taken by allies within a 2-tile radius. Callan enters the battle when the shield expires Active. Callan maintains the shield for up to 10s, gaining a 100% (HP-based) + 5% (SP-based) shield and becomes unaffected. During this time, the shield absorbs 50% physical or magic damage taken by allies in a 2-tile radius.

- Level 2 — Unlocks at Level 51: When actively used, increases the shield value to 110% (HP-based) + 5% (SP-based).
- Level 3 — Unlocks at Level 111: When actively used, increases the shield value to 120% (HP-based) + 5% (SP-based).
- Level 4 — Unlocks at Level 171: When actively used, increases the shield value to 130% (HP-based) + 5% (SP-based).
- Level 5 — Unlocks at Level 231: When actively used, increases the shield value to 140% (HP-based) + 5% (SP-based).

### Skill1

**Flail Slam**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Callan swings his flail to deal 160% (ATK-based) damage to an enemy twice. He then slams them on the ground, dealing 150% (ATK-based) + 20% (SP-based) damage to all enemies in a rectangular area in front of him and knocking them down.

- Level 2 — Unlocks at Level 71: Increases the damage to 170% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage to 170% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage to 220% (ATK-based) + 20% (SP-based).

### Skill2

**Eternal Watch**
*Unlocks at Level 31*

- Cooldown: 5s
- Skill Range: 2 tiles

Callan converts 25% + 1% (SP-based) of the damage absorbed by his shield into golem's might during battle. Active. Callan unleashes the stored golem's might to deal an equal amount of damage to enemies within a 2-tile radius. This skill can only be used when the amount of stored golem's might exceeds 350% (ATK-based). Each cast consumes up to 600% (ATK-based) of the stored might, with any excess reserved for the next cast.

- Level 2 — Unlocks at Level 91: Callan converts 28% + 1% (SP-based) of the damage absorbed by his shield into golem's might.
- Level 3 — Unlocks at Level 151: Callan converts 31% + 1% (SP-based) of the damage absorbed by his shield into golem's might.
- Level 4 — Unlocks at Level 211: Callan converts 35% + 1% (SP-based) of the damage absorbed by his shield into golem's might.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Callan increases his Vitality by 11 during battle.

- Level 2: Callan increases his Vitality by 15 during battle.
- Level 3: Callan increases his Vitality by 19 during battle.

### Ex. Skill

**Hollowed Wrath**
*Unlocks at Mythic+*

- Skill Range: Global

When Callan or any non-summoned ally's HP falls below 30%, he lets out a wrathful howl, dealing 50% (ATK-based) damage per enemy to all enemies up to 8 times and stunning them for 0.5s. While casting this skill, Callan becomes unaffected. This skill can be used once per battle.

- Level 2 — Unlocks at EX. +5: Increases damage to 60% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases stun duration to 2s.
- Level 4 — Unlocks at EX. +15: Increases damage to 70% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When gaining a shield, Callan recovers HP equal to 15% of the shield's max value.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Callan enhances the shield granted by Restless Guardian at the start of the battle, increasing its value to 600% (HP-based) and raising the percentage of incoming damage it absorbs to 80% for allies within 2 tiles. After the shield expires, he gets back up 50% faster.

## Carolina - Candlelight Specter

*Graveborn · Mage · Magic*

A Mage who is skilled at controlling enemies and dealing extra damage to enemies under control effects.

### Ultimate

**Frozen Grave**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Carolina selects an enemy after charging up briefly, dealing 240% (ATK-based) + 20% (SP-based) damage to the target and freezing them for 6s. Then, she creates an arctic field that inflicts Frostbite on the targed and enemies within 2 tiles every 2s, Carolina prioritizes selecting the target with the most enemies in their surrounding 2 tiles, and each stack of Frostbite reduces the target's Haste by 15 for 6s, up to 3 stacks.

- Level 2: Unlocks at level 51: Increases damage to 260% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases frozen duration to 8s.
- Level 4: Unlocks at level 171: Increases damage to 270% (ATK-based) + 20% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 280% (ATK-based) + 20% (SP-based).

### Skill1

**Freezing Nova**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: 4 Tiles

Carolina deals 155% (ATK-based) + 15% (SP-based) damage to a target and adjacent enemies and inflicts a Frostbite stack.

- Level 2: Unlocks at level 71: Increases damage to 165% (ATK-based) + 15% (SP-based).
- Level 3: Unlocks at level 131: Increases damage to 175% (ATK-based) + 15% (SP-based).
- Level 4: Unlocks at level 191: Increases damage to 185% (ATK-based) + 15% (SP-based).

### Skill2

**Snowball Witchery**
*Unlocks at Level 31*

- Skill Range: Global

Carolina surrounds herself with 4 snowballs and automatically shoots a snowball to attack enemies every 3s, dealing 130% (ATK-based) + 10% (SP-based) damage to the targets under control effects. Each enemy can be attacked by a snowball every 2.5s. Carolina creates more snowballs when they are all used up.

- Level 2: Unlocks at level 91: Increases damage to 140% (ATK-based) + 10% (SP-based).
- Level 3: Unlocks at level 151: Increases damage to 150% (ATK-based) + 10% (SP-based).
- Level 4: Unlocks at level 211: Reduces each snowball attack on each enemy to 1.5s.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Carolina increases her Crit by 14 during battle. She gains an extra 18 Crit after casting Snowball Witchery 5 times.

- Level 2: Carolina increases her Crit by 19 during battle. She gains an extra 24 Crit after casting Snowball Witchery 5 times.
- Level 3: Carolina increases her Crit by 24 during battle. She gains an extra 30 Crit after casting Snowball Witchery 5 times.

### Ex. Skill

**Ice Vortex**
*Unlocks at Mythic+*

- Skill Range: Global

Carolina permanently increases the snowballs' damage by 10% with each cast of Snowball Witchery, up to 7 times. Starting from the third cast, Carolina deals AoE damage to adjacent tiles with newly produced snowballs and reduces enemies' Magic DEF by 15% for 6s.

- Level 2: Unlocks at Exclusive Weapon level 5: Uses a snowball to attack the same controlled enemy hit by Carolina's normal attacks.
- Level 3: Unlocks at Exclusive Weapon level 10: Increases the Magic DEF reduction to 25%.
- Level 4: Unlocks at Exclusive Weapon level 15: Increases the Magic DEF reduction to 30%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Carolina inflicts Frostbite when dealing damage with Snowball Witchery.

## Cassadee - Azure Prodigy

*Lightbearer · Mage · Magic*

A Mage who is skilled at dealing AoE damage and imbuing buffs to allies.

### Ultimate

**Running Tide**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 5 tiles
- Initial Energy: 0

Cassadee selects a direction and invokes a 3-tile-wide wave, dealing 280% (ATK-based) + 30% (SP-based) damage to all enemies in the path and knocking them back for 2 tiles.

- Level 2 — Unlocks at Level 51: Increases damage to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage to 320% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 330% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 340% (ATK-based) + 30% (SP-based).

### Skill1

**Undercurrent**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 5 tiles

Cassadee creates a water column beneath an enemy, knocking them into the air while dealing 240% (ATK-based) damage and stunning them for 1.5 + 0.2 (SP-based)s.

- Level 2 — Unlocks at Level 71: Increases damage to 260% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases damage to 280% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases damage to 300% (ATK-based).

### Skill2

**Tidal Strength**
*Unlocks at Level 31*

- Cooldown: 10s
- Skill Range: 10 tiles

Cassadee selects the nearest ally when a battle starts (prioritizing the ally behind herself), granting them the blessing of Tidal Strength. She deals extra 60% (ATK-based) magic damage to the enemy once when the blessed ally hits them with normal attacks. The blessing vanishes after this effect is triggered 9 times. Cassadee will bless this ally again after 9 - 1 (SP-based)s. This effect can't be dispelled.

- Level 2 — Unlocks at Level 91: Increases the extra damage to 70% (ATK-based).
- Level 3 — Unlocks at Level 151: Blesses the nearest ally after the previous one is defeated, with the blessing cooldown reduced to 5 - 1 (SP-based)s.
- Level 4 — Unlocks at Level 211: Increases the extra damage to 80% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Cassadee increases her Haste by 12 during battle. She gains an extra 2 Haste when the first ally blessed by Tidal Strength is alive.

- Level 2: Cassadee increases her Haste by 15 during battle. She gains an extra 4 Haste when the first ally blessed by Tidal Strength is alive.
- Level 3: Cassadee increases her Haste by 18 during battle. She gains an extra 6 Haste when the first ally blessed by Tidal Strength is alive.

### Ex. Skill

**Tidal Blessing**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Cassadee grants temporary blessings to all allies in the path of Running Tide, enhancing their next 6 normal attacks with the effect of Tidal Strength.

- Level 2 — Unlocks at EX. +5: Empowers the allies' next 8 normal attacks with the effect of Tidal Strength.
- Level 3 — Unlocks at EX. +10: Casts Undercurrent on an enemy who has taken 6 hits from Tidal Strength.
- Level 4 — Unlocks at EX. +15: Empowers the allies' next 9 normal attacks with the effect of Tidal Strength.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Cassadee reduces the Magic DEF of enemies hit by Running Tide by 20% for 10s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Cassadee enhances the blessing of Tidal Strength, making its effect permanent and granting extra 30 Penetration to the blessed ally. The extra magic damage from the blessing can trigger up to 18 times per second.

## Cecia - Requiem of Thorns

*Graveborn · Marksman · Physical*

A Marksman who has control effects and can summon a powerful servant.

### Ultimate

**Queen's Summons**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Cecia summons Mr. Cralyle to a selected tile to assist. Mr. Carlyle inherits all of Cecia's stats and his normal attack deals 170% (ATK-based) + 12% (SP-based) damage to enemies within a 1-tile arc. He gains an extra 45% max HP but loses 4% of max HP per second. When Mr.Caryle is summoned, he Initiates Tangled Agony to entangle enemies within 2 tiles, dealing 140% (ATK-based) damage per second for 2s. The entangled enemies cannot move or act. If Mr.Carlyle is already on battlefield when this skill is used again, the skill restores his HP to Max, allowing him to cast the Tangled Agony again.

- Level 2: Unlocks at level 51: Mr. Carlyle's max HP is increased by an extra 60%.
- Level 3: Unlocks at level 111: Mr. Cralyle's normal attack deals 175% (ATK-based) + 12% (SP-based) damage.
- Level 4: Unlocks at level 171: Mr. Cralyle's normal attack deals 180% (ATK-based) + 12% (SP-based) damage.
- Level 5: Unlocks at level 231: Mr. Cralyle's normal attack deals 185% (ATK-based) + 12% (SP-based) damage.

### Skill1

**Earth's Offering**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: 1 Tiles

Cecia gains power from the earth to increase her and Mr. Carlyle's ATK SPD by 45 + 5 (SP-based) for 8s.

- Level 2 — Unlocks at Level 71: Increases ATK SPD by 50 + 5 (SP-based).
- Level 3 — Unlocks at Level 131: Mr. Carlyle's next normal attack will be replaced with Thundering Quake, dealing 320% (ATK-based) damage to all surrounding enemies within 2 tiles and gaining 15 Life Drain.
- Level 4 — Unlocks at Level 191: Increases ATK SPD by 55 + 5 (SP-based).

### Skill2

**Agonizing Puncture**
*Unlocks at Level 31*

- Skill Range: 5 Tiles

Passive. Cecia and Mr. Carlyle gain 20 + 2 (SP-based) DEF Penetration. Cecia's next normal attack is enhanced after she uses 3 normal attacks, dealing 220% (ATK-based) damage.

- Level 2 — Unlocks at Level 91: Cecia's DEF Penetration gained from the passive effect is increased to 25 + 2 (SP-based).
- Level 3 — Unlocks at Level 151: The enhanced normal attack deals 225% (ATK-based) damage.
- Level 4 — Unlocks at Level 211: The enhanced normal attack deals 230% (ATK-based) damage.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Cecia increases her ATK SPD by 15. She gains an extra 9 ATK SPD while Mr. Carlyle is on the battlefield.

- Level 2: Cecia increases her ATK SPD by 20. She gains an extra 12 ATK SPD while Mr. Carlyle is on the battlefield.
- Level 3: Cecia increases her ATK SPD by 25. She gains an extra 15 ATK SPD while Mr. Carlyle is on the battlefield.

### Ex. Skill

**Trial of Thorns**
*Unlocks at Mythic+*

- Cooldown: 15s
- Skill Range: 5 Tiles

Cecia entangles an enemy with reinforced Thorns, dealing 60% (ATK-based) damage every second and the target cannot move or act for 4s. Cecia absorbs 1.5% of Phys DEF and Magic DEF from the target every second. The absorbed stats last until the battle ends and are also shared by Mr. Carlyle. Cecia can only absorb each target up to 8 times. This skill prioritizes enemies who have not reached the limit and are not in the control immunity status.

- Level 2 — Unlocks at EX. +5: Absorbs 1 of the target's Vitality each time when stealing stats.
- Level 3 — Unlocks at EX. +10: Increases the entangled target's damake taken per second to 70% (ATK-based).
- Level 4 — Unlocks at EX. +15: Increases the entangled target's damake taken per second to 80% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reduces the required normal attacks to trigger Agonizing Puncture by 1.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Cecia gains 500 initial Energy. When she casts her Ultimate, she permanently steals 2% of basic stats every second from entangled enemies. The amount stolen for each stat cannot exceed 50% of Cecia's initial value for that stat. Cecia shares all stolen stats with Mr. Carlyle.

## Chippy - Acorn Knight

*Lightbearer · Tank · Physical*

An unreliable Hamster Warrior that has a small chance in dealing high damage with normal attacks.

### Ultimate

**Brothers-in-arms**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 1 tile
- Initial Energy: 0

Chippy calls in two of his hamster friends into battle and stands on their shoulders to deal 300% (ATK-based) damage to the enemy.

- Level 2 — Unlocks at Level 51: Increases the damage to 320% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases the damage to 340% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases the damage to 350% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases the damage to 360% (ATK-based).

### Skill1

**Take This!**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: 5 tiles

Chippy jumps to deal 240% (ATK-based) damage to the enemy.

- Level 2 — Unlocks at Level 71: Increases damage to 250% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases damage to 260% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases damage to 270% (ATK-based).

### Skill2

**Eureka!**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: 5 tiles

Chippy's normal attacks have a 2% chance to deal 1000% (ATK-based) damage. These attacks cannot deal critical damage and can only be triggered 1 time per battle.

- Level 2 — Unlocks at Level 91: Increases the chance to 3%.
- Level 3 — Unlocks at Level 151: Increases the chance to 4%.
- Level 4 — Unlocks at Level 211: Increases the chance to 5%.

## Contess - Abyssal Rulekeeper

*Hypogean · Support · Magic*

A capricious rule-enforcing Hypogean Support who punishes enemies that violate her rules.

### Ultimate

**Detention Pass**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Passive. When a battle starts, Contess hides within her rulebook. While hidden, she cannot move or act, cannot be targeted by enemies, and recovers 66 Energy every second. She enters the battlefield when her Energy is full, when an enemy violates a rule, or when all other allies are defeated. Active. Contess restores 666% (ATK-based) + 66% (SP-based) HP to a target ally and grants them Exemption. Exemption: Prevents the target ally from being punished by allied Contess for rule violations. While the ally's HP ratio is above 40%, they lose 2.5% of their max HP every second, converting 200% of the lost amount into a shield. The shield value cannot exceed 100% of the ally's max HP. While this shield is active, the ally's ATK is increased by 30%. When auto battle is enabled, this skill prioritizes the ally with the most cumulative damage dealt who has not yet received Exemption. If all allies have already received Exemption, it instead targets the weakest ally.

- Level 2 — Unlocks at Level 51: When an ally loses HP from Exemption's HP reduction effect, the shield conversion ratio increases to 225% of the lost HP.
- Level 3 — Unlocks at Level 111: When an ally loses HP from Exemption's HP reduction effect, the shield conversion ratio increases to 250% of the lost HP.
- Level 4 — Unlocks at Level 171: When an ally loses HP from Exemption's HP reduction effect, the shield conversion ratio increases to 275% of the lost HP.
- Level 5 — Unlocks at Level 231: When an ally loses HP from Exemption's HP reduction effect, the shield conversion ratio increases to 300% of the lost HP.

### Skill1

**Mandatory Civility**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 8s
- Skill Range: Global

While Contess is on the battlefield, she disciplines those who violate school rules, reducing their max HP by 6.6% + 0.6% (SP-based). Max HP reduced cannot exceed 100% (ATK-based) + 10% (SP-based). Code of Conduct - Be Civil When a unit on the battlefield loses 60% max HP or shield value in total (the lost amount cannot exceed 150% of the initial Team ATK). the enemy unit that contributed the most damage to that loss is deemed in violation of this rule. Each unit may violate this rule 5 times within 10s. If the unit violating this rule is an ally, Contess also heals the allied unit for 200% (ATK-based) HP in addition to the punishment. In Boss battles, this rule is enforced differently: Every 10s, the unit with the most cumulative damage dealt on each side is considered in violation of this rule. Active. Contess restores 150% (ATK-based) + 20% (SP-based) HP to the 2 weakest allies, and reduces the ATK of the 2 enemies with the most cumulative damage dealt by 25% for 6s.

- Level 2 — Unlocks at Level 71: Increases the healing amount for allies to 180% (ATK-based) + 20% (SP-based) when the skill is actively used.
- Level 3 — Unlocks at Level 131: Increases the healing amount for allies to 210% (ATK-based) + 20% (SP-based) when the skill is actively used.
- Level 4 — Unlocks at Level 191: Increases the healing amount for allies to 240% (ATK-based) + 20% (SP-based) when the skill is actively used.

### Skill2

**Quiet Period**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 10s
- Skill Range: 10 tiles

Code of Conduct - Be Quiet Whenever a unit casts their Ultimate, that unit is deemed in violation of this rule. A unit may only violate this rule once every 6s. Active. Contess reduces Energy recovery efficiency by 14% + 2% (SP-based) for the 2 enemies who have cast the most Ultimates. This effect lasts 6s.

- Level 2 — Unlocks at Level 91: Reduces enemies' Energy recovery efficiency by 16% + 2% (SP-based).
- Level 3 — Unlocks at Level 151: Reduces enemies' Energy recovery efficiency by 18% + 2% (SP-based).
- Level 4 — Unlocks at Level 211: Reduces enemies' Energy recovery efficiency by 20% + 2% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

When an enemy violates a school rule, Contess permanently reduces their ATK by 2% and Energy recovery efficiency by 1%. The reductions from this effect cannot exceed 10% for ATK and 5% for Energy recovery efficiency.

- Level 2: When an enemy violates a school rule, Contess permanently reduces their ATK by 3% and Energy recovery efficiency by 2%. The reductions from this effect cannot exceed 15% for ATK and 10% for Energy recovery efficiency.
- Level 3: When an enemy violates a school rule, Contess permanently reduces their ATK by 4% and Energy recovery efficiency by 3%. The reductions from this effect cannot exceed 20% for ATK and 15% for Energy recovery efficiency.

### Ex. Skill

**Expulsion Notice**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Contess permanently expels a unit when they're punished more than 6 times. Expelled units are permanently silenced, even if they are unaffected (ineffective against Bosses), and take 18% more HP loss. Allies granted Exemption by Contess are not affected by this effect.

- Level 2 — Unlocks at EX. +5: Expelled units take 20% more HP loss.
- Level 3 — Unlocks at EX. +10: Expelled units take 22% more HP loss.
- Level 4 — Unlocks at EX. +15: Permanently expelled enemies lose 30% (ATK-based) HP per second, and 40% of the HP lost this way is converted into healing for Contess and her allies with Exemption.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

In regular battles, Contess stuns enemies who violate Code of Conduct - Be Civil for 2s, and silences enemies who violate Code of Conduct - Be Quiet for 6s. In Boss battles, Contess punishes enemies who violate a school rule one extra time.

## Cryonaia - Arctic Revenant

*Hypogean · Mage · Magic*

An archmage who looks down on all, wielding the power to freeze everything in her path.

### Ultimate

**Frostveil Domain**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Cryonaia summons the domain of Eternal Winter, trapping up to 3 enemy heroes and their summon in the domain for 12s, cutting them off from the rest of the battlefield. This skill prioritizes enemy heroes who have dealt the most cumulative damage. In Boss fights, Cryonaia traps all enemies in the domain of Eternal Winter. When Cryonaia casts Frostveil Domain, she gains a Frost Shield that only lasts when Eternal Winter is active, absorbing up to 1400% (ATK-based) + 250% (SP-based) damage. When the shield is active, Cryonaia is immune to control effects, her Haste increases by 60, her ATK increases by 60%, and she cannot be defeated. Eternal Winter will end early if all trapped enemies are defeated or if the Frost Shield is destroyed.

- Level 2 — Unlocks at Level 51: Increases the value of Frost Shield to 1800% (ATK-based) + 250% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the value of Frost Shield to 2200% (ATK-based) + 250% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the value of Frost Shield to 2600% (ATK-based) + 250% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the value of Frost Shield to 3000% (ATK-based) + 250% (SP-based).

### Skill1

**Icicle Tempest**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 2s
- Skill Range: Global

Cryonaia summons a powerful ice storm that sweeps across the battlefield for 6s, dealing 40% (ATK-based) + 7% (SP-based) damage every 0.5s to enemies in its path and 20% (ATK-based) + 3% (SP-based) damage to enemies within 1 tile of the storm. After casting Frostveil Domain, Cryonaia stops using this skill actively. Instead, she creates a full-sized ice storm and two smaller ones at the center of the battlefield, which lasts for the duration of her Frost Shield. The smaller storms deal 20% (ATK-based) ATK + 3% (SP-based) damage every 0.5s to enemies caught in their path.

- Level 2 — Unlocks at Level 71: Enhances the full-sized ice storm to deal 50% (ATK-based) + 7% (SP-based) damage to enemies on its tile and 25% (ATK-based) + 3% (SP-based) damage to enemies within 1 tile. Also increases the smaller ice storms' damage to 25% (ATK-based) + 3% (SP-based).
- Level 3 — Unlocks at Level 131: Enhances the full-sized ice storm to deal 60% (ATK-based) + 7% (SP-based) damage to enemies on its tile and 30% (ATK-based) + 3% (SP-based) damage to enemies within 1 tile. Also increases the smaller ice storms' damage to 30% (ATK-based) + 3% (SP-based).
- Level 4 — Unlocks at Level 191: Enhances the full-sized ice storm to deal 70% (ATK-based) + 7% (SP-based) damage to enemies on its tile and 35% (ATK-based) + 3% (SP-based) damage to enemies within 1 tile. Also increases the smaller ice storms' damage to 35% (ATK-based) + 3% (SP-based).

### Skill2

**Frigid Edge**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 5 tiles

Cryonaia creates and launches 5 ice shards at an enemy, with each shard dealing 140% (ATK-based) + 20% (SP-based) damage to the enemy hit. While her Frost Shield is active, the cooldown of this skill is reduced to 3s.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Cryonaia increases her ATK by 7% during battle. For every 2s that the Frost Shield remains active, her ATK increases by an additional 1%, stacking up to 6 times.

- Level 2: Cryonaia increases her ATK by 10% during battle. For every 2s that the Frost Shield remains active, her ATK increases by an additional 1.2%, stacking up to 6 times.
- Level 3: Cryonaia increases her ATK by 12% during battle. For every 2s that the Frost Shield remains active, her ATK increases by an additional 1.5%, stacking up to 6 times.

### Ex. Skill

**Frozen in Time**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Cryonaia deals 60% (ATK-based) damage to enemies each time they are brought into the domain of Eternal Winter. Only Cryonaia can cast Ultimate while within the domain.

- Level 2 — Unlocks at EX. +5: Increases enemies' damage taken to 130% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases enemies' damage taken to 200% (ATK-based).
- Level 4 — Unlocks at EX. +15: The biting cold of Eternal Winter freezes time itself. Cryonaia can stop the battle time for up to 30s with Eternal Winter.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

While the Frost Shield is active, Cryonaia instantly freezes and defeats enemies within the domain of Eternal Winter if their current HP is below 300% of her ATK and their HP percentage is lower than 15%.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Within the domain of Eternal Winter, Cryonaia's ice storms move 37.5% faster and deal damage once every 0.25s. While inside the domain, Cryonaia also gains 60% damage reduction, and dealing damage to enemies triggers extra magic damage equal to 4% of the target's current HP. The extra magic damage cannot exceed 40% (ATK-based).

## Cyran - Umbral Weaver

*Lightbearer · Mage · Magic*

An ambitious Mage who casts a wide range of spells to confound enemies in battle.

### Ultimate

**Gravitic Requiem**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Cyran selects a tile and summons a black hole that lasts for 5s, with its center covering a 1-tile radius. Every 0.25s, enemies within the center take 16% (ATK-based) + 2% (SP-based) damage, and those outside the center but within 4 tiles take 6% (ATK-based) + 1% (SP-based) damage. All enemies on the battlefield are pulled toward the center, with the gravitational force increasing as they get closer. Non-Boss enemies within the center are immediately defeated if their current HP is below Cyran's 600% (ATK-based) + 20% (SP-based) and their HP ratio is below 15% + 1% (SP-based).

- Level 2 — Unlocks at Level 51: Increases the black hole's damage to enemies within the center to 17% (ATK-based) + 2% (SP-based) per 0.25s, and to enemies at the edges to 7% (ATK-based) + 1% (SP-based) per second.
- Level 3 — Unlocks at Level 111: Increases the black hole's damage to enemies within the center to 18% (ATK-based) + 2% (SP-based) per 0.25s, and to enemies at the edges to 8% (ATK-based) + 1% (SP-based) per second.
- Level 4 — Unlocks at Level 171: Increases the black hole's damage to enemies within the center to 19% (ATK-based) + 2% (SP-based) per 0.25s, and to enemies at the edges to 9% (ATK-based) + 1% (SP-based) per second.
- Level 5 — Unlocks at Level 231: Increases the black hole's damage to enemies within the center to 20% (ATK-based) + 2% (SP-based) per 0.25s, and to enemies at the edges to 10% (ATK-based) + 1% (SP-based) per second.

### Skill1

**Arcane Barrage**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: Global

Cyran casts 3 magic orbs towards the area with the most enemies, dealing 65% (ATK-based) + 7% (SP-based) damage to adjacent enemies.

- Level 2 — Unlocks at Level 71: Increases damage to 70% (ATK-based) + 7% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 75% (ATK-based) + 7% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 80% (ATK-based) + 7% (SP-based).

### Skill2

**Cursed Grasp**
*Unlocks at Level 31*

- Cooldown: 15s
- Initial Cooldown: 9s
- Skill Range: 6 tiles

Cyran uses magic to lift the nearest enemy into the air, imprisoning them for 1s before hurling them into the area with the most enemies. This knocks the target down for 0.5s and deals 150% (ATK-based) + 10% (SP-based) damage to enemies within 1 tile of the target. When casting this skill, Cyran prioritizes targeting an enemy who is neither unaffected nor steadfast.

- Level 2 — Unlocks at Level 91: Increases damage to 160% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 170% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 180% (ATK-based) + 10% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

When in battle, Cyran increases his Crit by 18, and after defeating an enemy with Gravitic Requiem, his Crit is further increased by 12.

- Level 2: When in battle, Cyran increases his Crit by 24, and after defeating an enemy with Gravitic Requiem, his Crit is further increased by 16.
- Level 3: When in battle, Cyran increases his Crit by 30, and after defeating an enemy with Gravitic Requiem, his Crit is further increased by 20.

### Ex. Skill

**Mystic Recollection**
*Unlocks at Mythic+*

- Skill Range: Global

Cyran mimics some of Merlin's impressive spells, casting them in the following sequence when a battle starts: Enlightening Spell: Grants himself 30 Haste for 8s, during which he is unaffected. Confining Spell: Deals 25% (ATK-based) damage to the rearmost enemy, imprisoning them for 1.5s and preventing from moving or acting. Starshard Spell: Conjures a dark flame across the battlefield, dealing 40% (ATK-based) true damage to all enemies and reducing their ATK SPD by 20 for 5s.

- Level 2 — Unlocks at EX. +5: Increases dark flame damage to 45% (ATK-based).
- Level 3 — Unlocks at EX. +10: If Merlin is present on the enemy side, Merlin is silenced for 8s when a battle starts, preventing Merlin from casting any skills. Any skills Merlin would've cast when a battle starts are triggered after silence ends, at which point Cyran loses 5% of his current HP. If Merlin is absent on the enemy side, Cyran permanently increases his ATK by 10%.
- Level 4 — Unlocks at EX. +15: Increases dark flame damage to 50% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Gains extra 200 initial Energy.

## Daimon - Forsaken Child

*Graveborn · Tank · Magic*

A tank who uses shields and drains life force from enemies to protect himself and allies.

### Ultimate

**Dolly Defender**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Passive. Daimon's guardian spirit, Stitchy, fights alongside him in battle, automatically attacking the enemy closest to Daimon for 90% (ATK-based) damage. Stitchy cannot be targeted or attacked, and is defeated when Daimon is defeated. Active. Daimon commands Stitchy to unleash an X-shaped slash at the area with the most enemies, dealing true damage equal to 20% + 3% (SP-based) of each target's max HP. This damage cannot exceed 500% (ATK-based). Daimon and his two weakest allies then gain a shield equal to 60% of the damage dealt, lasting for 8s.

- Level 2 — Unlocks at Level 51: Increases the X-shaped slash damage to 22% + 3% (SP-based) of the target's max HP.
- Level 3 — Unlocks at Level 111: Increases the X-shaped slash damage to 23% + 3% (SP-based) of the target's max HP.
- Level 4 — Unlocks at Level 171: Increases the X-shaped slash damage to 24% + 3% (SP-based) of the target's max HP.
- Level 5 — Unlocks at Level 231: Increases the X-shaped slash damage to 25% + 3% (SP-based) of the target's max HP.

### Skill1

**Playtime Plunder**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: Global

Passive. Every 8s, Stitchy unleashes a powerful attack that deals true damage to the target and adjacent enemies, equal to 20% of the target's max HP. The true damage cannot exceed 400% (ATK-based). 100% of the damage dealt is then converted into a shield for Daimon that lasts for 8s. Active. Daimon drains 17% + 2% (SP-based) of an enemy's max HP and converts it into a shield for himself, lasting 8s. The shield value cannot exceed 250% (ATK-based).

- Level 2 — Unlocks at Level 71: Increases the shield conversion rate when Daimon actively casts the skill to 18% + 2% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the shield conversion rate when Daimon actively casts the skill to 19% + 2% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the shield conversion rate when Daimon actively casts the skill to 20% + 2% (SP-based).

### Skill2

**Buddy Barrier**
*Unlocks at Level 31*

- Skill Range: Global

Daimon forms a bond with the ally placed behind him during battle preparation. Whenever Daimon gains a shield, the bonded ally also receives 24% + 3% (SP-based) of that shield for the same duration. While shielded by Daimon, the bonded ally gains an extra 15 + 1 (SP-based) Life Drain and 25% + 2% (SP-based) ATK. If the bonded ally is defeated, Daimon will immediately bond with the weakest ally.

- Level 2 — Unlocks at Level 91: The bonded ally receives 26% + 3% (SP-based) of the shield that Daimon gains.
- Level 3 — Unlocks at Level 151: The bonded ally receives 28% + 3% (SP-based) of the shield that Daimon gains.
- Level 4 — Unlocks at Level 211: The bonded ally receives 30% + 3% (SP-based) of the shield that Daimon gains.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Daimon reduces his damage taken by 10% during the battle. While shielded, he further reduces damage taken by an extra 5%.

- Level 2: Daimon reduces his damage taken by 14% during the battle. While shielded, he further reduces damage taken by an extra 6%.
- Level 3: Daimon reduces his damage taken by 18% during the battle. While shielded, he further reduces damage taken by an extra 7%.

### Ex. Skill

**Guardian Howl**
*Unlocks at Mythic+*

- Skill Range: Global

Whenever Daimon's cumulative damage taken and shield value loss combined exceed 70% of his max HP, Stitchy returns to him and lets out a terrifying roar, frightening enemies within 3 tiles. The enemy who dealt the most damage to Daimon will also be frightened. The effect lasts for 2s and triggers once every 10s.

- Level 2 — Unlocks at EX. +5: Stitchy returns to Daimon whenever Daimon's cumulative damage taken and shield value loss combined exceed 50% of his max HP.
- Level 3 — Unlocks at EX. +10: Stitchy's roar unleashes deafening shockwaves, affecting enemies within 3 tiles and the enemy who dealt the most damage to Daimon. The roar deals damage equal to 5% of each enemy's max HP every 0.5s for 2s. This damage cannot exceed 100% (ATK-based). Stitchy converts 100% of the damage dealt into a shield for Daimon which lasts for 8s.
- Level 4 — Unlocks at EX. +15: Increases the damage of Stitchy's roar to 6% of each enemy's max HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When an allied hero's shield expires, converts 50% of the remaining shield value into healing for that hero.

## Damian - Woody Wonder

*Wilder · Support · Magic*

An intelligent Support hero who uses all sorts of inventions and gizmos to heal allies and disrupt enemy attacks.

### Ultimate

**Explode, my chariot!**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

Passive. Damian cannot be attacked during the battle. He builds a toy chariot that inherits 85% + 10% (SP-based) of his HP and 100% of his other stats to take his place when a battle starts. He then stays out of the battlefield and will run away after all allies are defeated. Active If a toy chariot is present on the battlefield, Damian sends it charging at the target, causing it to explode and deal 320% (ATK-based) damage while blinding enemies within 1 tile for 3s. When the toy chariot explodes, Damian recovers 80 Energy for every 10% of its HP ratio. If there is no toy chariot, he builds a new one and moves it to the target location.

- Level 2 — Unlocks at Level 51: Increases damage to 330% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases damage to 340% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases damage to 350% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases damage to 360% (ATK-based).

### Skill1

**Emergency Support!**
*Unlocks at Level 11*

- Cooldown: 7s
- Skill Range: Global

If a toy chariot is present on the battlefield, Damian controls it to play music for the weakest ally within 3 tiles, recovering 120% (ATK-based) + 10% (SP-based) HP to this ally 4 times. If there is no toy chariot, Damian restores himself 300 Energy.

- Level 2 — Unlocks at Level 71: Increases the healing amount to 130% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the healing amount to 140% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the healing amount to 150% (ATK-based) + 10% (SP-based).

### Skill2

**It's a Plane!**
*Unlocks at Level 31*

- Cooldown: 14s
- Skill Range: Global

Damian controls a toy plane to fly towards the farthest enemy and throw fireworks at them, dealing 250% (ATK-based) + 20% (SP-based) damage and stunning the target for 3s.

- Level 2 — Unlocks at Level 91: Increases stun duration to 5s.
- Level 3 — Unlocks at Level 151: Increases damage to 275% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 300% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Inventor's Will**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Damian's toy chariot activates a music halo when it responds to Emergency Support! for the first time, inspiring non-summoned allies within 2 tiles and increasing their Haste by 40 for 10s.

- Level 2 — Unlocks at EX. +5: Heals allies within 2 tiles for 80% (ATK-based) HP per second.
- Level 3 — Unlocks at EX. +10: Inspires non-summoned allies and grants them 50 Haste.
- Level 4 — Unlocks at EX. +15: Inspires non-summoned allies and grants them 55 Haste.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When casting Explode, my chariot! the blind duration is increased to 7s when the toy chariot's HP ratio is above 50%.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): If a toy chariot is present when Damian casts "Emergency Support!", its healing effect expands to cover the entire battlefield, and Damian can heal an extra ally. If no toy chariot is present, Damian instead restores 300% (ATK-based) HP to 1 extra weakest ally.

## Dionel - Venus of Dawn

*Celestial · Marksman · Physical*

An outstanding Marksman who makes a big difference under allied reinforcement and continuously deals massive AoE damage.

### Ultimate

**Dawn Light**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Skill Range: 0 tiles
- Initial Energy: 0

Dionel soars into the air and becomes untargetable for 6s, during which he attacks the area with the most enemies using spear thrust, dealing 170% (ATK-based) + 15% (SP-based) damage to all adjacent enemies. The last hit of spear thrust knocks the enemy into the air, and its damage dealt is increased to 250% (ATK-based).

- Level 2: Unlocks at level 51: Gains a Nectar Feast buff within the effect duration. Using this skill won't shorten its duration until the skill ends if Dionel has already been buffed.
- Level 3: Unlocks at level 111: Increases the damage of to 180% (ATK-based) + 15% (SP-based) and the damage of its last hit to 260% (ATK-based).
- Level 4: Unlocks at level 171: The skill duration is extended by 2s if Dionel achieves an Assist or Defeat on an enemy hero, triggered only once per casting.
- Level 5: Unlocks at level 231: Increases the damage of to 190% (ATK-based) + 15% (SP-based) and the damage of its last hit to 270% (ATK-based).

### Skill1

**Starry Void**
*Unlocks at Level 11*

- Skill Range: Global

Passive. Dionel's normal attack turns into a Penetration attack, dealing 145% + 15% (SP-based) damage to all enemies along the way.

- Level 2: Unlocks at level 71: Increases the Penetration attack damage to 150% + 15% (SP-based).
- Level 3: Unlocks at level 131: Flashes to a better attacking position if not in a good spot, triggered once every 6s.
- Level 4: Unlocks at level 191: Increases the Penetration attack damage to 155% + 15% (SP-based).

### Skill2

**Nectar Feast**
*Unlocks at Level 31*

- Cooldown: 22s
- Skill Range: Global

Passive. Dionel gains a stack of Intoxication when receiving the non-permanent stats boost from an ally, increasing 15% ATK and 15 ATK SPD up to 3 stacks, triggered once only by each ally. Active. Dionel drinks the divine nectar to increase 20% + 2% (SP-based) ATK and 20 + 3 (SP-based) ATK SPD for 12s.

- Level 2: Unlocks at level 91: For each Intoxication stack, the ATK bonus is increased to 16%, and the ATK SPD bonus is increased to 16.
- Level 3: Unlocks at level 151: For each Intoxication stack, the ATK bonus is increased to 18%, and the ATK SPD bonus is increased to 18.
- Level 4: Unlocks at level 211: The bonuses from active casting are increased to 25% + 2% (SP-based) ATK and 25 + 3 (SP-based) ATK SPD.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Dionel's normal attack permanently increases his ATK SPD by 3 during battle, for a maximum ATK SPD bonus of 30.

- Level 2: Dionel's normal attack permanently increases his ATK SPD by 4 during battle, for a maximum ATK SPD bonus of 40.
- Level 3: Dionel's normal attack permanently increases his ATK SPD by 5 during battle, for a maximum ATK SPD bonus of 50.

### Ex. Skill

**Celestial Spear**
*Unlocks at Mythic+*

- Cooldown: 15s
- Skill Range: Global

Dionel summons a light spear after a short delay, dealing 200% (ATK-based) true damage to all enemies, up to 3 casting per battle. The skill is only available when the owned Intoxication is fully stacked.

- Level 2: Unlocks at Exclusive Weapon level 5: Increases the skill damage dealt to 210% (ATK-based).
- Level 3: Unlocks at Exclusive Weapon level 10: Deals extra true damage equal to 20% of the target's current HP when first casting the skill in a battle. Reduces target's Vitality by 60 in the next 8s. The extra damage is no more than 1000% of ATK.
- Level 4: Unlocks at Exclusive Weapon level 15: Increases the skill damage dealt to 220% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Dionel increases Execution by 20 within the duration of Nectar Feast if it's been activated.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): When Dionel casts Nectar Feast, he drinks the divine nectar 50% faster. While the divine nectar effect is active, he gains a shield that absorbs 60% (HP-based) damage. When he reaches max Intoxication stacks, his Execution increases by 25 further.

## Dunlingr - Eternal Voice

*Celestial · Tank · Magic*

A formidable tank who can impose an order that everyone on the battlefield must follow.

### Ultimate

**Echo of Silence**
*Unlocks at Level 1*

- Skill Range: 10 tiles
- Initial Energy: 0

Dunlingr designates the Bell of Order as either Spellbind or Curelock before a battle starts, setting the stage for the battle's order. Spellbind: Unable to cast Ultimate. Curelock: Unable to recover HP for others. Active. Dunlingr summons the Bell of Order, declaring an order that all non-boss units on both sides must obey unconditionally for 6 + 0.25 (SP-based)s. Passive Dunlingr summons the Bell of Order when a battle starts and keeps it on the battlefield for 12 + 0.5 (SP-based)s. The Bell of Order deals 200% (ATK-based) + 20% (SP-based) damage to all enemies each time it is summoned. After Dunlingr is defeated, the order's effect duration is reduced to 30% of the remaining time.

- Level 2: Unlocks at level 51: Increases damage to 210% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 220% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 230% (ATK-based) + 20% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Grand Resonance**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Dunlingr releases a shockwave covering the frontal area (3-tile wide and 3-tile long), dealing 4 hits of 40% (ATK-based) + 5% (SP-based) damage each to enemies within. If the Bell of Order is set to Spellbind, Dunlingr reduces the enemies' ATK SPD by an extra 60 for 4s If the Bell of Order is set to Curelock, Dunlingr deals extra damage equal to 3% of the enemies' lost HP, up to 30% of his own ATK.

- Level 2: Unlocks at level 51: Increases damage to 45% (ATK-based) + 5% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 50% (ATK-based) + 5% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 55% (ATK-based) + 5% (SP-based).

### Skill2

**Harmonic Soundwall**
*Unlocks at Level 31*

- Skill Range: 3 tiles

If the Bell of Order is set to Spellbind, Dunlingr gains a shield that absorbs 130% (ATK-based) + 20% (SP-based) damage whenever an enemy casts their Ultimate, lasting until the battle ends. If the Bell of Order is set to Curelock, Dunlingr gains a shield that absorbs 130% (ATK-based) + 20% (SP-based) damage each time he loses 20% of his max HP, lasting until the battle ends.

- Level 2: Unlocks at level 51: Increases shield value to 140% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases shield value to 150% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 171: Increases shield value to 160% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Dunlingr reduces damage taken by 10% during the battle. While the order is in effect, he further reduces damage taken by an extra 5%.

- Level 2: Dunlingr reduces damage taken by 12% during the battle While the order is in effect, he further reduces damage taken by an extra 6%.
- Level 3: Dunlingr reduces damage taken by 16% during the battle While the order is in effect, he further reduces damage taken by an extra 8%.

### Ex. Skill

**Clemency Chime**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Dunlingr protects the farthest non-summoned ally, ensuring they are not affected by his order until the ally is defeated.

- Level 2 — Unlocks at EX. +5: Increases the protected ally's ATK by 2%.
- Level 3 — Unlocks at EX. +10: Increases the protected ally's ATK by 4%.
- Level 4 — Unlocks at EX. +15: Increases the protected ally's Haste by 20.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Upon casting Echo of Silence, Dunlingr grants all allies 50 ATK SPD for 6s if the order is set to e Spellbind, or provides them with 25 Life Drain for 6s if the order is set to Curelock.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): If Dunlingr is alive, each time the order effect of his Bell ends or its duration is refreshed, an extra effect will be triggered based on the Bell's active order: Spellbind: Reduces all enemies' Energy by 150 and their Haste by 10 for 8s. Curelock: Reduces all enemies' HP by 150% (ATK-based) and their Vitality by 50 for 8s.

## Eironn - Stormsword

*Wilder · Rogue · Magic*

A Rogue skilled at attracting enemies and working well with allies who can deal AoE damage.

### Ultimate

**Verdant Cyclone**
*Unlocks at Level 1*

- Cooldown: 2s
- Skill Range: Global
- Initial Energy: 200

Eironn combines the power of two swords and selects a tile, pulling in enemies within 2 tiles to the center. Then causes an explosion after a short delay, dealing 250% (ATK-based) + 20% (SP-based) damage to enemies within 2 tiles and immobilizing them for 3s. Eironn prioritizes selecting a tile with the most surrounding enemies.

- Level 2 — Unlocks at Level 51: Increases damage to 270% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage to 290% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 310% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 330% (ATK-based) + 20% (SP-based).

### Skill1

**Ice Spike**
*Unlocks at Level 11*

- Cooldown: 7s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Eironn slashes to deal 110% (ATK-based) + 10% (SP-based) damage to enemies within a 3-tile arc and reduces their Haste by 50 for 5s. Later, Eironn stabs the target, dealing 220% (ATK-based) + 20% (SP-based) damage to the target and enemies in a 2-tile line behind them, reducing their Magic DEF by 40% for 5s.

- Level 2 — Unlocks at Level 71: Increases slash damage to 115% (ATK-based) + 10% (SP-based) and stab damage to 230% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases slash damage to 120% (ATK-based) + 10% (SP-based) and stab damage to 240% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases slash damage to 125% (ATK-based) + 10% (SP-based) and stab damage to 250% (ATK-based) + 20% (SP-based).

### Skill2

**Tempest Guard**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: 1 tile
- Initial Energy: 1 tile

Eironn gains a shield that blocks 280% (ATK-based) + 30% (SP-based) damage for 10s. Additionally, Eironn gains 50% Dodge Rate while the shield is active.

- Level 2 — Unlocks at Level 91: Increases shield value to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases shield value to 320% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases Dodge Rate to 80%.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Eironn increases his Ranged DEF by 15 during battle. He gains an extra 7 Ranged DEF when his HP drops below 50%.

- Level 2: Eironn increases his Ranged DEF by 19 during battle. He gains an extra 9 Ranged DEF when his HP drops below 50%.
- Level 3: Eironn increases his Ranged DEF by 23 during battle. He gains an extra 12 Ranged DEF when his HP drops below 50%.

### Ex. Skill

**Howling Hurricane**
*Unlocks at Mythic+*

- Skill Range: Global

Eironn casts Verdant Cyclone for the first time in each battle without consuming Energy, but the damage is reduced to 50% of the original.

- Level 2 — Unlocks at EX. +5: Reduces damage to 70% of the original.
- Level 3 — Unlocks at EX. +10: Increases immobilize duration to 6s.
- Level 4 — Unlocks at EX. +15: Reduces damage to 80% of the original.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Eironn reduces an extra 15% Magic DEF on an immobilized target if they are immobilized by Verdant Cyclone.

## Elijah & Lailah - Celestial Twins

*Celestial · Support · Magic*

A pair of divine beings united as one, specializing in linking allies and boosting their strength with powerful buffs.

### Ultimate

**Starlight Waltz**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

Passive. Elijah and Lailah fight separately in battle but share the same HP and Energy pool. Their max HP is increased by 50%. Active. Elijah and Lailah perform an inspiring duo dance, increasing all allies' Haste by 60 + 4 (SP-based) for 7s. During the dance, allies linked through Stellar Bond become unaffected. The skill can be cast as long as Elijah is able to use Ultimate.

- Level 2 — Unlocks at Level 51: When actively used, extends the duration of the Haste bonus to 7.5s.
- Level 3 — Unlocks at Level 111: When actively used, extends the duration of the Haste bonus to 8s.
- Level 4 — Unlocks at Level 171: When actively used, extends the duration of the Haste bonus to 8.5s.
- Level 5 — Unlocks at Level 231: When actively used, extends the duration of the Haste bonus to 9s.

### Skill1

**Stellar Bond**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 2s
- Skill Range: Global

Elijah forms a Stellar Bond with Lailah when they align on the battlefield. Allied heroes placed in a straight path between the twins are also linked by Stellar Bond. Stellar Bond grants a permanent ATK bonus to all linked allies, including Elijah and Lailah. If no other allies are linked, Elijah and Lailah gain an ATK increase of 25%. However, for each additional ally linked, this ATK bonus is reduced by 5% for everyone linked by the bond. Active. Elijah channels a golden glow through the Stellar Bond link to Lailah, restoring 30 + 4 (SP-based) Energy for each ally along its path. Simultaneously, Lailah sends a green glow through the Stellar Bond link to Elijah, healing each ally along the path for an HP amount equal to 100% (ATK-based) + 10% (SP-based).

- Level 2 — Unlocks at Level 71: Increases the Energy recovered by Elijah's golden glow to 35 + 4 (SP-based), and the HP recovered through Lailah's green glow to 110% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the Energy recovered by Elijah's golden glow to 40 + 4 (SP-based), and the HP recovered through Lailah's green glow to 120% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the Energy recovered by Elijah's golden glow to 45 + 4 (SP-based), and the HP recovered through Lailah's green glow to 130% (ATK-based) + 10% (SP-based).

### Skill2

**Cosmic Protection**
*Unlocks at Level 31*

- Cooldown: 15s
- Initial Cooldown: 5s
- Skill Range: Global

Elijah grants Lailah and 1 weakest ally a 150% (ATK-based) + 15% (SP-based) shield that lasts for 4 + 0.4s (SP-based) and makes Lailah unaffected while the shield is active. Lailah casts Stellar Pulse on the tiles occupied by Elijah and 1 ally adjacent to enemies, dealing 110% (ATK-based) + 10% (SP-based) damage and inflicting blind for 4 + 0.4s (SP-based) on enemies within 1 tile of the target tiles. Stellar Pulse also knocks back enemies surrounding Lailah by 1 tile.

- Level 2 — Unlocks at Level 91: Increases the shield value granted by Elijah to 160% (ATK-based) + 15% (SP-based). Increases Lailah's Stellar Pulse damage to 120% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the shield value granted by Elijah to 170% (ATK-based) + 15% (SP-based). Increases Lailah's Stellar Pulse damage to 130% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the shield value granted by Elijah to 180% (ATK-based) + 15% (SP-based). Increases Lailah's Stellar Pulse damage to 140% (ATK-based) + 10% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Elijah and Lailah increase their Haste by 9 in battle. Each time they cast Starlight Waltz, they permanently increase the Haste of all allies linked through Stellar Bond by 3, stacking up to 3 times.

- Level 2: Elijah and Lailah increase their Haste by 12 in battle. Each time they cast Starlight Waltz, they permanently increase the Haste of all allies linked through Stellar Bond by 4, stacking up to 3 times.
- Level 3: Elijah and Lailah increase their Haste by 15 in battle. Each time they cast Starlight Waltz, they permanently increase the Haste of all allies linked through Stellar Bond by 5, stacking up to 3 times.

### Ex. Skill

**Starbound Harmony**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, if the allies (excluding Elijah and Lailah) linked through Stellar Bond all belong to the same faction, a special resonance effect is triggered. The resonance increases linked allies' Vitality by an extra 10 and their Energy gained by 10%. After all linked allies have cast their Ultimates while resonance is active, the bond unleashes a permanent energy burst, inspiring all allies and returning them 10% of their Energy cost each time they cast their Ultimate.

- Level 2 — Unlocks at EX. +5: Increases the Vitality bonus to 25 and the Energy gain bonus to 12% while the Stellar Bond resonance is active.
- Level 3 — Unlocks at EX. +10: Increases the Vitality bonus to 40 and the Energy gain bonus to 14% while the Stellar Bond resonance is active.
- Level 4 — Unlocks at EX. +15: After Stellar Bond unleashes an energy burst, increases the Energy returned to allies from each Ultimate cast to 15% of their Energy used.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Elijah and Lailah increase the ATK, Phys DEF, and Magic DEF of each ally linked through Stellar Bond. The increases for each linked ally are equal to 15% of the highest corresponding stats among other linked allies, but cannot exceed 30% of the original corresponding stats of Elijah and Lailah. These stat boosts are not included when calculating increases from this skill.

## Eryndor - Veiled Viceroy

*Graveborn · Mage · Magic*

A mage who lurks in the shadows, outwitting his opponents through cunning trickery.

### Ultimate

**Forced Game**
*Unlocks at Level 1*

- Skill Range: 8 tiles
- Initial Energy: 550

Eryndor invites all non-summoned enemies to play his game. Each enemy independently rolls a die to determine their outcome. Whenever a different ally inflicts a stat reduction effect on an enemy, that enemy permanently gains 1 stack of Woe, stacking up to 3 times. Each stack of Woe reduces the enemy's roll by 1. If the final roll is 3 or lower, the enemy loses the game, surrendering 20% + 2% of their ATK and 15% + 1.5% (SP-based) of their max HP to Eryndor and taking 160% (ATK-based) damage 3 times. Ervndor can claim stats from each enemy up to 3 times. The total ATK and max HP Ervndor gains this wav cannot exceed 100% + 10% (SP-based) of his corresponding stats.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to an enemy who loses Eryndor's game to 170% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt to an enemy who loses Eryndor's game to 180% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt to an enemy who loses Eryndor's game to 190% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt to an enemy who loses Eryndor's game to 200% (ATK-based).

### Skill1

**Unfurling Blades**
*Unlocks at Level 11*

- Cooldown: 6s
- Skill Range: 8 tiles

Eryndor unleashes 9 fan blades to strike non-summoned enemies in order from lowest to highest HP percentage, dealing 70% (ATK-based) + 10% (SP-based) damage per blade. Each stack of Woe on a target further increases the damage they take from this skill by 10% + 1% (SP-based).

- Level 2 — Unlocks at Level 71: Increases the damage of each hit to 75% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage of each hit to 80% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage of each hit to 85% (ATK-based) + 10% (SP-based).

### Skill2

**Veiled Return**
*Unlocks at Level 31*

- Cooldown: 15s
- Initial Cooldown: 3s
- Skill Range: 8 tiles

Eryndor throws a spinning fan into the area with the most enemies and gains a shield that absorbs 300% (ATK-based) damage. The fan remains in that area for 1.5s, dealing 170% (ATK-based) + 20% (SP-based) damage 4 times to enemies within 1 tile. Upon the fan's return, Eryndor gains an extra shield equal to 20% + 2% (SP-based) of the actual damage dealt by this skill. Shields granted by this skill last for 8s.

- Level 2 — Unlocks at Level 91: Increases damage to 180% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 190% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Eryndor gains 10 Haste during battle. When an enemy loses his game, he gains an extra 6 Haste.

- Level 2: Eryndor gains 14 Haste during battle. When an enemy loses his game, he gains an extra 7 Haste.
- Level 3: Eryndor gains 18 Haste during battle. When an enemy loses his game, he gains an extra 8 Haste.

### Ex. Skill

**All is Lost**
*Unlocks at Mythic+*

- Skill Range: 1 tile

When Eryndor uses his Ultimate, if an enemy loses his game, his Ultimate lands 1 extra hit that deals 200% (ATK-based) damage to that enemy. Each subsequent loss by that enemy increases the number of extra hits they take by 1, up to 3 hits.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by extra hits to 225% (ATK-based).
- Level 3 — Unlocks at EX. +10: Once a non-boss enemy has lost Eryndor's game 2 times, they are permanently stripped of all stat buffs for the rest of the battle, and their ATK is further reduced by 15% of Eryndor's ATK, down to a minimum of 20% of the target's initial ATK.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt by extra hits to 250% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

- Skill Range: 1 tile

When a battle starts, Eryndor collects 7% of every non-summoned enemy's basic stats as an entry fee. The total amount collected for each stat cannot exceed 35% of Eryndor's corresponding stat.

## Evie - Royal Envoy

*Lightbearer · Support · Magic*

A Support who excels at infiltrating enemy lines and assisting allies from the enemy side of the battlefield.

### Ultimate

**Intel Chase**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

Passive. When a battle starts, Evie teleports to the symmetrical tile on the enemy side and enters concealment. While concealed, Evie is invincible and accumulates 120 Detection points every second. She loses 500 Detection points each time an ally casts their Ultimate. When her Detection reaches 1000, or if all allies are defeated, Evie is revealed and no longer invincible. As soon as Evie enters concealment. she starts gathering intel on all non-summoned enemies within 1 tile. Once complete, she continues investigating the remaining non-summoned enemies one at a time, prioritizing from nearest to farthest based on their starting positions relative to her. Each investigation takes 4.5s, and when it is completed, Evie gains 150 Energy. After gathering intel on all those enemies, Evie teleports back to her original tile and loses her invincibility. Active. Evie interrogates the enemy with the highest cumulative damage dealt for 6s. During the interrogation, she deals 180% (ATK-based) + 18% (SP-based) damage to the enemy every second and immobilizes them. If she has already gathered intel on the target, the skill also silences them during the interrogation.

- Level 2 — Unlocks at Level 51: Increases interrogation duration to 6.5s when this skill is used actively.
- Level 3 — Unlocks at Level 111: Increases interrogation duration to 7s when this skill is used actively.
- Level 4 — Unlocks at Level 171: Increases interrogation duration to 7.5s when this skill is used actively.
- Level 5 — Unlocks at Level 231: Increases interrogation duration to 8s when this skill is used actively.

### Skill1

**Pointed Proof**
*Unlocks at Level 11*

- Cooldown: 10s
- Skill Range: Global

Passive. When Evie finishes gathering intel on an enemy hero, that enemy hero's Magic DEF is permanently reduced by 20% + 2% (SP-based). If she manages to gather intel on all surviving enemy heroes while concealed, the Magic DEF of all enemies is reduced by an extra 25% + 2.5% (SP-based). Active. Evie dashes to the nearest enemy and strikes them twice with her dagger. dealing 220% (ATK-based)damage with each hit.

- Level 2 — Unlocks at Level 71: Increases damage dealt to 230% (ATK-based) when this skill is used actively.
- Level 3 — Unlocks at Level 131: Increases damage dealt to 240% (ATK-based) when this skill is used actively.
- Level 4 — Unlocks at Level 191: Increases damage dealt to 250% (ATK-based) when this skill is used actively.

### Skill2

**Foretold Favor**
*Unlocks at Level 31*

- Skill Range: Global

When a battle starts, Evie summons a quill to follow the rearmost ally. Afterward, every 3s, the quill switches to the ally with the highest cumulative damage dealt, restoring 120% (ATK-based) HP to them every second and increasing their ATK by 20% + 2% (SP-based). When the ally with the quill has dealt damage equal to 250% of their initial ATK, the quill shoots 1 healing orb at each of the 2 weakest allies other than the ally the quill is following. restoring 45% (ATK-based) + 6% (SP-based) HP to them. The effect can trigger once every 0.5s.

- Level 2 — Unlocks at Level 91: Increases the orb's healing amount to 50% (ATK-based) + 6% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the orb's healing amount to 55% (ATK-based) + 6% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the orb's healing amount to 60% (ATK-based) + 6% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Healing by 11 during battle.

- Level 2: Increases Healing by 15 during battle.
- Level 3: Increases Healing by 19 during battle.

### Ex. Skill

**Tactical Briefing**
*Unlocks at Mythic+*

- Skill Range: Global

If Evie gathers intel on every surviving enemy hero without being revealed, she shares her findings with her allies. With their weaknesses exposed, these enemies deal 25% less damage for the rest of the battle. In non-boss battles, the duration of dispellable debuffs inflicted on allies by these enemies is also reduced by 30%.

- Level 2 — Unlocks at EX. +5: Increases the reduction to enemy damage dealt to 30% and the reduction to their debuff durations to 40%.
- Level 3 — Unlocks at EX. +10: Enemies also take 25% more magic damage after Evie shares her findings with allies.
- Level 4 — Unlocks at EX. +15: Increases the reduction to enemy damage dealt to 35% and the reduction to their debuff durations to 50%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After gathering intel on all surviving enemy heroes while concealed, Evie summons an extra quill to follow the ally with the second-highest cumulative damage dealt. Each ally can only be followed by one quill.

## Faramor - Silverfang Mantle

*Wilder · Rogue · Physical*

A devout Rogue, relentless in hunting down enemies with healing powers.

### Ultimate

**Sanctified Circle**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 300

Faramor consumes 250 - 10 (SP-based) Energy to summon a 1-tile magic circle, centered on his current target, dealing 210% (ATK-based) + 20% (SP-based) true damage to enemies caught inside. While the circle is active, he consumes 120 Energy per second to maintain it. Enemies within the circle cannot heal; every 0.5s, they take 35% (ATK-based) true damage, plus extra true damage equal to 20% of their lost HP. The extra true damage cannot exceed 240% of Faramor's ATK. If no enemies remain in the circle for 1s, the skill ends immediately.

- Level 2 — Unlocks at Level 51: Increases the damage dealt when summoning the magic circle to 220% (ATK-based) + 20% (SP-based) and the subsequent damage to 40% (ATK-based) per hit.
- Level 3 — Unlocks at Level 111: Increases the damage dealt when summoning the magic circle to 230% (ATK-based) + 20% (SP-based) and the subsequent damage to 45% (ATK-based) per hit.
- Level 4 — Unlocks at Level 171: Increases the damage dealt when summoning the magic circle to 240% (ATK-based) + 20% (SP-based) and the subsequent damage to 50% (ATK-based) per hit.
- Level 5 — Unlocks at Level 231: Increases the damage dealt when summoning the magic circle to 250% (ATK-based) + 20% (SP-based) and the subsequent damage to 55% (ATK-based) per hit.

### Skill1

**Glory's Embrace**
*Unlocks at Level 11*

- Cooldown: 10s
- Skill Range: 1 tile

Faramor prays to imbue his weapon with sacred power, gaining a shield that can absorb 200% (ATK-based) + 20% (SP-based) damage while dealing 250% (ATK-based) + 25% (SP-based) damage to his current target. The shield lasts for 6s. If Faramor has an active non-permanent stat boost from his allies while using this skill, it instead deals true damage.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to the target to 260% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to the target to 270% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to the target to 280% (ATK-based) + 25% (SP-based).

### Skill2

**Sacred Pledge**
*Unlocks at Level 31*

- Skill Range: Global

Passive. During battle preparation, Faramor can bless an adjacent allied hero, prioritizing those placed behind him. Active. Faramor increases ATK by 12% + 1.5% (SP-based) for 10s for both himself and the hero he blesses, automatically reapplying the buff when it expires. Every 3s while the buff is active, Faramor also deals 100% (ATK-based) damage to enemies within 1 tile of both himself and the blessed hero, stunning the affected enemies for 0.5s.

- Level 2 — Unlocks at Level 91: Faramor increases the ATK of himself and the blessed allied hero by 13% + 1.5% (SP-based).
- Level 3 — Unlocks at Level 151: Faramor increases the ATK of himself and the blessed allied hero by 14% + 1.5% (SP-based).
- Level 4 — Unlocks at Level 211: Faramor increases the ATK of himself and the blessed allied hero by 15% + 1.5% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Bitter Requiem**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Faramor replaces his normal attacks with Glory's Embrace while his magic circle is active, but the shield value he gains from Glory's Embrace is capped at 600% (ATK-based). The magic circle also weakens the enemies within it, allowing allies to deal extra true damage equal to 75% of their ATK. Each ally can only trigger the true damage once every 1s.

- Level 2 — Unlocks at EX. +5: Increases the extra true damage dealt by allies to 80% of their ATK.
- Level 3 — Unlocks at EX. +10: When an enemy is defeated within the magic circle, grants Faramor 10% ATK and expands the circle's radius to 2 tiles. This effect can only trigger once per battle.
- Level 4 — Unlocks at EX. +15: Increases the extra true damage dealt by allies to 85% of their ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

If an enemy revives within Faramor's magic circle after their HP drops to 0, Faramor will reduce their Vitality by 50.

## Fay - Colorful Dancer

*Lightbearer · Support · Magic*

A Support who wields an ancient gemstone that can enhance allies over a large area.

### Ultimate

**Vibrant Dance**
*Unlocks at Level 1*

- Skill Range: 3 tiles
- Initial Energy: 0

Fay selects a direction and casts vitality magic to frontal allies within a 3-tile arc, restoring 300% (ATK-based) + 30% (SP-based) HP and increasing their ATK by 12% for 8s.

- Level 2 — Unlocks at Level 51: Increases effect duration to 9s.
- Level 3 — Unlocks at Level 111: Increases the ATK of allies within range by 14%.
- Level 4 — Unlocks at Level 171: Increases the ATK SPD of allies within range by 15.
- Level 5 — Unlocks at Level 231: Increases effect duration to 10s.

### Skill1

**Healing Gemstones**
*Unlocks at Level 11*

- Cooldown: 11s
- Skill Range: Global

Fay heals the weakest allied hero, restoring 50% (ATK-based) HP per second for 4 + 1.5 (SP-based)s.

- Level 2 — Unlocks at Level 71: Increases HP restored per second to 55% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases HP restored per second to 60% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases HP restored per second to 65% (ATK-based).

### Skill2

**Blinding Light**
*Unlocks at Level 31*

- Cooldown: 9s
- Skill Range: 5 tiles

Fay smacks a gem at an enemy. She causes an explosion when the skill hits, dealing 150% (ATK-based) + 15% (SP-based) damage to adjacent enemies and restoring 150% (ATK-based) + 15% (SP-based) HP to all allies within range.

- Level 2 — Unlocks at Level 91: Increase damage to 155% (ATK-based) + 15% (SP-based) and HP restored to 155% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 151: The gem has 2 forms and 2 different buffs. It becomes a ruby if the target deals physical damage, reducing enemies' Phys DEF by 10% and increasing allies' Phys DEF by 10% for 5s. It becomes a Sapphire if the target deals magic damage, reducing enemies' Magic DEF by 10% and increasing allies' Magic DEF by 10% for 5s.
- Level 4 — Unlocks at Level 211: Increase damage to 160% (ATK-based) + 15% (SP-based) and HP restored to 160% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases HP by 17% during battle.

- Level 2: Increases HP by 23% during battle.
- Level 3: Increases HP by 29% during battle.

### Ex. Skill

**Grand Entrance**
*Unlocks at Mythic+*

- Skill Range: Global

Fay grants the buffs of Vibrant Dance and Healing Gemstones on the allied hero deployed 1 tile in front when a battle starts.

- Level 2 — Unlocks at EX. +5: Also increases the allied hero's Vitality by 15 till the end of a battle.
- Level 3 — Unlocks at EX. +10: Increases the allied hero's Vitality by 20.
- Level 4 — Unlocks at EX. +15: Increases the allied hero's Vitality by 25.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When an ally's HP ratio drops below 50% for the first time during Healing Gemstones takes effect, Fay heals the ally by 200% (ATK-based) HP. This effect can only be triggered once each time this skill is used.

## Florabelle - Blooming Maiden

*Wilder · Warrior · Physical*

A warrior adept at summoning various creatures to continuously deal damage.

### Ultimate

**Pounding Blow**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Skill Range: Global
- Initial Energy: 0

Florabelle summons Spiny when a battle starts. Spiny inherits 80% + 15% (SP-based) of Florabelle's Max HP, dealing 60% (ATK-based) damage with normal attacks. Spiny retreats to the pod when defeated, then rejoins the battle after 10s. Active: Florabelle selects a tile to summon Smashy to smash the ground, dealing 300% (ATK-based) damage to all adjacent enemies and knocking them into the air. Smashy inherits 220% of Florabelle's Max HP, dealing 120% (ATK-based) damage with normal attacks. Smashy takes 100% extra damage when under control effects. Florabelle casts the skill to remove all debuffs on Smashy and restore its HP to full, commanding Smashy to smash the target area ground again.

- Level 2 — Unlocks at Level 51: Increases Spiny's normal attack damage to 70% (ATK-based).
- Level 3 — Unlocks at Level 111: When all three Bulbsprites are on the battlefield, summoning Smashy will instead trigger a coordinated attack from all Bulbsprites, dealing 400% (ATK-based) damage to all enemies within 3 tiles and knocking them into the air.
- Level 4 — Unlocks at Level 171: Increases Spiny's normal attack damage to 80% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases Smashy's normal attack damage to 220% (ATK-based).

### Skill1

**Overgrowth**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: Global

Florabelle feeds a Bulbsprite with petalplum to transform them into a giant for 8s. Giant Bulbsprites will gain an extra 60 + 6 (SP-based) Haste and 60 Life Drain. When multiple Bulbsprites are on the field, this skill targets them in the order of Smashy, Swifty, and Spiny.

- Level 2 — Unlocks at Level 71: Increases Life Drain in giant form to 80.
- Level 3 — Unlocks at Level 131: Increases Life Drain in giant form to 100.
- Level 4 — Unlocks at Level 191: Increases the duration of the giant form to 10s.

### Skill2

**Tiny Sharpshooter**
*Unlocks at Level 31*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: Global

Florabelle summons Swifty in the back. Swifty has a 6-tile attack range, inherits 45% of Florabelle's Max HP, and deals 80% (ATK-based) + 10% (SP-based) damage with normal attacks. Casting this skill while Swifty is already on the battlefield initiates Swifty's Rapid Fire, unleashing 8 arrows at random targets, each dealing 70% (ATK-based) damage. Swifty cannot be summoned again for the next 8s after being defeated.

- Level 2 — Unlocks at Level 91: Increases Swifty's normal attack damage to 95% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of each arrow to 88% (ATK-based) when Swifty casts Rapid Fire.
- Level 4 — Unlocks at Level 211: Increases Swifty's normal attack damage to 110% (ATK-based) + 10% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Florabelle increases her ATK by 10% during battle. She gains an extra 4% ATK when at least 2 of her summons are on the battlefield.

- Level 2: Florabelle increases her ATK by 14% during battle. She gains an extra 6% ATK when at least 2 of her summons are on the battlefield.
- Level 3: Florabelle increases her ATK by 18% during battle. She gains an extra 8% ATK when at least 2 of her summons are on the battlefield.

### Ex. Skill

**Protective Blessing**
*Unlocks at Mythic+*

- Skill Range: Global

Grants a Natural Blessing to allied summons upon their entrance to the battlefield, providing them with a permanent shield capable of absorbing damage equal to 280% of Florabelle's ATK.

- Level 2 — Unlocks at EX. +5: Boosts the shield granted by this skill to 330% of Florabelle's ATK.
- Level 3 — Unlocks at EX. +10: Feeds the allied summon with the highest ATK with an unripe petalplum when Florabelle casts Overgrowth. This transforms the summon into a giant, increasing their Haste by 27 and Life Drain by 32.
- Level 4 — Unlocks at EX. +15: Boosts the shield granted by this skill to 350% of Florabelle's ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Allied Bulbsprites in their giant form are immune to control effects.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Overgrowth has its cooldown reduced to 5s and can simultaneously affect Smashy, Swifty and Spiny. Meanwhile, allied summons in their giant form gain extra ATK equal to 40% (ATK-based).

## Frieren - The Legendary Mage

*Dimensional · Mage · Magic*

A thousand-year-old elven Mage. While she struggles to read human emotions, her curiosity for magic knows no bounds.

### Ultimate

**Zoltraak**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 350

Frieren moves to the rearmost position that maximizes the number of enemies her Ultimate can hit. The Ultimate strikes enemies in a 3-tile rectangular area for 3s, dealing 220% (ATK-based) + 30% (SP-based) damage per second and 1400% (ATK-based) + 180% (SP-based) true damage evenly split among all enemies hit.

- Level 2 — Unlocks at Level 51: Increases damage per second to 240% (ATK-based) + 30% (SP-based), and the extra true damage to 1500% (ATK-based) + 180% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage per second to 260% (ATK-based) + 30% (SP-based), and the extra true damage to 1600% (ATK-based) + 180% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage per second to 280% (ATK-based) + 30% (SP-based), and the extra true damage to 1700% (ATK-based) + 180% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage per second to 300% (ATK-based) + 30% (SP-based), and the extra true damage to 1800% (ATK-based) + 180% (SP-based).

### Skill1

**Lightning: Judradjim**
*Unlocks at Level 11*

- Skill Range: 7 tiles

When a battle starts, Frieren conceals her magic, making enemies less likely to target her. 15s into the battle, she amplifies her magic power, increasing her damage dealt by 60%, replacing her normal attack with Lightning: Judradjim, and no longer being a low-priority target for enemies. Lightning: Judradjim strikes an enemy 3 times, each hit dealing 220% (ATK-based) + 25% (SP-based) damage, and the final hit stuns the target for 0.5s. After fighting alongside Himmel for 5s, Frieren immediately amplifies her magic power, ignoring the time restriction, and gains a permanent ATK bonus equal to 30% of Himmel's initial ATK.

- Level 2 — Unlocks at Level 71: Increases Lightning: Judradjim's damage per hit to 230% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases Lightning: Judradjim's damage per hit to 240% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases Lightning: Judradjim's damage per hit to 250% (ATK-based) + 25% (SP-based).

### Skill2

**Hellfire: Vollzanbel**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 2s
- Skill Range: 7 tiles

Frieren casts Hellfire: Vollzanbel, dealing 300% (ATK-based) + 30% (SP-based) damage to the target and adjacent enemies and burning the area for 5s. Enemies in the burning area lose 35% (ATK-based) HP every 0.5s, and their Vitality is reduced by 20+ 5 (SP-based). After Frieren amplifies her magic power, this skill's cooldown is reduced by 50%.

- Level 2 — Unlocks at Level 91: Reduces the Vitality of enemies burned by Hellfire: Vollzanbel by 30+ 5 (SP-based).
- Level 3 — Unlocks at Level 151: Reduces the Vitality of enemies burned by Hellfire: Vollzanbel by 40+ 5 (SP-based).
- Level 4 — Unlocks at Level 211: Reduces the Vitality of enemies burned by Hellfire: Vollzanbel by 50+ 5 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Frieren increases her ATK by 9% during battle. After amplifying her magic power, she increases her ATK by an extra 6%.

- Level 2: Frieren increases her ATK by 12% during battle. After amplifying her magic power, she increases her ATK by an extra 8%.
- Level 3: Frieren increases her ATK by 15% during battle. After amplifying her magic power, she increases her ATK by an extra 10%.

### Ex. Skill

**Defensive Spell**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, Frieren casts defensive magic on herself and the frontmost ally. When either takes damage exceeding 10% of their initial max HP, the excess damage is reduced by 75%.

- Level 2 — Unlocks at EX. +5: The excess damage is reduced by 80%.
- Level 3 — Unlocks at EX. +10: While the frontmost ally remains alive, Frieren increases her Haste by 35.
- Level 4 — Unlocks at EX. +15: The excess damage is reduced by 85%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

5s after Frieren amplifies her magic power, she knocks the enemy with the most cumulative damage dealt into the air and hurls them toward the edge of the battlefield, dealing 800% (ATK-based) damage and knocking them down for 2s.

## Galahad - Daughter of Dawn

*Mauler · Mage · Magic*

A wise and kind-hearted Mage who wields a wide range of powerful spells.

### Ultimate

**Temporal Field**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

When Galahad casts her Ultimate, she consumes 400 Energy to deal 340% (ATK-based) + 50% (SP-based) damage to all enemies. She then begins to forming a 2-tile-radius magic circle centered on her position. The circle remains active as long as Galahad stays in the center. While the magic circle is forming, Galahad consumes 60 Energy second to increase the circle's forming progress by 10%. When forming progress reaches 100%, she stops consuming Energy and gains 30 Haste. Enemies inside the circle lose 10 Haste and 16% movement speed for every 10% of the circle's forming progress, up to a max reduction of 50 Haste and 80% movement speed. While Galahad stays at the center of her circle, whenever she casts a skill, a shadow of herself appears shortly after and casts the same skill. The shadow inherits 60% + 5% (SP-based) of Galahad's stats.

- Level 2 — Unlocks at Level 51: Increase damage delt to 380% (ATK-based) + 50% (SP-based)
- Level 3 — Unlocks at Level 111: Increase damage delt to 420% (ATK-based) + 50% (SP-based)
- Level 4 — Unlocks at Level 171: Increase damage delt to 460% (ATK-based) + 50% (SP-based)
- Level 5 — Unlocks at Level 231: Increase damage delt to 500% (ATK-based) + 50% (SP-based)

### Skill1

**Binding Loop**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: 10 tiles

Galahad deals 210% (ATK-based) + 30% (SP-based) damage to the enemy who has delt the most cumulative damage and immobilizes them for 4s. The immobilized target cannot move or act and loses HP equal to 50% of non-excess healing they have recived since they were last immobilized by this skill; the HP loss cannot exceed 500% (ATK-based). In boss fight, the HP loss becomes fixed at 125% (ATK-based). After the initial strike, Galahad expands this skill's range by 1 tile and deals 140% (ATK-based) + 20% (SP-based) damage to all enemies within range, she repeats this sequence for a third strike.

- Level 2 — Unlocks at Level 71: Increases initial strike damage to 240% (ATK-based) + 30% (SP-based) and damage of the following two strikes 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases initial strike damage to 270% (ATK-based) + 30% (SP-based) and damage of the following two strikes 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases initial strike damage to 300% (ATK-based) + 30% (SP-based) and damage of the following two strikes 200% (ATK-based) + 20% (SP-based).

### Skill2

**Chrono Ward**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 5s
- Skill Range: 10 tiles

Galahad casts a protection spell on the weakest ally, granting them a 480% (ATK-based) + 40% (SP-based) shield that lasts for 8s. When the shield expires, it deals 240% (ATK-based) + 20% (SP-based) damage to adjacent enemies.

- Level 2 — Unlocks at Level 91: Increase shield value to 520% (ATK-based) + 40% (SP-based) and the damage delt when the shield expires to 260% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increase shield value to 560% (ATK-based) + 40% (SP-based) and the damage delt when the shield expires to 280% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increase shield value to 600% (ATK-based) + 40% (SP-based) and the damage delt when the shield expires to 300% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Galahad increases her ATK by 9% during battle. She also gains an extra 6% ATK when her magic circle is fully formed.

- Level 2: Galahad increases her ATK by 12% during battle. She also gains an extra 8% ATK when her magic circle is fully formed.
- Level 3: Galahad increases her ATK by 15% during battle. She also gains an extra 10% ATK when her magic circle is fully formed.

### Ex. Skill

**Time Recast**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

When a battle starts, Galahad marks the nearest allied hero, prioritizing the one behind her. When Galahad's magic circle is fully formed for the first time, she summons a shadow that recreates the marked ally as they were at the start of battle. The shadow remains on the battlefield for 12 s, inheriting 80% of the ally's basic stats and starting with 400 extra Initial Energy. A shadow is not considered a living hero and cannot be targeted by enemies.

- Level 2 — Unlocks at EX. +5: The summoned shadow now inherits 100% of the marked ally's basic stats.
- Level 3 — Unlocks at EX. +10: When Galahad's magic circle is fully formed for the first time, Magister Merlin's skills grant stat buffs that are 20% stronger and last 100% longer. Every time Magister Merlin casts a skill, a shadow Merlin appears nearby and casts the same skill again, causing 60% as much HP loss as Merlin's original skill does.
- Level 4 — Unlocks at EX. +15: The summoned shadow now inherits 120% of the marked ally's basic stats.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

- Initial Cooldown: 9999s

While Galahad is affected by Merlin's buffs, she recovers 40 Energy per second and becomes steadfast. The steadfast effect granted by this skill cannot exceed a total of 30s.

## Gerda - Soothing Siren

*Mauler · Tank · Physical*

A fearless Tank who excels at disrupting enemy attacks in battle.

### Ultimate

**Splashing Fun**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Gerda uses a wooden ladle to splash spring water within a 2-tile radius, healing affected allies for 120% (ATK-based) + 10% (SP-based) HP and dealing 140% (ATK-based) + 15% (SP-based) damage to affected enemies. Enemies affected are put to sleep for 1s and cannot move or act. Each time a target receive healing equal to 10% of their max HP or is healed 3 times by Gerda's hot spring, the sleep extends by 0.5s up to 3s.

- Level 2 — Unlocks at Level 51: Increases damage dealt to 150% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage dealt to 160% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage dealt to 170% (ATK-based) + 15% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage dealt to 180% (ATK-based) + 15% (SP-based).

### Skill1

**Spring Therapy**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Gerda leaps forward up to 3 tiles and stomps the ground to unleash a spring, dealing 200% (ATK-based) + 20% (SP-based) damage with an interruption effect to enemies within 1 tile. Then she creates a hot spring within a 2-tile radius. Allies within this area recover 25% (ATK-based) + 2% (SP-based) HP per second, while enemies recover 4% (ATK-based) HP per second (capped at 0.5% of their max HP). Gerda is unaffected while casting this skill.

- Level 2 — Unlocks at Level 71: Increases damage to 220% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 240% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 260% (ATK-based) + 20% (SP-based).

### Skill2

**Mighty Smash**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 6s
- Skill Range: 1 tile

Gerda smashes an enemy with a wooden ladle, dealing 150% (ATK-based) + 10% (SP-based) damage and stunning them for 1.5s. At the same time, Gerda gains a 340% (ATK-based) + 30% (SP-based) shield for 8s.

- Level 2 — Unlocks at Level 91: Increases the shield value to 360% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the shield value to 380% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the shield value to 400% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Gerda reduces her damage taken by 12% during battle.

- Level 2: Gerda reduces her damage taken by 16% during battle.
- Level 3: Gerda reduces her damage taken by 20% during battle.

### Ex. Skill

**Spring of Life**
*Unlocks at Mythic+*

- Skill Range: Global

Gerda increases the healing received from the allied hot spring by 120%. Each time an ally is healed by it, the cooldown of Mighty Smash is reduced by 0.2s.

- Level 2 — Unlocks at EX. +5: Increases the healing received from the allied hot spring by 150%.
- Level 3 — Unlocks at EX. +10: When an ally enters an allied hot spring for the first time, they become unaffected for 5s.
- Level 4 — Unlocks at EX. +15: Increases the healing received from the allied hot spring by 180%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Gerda stomps the ground during Spring Therapy, she stuns enemies for 2s instead of interrupting them.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): When an ally enters Gerda's hot spring area for the first time, they gain a shield that can absorb 300% (ATK-based) damage. For every 3 instances of healing the ally receives from the hot spring, they gain an extra shield that absorbs 150% (ATK-based) damage. The total shield value from this skill cannot exceed 450% (ATK-based) per ally at once.

## Granny Dahnie - Forest Guardian

*Wilder · Tank · Physical*

A Wilder Tank who owns Glimmerbloom equipment, can absorb enemies' Energy, and can reduce enemies' Haste when taking damage.

### Ultimate

**Threshold of Jade**
*Unlocks at Level 1*

- Skill Range: 2 tiles
- Initial Energy: 300

Granny Dahnie summons Parasitic Grass within 2 tiles for 3s. Every second, enemies within range cannot move or act and lose 25 + 5 (SP-based) Energy and at least 60% (ATK-based) HP. The total amount of their lost HP is 130% (ATK-based). Granny Dahnie also recovers an equal amount of HP. She is unaffected while Parasitic Grass exists.

- Level 2 — Unlocks at Level 51: The total amount of enemies' lost HP is increased to 140% (ATK-based) per second, and each enemy's minimum HP loss is increased to 65% (ATK-based).
- Level 3 — Unlocks at Level 111: The Energy loss per second of enemies in range is increased to 35 + 5 (SP-based).
- Level 4 — Unlocks at Level 171: The total amount of enemies' lost HP is increased to 150% (ATK-based) per second, and each enemy's minimum HP loss is increased to 70% (ATK-based).
- Level 5 — Unlocks at Level 231: The total amount of enemies' lost HP is increased to 160% (ATK-based) per second, and each enemy's minimum HP loss is increased to 75% (ATK-based).

### Skill1

**Seed Cannon**
*Unlocks at Level 11*

- Skill Range: Global

When an enemy deals total damage equal to 15% of Granny Dahnie's max HP to her, Granny Dahnie shoots Parasitic Seeds at this enemy, dealing 120% (ATK-based) + 15% (SP-based) damage and reducing their Haste by 40 for 6s.

- Level 2 — Unlocks at Level 71: Reduces the enemy's Haste by 50.
- Level 3 — Unlocks at Level 131: Reduces the enemy's Haste by 55.
- Level 4 — Unlocks at Level 191: Reduces the enemy's Haste by 60.

### Skill2

**Angry Taunt**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 5s
- Skill Range: Global

Granny Dahnie taunts an enemy for 3s and instantly recovers 140% (ATK-based) + 15% (SP-based) HP. This skill prioritizes the enemy who targets the weakest ally.

- Level 2 — Unlocks at Level 91: Granny Dahnie recovers 150% (ATK-based) + 15% (SP-based) HP.
- Level 3 — Unlocks at Level 151: Granny Dahnie recovers 160% (ATK-based) + 15% (SP-based) HP.
- Level 4 — Unlocks at Level 211: Granny Dahnie recovers 170% (ATK-based) + 15% (SP-based) HP.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Granny Dahnie increases her Vitality by 11 during battle. She gains an extra 3 Vitality while casting Threshold of Jade.

- Level 2: Granny Dahnie increases her Vitality by 15 during battle. She gains an extra 4 Vitality while casting Threshold of Jade.
- Level 3: Granny Dahnie increases her Vitality by 19 during battle. She gains an extra 5 Vitality while casting Threshold of Jade.

### Ex. Skill

**Glimmerbloom Blessings**
*Unlocks at Mythic+*

- Skill Range: 1 tile

When Granny Dahnie's HP ratio is lower than 50%, the Glimmerbloom Shield grows bigger, increasing her Phys DEF by 50% and Magic DEF by 50% and recovering 100% (ATK-based) HP every second. The skill lasts 12s and can be cast once every battle.

- Level 2 — Unlocks at EX. +5: Recovers 105% (ATK-based) HP every second.
- Level 3 — Unlocks at EX. +10: Gains unaffected when skill takes effect.
- Level 4 — Unlocks at EX. +15: Recovers 110% (ATK-based) HP every second.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Granny Dahnie recovers 120% (ATK-based) HP when shooting seeds using Seed Cannon.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Shooting a Parasitic Seed instantly restores Granny Dahnie's Energy by 100. While shooting the Parasitic Seed, Granny Dahnie's Haste increased by 150, and the ATK reduction the seed inflicts on enemies is further increased by 70%..

## Gunnar - Iron Doom

*Hypogean · Tank · Physical*

A Tank who specializes in heavy bombardment, supporting allies with powerful long-range fire.

### Ultimate

**Annihilation Directive**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

When a battle starts, if there is an ally placed 1 tile behind Gunnar, he summons a Doomfield at that ally's location, increasing their normal attack range by 3 and ATK by 25% + 2.5% (SP-based) of Gunnar's initial ATK. He and the ally remain steadfast until Gunnar is defeated, or until 3s after the ally leaves the Doomfield. During battle, Gunnar locks onto and prioritizes attacking the enemy targeted by the ally standing on his Doomfield. Active. Gunnar deals 320% (ATK-based) + 30% (SP-based) damage 2 times to all enemies within 2 tiles of the target tile,then launches a Doomsday Meteor that deals 470% (ATK-based) + 50% (SP-based) damage to all enemies within range and sets the ground on fire for 15s. Enemies standing in the fire take 80% (ATK-based) + 8% (SP-based) damage every second and lose 40 Vitality. When cast automatically, Gunnar prioritizes targeting the enemy area that allows him to hit the most enemies.

- Level 2 — Unlocks at Level 51: Increases Doomsday Meteor's damage dealt to all enemies within range to 490% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 111: Increases Doomsday Meteor's damage dealt to all enemies within range to 510% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 171: Increases Doomsday Meteor's damage dealt to all enemies within range to 530% (ATK-based) + 50% (SP-based).
- Level 5 — Unlocks at Level 231: Increases Doomsday Meteor's damage dealt to all enemies within range to 550% (ATK-based) + 50% (SP-based).

### Skill1

**Bombing Engine**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: Global

Gunnar fires his cannons 6 times, each time dealing 65% (ATK-based) + 8% (SP-based) damage to all enemies adjacent to his locked-on target. If there is a Doomfield active, the ally within the Doomfield will also launch 6 coordinated attacks, dealing damage to the locked-on target equal to 6% + 0.5% (SP-based) their max HP and stunning them for 0.5s. This damage cannot exceed Gunnar's 100% (ATK-based).

- Level 2 — Unlocks at Level 71: Each cannon strike deals 70% (ATK-based) + 8% (SP-based) damage to all enemies adjacent to Gunnar's locked-on target.
- Level 3 — Unlocks at Level 131: Each cannon strike deals 75% (ATK-based) + 8% (SP-based) damage to all enemies adjacent to Gunnar's locked-on target.
- Level 4 — Unlocks at Level 191: Each cannon strike deals 80% (ATK-based) + 8% (SP-based) damage to all enemies adjacent to Gunnar's locked-on target.

### Skill2

**Absolute Defense**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: 1 tile

Gunnar lets out a roar, granting himself a shield that absorbs 450% (ATK-based) + 60% (SP-based) damage. He also grants a shield that absorbs 400% (ATK-based) + 40% (SP-based) damage for 6s to every ally behind him. If there is a Doomfield active, the Doomfield gets strengthened, increasing the ATK SPD of the ally within it by 40 + 4 (SP-based) for 8s.

- Level 2 — Unlocks at Level 91: Increases the value of the shield Gunnar gives himself to 500% (ATK-based) + 60% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the value of the shield Gunnar gives himself to 550% (ATK-based) + 60% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the value of the shield Gunnar gives himself to 600% (ATK-based) + 60% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Ranged DEF and Vitality by 10. For each allied hero standing behind this hero, increases Ranged DEF and Vitality by an extra 7.

- Level 2: Increases Ranged DEF and Vitality by 12. For each allied hero standing behind this hero, increases Ranged DEF and Vitality by an extra 8.
- Level 3: Increases Ranged DEF and Vitality by 15. For each allied hero standing behind this hero, increases Ranged DEF and Vitality by an extra 9.

### Ex. Skill

**Fire Suppression**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Whenever the ally within Gunnar's Doomfield deals total damage equal to 1400% of Gunnar's initial ATK; Gunnar automatically launches a missile at his locked-on target, dealing 500% (ATK-based) damage and recovering HP equal to 100% of the damage dealt.

- Level 2 — Unlocks at EX. +5: Increases the missile damage to 550% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the missile damage to 600% (ATK-based).
- Level 4 — Unlocks at EX. +15: After Gunnar's HP ratio remains above 35% for 3s, the ally within his Doomfield becomes invincible and gains extra ATK equal to 45% of Gunnar's initial ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

If an area set on fire is struck again by Doomsday Meteor, the area becomes permanently scorched. The fire no longer expires, and enemies within the scorched area cannot heal or gain shields.

## Gwyneth - Dragonslayer Knight

*Lightbearer · Marksman · Physical*

A master of the greatbow, this Marksman fires devastating arrows that punch straight through enemy defenses.

### Ultimate

**Hailing Arrows**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Passive. After charging up for a longer time, Gwyneth's normal attack fires an arrow that deals 360% (ATK-based) damage. Every point of ATK SPD or Haste further increases her normal attack damage by 0.1%. Active. Gwyneth selects a tile and rains arrows over it and all tiles within 2 tiles. Enemies on each affected tile take 270% (ATK-based) + 35% (SP-based) damage and become immobilized for 2s. For each wave of arrows, subsequent hits on the same target deal 80% less damage. This skill prioritizes the area with the most enemies.

- Level 2 — Unlocks at Level 51: Increases damage dealt to 290% (ATK-based) + 35% (SP-based) when this skill is used actively.
- Level 3 — Unlocks at Level 111: Increases damage dealt to 310% (ATK-based) + 35% (SP-based) when this skill is used actively.
- Level 4 — Unlocks at Level 171: Increases damage dealt to 330% (ATK-based) + 35% (SP-based) when this skill is used actively.
- Level 5 — Unlocks at Level 231: Increases damage dealt to 350% (ATK-based) + 35% (SP-based) when this skill is used actively.

### Skill1

**Fulgur Arrow**
*Unlocks at Level 11*

- Skill Range: 8 tiles

Passive. Gwyneth's normal attacks follow a 3-attack cycle. Every 3rd attack is imbued with the power of lightning, silencing the target for 1s, dealing 220% (ATK-based) + 30% (SP-based) lightning splash damage to all enemies within 2 tiles of the target, and stunning affected enemies for 0.5s.

- Level 2 — Unlocks at Level 71: Increases the lightning splash damage dealt to 240% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the lightning splash damage dealt to 260% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the lightning splash damage dealt to 280% (ATK-based) + 30% (SP-based).

### Skill2

**Flare Arrow**
*Unlocks at Level 31*

- Skill Range: 8 tiles

The 2nd attack in Gwyneth's normal attack cycle is imbued with the power of fire. It deals 490% (ATK-based) damage and burns the target, causing them to take 20% (ATK-based) + 2% (SP-based) damage every 0.25s for 4s. While burned, the target has their Vitality reduced by 40. This effect cannot stack.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 510% (ATK-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 530% (ATK-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 550% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 15 during battle. If there are no enemies within 1 tiles for 3s, she further increases ATK SPD by 9.

- Level 2: Increases ATK SPD by 20 during battle. If there are no enemies within 1 tiles for 3s, she further increases ATK SPD by 12.
- Level 3: Increases ATK SPD by 25 during battle. If there are no enemies within 1 tiles for 3s, she further increases ATK SPD by 15.

### Ex. Skill

**Fulgur Flare**
*Unlocks at Mythic+*

- Skill Range: 8 tiles

Gwyneth's normal attack damage is increased by 20%. The 1st attack in her normal attack cycle is imbued with the power of both lightning and fire, and it burns enemies hit by the lightning splash.

- Level 2: Unlocks at Exclusive Equipment Level 5: Increases Gwyneth's normal attack damage by 25%.
- Level 3: Unlocks at Exclusive Equipment Level 10: When an arrow is imbued with the power of both lightning and fire, it also deals extra damage to the main target equal to 10% of their max HP. This extra damage cannot exceed 360% of Gwyneth's ATK. All damage dealt by this arrow also ignores 60% of enemies' Phys DEF damage reduction, and 4% of all other damage taken reduction effects. In non-boss battles, this second value is increased to 12%.
- Level 4: Unlocks at Exclusive Equipment Level 15: Increases Gwyneth's normal attack damage by 30%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

- Cooldown: 2s

If there are no enemies within 1 tiles for 3s, Gwyneth focuses her aim, reducing the interval between her normal attacks by 40%.

## Hammie - Acorn Mage

*Lightbearer · Support · Magic*

A Hamster Mage who is passionate about food, and providing healing and bonuses to nearby allies.

### Ultimate

**Pretty Fireball**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 5 tiles
- Initial Energy: 0

Hammie charges up to shoot a fireball, dealing 260% (ATK-based) damage to the enemy.

- Level 2 — Unlocks at Level 51: Increases the damage to 280% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases the damage to 300% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases the damage to 320% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases the damage to 340% (ATK-based).

### Skill1

**You'll Be Fine**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: 5 tiles

Hammie heals the weakest ally for 160% (ATK-based) HP and increases their ATK by 10% for 5s.

- Level 2 — Unlocks at Level 71: Increases the healing amount to 170% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases the healing amount to 180% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases the healing amount to 190% (ATK-based).

### Skill2

**I'm Hungry**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: 5 tiles

Hammie recovers 220% (ATK-based) HP when her HP ratio falls below 70%.

- Level 2 — Unlocks at Level 91: The healing amount is increased to 230% (ATK-based).
- Level 3 — Unlocks at Level 151: The healing amount is increased to 240% (ATK-based).
- Level 4 — Unlocks at Level 211: The healing amount is increased to 250% (ATK-based).

## Harak - Deepsea Ravager

*Hypogean · Warrior · Physical*

A ravenous Warrior who continuously hunts for targets to devour in battle.

### Ultimate

**Vicious Bite**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 0

Harak launches a vicious assault, striking an enemy 10 times, each dealing 60% (ATK-based) + 10% (SP-based) damage. Each strike also deals extra damage equal to 6% of the enemy's lost HP, up to 120% of Harak's own ATK. The final strike deals 200% (ATK-based) + 20% (SP-based) damage and knocks the enemy down. While casting this skill, Harak remains Unaffected and prevents the enemy from recovering HP for 6s, causing them to lose 40% (ATK-based) HP per second.

- Level 2 — Unlocks at Level 51: Increases the damage of each successive strike to 70% (ATK-based) + 10% (SP-based), And the damage of the final strike to 210% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage of each successive strike to 80% (ATK-based) + 10% (SP-based), And the damage of the final strike to 220% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage of each successive strike to 90% (ATK-based) + 10% (SP-based), And the damage of the final strike to 230% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage of each successive strike to 100% (ATK-based) + 10% (SP-based), And the damage of the final strike to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Tidal Assault**
*Unlocks at Level 11*

- Cooldown: 15s
- Initial Cooldown: 5s
- Skill Range: Global

Harak dives beneath the surface, swiftly reaching the weakest enemy, dealing 220% (ATK-based) + 25% (SP-based) damage and knocking them 1 tile back. While underwater, Harak is invincible and each assist or defeat resets Tidal Assault's cooldown.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 230% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 240% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 250% (ATK-based) + 25% (SP-based).

### Skill2

**Flesh Feast**
*Unlocks at Level 31*

- Skill Range: Global

Passive. Harak enters feast mode when a battle starts, increasing Crit by 35 + 6 (SP-based) and Haste by 50 for 12s. Assissting and defeating a unit resets the duration of feast mode. Upon exiting feast mode, Harak loses control and indiscriminately devours the weakest non-summoned unit, whether ally or enemy, instantly defeating them. During this time, he is Unaffected. Harak cannot devour an enemy whose HP exceeds 200% (ATK-based) of his own ATK. In Boss fights, if attempting to devour an ally, Harak prioritizes devouring the unit positioned closest to the front at the start of the battle.

- Level 2 — Unlocks at Level 91: Increases Crit granted by feast mode to 40 + 6 (SP-based).
- Level 3 — Unlocks at Level 151: Increases Crit granted by feast mode to 45 + 6 (SP-based).
- Level 4 — Unlocks at Level 211: Increases Crit granted by feast mode to 50 + 6 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Harak increases Life Drain by 8 during battle. Each time he assists or defeats an enemy, he gains an extra 1 Life Drain, up to a maximum of 4.

- Level 2: Harak increases Life Drain by 10 during battle. Each time he assists or defeats an enemy, he gains an extra 2 Life Drain, up to a maximum of 8.
- Level 3: Harak increases Life Drain by 12 during battle. Each time he assists or defeats an enemy, he gains an extra 3 Life Drain, up to a maximum of 12.

### Ex. Skill

**Ravenous Digestion**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Upon assisting or defeating a unit, Harak gains 60% of their ATK and 60% of their max HP, up to 220% of his base ATK and 220% of his max HP.

- Level 2 — Unlocks at EX. +5: Gains up to 240% of his base ATK and 240% of his max HP.
- Level 3 — Unlocks at EX. +10: Gains up to 260% of his base ATK and 260% of his max HP.
- Level 4 — Unlocks at EX. +15: Recovers HP when assisting or defeating a unit, with the recovery amount equal to 50% of the defeated unit's max HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Upon assisting or defeating 2 units, Harak recovers 700 Energy from casting Vicious Bite.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): When Harak enters feast mode at the start of battle, his attack animation speed increases by 300% and he gains 200 Energy. His ATK and HP also increase by 60% for 12s. He then attempts to cast Tidal Assault on his current target without triggering its cooldown. While in feast mode, Harak takes 25% less damage, and whenever he deals damage, he deals extra damage equal to 8% of the target's lost HP, up to 160% (ATK-based).

## Hepler - Master of Forms

*Mauler · Tank · Physical*

A strange Tank who protects allies in battle with his signature transfiguration magic.

### Ultimate

**Form Shift**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 600

Hepler enters Altered Form, dealing 230% (ATK-based) + 35% (SP-based) damage to all enemies within 2 tiles and taunting them for 5s. He also gains 4 Spark stacks. While Hepler in Altered Form, Remedial Class and Extra Credit are enhanced and have shorter cooldowns, but each costs 1 Spark stack to cast. When Hepler runs out of Spark stacks, he reverts to his True Form, dealing 230% (ATK-based) + 35% (SP-based) damage to enemies within 2 tiles and blinding them for 5s.

- Level 2 — Unlocks at Level 51: Increases the damage dealt when entering Altered Form to 260% (ATK-based) + 35% (SP-based), and increases the damage dealt when reverting to True Form to 230% (ATK-based) + 35% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt when entering Altered Form to 290% (ATK-based) + 35% (SP-based), and increases the damage dealt when reverting to True Form to 290% (ATK-based) + 35% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt when entering Altered Form to 320% (ATK-based) + 35% (SP-based), and increases the damage dealt when reverting to True Form to 320% (ATK-based) + 35% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt when entering Altered Form to 350% (ATK-based) + 35% (SP-based), and increases the damage dealt when reverting to True Form to 350% (ATK-based) + 35% (SP-based).

### Skill1

**Remedial Class**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: 1 tile

While in True Form, Hepler unleashes destructive magic at an enemy, dealing 300% (ATK-based) + 30% (SP-based) damage and reducing the target's Haste by 60 for 3 + 0.3 (SP-based)s. While in Altered Form, Hepler strikes the target with powerful blows, dealing 360% (ATK-based) + 45% (SP-based) damage to the target and enemies within 1 tile around them, and stunning them for 3 + 0.3 (SP-based)s.

- Level 2 — Unlocks at Level 71: While in True Form, increase the Haste reduction from Hepler's magic attack to 70. While in Altered Form, increases the damage of Hepler's powerful blow to 390% (ATK-based) + 45% (SP-based).
- Level 3 — Unlocks at Level 131: While in True Form, increase the Haste reduction from Hepler's magic attack to 80. While in Altered Form, increases the damage of Hepler's powerful blow to 420% (ATK-based) + 45% (SP-based).
- Level 4 — Unlocks at Level 191: While in True Form, increase the Haste reduction from Hepler's magic attack to 90. While in Altered Form, increases the damage of Hepler's powerful blow to 450% (ATK-based) + 45% (SP-based).

### Skill2

**Extra Credit**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: Global

While in True Form, Hepler casts a healing spell on the weakest ally, healing them for 130% (ATK-based) + 16% (SP-based) HP per second for 6s. While in Altered Form, Hepler casts a healing spell on the 3 weakest allies and grant them toughened skin, healing them for 130% (ATK-based) + 16% (SP-based) HP per second for 6s and granting them a 400% (ATK-based) + 64% (SP-based) shield for 15s.

- Level 2 — Unlocks at Level 91: Increases HP restored by the healing spell to 140% (ATK-based) + 16% (SP-based) per second and the shield value gained from toughened skin to 480% (ATK-based) + 64% (SP-based).
- Level 3 — Unlocks at Level 151: Increases HP restored by the healing spell to 150% (ATK-based) + 16% (SP-based) per second and the shield value gained from toughened skin to 560% (ATK-based) + 64% (SP-based).
- Level 4 — Unlocks at Level 211: Increases HP restored by the healing spell to 160% (ATK-based) + 16% (SP-based) per second and the shield value gained from toughened skin to 640% (ATK-based) + 64% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Reduces damage taken by 9% during battle. While in Altered Form, further reduces damage taken by 6%.

- Level 2: Reduces damage taken by 12% during battle. While in Altered Form, further reduces damage taken by 8%.
- Level 3: Reduces damage taken by 15% during battle. While in Altered Form, further reduces damage taken by 10%.

### Ex. Skill

**Fur-ious Rescue**
*Unlocks at Mythic+*

- Skill Range: 1 tile

When a battle starts, Hepler protects the frontmost adjacent allied hero. The first time that ally would take a fatal blow, they instead ignore the damage. At the same time, Hepler heals the ally and grants them toughened skin for 5s, and transforms them into a small animal that runs toward the back of the battlefield. While in animal form, the ally becomes invincible for 3s.

- Level 2 — Unlocks at EX. +5: Increases the duration of healing and toughened skin granted by this skill to 7s.
- Level 3 — Unlocks at EX. +10: Hepler gains ATK equal to 30% of the protected ally's initial ATK, while that ally gains max HP equal to 40% of Hepler's initial HP. The ATK Hepler gains from this skill cannot exceed 80% of his own initial ATK.
- Level 4 — Unlocks at EX. +15: Increases the duration of healing and toughened skin granted by this skill to 9s.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Whenever Hepler spends Spark stacks, he and the protected ally permanently increase their Phys & Magic DEF by 6% and reduce their damage taken by 3%, stacking up to 10 times.

## Hewynn - Tender Leaf

*Wilder · Support · Magic*

A tender water spirit who is skilled at continuous healing.

### Ultimate

**Rain Prayer**
*Unlocks at Level 1*

- Initial Cooldown: 1.25s
- Skill Range: Global
- Initial Energy: 200

Hewynn heals all allies for 95% (ATK-based) + 5% (SP-based) HP per second for 9s.

- Level 2 — Unlocks at Level 51: Healing amount per second is increased to 100% (ATK-based) + 5% (SP-based) HP.
- Level 3 — Unlocks at Level 111: Healing amount per second is increased to 105% (ATK-based) + 5% (SP-based) HP.
- Level 4 — Unlocks at Level 171: Healing amount per second is increased to 110% (ATK-based) + 5% (SP-based) HP.
- Level 5 — Unlocks at Level 231: Healing amount per second is increased to 115% (ATK-based) + 5% (SP-based) HP.

### Skill1

**Healing Wave**
*Unlocks at Level 11*

- Cooldown: 5s
- Initial Cooldown: 1.25s
- Skill Range: 4 tiles

Hewynn heals 1 weakest ally for 280% (ATK-based) + 30% (SP-based) of their HP.

- Level 2 — Unlocks at Level 71: Increases HP recovery to 290% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases HP recovery to 300% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Hewynn's skill grants this effect once every 3s to 1 weakest ally while casting her Ultimate.

### Skill2

**Revitalize**
*Unlocks at Level 31*

- Skill Range: Global

Hewynn heals an ally, granting an extra 120% (ATK-based) HP if their HP ratio is below 50%. This effect can trigger once every 8 - 1 (SP-based)s per ally.

- Level 2 — Unlocks at Level 91: Heals an ally and removes all their dispellable debuffs, triggering once every 6 - 1 (SP-based)s per ally.
- Level 3 — Unlocks at Level 151: Heals once every 6 - 1 (SP-based)s per ally, and removes dispellable debuffs once every 4 - 1 (SP-based)s per ally.
- Level 4 — Unlocks at Level 211: Increases the extra healing amount to 130% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Hewynn increases her ATK by 9% during battle. She gains an extra 6% ATK after casting Rain Prayer for the first time.

- Level 2: Hewynn increases her ATK by 12% during battle. She gains an extra 8% ATK after casting Rain Prayer for the first time.
- Level 3: Hewynn increases her ATK by 14% during battle. She gains an extra 10% ATK after casting Rain Prayer for the first time.

### Ex. Skill

**Tranquility**
*Unlocks at Mythic+*

- Skill Range: Global

Hewynn is unaffected for 6s while casting Rain Prayer. During this time, all allies take 30% less damage.

- Level 2 — Unlocks at EX. +5: Hewynn has 300 Initial Energy. While Rain Prayer is effective, all allies take 32% less damage.
- Level 3 — Unlocks at EX. +10: While Rain Prayer is effective, all allies take 34% less damage and receive buffs from Revitalize.
- Level 4 — Unlocks at EX. +15: While Rain Prayer is effective, all allies take 36% less damage.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Hewynn also grants the healed ally 30 Haste for 6s when Revitalize is in effect.

## Himmel - The Legendary Hero

*Dimensional · Warrior · Physical*

A hopeless do-gooder with a flair for the dramatic. Though driven by a grand quest to defeat the Demon King, he can never resist stopping to help anyone in need along the way.

### Ultimate

**Heroic Slash**
*Unlocks at Level 1*

- Skill Range: 3 tiles
- Initial Energy: 300

Himmel delivers 9 consecutive slashes on enemies in a designated frontal area (3-tile wide and 3-tile long), each dealing 60% (ATK-based) + 6% (SP-based) damage. He then follows up with a massive sweep that deals 220% (ATK-based) + 30% (SP-based) damage to all enemies in front of him, plus extra true damage equal to 15% + 2% (SP-based) of the target's max HP. The extra true damage cannot exceed 300% (ATK-based) + 30% (SP-based).

- Level 2 — Unlocks at Level 51: Increases the final sweep damage to 240% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the final sweep damage to 260% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the final sweep damage to 280% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the final sweep damage to 300% (ATK-based) + 30% (SP-based).

### Skill1

**Heroic Dash**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: Global

Himmel dashes to the 2 enemies with the highest cumulative damage dealt, dealing 340% (ATK-based) + 40% (SP-based) damage and knocking each enemy down for 2s. He then returns to his original position. Himmel remains unaffected while casting this skill.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 360% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 380% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 400% (ATK-based) + 40% (SP-based).

### Skill2

**Hero Party**
*Unlocks at Level 31*

- Cooldown: 9s
- Initial Cooldown: 6s
- Skill Range: 1 tile

Passive. When a battle starts, if at least 1 Mage, 1 Tank, and 1 Support ally are within 1 tile of Himmel, he forms a Hero Party with himself and one ally from each class. Himmel inspires all party members, increasing their basic stats by 12% (ATK-based) + 1% (SP-based) and granting them a shared permanent shield equal to 1500% + 100% (SP-based) of Himmel's initial ATK. Active. Himmel strikes the target 4 times, each dealing 120% (ATK-based) + 20% (SP-based) damage, then converts 30% + 2% (SP-based) of the damage dealt into healing for all party members.

- Level 2 — Unlocks at Level 91: Increases the damage per strike to 140% (ATK-based) + 20% (SP-based) when Himmel actively casts this skill.
- Level 3 — Unlocks at Level 151: Increases the damage per strike to 160% (ATK-based) + 20% (SP-based) when Himmel actively casts this skill.
- Level 4 — Unlocks at Level 211: Increases the damage per strike to 180% (ATK-based) + 20% (SP-based) when Himmel actively casts this skill.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Blue-Moon Blessings**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

When a battle starts, blue-moon weed petals sweep across the battlefield, bestowing blessings on Himmel and his party members: Tank & Support: Increases their max HP by 150% (ATK-based) of Himmel's initial ATK. Mage & Himmel: Increases their ATK by 8% of Himmel's initial ATK. If Frieren is part of Himmel's Hero Party, Himmel places a flower wreath on her, permanently increasing both Himmel's and Frieren's Penetration by 30.

- Level 2 — Unlocks at EX. +5: The Tank and Support members increase their max HP by 200% (ATK-based) of Himmel's initial ATK. while the Mage member and Himmel increase their ATK by 10% of Himmel's initial ATK.
- Level 3 — Unlocks at EX. +10: 10s into a battle, the Blue-Moon Blessings sweep across the battlefield again, healing all party members for 40% of their max HP and removing all their debuffs. For each surviving party member, increases Himmel's ATK by 12%.
- Level 4 — Unlocks at EX. +15: The Tank and Support members increase their max HP by 250% of Himmel's initial ATK, while the Mage member and Himmel increase their ATK by 12% of Himmel's initial ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Himmel has the same fighting spirit that once drove him to challenge the Demon King. In Boss Fights, Himmel and his party members cause 12% more HP loss on boss targets.

## Hodgkin - Reviled Captain

*Graveborn · Warrior · Physical*

A brutal Warrior who deals AoE damage without regard for teammates' safety.

### Ultimate

**Cannon Fire**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Hodgkin fires a cannon at each enemy hero in sequence, dealing 320% (ATK-based) + 30% (SP-based) damage to hit enemy and their adjacent enemies. Allies adjacent to the hit enemy will also take 100% (ATK-based). If any unit is hit by the cannon more than twice, the damage from subsequent hits is reduced to 20%. Hodgkin can fire at least 5 cannons with this skill.

- Level 2 — Unlocks at Level 51: Increases cannon damage to 330% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases cannon damage to 340% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases cannon damage to 350% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases cannon damage to 360% (ATK-based) + 30% (SP-based).

### Skill1

**Phantom Respite**
*Unlocks at Level 11*

- Cooldown: 18s
- Initial Cooldown: 3s
- Skill Range: 1 Tiles

Hodgkin enters an ethereal state for 8 + 0.5 (SP-based)s, during which he is immune to physical damage and recovers 70% (ATK-based) + 10% (SP-based) HP per second. Passive. When Hodgkin casts Cannon Fire, he immediately enters the ethereal state for 4s.

- Level 2 — Unlocks at Level 71: Recovers 80% (ATK-based) + 10% (SP-based) HP per second during ethereal state.
- Level 3 — Unlocks at Level 131: Recovers 90% (ATK-based) + 10% (SP-based) HP per second during ethereal state.
- Level 4 — Unlocks at Level 191: Recovers 100% (ATK-based) + 10% (SP-based) HP per second during ethereal state.

### Skill2

**Rending Cleave**
*Unlocks at Level 31*

- Cooldown: 9s
- Initial Cooldown: 4s
- Skill Range: 3 Tiles

Hodgkin deals 240% (ATK-based) + 30% (SP-based) damage to enemies within a 2-tile arc and steals 70 + 5 (SP-based) Energy from them.

- Level 2 — Unlocks at Level 91: Increases damage dealt to 260% (ATK-based) + 30% (SP-based) and Energy stolen to 80 + 5 (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage dealt to 280% (ATK-based) + 30% (SP-based) and Energy stolen to 80 + 5 (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage dealt to 300% (ATK-based) + 30% (SP-based) and Energy stolen to 80 + 5 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Hodgkin increases his ATK by 9% during battle. His ATK increases by an extra 6% during his ethereal state.

- Level 2: Hodgkin increases his ATK by 12% during battle. His ATK increases by an extra 8% during his ethereal state.
- Level 3: Hodgkin increases his ATK by 15% during battle. His ATK increases by an extra 10% during his ethereal state.

### Ex. Skill

**Ardent Believers**
*Unlocks at Mythic+*

- Skill Range: Global

Hodgkin summons 2 Dead Tide Warriors affected by voidbound magic around him when a battle begins, each inheriting 60% of his HP and 100% of his other stats, and can only launch normal attacks. When a unit affected by voidbound magic is defeated, they trigger an explosion that deals damage equal to 120% (ATK-based) plus an extra 10% of the defeated unit's max HP to the adjacent enemies. This extra damage cannot exceed 200% (ATK-based) of Hodgkin's ATK. The targeted enemies also lose 200 Energy.

- Level 2 — Unlocks at EX. +5: Increases explosion damage to 140% (ATK-based)
- Level 3 — Unlocks at EX. +10: Applies voidbound magic to any unit hit by Cannon Fire that does not already have it. The energy loss from this kind of explosion is reduced to 70%. The skill also applies voidbound magic to Breakable Walls within range.
- Level 4 — Unlocks at EX. +15: Increases explosion damage to 160% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Hodgkin reduces the Phys DEF of enemies hit by the cannon by 15%, up to 2 stacks, for 10s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Hodgkin gains 400 initial Energy. During Cannon Fire, for each enemy hit by the cannon at least 2 times, he recovers 150 Energy and reduces that enemy's Vitality by 80 for 10s.

## Hugin - Maverick Smith

*Lightbearer · Support · Physical*

A Support capable of enhancing allies and wielding an anvil.

### Ultimate

**Unstoppable!**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 600

Passive. Hugin sets his anvil on the tile where he is placed during battle preparation. As his normal attacks and skills require the anvil, he will remain near it throughout the battle and will always return to it if displaced. Active. Hugin forges a Gear of Might for the ally dealing the highest cumulative damage, boosting their combat strength. The gear increases the ally's ATK by 6% + 1% (SP-based) of Hugin's base ATK and increases their Haste by 80 for 10s.

- Level 2 — Unlocks at Level 51: Increases the ATK boost to 7% + 1% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the ATK boost to 8% + 1% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the ATK boost to 9% + 1% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the ATK boost to 10% + 1% (SP-based).

### Skill1

**Titan's Aegis**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 2s
- Skill Range: Global

Hugin crafts a cogshield for the weakest ally, allowing them to block 600% (ATK-based) + 60% (SP-based) damage for 8s.

- Level 2 — Unlocks at Level 71: Increases the shield value to 620% (ATK-based) + 60% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the shield value to 640% (ATK-based) + 60% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the shield value to 660% (ATK-based) + 60% (SP-based).

### Skill2

**Mechanized Bond**
*Unlocks at Level 31*

- Skill Range: Global

When a battle starts, Hugin etches a mechanical sigil one tile behind him, granting ally on this tile an ATK bonus equal to 14% + 2% (SP-based) of Hugin's base ATK. The buffed ally recovers an extra 75 Energy whenever Hugin casts Titan's Aegis. This buff disappears when the ally leaves the sigil.

- Level 2 — Unlocks at Level 91: Increases the ATK boost to 16% + 2% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the ATK boost to 18% + 2% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the ATK boost to 20% + 2% (SP-based).

### Unlocks at Legendary+

**Hero Focus Hugin**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Steelbound Kinship**
*Unlocks at Mythic+*

- Skill Range: Global

Hugin crafts enhanced cogshields for the 2 weakest allies when casting Unstoppable!, granting each with a shield that blocks 800% (ATK-based) damage for 8s.

- Level 2 — Unlocks at EX. +5: Increases the shield value to 850%.
- Level 3 — Unlocks at EX. +10: Grants control immunity to allies protected by an enhanced cogshield while it's active.
- Level 4 — Unlocks at EX. +15: Increases the shield value to 900%.

### Unlocks at Supreme+

**Enhance Force Hugin**
*Unlocks at Supreme+*

While the cogshield or enhanced cogshield is active, the protected ally also takes 30% less damage.

## Igor - Mad Dagger

*Graveborn · Warrior · Physical*

An agile Warrior who can jump between tombstones to deal AoE damage.

### Ultimate

**Funereal Ring**
*Unlocks at Level 1*

- Skill Range: 10 Tiles
- Initial Energy: 0

Igor summons a tombstone where he stands when a battle starts. Everytime an enemy hero losses 40% of thier HP, Igor summons another tombstone on an empty tile closest to this enemy which will disappear after receiving 3 normal attacks. Igor will always stand on the tombstone and remain steadfast. Igor deals 150% (ATK-based) + 20% (SP-based) damage to all enemies upon casting this skill.

- Level 2: Unlocks at level 51: Increases damage to 180% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 210% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 240% (ATK-based) + 20% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 270% (ATK-based) + 20% (SP-based).

### Skill1

**Ghastly Explosion**
*Unlocks at Level 11*

- Cooldown: 1s
- Skill Range: 10 Tiles

Igor activates all tombstones every 8s or whenever he casts Funereal Ring. He jumps onto an activated tombstone, dealing 140% (ATK-based) + 10% (SP-based) damage adjacent enemies and deactivating the tombstone. While casting this skill, Igor gains damage immunity and cannot be targeted. If he jumps onto a tombstone activated by Funereal Ring, he deals an extra 50% damage.

- Level 2 — Unlocks at Level 71: Increases damage to 150% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 160% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 170% (ATK-based) + 10% (SP-based).

### Skill2

**Specter Guard**
*Unlocks at Level 31*

- Skill Range: 2 Tiles

Igor jumps onto anoter tombstone to dodge a fatal blow and gains damage immunity while using this skill. Each time Igor uses Ghastly Explosion or Specter Guard to jump between tombstones, he recovers 3% (HP-based) + 0.8% (SP-based) HP. After casting Specter Guard 6 times, each subsequent cast increases the HP loss ration required to summon a tombstone with Funereal Ring by 12%. herself

- Level 2 — Unlocks at Level 91: Increases HP recovery to 3.5% (HP-based) + 0.8% (SP-based).
- Level 3 — Unlocks at Level 151: Increases HP recovery to 4% (HP-based) + 0.8% (SP-based).
- Level 4 — Unlocks at Level 211: Increases HP recovery to 4.5% (HP-based) + 0.8% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Igor increases his Life Drain by 7 during battle. His Life Drain is increased by an extra 6 when triggering Specter Guard for the first time.

- Level 2: Igor increases his Life Drain by 10 during battle. His Life Drain is increased by an extra 8 when triggering Specter Guard for the first time.
- Level 3: Igor increases his Life Drain by 12 during battle. His Life Drain is increased by an extra 10 when triggering Specter Guard for the first time.

### Ex. Skill

**Horror Strike**
*Unlocks at Mythic+*

- Skill Range: 10 Tiles

Igor extends the range of Ghastly Explosion by 1 tile and reduces the target's healing received by 50% for 4s when his HP ratio is above 70%.

- Level 2 — Unlocks at EX. +5: Reduces the target's healing recieved for 5s.
- Level 3 — Unlocks at EX. +10: Enhances Ghastly Explosion once with each cast of Specter Guard, regardless of Igor's HP ratio.
- Level 4 — Unlocks at EX. +15: Reduces the target's healing recieved for 6s.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Igor summons an extra tombstone with Funereal Ring on the tile with the most surrounding enemies when a battle starts.

## Indris - Chain Breaker

*Wilder · Marksman · Physical*

An incredibly skilled archer who can fire several arrows at once to hit targets.

### Ultimate

**Spellbane Shot**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

Indris fires a silencing arrow at an enemy, dealing 240% (ATK-based) + 20% (SP-based) damage. The shot disables the enemy's stat buffs for 8s and reduces their Phys & Magic DEF by 20% for the rest of the battle. Unstackable. The buff-disabling effect doesn't work on Bosses.

- Level 2 — Unlocks at Level 51: When Indris fires a silencing arrow at a target with exposed weakness, he deals extra true damage equal to 20% of the exposed target's max HP. The true damage cannot exceed 500% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases the damage of the silencing arrow to 260% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage of the silencing arrow to 280% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage of the silencing arrow to 300% (ATK-based) + 20% (SP-based).

### Skill1

**True Sight**
*Unlocks at Level 11*

- Skill Range: Global

Passive. When an enemy is afflicted by at least 3 different stat reduction debuffs from Indris or his allies, the enemy's weakness is exposed. Indris' normal attacks deal 60% (ATK-based) + 6% (SP-based) extra true damage to enemies with exposed weakness. This effect can trigger once every 4s per enemy. In addition, Indris' normal attack fires 3 arrows, each dealing 165% (ATK-based) + 20% (SP-based) damage. The arrows prioritize different enemies with exposed weaknesses. If all 3 arrows hit the same target, the second and third arrows deal 25% less damage.

- Level 2 — Unlocks at Level 71: Increases the damage of each arrow triggered by True Sight to 170% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage of each arrow triggered by True Sight to 175% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage of each arrow triggered by True Sight to 180% (ATK-based) + 20% (SP-based).

### Skill2

**Arcane Binding**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 5s
- Skill Range: Global

Indris knocks back all enemies within 2 tiles, pushing them out of the 2-tile area surrounding him. He then casts a binding spell on the nearest enemy, dealing 170% (ATK-based) + 20% (SP-based) damage and immobilizing them for 5s.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 180% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 190% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Indris increases his ATK by 6% during battle, plus an extra 9% if an enemy has exposed weakness.

- Level 2: Indris increases his ATK by 8% during battle, plus an extra 12% if an enemy has exposed weakness.
- Level 3: Indris increases his ATK by 10% during battle, plus an extra 15% if an enemy has exposed weakness.

### Ex. Skill

**Windpiercer**
*Unlocks at Mythic+*

- Skill Range: Global

Each time Indris triggers the exposed weakness damage bonus, he increases his ATK SPD by 40 for 6s. Unstackable.

- Level 2 — Unlocks at EX. +5: Increases the ATK SPD Indris gains when triggering the exposed weakness damage bonus to 50.
- Level 3 — Unlocks at EX. +10: Indris' normal attacks reduce the target's Phys DEF by 20% for 6s. Unstackable.
- Level 4 — Unlocks at EX. +15: Increases the ATK SPD Indris gains when triggering the exposed weakness damage bonus to 60.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After hitting an enemy with Arcane Binding, Indris's normal attacks can trigger the exposed weakness damage bonus without cooldown for 5s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Within 4s after Indris breaks an enemy's weakness, each of his normal attack arrow that hits the affected enemy deals extra physical damage equal to 5% of the enemy's max HP. The damage cannot exceed 150% of Indris' ATK.

## Isabella - The Taken Soul

*Graveborn · Support · Magic*

An introverted Support who can track allies' buffs and reapplies them again.

### Ultimate

**Grimoire Pact**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

When a battle starts, Isabella selects the frontmost allied hero as her companion. If the companion is defeated Isabella will select a new one. Whenever the companion receives a stat boosts to ATK, ATK SPD, Haste, Phys DEF, Magic DEF, or Vitality, Isabella gains a permanent stack of spell note corresponding to that stat. Each type of spell note can stack up to 3 times. Note that stat boosts granted by Isabella's spell notes themselves do not trigger additional stacks of spell notes. When Isabella casts her Ultimate, she increases her companion's ATK by 15% + 1.5% (SP-based) for 6s. Additionally, each spell note stack Isabella carries will increase the companion's corresponding stat: ATK, Phys DEF and Magic DEF: +15% per stack. ATK SPD, Haste and Vitality: +15 per stack.

- Level 2 — Unlocks at Level 51: When Isabella uses her Ultimate, the buff she grants to her companion lasts 6.5s.
- Level 3 — Unlocks at Level 111: When Isabella uses her Ultimate, the buff she grants to her companion lasts 7s.
- Level 4 — Unlocks at Level 171: When Isabella uses her Ultimate, the buff she grants to her companion lasts 7.5s.
- Level 5 — Unlocks at Level 231: When Isabella uses her Ultimate, the buff she grants to her companion lasts 8s.

### Skill1

**Lingering Grace**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 3s
- Skill Range: Global

Isabella targets only her companion with this skill, healing them for 340% (ATK-based) + 40% (SP-based) HP and then dealing 150% (ATK-based) damage to enemies adjacent to her companion. 100% of the damage dealt is also converted into extra healing for her companion.

- Level 2 — Unlocks at Level 71: Increases the amount of direct healing to 360% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the amount of direct healing to 380% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the amount of direct healing to 400% (ATK-based) + 40% (SP-based).

### Skill2

**Hexward**
*Unlocks at Level 31*

- Skill Range: Global

After her companion is affected by control effects for 5s, Isabella can make them unaffected for 2.5 + 0.25 (SP-based)s. This effect can only trigger once every 5s. Additionally, when an enemy hero deals 350% (ATK-based) damage to her companion, Isabella reduces that enemy's ATK by 60% (ATK-based) + 7% (SP-based) for 5s. This effect can only trigger once every 5s.

- Level 2 — Unlocks at Level 91: Increases the ATK reduction inflicted by Isabella to 65% (ATK-based) + 7% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the ATK reduction inflicted by Isabella to 70% (ATK-based) + 7% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the ATK reduction inflicted by Isabella to 75% (ATK-based) + 7% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Assistance by 30 during battle.

- Level 2: Increases Assistance by 40 during battle.
- Level 3: Increases Assistance by 50 during battle.

### Ex. Skill

**Retributive Echo**
*Unlocks at Mythic+*

- Skill Range: Global

When Isabella casts her Ultimate, she also debuffs the enemy hero who has dealt the most damage to her companion, temporarily reducing the stats linked to active spell note stacks from Isabella's Ultimate. The debuffs last 8s and are 80% effective as the corresponding buffs from spell note stacks.

- Level 2 — Unlocks at EX. +5: Increases debuff effectiveness to 90% of the original buff value.
- Level 3 — Unlocks at EX. +10: When a buff from Isabella's Ultimate expires, she recovers 180 Energy for every spell note type at maximum stacks. Each time Isabella casts her Ultimate, she can recover up to 540 Energy this way.
- Level 4 — Unlocks at EX. +15: Increases debuff effectiveness to 100% of the original buff value.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Whenever Isabella's companion receives a buff that increases their ATK, Phys DEF, or Magic DEF by at least 15%, or increases their ATK SPD, Haste, or Vitality by at least 15, Isabella gains an extra stack of the corresponding spell note.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Whenever Isabella records a spell note, she gains an extra 60 Energy, up to a total of 600 Energy gained this way. In addition, the stat boost provided by each spell note stack increases by 25%. If an allied Silvina is deployed, Isabella treats her as an additional companion.

## Kafra - Gale Rider

*Wilder · Warrior · Physical*

A determined Warrior who doesn't hesitate to charge at enemies in front.

### Ultimate

**Gale Thrust**
*Unlocks at Level 1*

- Cooldown: 3s
- Initial Cooldown: 0.5s
- Skill Range: 1 tile
- Initial Energy: 0

Passive. Kafra prioritizes attacking the enemy who carries Forest Mark. Kafra inflicts a Forest Mark on an enemy when casting Ultimate and launches a mighty strike, dealing 500% (ATK-based) + 50% (SP-based) damage and knocking them back for 2-tile. Only 1 Forest Mark exists per attack.

- Level 2 — Unlocks at Level 51: Increases damage to 510% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage to 520% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 530% (ATK-based) + 50% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 550% (ATK-based) + 50% (SP-based).

### Skill1

**Relentless Chase**
*Unlocks at Level 11*

- Cooldown: 2.5s
- Skill Range: Global

When a marked enemy is out of Kafra's attack range, Kafra charges towards the enemy, dealing 280% (ATK-based) damage and stunning them for 1.5 + 0.5 (SP-based)s. If there's no marked enemy, Kafra marks the nearest enemy and casts the skill.

- Level 2 — Unlocks at Level 71: Increases damage to 290% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases damage to 300% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases damage to 320% (ATK-based).

### Skill2

**Forest's Wrath**
*Unlocks at Level 31*

- Skill Range: 1 tile

The Forest Mark reduces the enemy's Phys DEF by 6%. When a marked enemy is defeated, Kafra and allies within 2 tiles of this enemy recover 100% (ATK-based) + 15% (SP-based) HP every 0.375s for 1.125s.

- Level 2 — Unlocks at Level 91: Reduces Phys DEF by 9%.
- Level 3 — Unlocks at Level 151: Reduces Phys DEF by 12%.
- Level 4 — Unlocks at Level 211: Reduces Phys DEF by 15%.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Sylvan Banishment**
*Unlocks at Mythic+*

- Cooldown: 3s
- Initial Cooldown: 1s
- Skill Range: Global

When a marked enemy receives healing from other enemies, Kafra jumps to the healer and attacks them, dealing 250% (ATK-based) damage and reducing their Haste by 40 for 5s. Kafra is unaffected during the period.

- Level 2 — Unlocks at EX. +5: Kafra gains a shield that can block 350% (ATK-based) damage for 5s while casting this skill.
- Level 3 — Unlocks at EX. +10: Increases damage to 260% (ATK-based).
- Level 4 — Unlocks at EX. +15: Increases damage to 270% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

The damage of Relentless Chase's first casting in battle is increased to 520% (ATK-based).

## Kazim - Falcon's Vow

*Mauler · Marksman · Physical*

A sworn Marksman who excels at hunting enemies knocked into the air.

### Ultimate

**Gale Barrage**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 600

Passive. When an enemy hero is knocked into the air, Kazim manipulates the air currents to keep them airborne for 1s longer, 100% (ATK-based) + then fires 2 tracking feathers at the target, dealing 10% (SP-based) damage each. Active. Kazim fires a powerful volley of arrows at the arc-shaped area with the most enemies, dealing 320% (ATK-based) + 140% (SP-based) damage and knocking all prey within range into the air for 0.5s. After that. he keeps firing arrows in succession for 3s, dealing 200% (ATK-based) + 20% (SP-based) damage per volley. The number of volleys fired scales with ATK SPD.

- Level 2 — Unlocks at Level 51: Increases the powerful arrow damage to 340% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the powerful arrow damage to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the powerful arrow damage to 380% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the powerful arrow damage to 400% (ATK-based) + 40% (SP-based).

### Skill1

**Soaring Falcon**
*Unlocks at Level 11*

- Skill Range: Global

Passive. When a battle starts, Kazim takes to the air and starts Soaring for 10s. While Soaring, Kazim is invincible and cannot be targeted. When an enemy hero is knocked into the air, Kazim dives at them, dealing 440% (ATK-based) + 50% (SP-based) damage and marking them as prey. When Kazim stops Soaring, he draws his bow and fires a powerful arrow at each prey in sequence, dealing 400% (ATK-based) + 40% (SP-based) damage and stunning them for 3s.

- Level 2 — Unlocks at Level 71: Increases dive damage to 460% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 131: Increases dive damage to 480% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 191: Increases dive damage to 500% (ATK-based) + 50% (SP-based).

### Skill2

**Stormy Dominion**
*Unlocks at Level 31*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: Global

When a battle starts, Kazim creates a wind field that covers the entire battlefield. Allies inside the wind field gain 30 Haste. Every time Kazim marks an enemy as prey, the wind field grants 10 extra Haste to allies within it, up to 3 stacks. When Kazim stops soaring, he absorbs the power of the wind field, gaining double the Haste bonus for 15s. Active. Kazim fires a gale-charged arrow toward the area with the most enemies, dealing 340% (ATK-based) + 40% (SP-based) damage to enemies in its path and knocking them into the air for 0.5s. Every time Kazim marks an enemy as prey, this arrow's damage and range are permanently increased by 20%, up to 3 stacks.

- Level 2 — Unlocks at Level 91: Increases the impact damage to 360% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the impact damage to 380% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the impact damage to 400% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Raptor's Vigil**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Kazim's normal attacks deal 25% more damage and lock on to all enemies marked as prey.

- Level 2 — Unlocks at EX. +5: Increases normal attack damage by 30%.
- Level 3 — Unlocks at EX. +10: Every 6 normal attacks, Kazim fires an enhanced arrow, knocking the target into the air for 0.25s and dealing true damage equal to 20% of the target's max HP. The true damage dealt cannot exceed Kazim's 500% (ATK-based). Every time Kazim marks an enemy as prey, the number of normal attacks required to trigger this skill is reduced by 1, up to 3 stacks.
- Level 4 — Unlocks at EX. +15: Increases normal attack damage by 35%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

2s after Kazim starts Soaring, he manipulates air currents to knock the rearmost enemy hero into the air (only targets enemies who have not moved since the battle began, excluding unaffected and steadfast targets). Whenever Kazim marks an enemy as prey or an enemy hero is defeated, he permanently gains 20 ATK SPD and 200 Energy. The ATK SPD bonus can stack up to 5 times.

## Koko - Wild Child

*Mauler · Support · Physical*

A cute and kind Support to provide allies with a temporary DMG Reduction.

### Ultimate

**Full Energy**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Koko inspires herself and all allies, granting them a 45% DMG Reduction for 12s. After the duration of Full Energy ends, the recorded damage will be dealt as true damage to all allies. When the skill takes effect, allies gain 30 + 3 (SP-based) Life Drain and 10% ATK. While active, the effect cannot be dispelled and prevents Koko from recasting the skill.

- Level 2: Unlocks at level 51: Increases the DMG Reduction effect to 50%.
- Level 3: Unlocks at level 111: Increases the DMG Reduction effect to 55%.
- Level 4: Unlocks at level 171: Increases gained Life Drain to 35 + 3 (SP-based).
- Level 5: Unlocks at level 231: Increases gained Life Drain to 40 + 3 (SP-based).

### Skill1

**Fulfilling Feast**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 4s
- Skill Range: Global

Koko feeds the weakest ally, healing them by 230% (ATK-based) + 20% (SP-based) HP and granting them 10% ATK for 5s. Koko also feeds Patto to recover 350% (ATK-based) HP every 15s, increasing 20 Energy on Hit for 7s.

- Level 2: Unlocks at level 71: Recovers 240% (ATK-based) + 20% (SP-based) HP for all allies.
- Level 3: Unlocks at level 131: Recovers 250% (ATK-based) + 20% (SP-based) HP for all allies.
- Level 4: Unlocks at level 191: Recovers 260% (ATK-based) + 20% (SP-based) HP for all allies.

### Skill2

**Patto, smash!**
*Unlocks at Level 31*

- Cooldown: 15s
- Skill Range: 4 tiles

Koko throws a mighty spear at the target, dealing 210% (ATK-based) + 15% (SP-based) damage and increasing their damage taken by 10% in the next 5s. If there's an enemy within her adjacent tiles, Patto will smash the ground, dealing 210% (ATK-based) + 15% (SP-based) damage to adjacent enemies and stunning them for 3s. This effects can only be triggered once every 8s.

- Level 2: Unlocks at level 91: Increases damage to 220% (ATK-based) + 15% (SP-based).
- Level 3: Unlocks at level 151: Increases damage to 230% (ATK-based) + 15% (SP-based).
- Level 4: Unlocks at level 211: Increases damage to 240% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increase Haste by 12 during battle.

- Level 2: Increase Haste by 16 during battle.
- Level 3: Increase Haste by 20 during battle.

### Ex. Skill

**Fluffy Shield**
*Unlocks at Mythic+*

- Skill Range: Global

After the damage recorded in Full Energy has been settled, all allies gain a shield for 7s that can absorb damage equal to 15% of the total damage dealt by allies affected by Full Energy when it's active.

- Level 2: Unlocks at Exclusive Weapon level 5: Increases the shield value to 20%.
- Level 3: Unlocks at Exclusive Weapon level 10: Removes all allied heroes' control effects when casting Full Energy, gaining 20 Resilience when the skill takes effect.
- Level 4: Unlocks at Exclusive Weapon level 15: Gains 30 Resilience when the skill takes effect.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Increases the target's Vitality by 25 for 6s after Koko feeds them using Fulfilling Feast.

## Kordan - Ironblood Chieftain

*Mauler · Warrior · Physical*

A Warrior who thrives in head-on combat and becomes stronger with each kill.

### Ultimate

**Dominance Ring**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 1000

When casting this skill, Kordan raises his blade and challenges 1 enemy within 1 tile, immobilizing the target for 5s. At the same time, he summons a hunting circle around him and his target, dealing 180% (ATK-based) damage to all enemies within the circle and knocking back other ranged enemies out of the circle. The hunting circle stays active for 16s. All units within the hunting circle take 60% less damage and healing from any outside source. Meanwhile, allied units within the circle gain 20% + 3% (SP-based) ATK, 40 Life Drain, and deal 20% + 3% (SP-based) more damage. Kordan can keep only one circle active at a time. This skill starts with 1,000 Energy.

- Level 2 — Unlocks at Level 51: Increases the extra ATK, damage bonus, and Life Drain granted to allies within the circle to 24% + 3% (SP-based), 24% + 3% (SP-based), and 45 respectively.
- Level 3 — Unlocks at Level 111: Increases the extra ATK, damage bonus, and Life Drain granted to allies within the circle to 28% + 3% (SP-based), 28% + 3% (SP-based), and 50 respectively.
- Level 4 — Unlocks at Level 171: Increases the extra ATK, damage bonus, and Life Drain granted to allies within the circle to 32% + 3% (SP-based), 32% + 3% (SP-based), and 55 respectively.
- Level 5 — Unlocks at Level 231: Increases the extra ATK, damage bonus, and Life Drain granted to allies within the circle to 36% + 3% (SP-based), 36% + 3% (SP-based), and 605 respectively.

### Skill1

**Fury Slash**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Kordan charges up briefly before unleashing a sweeping slash, dealing 280% (ATK-based) + 40% (SP-based) damage to an enemy. He also gains a shield equal to 100% of the damage dealt, plus an additional 300% (ATK-based). The shield lasts 15s.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 340% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 400% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 460% (ATK-based) + 40% (SP-based).

### Skill2

**Sundering Strike**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Kordan leaps high, slamming his blade down on the enemy to deal 350% (ATK-based) + 50% (SP-based) damage and knock them down.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 400% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 450% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 500% (ATK-based) + 50% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Rage Unleashed**
*Unlocks at Mythic+*

- Skill Range: 1 tile

When Kordan achieves his first assist or defeat of a non-summoned enemy within the hunting circle, or after he has fought inside the circle for 20s, his Fury Slash and Sundering Strike become enhanced. Enhanced Fury Slash: Deals extra damage equal to 30% of the target's lost HP, up to 600% (ATK-based). Enhanced Sundering Strike: Allows Kordan to also knock his target into the air, increasing the duration of the subsequent knockdown for 2s and dealing 300% (ATK-based) extra damage.

- Level 2 — Unlocks at EX. +5: Increases the extra damage dealt by Fury Slash to 35% of the target's lost HP, up to 700% (ATK-based). Also increases the extra damage dealt by Sundering Strike to 350%.
- Level 3 — Unlocks at EX. +10: Each assist or defeat Kordan achieves against a non-summoned enemy inside the hunting circle permanently increases his Phys & Magic DEF by 40%, stacking up to 3 times. Each assist or defeat also restores 15% of his max HP every second for 3s.
- Level 4 — Unlocks at EX. +15: Increases the extra damage dealt by Fury Slash to 40% of the target's lost HP, up to 800% (ATK-based). Also increases the extra damage dealt by Sundering Strike to 400%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Whenever Kordan assists or defeats an enemy inside the hunting circle, he leaps to a new target and moves the circle to his new position. Repositioning the circle extends its duration by 10s. All allies within the circle also gain 50 Penetration.

## Korin - Wood Warden

*Lightbearer · Warrior · Physical*

A Warrior who has magic arms and is skilled at dealing high damage to ranged enemies.

### Ultimate

**Demonseal Spear**
*Unlocks at Level 1*

- Skill Range: 2 tiles
- Initial Energy: 0

Korin sweeps his spear at enemies within 2 tiles, dealing 70% (ATK-based) + 10% (SP-based) damage 4 times and immobilizing them for 2s. Hitting adjacent enemies will also knock them back 1 tile.

- Level 2 — Unlocks at Level 51: Increases immobilize duration to 4s.
- Level 3 — Unlocks at Level 111: Increases damage to 75% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 80% (ATK-based) + 10% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 85% (ATK-based) + 10% (SP-based).

### Skill1

**Defiance Charge**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: Global

Korin jumps next to the weakest ally, granting both of them a shield that blocks 300% (ATK-based) + 20% (SP-based) damage for 5s. Korin then dashes to the closest enemy, dealing 180% (ATK-based) + 15% (SP-based) true damage.

- Level 2 — Unlocks at Level 71: Increases the shield value to 320% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 200% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 220% (ATK-based) + 15% (SP-based).

### Skill2

**Air Strike**
*Unlocks at Level 31*

- Skill Range: Global

Korin deals a guaranteed critical strike to enemies 1 tile beyond. For every 1% of his crit rate, his critical damage is increased by 1% + 0.1% (SP-based).

- Level 2 — Unlocks at Level 91: For every 1% of his crit rate, his critical damage is increased by 1.2% + 0.1% (SP-based).
- Level 3 — Unlocks at Level 151: For every 1% of his crit rate, his critical damage is increased by 1.5% + 0.1% (SP-based).
- Level 4 — Unlocks at Level 211: For every 1% of his crit rate, his critical damage is increased by 1.6% + 0.1% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Vine Arms**
*Unlocks at Mythic+*

- Skill Range: Global

When Korin and the allies within 2 tiles cast their Ultimates 3 times in total, Korin's arms feel nature's power and enchant his spear with Wilder magic, dealing additional true damage equal to 2% of the targets' max HP for 8s with follow-up attacks, and the extra damage cannot exceed 40% of Korin's ATK.

- Level 2 — Unlocks at EX. +5: Increases ATK SPD by 60 during the skill.
- Level 3 — Unlocks at EX. +10: Increases additional true damage to 2.5% of the targets' max HP.
- Level 4 — Unlocks at EX. +15: Increases additional true damage to 2.8% of the targets' max HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Korin reduces damage taken from enemy beyond 1 tile by 25%.

## Kruger - Dauntless Warrior

*Mauler · Warrior · Physical*

A brave Warrior who can destroy enemies' Phys DEF and vanish them.

### Ultimate

**Devastating Axe**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 400

Kruger launches a mighty slash to knock down an enemy for 1.5s, dealing 450% (ATK-based) + 50% (SP-based) damage and inflicting them with 3 stacks of Shatter Armor. Each stack reduces the target's Phys DEF by 10%, up to 4 stacks on a target.

- Level 2: Unlocks at level 51: If Kruger is present, the ally inflicts enemies with an extra stack of Shatter Armor when reducing their Phys DEF.
- Level 3: Unlocks at level 111: Increases damage to 465% (ATK-based) + 50% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 480% (ATK-based) + 50% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 500% (ATK-based) + 50% (SP-based).

### Skill1

**Smashing Assault**
*Unlocks at Level 11*

- Cooldown: 5s
- Skill Range: 1 tile

Kruger slashes an enemy, dealing 240% (ATK-based) damage and inflicting them with a stack of Shatter Armor.

- Level 2: Unlocks at level 71: Increase damage to 260% (ATK-based) + 30% (SP-based).
- Level 3: Unlocks at level 131: Increase damage to 260% (ATK-based) + 30% (SP-based).
- Level 4: Unlocks at level 191: Increase damage to 260% (ATK-based) + 30% (SP-based).

### Skill2

**Vital Strike**
*Unlocks at Level 31*

- Cooldown: 2s
- Skill Range: 1 tile

Kruger launches a powerful attack on adjacent enemies with at least 4 stacks of Shatter Armor and not affected by Vulnerable, dealing 400% (ATK-based) + 50% (SP-based) damage and inflicting Vulnerable. For Vulnerable enemies, their physical damage taken is increased by 40%, and 40% of their damage taken in transformed to Kruger's HP.

- Level 2: Unlocks at level 91: Increases damage to 440% (ATK-based) + 50% (SP-based).
- Level 3: Unlocks at level 151: Increases damage to 480% (ATK-based) + 50% (SP-based).
- Level 4: Unlocks at level 211: Increases damage to 520% (ATK-based) + 50% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Ranged DEF by 16 during battle.

- Level 2: Increases Ranged DEF by 21 during battle.
- Level 3: Increases Ranged DEF by 26 during battle.

### Ex. Skill

**Ruthless Vanguard**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, Kruger gains a shield that blocks damage equal to 40% (HP-based) for 15s if no allies are present within the surrounding 1 tile. The shield also grants him control immunity. Additionally, Kruger gains 30 Life Drain when no allies are detected within the surrounding 1 tile.

- Level 2: Unlocks at Exclusive Weapon level 5: Increases the shield value to 44% (HP-based).
- Level 3: Unlocks at Exclusive Weapon level 10: Removes the distance limit for Vital Strike (the other restrictions remain). Kruger can rush to Vulnerable enemies and cast Vital Strike to deal damage.
- Level 4: Unlocks at Exclusive Weapon level 15: Increases the shield value to 48% (HP-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Kruger gains a 40% ATK boost until the battle ends when a Vulnerable enemy is defeated by Vital Strike, stacking up to 2 stacks.

## Kulu - Blast Master

*Hypogean · Marksman · Physical*

A Marksman with a passion for explosions. She can split the battlefield and relentlessly bombard enemies stuck on their side.

### Ultimate

**Blast Mayhem**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Passive. Kulu's normal attacks trigger an explosion that deals 80% (ATK-based) damage to the target and all adjacent units. All of Kulu's skills deal damage to both enemies and allies, but allies take 70% reduced damage. Active. Kulu unleashes her fury, bombarding the enemy side of the battlefield 14 times. Each strike hits a random tile, dealing 90% (ATK-based) + 10% (SP-based) damage to all units on the target tile and its surrounding area within 1 tile. At least 10 strikes will hit areas with 1 or more enemies within, and at least 6 of those will target the area with the most enemies. After the bombardment, Kulu summons a gigantified Boomboom to deal 250% (ATK-based) + 25% (SP-based) damage to all units on the enemy ide of the battlefield. Kulu only casts her Ultimate if there are enemies present on their side of the battlefield. She becomes unaffected while casting her Ultimate.

- Level 2 — Unlocks at Level 51: Each bombardment deals 100% (ATK-based) + 10% (SP-based) damage.
- Level 3 — Unlocks at Level 111: Each bombardment deals 110% (ATK-based) + 10% (SP-based) damage.
- Level 4 — Unlocks at Level 171: Each bombardment deals 120% (ATK-based) + 10% (SP-based) damage.
- Level 5 — Unlocks at Level 231: Each bombardment deals 130% (ATK-based) + 10% (SP-based) damage.

### Skill1

**Demolition Zone**
*Unlocks at Level 11*

- Cooldown: 11s
- Initial Cooldown: 5s
- Skill Range: Global

Passive. When a battle starts, Kulu bombs the enemy's border tiles closest to your side, creating debris that restricts movement and knocks back units on the affect tiles towards their own side of the battlefield. Debris blocking the center tile can be destroyed in 6 + 1 (ATK-based) hits, but debris on the other tiles are indestructible. Whenever the center debris is destroyed, Kulu marks the tile for an explosion that detonates after 8s, covering it with debris once again. Active. Kulu teleports to the nearest enemy, dealing 150% (ATK-based) + 20% (SP-based) damage to that enemy and knocking them into the air. She then returns to her original tile. If the target is on the allied side of the battlefield, Kulu knocks the enemy back toward their side by up to 3 tiles instead of knocking them into the air. Kulu is invincible while casting this skill.

- Level 2 — Unlocks at Level 71: Damage is increased to 170% (ATK-based) + 20% (SP-based) when the skill is used actively.
- Level 3 — Unlocks at Level 131: Damage is increased to 190% (ATK-based) + 20% (SP-based) when the skill is used actively.
- Level 4 — Unlocks at Level 191: Damage is increased to 210% (ATK-based) + 20% (SP-based) when the skill is used actively.

### Skill2

**Boomboom Bash!**
*Unlocks at Level 31*

- Cooldown: 14s
- Initial Cooldown: 2s
- Skill Range: Global

Kulu summons Boomboom, which bounces 3 times between enemies. The first 2 bounces will target the 2 frontmost enemies, devouring them. For the final bounce, Boomboom will target 1 rearmost enemy on the enemy side of the battlefield and releases all devoured enemies upon impact. Each bounce deals 110% (ATK-based) + 10% (SP-based) damage to its target and adjacent units, reducing their movement speed by 60% for 3s. Devoured enemies cannot act or attack and will only take damage from Boomboom. If Boomboom could not find a valid target for the final bounce, it will instead travel 3 tiles deeper into the enemy side, unless blocked by terrain or the battlefield edges.

- Level 2 — Unlocks at Level 91: Each bounce deals 120% (ATK-based) + 10% (SP-based) damage.
- Level 3 — Unlocks at Level 151: Each bounce deals 130% (ATK-based) + 10% (SP-based) damage.
- Level 4 — Unlocks at Level 211: Each bounce deals 140% (ATK-based) + 10% (SP-based) damage.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: Global

Increases ATK by 6% during battle. Dealing damage to enemies will increase ATK by an extra 0.6%, stacking up to 50 times.

- Level 2: Increases ATK by 8% during battle. Dealing damage to enemies will increase ATK by an extra 0.8%, stacking up to 50 times.
- Level 3: Increases ATK by 10% during battle. Dealing damage to enemies will increase ATK by an extra 1%, stacking up to 50 times.

### Ex. Skill

**Bombs Away!**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, Kulu applies an explosive debuff to all enemies, increasing their damage taken by 10%, which lasts until the end of the battle. When an enemy with the explosive debuff is defeated, Kulu turns them into a doom bomb that detonates after 2s. The explosion deals 210% (ATK-based) damage to all enemy units within 2 tiles, plus extra damage equal to 15% of the defeated enemy's initial HP. The extra damage cannot exceed 300% (ATK-based) of Kulu's ATK.

- Level 2 — Unlocks at EX. +5: The doom bomb explosion deals 240% (ATK-based).
- Level 3 — Unlocks at EX. +10: The doom bomb explosion deals 270% (ATK-based).
- Level 4 — Unlocks at EX. +15: Each time a doom bomb detonates, Kulu enters Blast Mania for 10s. While in Blast Mania, she gains 35 Penetration and the explosion radius of her normal attacks, Blast Mayhem, and Boomboom Bash skills expand to 2 tiles. Subsequent detonations will extend the duration of Blast Mania, but the effects will not stack.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Kulu gains extra ATK SPD and Ranged DEF during battle. If there are no enemies on Kulu's half of the battlefield, her ATK SPD increases by 40 and her Ranged DEF increases by 40. For each enemy present on Kulu's half of the battlefield, the buff values decrease by 10, down to 20. Other allies on Kulu's half of the battlefield receive a portion of these buffs, benefiting by 50% of their values.

## Laios - Dungeon Adventurer

*Dimensional · Warrior · Physical*

An adventurer who loves monsters. He's able to collect ingredients from them and cook meals to provide buffs to allies.

### Ultimate

**Living Armor - Kensuke**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 600

Laios summons a slow-moving armor with infinate HP, controlled by Kensuke. This Living Armor starts with 1,000 Energy and deals damage equal to 300% + 30% (SP-based) of Laios' ATK. It loses 25 Energy per second while it exists. Whenever it takes base damage exceeding 250% + 20% (SP-based) of the caster's ATK, it loses an extra 100 Energy. At zero Energy, the armor crumbles on the spot but regains 125 Energy per second until its Energy is full again, and then it returns to combat. When casting this skill again, Laios recovers 1,000 Energy for Kensuke, grants it control immunity and increases its ATK SPD by 120 + 10 (SP-based) over the next 10s.

- Level 2 — Unlocks at Level 51: Increases the Living Armor's ATK to 320% + 30% (SP-based) of Laios' ATK.
- Level 3 — Unlocks at Level 111: Increases the Living Armor's ATK to 340% + 30% (SP-based) of Laios' ATK.
- Level 4 — Unlocks at Level 171: Increases the Living Armor's ATK to 360% + 30% (SP-based) of Laios' ATK.
- Level 5 — Unlocks at Level 231: Increases the Living Armor's ATK to 380% + 30% (SP-based) of Laios' ATK.

### Skill1

**Intimidate**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Laios spreads his limbs to appear larger and lets out an intimidating roar. Enemies within 3 adjacent tiles in front become confused, unable to move or act and suffer a 44% + 5% (SP-based) reduction in both Phys DEF and Magic DEF for 3s. If the targets are monsters, the confusion effect extends for an additional 4 + 1 (SP-based)s after the skill ends.

- Level 2 — Unlocks at Level 71: Increases the Phy DEF and Magic DEF reduction to 46% + 5% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the Phy DEF and Magic DEF reduction to 48% + 5% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the Phy DEF and Magic DEF reduction to 50% + 5% (SP-based).

### Skill2

**Dungeon Gourmet**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Passive. Whenever an enemy monster is defeated, Laios collects an ingredient from it and instantly recovers 250 Energy and 500% (ATK-based) HP. Laios uses the collected ingredients and cooks on the spot, recovering 500% (ATK-based) HP for allies within 2 tiles and increasing their ATK by 20% + 5% (SP-based) for 8 + 0.5 (SP-based)s. When activly used, for each ingredient Laios has collected, the cooked meal randomly grants one of the following extra buffs: Increases Phys DEF and Magic DEF by 40%, increases Haste by 30, or recovers 100% (ATK-based) HP per second. Extra buffs can only be triggered up to 3 times. If Marcille recives the buff, she recovers an extra 300 Energy.

- Level 2 — Unlocks at Level 91: Increases HP recovery amount from cooking to 520% (ATK-based).
- Level 3 — Unlocks at Level 151: Increases HP recovery amount from cooking to 540% (ATK-based).
- Level 4 — Unlocks at Level 211: Increases HP recovery amount from cooking to 560% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Cooldown: 1s

Laios increases his ATK by 12% during battle.

- Level 2: Laios increases his ATK by 16% during battle.
- Level 3: Laios increases his ATK by 20% during battle.

### Ex. Skill

**Ingredient Analysis**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, if there are monsters among the enemies, Laios takes out his Dungeon Gourmet Guide and starts analyzing those monsters to make them drop more ingredients. Each monster will prematurely drop an extra ingredient the first time it loses 30% of its max HP. Each monster can only drop 1 extra ingredient this way.

- Level 2 — Unlocks at EX. +5: Increases the damage Laios deals to monsters (excuding heros and their summoned units) by 50%.
- Level 3 — Unlocks at EX. +10: Permenantly increases Laios' Phys DEF and Magic DEf by 25% for each ingredient collected from monsters, up to 3 stacks.
- Level 4 — Unlocks at EX. +15: Increases the damage Laios deals to monsters (excuding heros and their summoned units) by 80%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Laios permanently increases his max HP by 20% each time he collects a different ingredient using Dungeon Gourmet. This effect can be triggered up to 3 times.

## Lamentis - Cosmic Hellion

*Hypogean · Marksman · Magic*

A trigger-happy Marksman who calls on apostles to help him tear through the enemy.

### Ultimate

**Malevolent Gaze**
*Unlocks at Level 1*

- Skill Range: 0 tiles
- Initial Energy: 600

Each of Lamentis' apostles targets an enemy and stuns them for 3.5s, prioritizing different frontmost enemies. Lamentis then deals 600% (ATK-based) + 60% (SP-based) damage to all enemies, while the apostles reduce the max HP of the stunned enemies by 20% of Lamentis' initial max HP. After casting this skill, Lamentis and his apostles gain 60 ATK SPD for 10s.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to 640% (ATK-based) + 60% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt to 680% (ATK-based) + 60% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt to 720% (ATK-based) + 60% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt to 760% (ATK-based) + 60% (SP-based).

### Skill1

**Starcrusher**
*Unlocks at Level 11*

- Skill Range: Global

Every third normal attack, Lamentis throws an enchanted fork, dealing 210% (ATK-based) + 30% (SP-based) damage plus extra damage equal to 20% + 2% (SP-based) of the target's max HP. The extra damage cannot exceed 240% (ATK-based) + 30% (SP-based).

- Level 2 — Unlocks at Level 71: Increases base damage to 220% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases base damage to 230% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases base damage to 240% (ATK-based) + 30% (SP-based).

### Skill2

**Astral Fission**
*Unlocks at Level 31*

- Cooldown: 10s
- Skill Range: Global

Lamentis sacrifices 5% of his max HP to create 2 apostles from nebulae and particles. The apostles last 12s and inherit 45% + 6% (SP-based) of Lamentis' ATK and 80% + 8% (SP-based) of his HP. They can use normal attacks and Starcrusher, and prioritize attacking Lamentis' current target. Up to 6 apostles can exist on the battlefield at the same time. If an apostle survives until its duration ends, it will merge back into Lamentis, healing him for HP equal to 80% of the actual damage the apostle dealt while it was active.

- Level 2 — Unlocks at Level 91: Increases the ATK percentage inherited by the apostles to 50% + 6% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the ATK percentage inherited by the apostles to 55% + 6% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the ATK percentage inherited by the apostles to 60% + 6% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Lamentis and his apostles gain 20 ATK SPD. For each of his apostles present on the battlefield, they gain an extra 3 ATK SPD.

- Level 2: Lamentis and his apostles gain 25 ATK SPD. For each of his apostles present on the battlefield, they gain an extra 4 ATK SPD.
- Level 3: Lamentis and his apostles gain 30 ATK SPD. For each of his apostles present on the battlefield, they gain an extra 5 ATK SPD.

### Ex. Skill

**Omnisight**
*Unlocks at Mythic+*

- Skill Range: Global

Every time an apostle uses a normal attack, it gains 1 stack of Growth. Each stack of Growth increases basic stats by 4%. When an apostle's power merges back into Lamentis, Lamentis gains that apostle's Growth. Lamentis can have up to 20 stacks of Growth.

- Level 2 — Unlocks at EX. +5: Increases the basic stats granted by each stack of Growth to 5%.
- Level 3 — Unlocks at EX. +10: Increases the basic stats granted by each stack of Growth to 6%.
- Level 4 — Unlocks at EX. +15: When Lamentis reaches the maximum Growth stacks gained from this skill, he opens his Six Eyes and unlocks his full potential, allowing him to create apostles every 3s at no cost until the apostle limit is reached. While Lamentis' Six Eyes are active, Starcrusher cast by him and his apostles deals 240% (ATK-based) extra true damage, and the apostles no longer expire. Lamentis also recovers HP equal to 80% of the actual damage dealt by his apostles and gains 20% of the Energy they gain.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When an apostle is affected by stat buffs from allies, Lamentis also receives 10% of those same buffs.

## Lenya - Wild Cyclone

*Wilder · Rogue · Physical*

An agile Rogue who excels in duels against the most powerful enemy.

### Ultimate

**Wild Duel**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Lenya targets the enemy who has dealt the highest cumulative damage and dashes at them, delivering a flying kick that deals 200% (ATK-based) + 20% (SP-based) damage and knocks them back in a straight line toward an open area. She then follows up with a second flying kick, dealing 200% (ATK-based) + 20% (SP-based) damage, before initiating a duel with that enemy. The duel lasts for 12s, during which both Lenya and the enemy prioritize attacking each other. Lenya's flying kick can stun the enemy for 2 seconds, and she is Unaffected while performing the kicks.

- Level 2 — Unlocks at Level 51: Lenya increases her flying kick's damage to 210% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Lenya increases her flying kick's damage to 220% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Lenya increases her flying kick's damage to 230% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Lenya increases her flying kick's damage to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Tornado Strike**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Passive. Lenya blocks a normal attack from her current target if the target is within 1 tile. She then retaliates with a kick that deals 260% (ATK-based) + 25% (SP-based) damage and stuns the target for 2s. The effect can be triggered once every 6s and makes Lenya Unaffected while active. Active. Lenya performs a tornado kick, dealing 110% (ATK-based) damage 3 times to surrounding enemies.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 120% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 125% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 130% (ATK-based).

### Skill2

**Flurry Kicks**
*Unlocks at Level 31*

- Skill Range: 1 tile

Lenya increases her Crit by 15. When dealing critical damage with her normal attacks, she immediately follows up with a power kick that deals 200% (ATK-based) + 30% (SP-based) damage and stuns the enemy for 1s.

- Level 2 — Unlocks at Level 91: Lenya increases her power kick's damage to 210% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Lenya increases her power kick's damage to 230% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Lenya increases her power kick's damage to 240% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Winning Resolve**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Lenya unlocks her full potential once a duel begins, increasing her Crit DMG Boost by 55 and ATK by 15% during the duel. While at full potential, her Flurry Kicks skill delivers a super kick instead of a power kick, dealing 70% (ATK-based) damage 8 times and stunning the enemy for 2s.

- Level 2 — Unlocks at EX. +5: Increases Crit DMG Boost by 60 and ATK by 18%
- Level 3 — Unlocks at EX. +10: If Lenya deals more damage than her target by the end of the duel, she is considered the winner. Winning the duel increases the duration her full potential effects by 8s.
- Level 4 — Unlocks at EX. +15: Increases Crit DMG Boost by 65 and ATK by 20%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reduces damage taken from enemies other than her target by 35%.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): When a battle starts, Lenya gains a shield that absorbs 800% (ATK-based) damage. While the shield is active, she gains 25 Crit and 40 Crit DMG Boost. The shield value increases by 800% (ATK-based) whenever Lenya cast her Ultimate. Additionally, each time Lenya wins a duel, she recovers 300 Energy.

## Lily May - Twilight Tracker

*Wilder · Rogue · Magic*

An agile Rogue who can interrupt enemy's Ultimate and continue to grow throughout the battle.

### Ultimate

**Tempest Shot**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Passive. Lily May enters a Defensive State at the start of a battle. When a non-summoned enemy casts their Ultimate, Lily May becomes Unaffected. She then leaps above the enemy and shoots a Quellbolt, dealing 200% (ATK-based) + 20% (SP-based) damage and interrupting the enemy's Ultimate, while causing them to lose 700 Energy. Afterward, she exits the Defensive and Unaffected States. This skill cannot interrupt boss enemies but increases Lily May's damage dealt to them by 400%. Active. Lily May can trigger her Defensive State against all non-summoned enemies or a specific non-summoned enemy. If she defends against all non-summoned enemies, she will target the first to use their Ultimate. If she defends against a specific non-summoned enemy, she will target only them when they use Ultimate. If that enemy becomes untargetable for over 3s or is defeated, she switches to defending against all enemies and targets the first to use their Ultimate. When Auto Battle is enabled, Lily May automatically chooses to defend against all enemies.

- Level 2 — Unlocks at Level 51: Increases damage dealt by Quellbolt to 210% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage dealt by Quellbolt to 220% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage dealt by Quellbolt to 230% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage dealt by Quellbolt to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Rainstorm Ballet**
*Unlocks at Level 11*

- Cooldown: 20s
- Skill Range: 7 tiles

Lily May flashes to the target and attacks 6 times, dealing 65% (ATK-based) + 8% (SP-based) damage per hit. She remains Invincible during these attacks and returns to her original tile afterward. If her Defensive State is triggered during the attacks, she will finish the remaining attacks after exiting the Defensive State.

- Level 2 — Unlocks at Level 71: Increases damage to 70% (ATK-based) + 8% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 75% (ATK-based) + 8% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 80% (ATK-based) + 8% (SP-based).

### Skill2

**Swallow's Flight**
*Unlocks at Level 31*

- Skill Range: 3 tiles

Lily May grows stronger during battle. Each normal attack or skill grants her EXP points, with extra points awarded for Assists or Defeats. Once her EXP bar is full, she grows stronger, permanently increasing her ATK by 10% and enhancing her next 4 normal attacks or attacks from Rainstorm Ballet. The enhanced attacks deal additional true damage equal to 3% + 0.6% (SP-based) of the target's max HP, up to 75% + 15% (SP-based) of Lily May's ATK. This growth effect can stack up to 4 times.

- Level 2 — Unlocks at Level 91: Enhanced attacks deal additional true damage equal to 4% + 0.6% (SP-based) of the target's max HP, up to 100% + 15% (SP-based) of Lily May's ATK.
- Level 3 — Unlocks at Level 151: Enhanced attacks deal additional true damage equal to 5% + 0.6% (SP-based) of the target's max HP, up to 125% + 15% (SP-based) of Lily May's ATK.
- Level 4 — Unlocks at Level 211: Enhanced attacks deal additional true damage equal to 6% + 0.6% (SP-based) of the target's max HP, up to 150% + 15% (SP-based) of Lily May's ATK.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Lily May gains 10 Penetration during battle and an additional 5 Penetration when using Rainstorm Ballet.

- Level 2: Lily May gains 13 Penetration during battle and an additional 6 Penetration when using Rainstorm Ballet.
- Level 3: Lily May gains 16 Penetration during battle and an additional 8 Penetration when using Rainstorm Ballet.

### Ex. Skill

**Rainfall Bliss**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Lily May grows once upon receiving a non-permanent stats boost from an ally. Each ally can trigger this effect once per battle.

- Level 2 — Unlocks at EX. +5: Increases ATK boost granted by each of her growth to 12%.
- Level 3 — Unlocks at EX. +10: Allows her to deal 2 additional attacks the next time she casts Rainstorm Ballet with each growth.
- Level 4 — Unlocks at EX. +15: Increases ATK boost granted by each of her growth to 14%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Lily May first uses Tempest Shot to interrupt an enemy's Ultimate, the enemy loses 1000 Energy.

## Lorsan - Windweaver Protector

*Wilder · Support · Magic*

A free-spirited Support who transfers damage between enemies by linking them with wind magic.

### Ultimate

**Whispering Tempest**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Lorsan channels his power to summon a storm centered on the frontmost enemy, lasting for 5s. Enemies within 2 tiles of the target are affected by the storm, suffering a 30 + 3 (SP-based) Haste reduction and taking from 50% (ATK-based) + 6% (SP-based) damage from Lorsan every 0.5s.

- Level 2 — Unlocks at Level 51: Increases the storm damage per hit to 55% (ATK-based) + 6% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the storm damage per hit to 60% (ATK-based) + 6% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the storm damage per hit to 65% (ATK-based) + 6% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the storm damage per hit to 70% (ATK-based) + 6% (SP-based).

### Skill1

**Stormbound Retribution**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Lorsan links the nearest and farthest enemy heroes to each other with Stormbound Chain. The chain transfers 70% + 10% (SP-based) of the damage taken by one of the linked enemies to the other. Damage transferred by the chain cannot exceed 500% of Lorsan's ATK and will not defeat the enemy. The chain breaks when its total damage dealt to both enemies reaches 900% of Lorsan's initial ATK, or if one of the linked enemies is defeated.

- Level 2 — Unlocks at Level 71: Increases the damage transferred to the linked enemy to 80% + 10% (SP-based) of the original damage. Increases the total damage both enemies take from the chain to 900%.
- Level 3 — Unlocks at Level 131: Increases the damage transferred to the linked enemy to 90% + 10% (SP-based) of the original damage. Increases the total damage both enemies take from the chain to 900%.
- Level 4 — Unlocks at Level 191: Increases the damage transferred to the linked enemy to 100% + 10% (SP-based) of the original damage. Increases the total damage both enemies take from the chain to 900%.

### Skill2

**Zephyr's Embrace**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 3s
- Skill Range: Global

Lorsan protects the weakest ally with Zephyr's Embrace for 6s. While active, the protected ally gains 50 Dodge, 30 + 3 (SP-based) Haste, and recovers 90% (ATK-based) + 12% (SP-based) HP per second.

- Level 2 — Unlocks at Level 91: Increases HP recovered per second to 100% (ATK-based) + 12% (SP-based).
- Level 3 — Unlocks at Level 151: Increases HP recovered per second to 110% (ATK-based) + 12% (SP-based).
- Level 4 — Unlocks at Level 211: Increases HP recovered per second to 120% (ATK-based) + 12% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Lorsan increases his ATK by 9% during battle. When Stormbound Chain breaks for the first time, Lorsan's ATK is increased by an extra 6%.

- Level 2: Lorsan increases his ATK by 12% during battle. When Stormbound Chain breaks for the first time, Lorsan's ATK is increased by an extra 8%.
- Level 3: Lorsan increases his ATK by 15% during battle. When Stormbound Chain breaks for the first time, Lorsan's ATK is increased by an extra 10%.

### Ex. Skill

**Turbulent Resurgence**
*Unlocks at Mythic+*

- Skill Range: Global

Lorsan recovers 200% (ATK-based) of HP for all allies when Stormbound Chain breaks. He will then cast Stormbound Chain again, with a maximum of 3 casts per battle.

- Level 2: Unlocks at Exclusive Equipment Level 5: Increases HP recovered to 300% (ATK-based) when Stormbound Chain breaks.
- Level 3: Unlocks at Exclusive Equipment Level 10: Stuns the last linked 2 enemies for 5s when Stormbound Chain breaks.
- Level 4: Unlocks at Exclusive Equipment Level 15: Increases HP recovered to 400% (ATK-based) when Stormbound Chain breaks.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

While Zephyr's Embrace is active, the protected target becomes unaffected.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Lorsan can cast Stormbound Chain 5 times. Each time Stormbound Chain transfers damage, it also inflicts max HP reduction equal to 20% of the transferred damage. Whenever Stormbound Chain breaks, the ally dealing the most damage gains Zephyr's Embrace for 4.5s. If the ally already has this effect, its duration will be extended by 4.5s.

## Lucca - Stalwart Fighter

*Lightbearer · Tank · Physical*

A brave tank capable of protecting teammates behind.

### Ultimate

**Quake Slam**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 600

When targeting an adjacent enemy, Lucca knocks them into the air and then slams them down in place. When targeting an enemy located closer to his allied backline, Lucca will rush at them and slam them to his original tile. The slam deals 200% (ATK-based) + 20% (SP-based) damage to the target and their adjacent enemies, stunning them for 2s. Lucca is immune to control effects while casting this skill, and if auto cast is enabled, he will prioritize targets that are closer to his allied backline.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to 210% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt to 220% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt to 230% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Ruthless Ram**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Lucca gains a shield that absorbs damage equal to 340% + 3% (SP-based) of his Phys DEF plus 340% + 3% (SP-based) of his Magic DEF for 8s. He then shoulders into an enemy, dealing 150% (ATK-based) + 15% (SP-based) damage, interrupting them, and disarming them for 4s.

- Level 2 — Unlocks at Level 71: Increases the shield value to 360% + 3% (SP-based) Phys DEF plus 360% + 3% (SP-based) Magic DEF.
- Level 3 — Unlocks at Level 131: Increases the shield value to 380% + 3% (SP-based) Phys DEF plus 380% + 3% (SP-based) Magic DEF.
- Level 4 — Unlocks at Level 191: Increases the shield value to 400% + 3% (SP-based) Phys DEF plus 400% + 3% (SP-based) Magic DEF.

### Skill2

**Courageous Call**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 6s
- Skill Range: Global

Lucca unleashes a fierce roar, removing all dispellable debuffs from himself and reducing his damage taken by 25% + 2% (SP-based) for the next 5s. This skill can be cast while Lucca is under dispellable control effects.

- Level 2 — Unlocks at Level 91: Reduces damage taken by 28% + 2% (SP-based).
- Level 3 — Unlocks at Level 151: Reduces damage taken by 31% + 2% (SP-based).
- Level 4 — Unlocks at Level 211: Reduces damage taken by 35% + 2% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases max HP by 17% during battle.

- Level 2: Increases max HP by 23% during battle.
- Level 3: Increases max HP by 29% during battle.

### Ex. Skill

**Unshakeable Ties**
*Unlocks at Mythic+*

- Skill Range: Global

Lucca maintains a solid fighting stance, remaining Steadfast during battle. For each ally placed in an adjacent tile behind him when a battle starts, he gains a shield equal to 220% of the ally's ATK. Allies supporting Lucca also receive a 5% boost to their ATK.

- Level 2 — Unlocks at EX. +5: Increases the shield value to 240% of the ally's ATK.
- Level 3 — Unlocks at EX. +10: If at least 2 allies are placed to support Lucca, expands Ruthless Ram's area of effect to a 1-tile arc.
- Level 4 — Unlocks at EX. +15: Increases the shield value to 260% of the ally's ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Lucca recovers 15% (HP-based) HP when casting Courageous Call.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Lucca increases the Phys & Magic DEF of adjacent allies placed behind him during Battle Preparation by 30%. During battle, whenever these allies take melee damage, Lucca immediately casts his Ultimate on eligible attackers without consuming Energy. This effect can trigger only once per battle.

## Lucius - The Lightbringer

*Lightbearer · Tank · Physical*

A Support Tank who can grant shields to multiple allies.

### Ultimate

**Divine Light Aegis**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Lucius selects a tile and grants allies on it and adjacent tiles a shield that blocks 470% (ATK-based) + 40% (SP-based) damage for 10s.

- Level 2 — Unlocks at Level 51: Increases shield value to 490% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases shield value to 500% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases shield value to 510% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases shield value to 520% (ATK-based) + 40% (SP-based).

### Skill1

**Divine Bash**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 1 tile

Lucius bashes with his shield, dealing 70% (ATK-based) damage to an enemy and knocking them back 1 tile. He also gains a shield that blocks 300% (ATK-based) + 30% (SP-based) damage for 8s.

- Level 2 — Unlocks at Level 71: Stuns the enemy for 1s.
- Level 3 — Unlocks at Level 131: Increases shield value to 310% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases shield value to 320% (ATK-based) + 30% (SP-based).

### Skill2

**Divine Light Blessing**
*Unlocks at Level 31*

- Skill Range: Global

When gaining a shield, Lucius uses Healing Power to recover HP that equals 80% (ATK-based) + 10% (SP-based) + 20% of shield value for 1 weakest ally.

- Level 2 — Unlocks at Level 91: Increases shield effect gained by 8%.
- Level 3 — Unlocks at Level 151: Increases shield effect gained by 14%.
- Level 4 — Unlocks at Level 211: Increases shield effect gained by 20%.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Healing by 11 during battle.

- Level 2: Increases Healing by 15 during battle.
- Level 3: Increases Healing by 19 during battle.

### Ex. Skill

**Sacred Beam**
*Unlocks at Mythic+*

- Cooldown: 13s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Lucius shoots a Divine Light covering the frontal area (3-tile wide and 4-tile long), dealing 90% (ATK-based) damage to all enemies within and reducing their ATK by 8% for 4s.

- Level 2 — Unlocks at EX. +5: Gains a 3% (HP-based) shield for 4s per every enemy hit.
- Level 3 — Unlocks at EX. +10: Reduces enemies' ATK by 10%.
- Level 4 — Unlocks at EX. +15: Reduces enemies' ATK by 12%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Lucius heals 1 more ally with Divine Light Blessing.

## Lucy - Celestial Spirit Mage

*Dimensional · Mage · Magic*

A Celestial Spirit Mage who can summon Celestial Spirits using Gate Keys to assist in battle.

### Ultimate

**Celestial Spirit Summon**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 700

Lucy calls out Aquarius, a Celestial Spirit, to assist her in battle. Aquarius has 120% of Lucy's max HP and 100% of Lucy's other stats. Upon entering battle, Aquarius immediately conjures a water swirl that strikes the 1-tile area with the most enemies, dealing 300% (ATK-based) + 30% (SP-based) damage to all enemies in the area. The affected enemies are knocked into the air and stunned for 2s. The water swirl attack repeats every 10s. Aquarius' normal attack deals 100% (ATK-based) + 10% (SP-based) damage with a range of 10 tiles.

- Level 2 — Unlocks at Level 51: Increases the damage to Aquarius' water swirl to 325% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage to Aquarius' water swirl to 350% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage to Aquarius' water swirl to 375% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage to Aquarius' water swirl to 400% (ATK-based) + 30% (SP-based).

### Skill1

**Lucy Kick**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 5s
- Skill Range: Global

Lucy delivers a powerful kick to the enemy who has dealt the most cumulative damage, dealing 240% (ATK-based) + 20% (SP-based) damage and stunning them for 2.5s. After the kick, she returns to her original tile. Lucy remains unaffected while using this skill.

- Level 2 — Unlocks at Level 71: Increases damage to 260% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 280% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 300% (ATK-based) + 20% (SP-based).

### Skill2

**Star Dress: Aquarius Form**
*Unlocks at Level 31*

- Skill Range: Global

Lucy's Ultimate transforms her into Aquarius for the rest of the battle. While in this form, she conjures water swirls that strike the 1-tile area with the most enemies, dealing 300% (ATK-based) + 30% (SP-based) damage to all enemies in the area. The water swirl also knocks enemies into the air and stuns them for 2s. In Aquarius form, Lucy's attack range extends to 10 tiles.

- Level 2 — Unlocks at Level 91: Increases enemies' taken damage to 350% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases enemies' damage taken to 375% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases enemies' taken damage to 400% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Water Barrier**
*Unlocks at Mythic+*

- Cooldown: 8s
- Initial Cooldown: 8s
- Skill Range: Global

Aquarius, or Lucy in Aquarius form, can cast Water Barrier to grant a shield that blocks 450% (ATK-based) damage to the weakest ally, lasting 8s.

- Level 2 — Unlocks at EX. +5: Increases the shield's value to 500% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the shielded ally's Ranged DEF by 50 while the shield is active.r
- Level 4 — Unlocks at EX. +15: Increases the shield's value to 550% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Lucy reaches full Energy while Aquarius is on the battlefield, Aquarius' ATK SPD increases by 80.

## Ludovic - Wreathed Eternalist

*Graveborn · Support · Magic*

A reticent Support who heals allies and absorbs enemies' life force through everbloom flowers.

### Ultimate

**Eternal Serenity**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Ludovic generates a field of everblooms with a total healing amount equal to 1200% of his current ATK at his position, restoring HP for adjacent allies by up to 150% (ATK-based) + 10% (SP-based) per second. Ludovic is unaffected while generating the everbloom field. The everbloom field will wither when its healing amount depletes but will restor 100% (ATK-based) per second and review when the healing amount is full. Active. Ludovic moves the everbloom field to a designated tile for it to release 3 healing waves, each restoring HP for all allies within 2 tiles by 110% (ATK-based). This takes effect even when the everbloom field is withered.

- Level 2: Unlocks at level 51: Increases the healing amount of each healing wave to 120% (ATK-based).
- Level 3: Unlocks at level 111: Increases the healing amount of each healing wave to 130% (ATK-based).
- Level 4: Unlocks at level 171: Increases the healing amount of each healing wave to 140% (ATK-based).
- Level 5: Unlocks at level 231: Increases the healing amount of each healing wave to 150% (ATK-based).

### Skill1

**Lifeweaver's Blooms**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: Global

Whenever a non-summoned enemy on the battlefield loses 40% (HP-based) of their HP, the everbloom field will absorb 15% (HP-based) of their max HP, up to 350% (ATK-based), as nutrients to restore its healing amount. Active. Ludovic hurls everblooms at the enemy with the highest accumulated damage dealt, making them lose HP equal to 40% (ATK-based) + 10% (SP-based) per second over the next 4s.

- Level 2 — Unlocks at Level 71: Increases the target's lost HP per second to 45% (ATK-based) + 10 (SP-based).
- Level 3 — Unlocks at Level 131: Increases the target's lost HP per second to 50% (ATK-based) + 10 (SP-based).
- Level 4 — Unlocks at Level 191: Increases the target's lost HP per second to 55% (ATK-based) + 10 (SP-based).

### Skill2

**Ethereal Blooms**
*Unlocks at Level 31*

- Cooldown: 5s
- Initial Cooldown: 5s
- Skill Range: Global

Ludovic moves the everbloom field near the weakest ally and absorbs 9% + 1% (SP-based) of the nearest non-summoned enemy's HP, up to 250% (ATK-based), to restore the everbloom field's healing amount. herself

- Level 2 — Unlocks at Level 91: Increases the amount of absorbed HP to 10% + 1% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the amount of absorbed HP to 11% + 1% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the amount of absorbed HP to 12% + 1% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Ludovic increases his Healing by 9 during battle. His Healing will increase by an extra 2 when the everbloom field accumulates a healing amount equal to 2400% (ATK-based).

- Level 2: Ludovic increases his Healing by 11 during battle. His Healing will increase by an extra 3 when the everbloom field accumulates a healing amount equal to 2400% (ATK-based).
- Level 3: Ludovic increases his Healing by 14 during battle. His Healing will increase by an extra 4 when the everbloom field accumulates a healing amount equal to 2400% (ATK-based).

### Ex. Skill

**Ephemeral Berries**
*Unlocks at Mythic+*

- Cooldown: 3s
- Initial Cooldown: 1s
- Skill Range: Global

Every 2 times the everbloom field absorbs nutrients through Lifeweaver's Blooms, it will produce an Ephemeral Berry that explodes after a short delay, dealing 100% (ATK-based) damage to all enemies and restoring 130% (ATK-based) HP for all allies within range.

- Level 2 — Unlocks at EX. +5: Increases damage dealt to 110% (ATK-based) and HP restored to 140% (ATK-based).
- Level 3 — Unlocks at EX. +10: Permanently enhances the everbloom field upon the first 4 times it absorbs nutrients, restoring its healing amount by 50% (ATK-based) per second. This takes effect even when the everbloom field is withered.
- Level 4 — Unlocks at EX. +15: Increases damage dealt to 120% (ATK-based) and HP restored to 150% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Whenever an enemy steps into the everbloom field, they will instantly take 120% (ATK-based) damage and be stunned for 3s. This effect can be triggered once for each enemy every 12s.

## Lumont - Benign Horn

*Mauler · Tank · Physical*

A courageous Tank who is skilled at absorbing damage and melee combat.

### Ultimate

**Lumont's Charge**
*Unlocks at Level 1*

- Skill Range: 8 tiles
- Initial Energy: 0

Lumont selects a tile in range and charges at it, knocking enemies in his path back toward the selected tile. When Lumont reaches the selected tile, he deals 240% (ATK-based) + 30% (SP-based) damage to all adjacent enemies and taunts them for 3s. Lumont is unaffected while casting this skill.

- Level 2 — Unlocks at Level 51: Increases damage to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Taunts enemies for 4s.
- Level 4 — Unlocks at Level 171: Increases damage to 280% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 300% (ATK-based) + 30% (SP-based).

### Skill1

**Totem Ward**
*Unlocks at Level 11*

- Cooldown: 15s
- Initial Cooldown: 4s
- Skill Range: Global

Lumont gains a shield from Totem ward that blocks 450% (ATK-based) + 40% (SP-based) damage for 12s. For every adjacent enemy, the shield value is increased by 30%. He also increases Phys DEF of 2 closest allies by 30% for 7s.

- Level 2 — Unlocks at Level 71: Increases the shield value by 35% for every adjacent enemy.
- Level 3 — Unlocks at Level 131: Increases the shield value by 40% for every adjacent enemy.
- Level 4 — Unlocks at Level 191: Increases the shield value by 45% for every adjacent enemy.

### Skill2

**War Stomp**
*Unlocks at Level 31*

- Cooldown: 6s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Lumont stomps the ground dealing 240% (ATK-based) damage to adjacent enemies and stunning them for 1 + 0.25 (SP-based)s.

- Level 2 — Unlocks at Level 91: Increases dmaage to 260% (ATK-based).
- Level 3 — Unlocks at Level 151: Reduces this skill's cooldown by 1s for every enemy hit.
- Level 4 — Unlocks at Level 211: Increases dmaage to 280% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Lumont increases his Haste by 9 during battle. His Haste is increased by an extra 6 when there are at least 2 enemies nearby.

- Level 2: Lumont increases his Haste by 12 during battle. His Haste is increased by an extra 8 when there are at least 2 enemies nearby.
- Level 3: Lumont increases his Haste by 15 during battle. His Haste is increased by an extra 10 when there are at least 2 enemies nearby.

### Ex. Skill

**Totem Slam**
*Unlocks at Mythic+*

- Initial Cooldown: 0.25s
- Skill Range: 1 tile

Lumont slams the ground with totem 3 times after receiving damage equal to 40% of his max HP, dealing 150% (ATK-based) damage to enemies within 1, 2, and 3 tiles in order and reducing their ATK by 25% for 6s. His 3rd slam also knocks the enemies hit into the air. Lumont is unaffected while casting this skill.

- Level 2 — Unlocks at EX. +5: Gains an extra skill attempt when a battle starts or an ally is defeated for the first time.
- Level 3 — Unlocks at EX. +10: Increases damage to 180% (ATK-based).
- Level 4 — Unlocks at EX. +15: Increases damage to 210% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Lumont recovers 7% (HP-based) HP per second while shielded by Totem Ward.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): The first time Lumont casts Totem Slam, he gains a Totem Ward shield equal to 500% (ATK-based) and permanently enhances War Stomp, increasing its stun duration by 1s.

## Lyca - Keeper of Glades

*Wilder · Marksman · Physical*

A Marksman who is skilled at lowering enemy's Phys DEF and imbuing buffs to allies.

### Ultimate

**Comet Archery**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 11 tiles
- Initial Energy: 200

Lyca fires a comet-like arrow in a chosen direction, dealing 200% (ATK-based) + 20% (SP-based) damage to enemies within 5 tiles along its path and leaving Nebula Reflection for 7s. The allies under Nebula Reflection summon meteors to deal extra damage equal to 50% of their ATK to the target while using normal attacks.

- Level 2 — Unlocks at Level 51: Increases damage to 220% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage to 240% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 260% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 270% (ATK-based) + 20% (SP-based).

### Skill1

**Empyrean Blessing**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: Global

Lyca bestows blessings of the stars, increasing all allies' ATK SPD by 25 + 5 (SP-based) for 6s. This effect is triggered immediately when a battle starts and grants all allies 120 Energy.

- Level 2 — Unlocks at Level 71: Increases ATK SPD to 30 + 5 (SP-based).
- Level 3 — Unlocks at Level 131: Increases effect duration to 8s.
- Level 4 — Unlocks at Level 191: Increases ATK SPD to 40 + 5 (SP-based).

### Skill2

**Nova Fall**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: Global

Lyca summons meteors to attack all enemies, dealing 100% (ATK-based) damage and reducing their Phys DEF by 10% for 5s + 1.5 (SP-based)s.

- Level 2 — Unlocks at Level 91: Increases damage to 120% (ATK-based).
- Level 3 — Unlocks at Level 151: Reduces their Phys DEF by 12%.
- Level 4 — Unlocks at Level 211: Increases damage to 130% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Meteor Catastrophe**
*Unlocks at Mythic+*

- Skill Range: Global

Lyca summons meteors when a battle starts, directing them to attack targets with her normal attacks, dealing 40% (ATK-based) physical damage.

- Level 2 — Unlocks at EX. +5: Increases damage to 50% (ATK-based).
- Level 3 — Unlocks at EX. +10: Shoots an aerolite at a shielded enemy, dealing 350% (ATK-based) damage. If the shield breaks, the target is stunned for 4s. Only 1 aerolite can be shot every 10s.
- Level 4 — Unlocks at EX. +15: Increases aerolite damage to 450% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Lyca reduces the target's Phys DEF by 25% for 6s if they are hit by Comet Archery.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Lyca gains 300 extra Initial Energy. She extends the duration of Nebula Reflection from her Comet Archery by 7s and makes each meteor summoned by allied attacks deal extra damage equal to 40% of her ATK.

## Marcille - Elven Mage

*Dimensional · Mage · Magic*

The most brilliant female student in the school's history, she weaves a colorful tapestry of spells through chanting.

### Ultimate

**Silver-White Wings that Streak Across the Skies**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Passive. All of Marcille's skills require chanting to cast. Her chanting speed is affected by both Haste and ATK SPD, and she continuously attempts to cast her various skills. Each time Marcille finishes chanting, she permanently increases her Haste by 10 and Energy Recover Rate by 5%, stacking up to 10 times. Active. Marcille immediately spends 200 Energy and continues to chant ata a cost of 80 Energy per second. Summons Sky Fish to dash across the battlefield and deal 500% (ATK-based) + 50% (SP-based) damage to enemies in its path. The base chanting frequency for summoning Sky Fish is once every 2s.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by Sky Fish to 520% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by Sky Fish to 530% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by Sky Fish to 540% (ATK-based) + 50% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by Sky Fish to 550% (ATK-based) + 50% (SP-based).

### Skill1

**Explosive Spell**
*Unlocks at Level 11*

- Cooldown: 1s
- Skill Range: Global

After chanting for 3s, Marcille unleashes an Explosive Spell in the area with the most enemies, dealing 300% (ATK-based) + 40% (SP-based) damage to all enemies within a 1-tile radius.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 330% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 370% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 400% (ATK-based) + 40% (SP-based).

### Skill2

**Magical Flash**
*Unlocks at Level 31*

- Cooldown: 1s
- Initial Cooldown: 2s
- Skill Range: Global

After chanting for 2s, Marcille generates a magical flash of light around an ally surrounded by enemies, recovering 300% (ATK-based) + 30% (SP-based) of the ally's HP, while dealing 240% (ATK-based) + 30% (SP-based) damage to all nearby enemies and blinding them for 4 + 0.4 (SP-based)s.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 300% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Marcille increases her Haste by 10 during battle. While chanting to cast her Ultimate, she increases Haste by an additional 6.

- Level 2: Marcille increases her Haste by 14 during battle. While chanting to cast her Ultimate, she increases Haste by an additional 7.
- Level 3: Marcille increases her Haste by 18 during battle. While chanting to cast her Ultimate, she increases Haste by an additional 8.

### Ex. Skill

**Ancient Magic**
*Unlocks at Mythic+*

- Cooldown: 6s
- Initial Cooldown: 6s
- Skill Range: Global

Marcille generates an ancient magic circle at her feet. After chanting for 3s, Marcille revives an allied hero and recovers 400% (ATK-based) HP for them. This skill can only be cast once per battle. During Battle preparation, if there is an ally placed 1 tile in front of Marcille, this skill will target that ally. However, if Laios is on the team, this skill can revive him one additional time (no position requirement and does not consume the skill's use limit), but this can only trigger once per battle. If the chanting is interrupted, this skill cannot be recast for 5s.

- Level 2 — Unlocks at EX. +5: Revived allies recover 450% (ATK-based) HP.
- Level 3 — Unlocks at EX. +10: While chanting to cast this skill, the ancient magic circle deals 250% (ATK-based) damage each second to all enemies and converts 100% of the damage dealt into additional HP for the revived ally.
- Level 4 — Unlocks at EX. +15: Revived allies recover 500% (ATK-based) HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

During battle, Marcille recovers 10 additional Energy per second for each ally who is currently providing her with a buff, up to 3 stacks. At 3 stacks, she becomes unaffected.

## Marilee - Forest's Arrow

*Lightbearer · Marksman · Physical*

A deft Marksman who is better positioned farther from enemies.

### Ultimate

**Mid-Air Shot**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 3 tiles
- Initial Energy: 0

Marilee leaps up to 2 tiles in any direction, shooting the 2 closest enemies to her initial tile and dealing 125% (ATK-based) + 15% (SP-based) damage to them.

- Level 2 — Unlocks at Level 51: Leaps up to 3 tiles.
- Level 3 — Unlocks at Level 111: Increases damage to 135% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 145% (ATK-based) + 15% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 155% (ATK-based) + 15% (SP-based).

### Skill1

**Mighty Arrow**
*Unlocks at Level 11*

- Skill Range: 5 tiles

Marilee briefly charges up her next normal attack after every 2 normal attacks, dealing 160% (ATK-based) + 10% (SP-based) damage and stunning the target for 0.5s.

- Level 2 — Unlocks at Level 71: Increases damage to 170% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 180% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 190% (ATK-based) + 10% (SP-based).

### Skill2

**Hyperfocus**
*Unlocks at Level 31*

- Skill Range: 1 tile

Marilee increases ATK by 4% + 1% (SP-based) and ATK SPD by 25 when there's no enemy within 2 tiles.

- Level 2 — Unlocks at Level 91: Increases ATK by 11% + 1% (SP-based).
- Level 3 — Unlocks at Level 151: Increases ATK by 14% + 1% (SP-based).
- Level 4 — Unlocks at Level 211: Increases ATK by 17% + 1% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Crit DMG Boost by 30 during battle.

- Level 2: Increases Crit DMG Boost by 40 during battle.
- Level 3: Increases Crit DMG Boost by 50 during battle.

### Ex. Skill

**Battlefield Learning**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Marilee increases her ATK by 5% when allies cast an Ultimate, up to 6 stacks. Her normal attacks deal true damage after reaching max stacks.

- Level 2 — Unlocks at EX. +5: Gains an extra stack of Battlefield Learning when Hyperfocus takes effect for every 10s.
- Level 3 — Unlocks at EX. +10: Increases each stack of ATK bonus to 7.5%.
- Level 4 — Unlocks at EX. +15: Increases each stack of ATK bonus to 8.5%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Marilee reduces the required no-enemy range for triggering Hyperfocus by 1 tile.

## Mehira - Mind Cager

*Hypogean · Mage · Magic*

A bewitching Hypogean Mage who manipulates her enemies' desire and overpowers them through her loyal minions.

### Ultimate

**Euphoric Rush**
*Unlocks at Level 1*

- Cooldown: 2s
- Skill Range: Global
- Initial Energy: 0

Mehira marks a target area with her kiss, striking all enemies within 2 tiles 6 times, with each strike dealing 50% (ATK-based) + 5% (SP-based) damage. After a short delay, she unleashes a powerful blast in the same area, dealing 170% (ATK-based) + 25% (SP-based) damage. Enemies hit by the powerful blast become charmed for 3s.

- Level 2 — Unlocks at Level 51: Increases the powerful blast damage to 190% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the powerful blast damage to 210% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the powerful blast damage to 230% (ATK-based) + 25% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the powerful blast damage to 250% (ATK-based) + 25% (SP-based).

### Skill1

**Blissful Whip**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 5s
- Skill Range: 1 tile

Mehira lashes her whip at all units, friend or foe, in a 3-tile frontal arc 5 times. Each hit causes a unit to lose 20% (ATK-based) + 3% (SP-based) HP. If an allied unit is hit, they gain 25 Haste for 8s, and their HP loss from this skill is reduced by 90%. Mehira always targets the direction that hits the most enemies.

- Level 2 — Unlocks at Level 71: Increases the HP loss caused by each whip hit to 24% (ATK-based) + 3% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the HP loss caused by each whip hit to 28% (ATK-based) + 3% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the HP loss caused by each whip hit to 32% (ATK-based) + 3% (SP-based).

### Skill2

**Alluring Mirage**
*Unlocks at Level 31*

- Cooldown: 15s
- Initial Cooldown: 15s
- Skill Range: 3 tiles

Mehira summons an illusion of herself on the tile closest to the enemy lineup, bewitching all enemies and making them rush mindlessly toward the illusion for 2.2 + 0.1 (SP-based)s. When a battle starts, she summons such an illusion on a symmetrical tile across from where she stands.

- Level 2 — Unlocks at Level 91: Increases the duration of the betwitched state to 2.3 + 0.1 (SP-based)s.
- Level 3 — Unlocks at Level 151: Increases the duration of the betwitched state to 2.4 + 0.1 (SP-based)s.
- Level 4 — Unlocks at Level 211: Increases the duration of the betwitched state to 2.5 + 0.1 (SP-based)s.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Life Drain by 8. Each time the total healing Mehira receives from any sources reaches 40% of her initial max HP, her ATK increases by 6%, up to 18%.

- Level 2: Increases Life Drain by 10. Each time the total healing Mehira receives from any sources reaches 40% of her initial max HP, her ATK increases by 8%, up to 24%.
- Level 3: Increases Life Drain by 12. Each time the total healing Mehira receives from any sources reaches 40% of her initial max HP, her ATK increases by 10%, up to 30%.

### Ex. Skill

**Total Devotion**
*Unlocks at Mythic+*

- Skill Range: 1 tile

When a battle starts, Mehira summons 3 voidlings around her. Each voidling attacks an enemy every 1.5s, dealing 40% (ATK-based) damage. If Mehira takes a hit that would reduce her HP below 20%, she sacrifices a voidling to block that damage. She then becomes untargetable for 2.5s and instantly recovers 20% of her max HP.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by each voidling attack to 50% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the damage dealt by each voidling attack to 60% (ATK-based).
- Level 4 — Unlocks at EX. +15: Mehira stores any excess healing she receives. Each time the stored amount reaches 50% of her inital max HP, she summons one extra voidling, up to 3 per battle.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Increases the damage taken by enemies charmed with Mehira's Euphoric Rush or bewitched with her Alluring Mirage by 15%. This effect does not stack.

## Mikola - Warbeat Compere

*Mauler · Support · Physical*

A lively Support capable of conjuring an arena at the heart of the battlefield, rewarding allies upon its capture.

### Ultimate

**Dauntless Hymn**
*Unlocks at Level 1*

- Skill Range: 2 tiles
- Initial Energy: 0

Mikola generates a 2-tile Courage Sphere that follows her around, increasing Haste by 40 and Ranged DEF by 10 for all allies within range, while increasing her own Haste by 30 and Ranged DEF by 10. When Mikola deals total damage equal to 300% of her initial ATK while Courage Sphere is around, a Healing Wave will emerge, restoring 80% (ATK-based) + 10% (SP-based) HP to all allies within range. Courage Sphere lasts for 10s.

- Level 2 — Unlocks at Level 51: Increases the healing amount of Healing Wave to 90% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the duration of Courage Sphere to 12s.
- Level 4 — Unlocks at Level 171: Increases the healing amount of Healing Wave to 100% (ATK-based) + 10% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the healing amount of Healing Wave to 110% (ATK-based) + 10% (SP-based).

### Skill1

**Heroic Duel**
*Unlocks at Level 11*

- Skill Range: Global

Mikola generates an Honor Arena spanning the battlefield when a battle starts, lasting until the battle ends. The side with more units within the arena will gain control of it after maintaining the advantage for 3s. Mikola restores all allies' HP by 12% (ATK-based) + 2% (SP-based) per second and increases their ATK by 14% + 1% (SP-based) when her side gains control of the Honor Arena.

- Level 2 — Unlocks at Level 71: Increases all allies' ATK by 16% (ATK-based) + 1% (SP-based) when Mikola's side gains control of the Honor Arena.
- Level 3 — Unlocks at Level 131: Increases all allies' ATK by 18% (ATK-based) + 1% (SP-based) when Mikola's side gains control of the Honor Arena.
- Level 4 — Unlocks at Level 191: Increases all allies' ATK by 20% (ATK-based) + 1% (SP-based) when Mikola's side gains control of the Honor Arena.

### Skill2

**Vigorous Call**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 1s
- Skill Range: Global

Mikola rings her bell, restoring 130% (ATK-based) + 20% (SP-based) HP and increasing Phys and Magic DEF by 40% for herself and the 2 weakest allies for 5s.

- Level 2 — Unlocks at Level 91: Increases HP recovery amount to 150% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases HP recovery amount to 170% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases HP recovery amount to 190% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Mikola increases her ATK by 9% during battle. She gains an extra 6% ATK when her side gains control of the Honor Arena.

- Level 2: Mikola increases her ATK by 12% during battle. She gains an extra 8% ATK when her side gains control of the Honor Arena.
- Level 3: Mikola increases her ATK by 15% during battle. She gains an extra 10% ATK when her side gains control of the Honor Arena.

### Ex. Skill

**Passionate Opening**
*Unlocks at Mythic+*

- Skill Range: 2 tiles

Mikola enhances her Courage Sphere after it has been active for 6s, granting Combat Fury to all allied heroes (except herself) within range, and dealing damage equal to 50% of her ATK per second to enemies adjacent to these allies. The enhancements reset when the Courage Sphere disappears.

- Level 2 — Unlocks at EX. +5: Increases Mikola's damage dealt per second to enemies adjacent to allies carrying Combat Fury to 60% of her ATK.
- Level 3 — Unlocks at EX. +10: Increases 30 Vitality for allies carrying Combat Fury.
- Level 4 — Unlocks at EX. +15: Increases Mikola's damage dealt per second to enemies adjacent to allies carrying Combat Fury to 70% of her ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Mikola's Courage Sphere remains unaffected in duration if her side gains control of the Honor Arena.

## Mirael - Scarlet Sorceress

*Lightbearer · Mage · Magic*

A destructive Mage who is feeble but skilled at dealing high damage.

### Ultimate

**Winged Flame**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Skill Range: 11 tiles
- Initial Energy: 0

Mirael selects a direction and summons a 3-tile wide wall of flame, dealing 600% (ATK-based) + 60% (SP-based) damage to burned enemies.

- Level 2 — Unlocks at Level 51: Increases damage to 610% (ATK-based) + 60% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage to 620% (ATK-based) + 60% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 630% (ATK-based) + 60% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 640% (ATK-based) + 60% (SP-based).

### Skill1

**Bone Sear**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 1.25s
- Skill Range: 10 tiles

Mirael burns and deals 35% (ATK-based) + 4% (SP-based) damage every second to 1 enemy for 10s. This skill prioritizes the unburned enemies.

- Level 2 — Unlocks at Level 71: Increases damage per second to 37% (ATK-based) + 4% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage per second to 40% (ATK-based) + 4% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage per second to 45% (ATK-based) + 4% (SP-based).

### Skill2

**Fireball Singe**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 1.25s
- Skill Range: 3 tiles

Mirael shoots a fireball, dealing 250% (ATK-based) + 20% (SP-based) damage to a target and 160% (ATK-based) + 20% (SP-based) damage to adjacent enemies.

- Level 2 — Unlocks at Level 91: Mirael shoots a fireball, dealing 260% (ATK-based) + 20% (SP-based) damage to a target and 180% (ATK-based) + 20% (SP-based) damage to adjacent enemies.
- Level 3 — Unlocks at Level 151: Mirael shoots a fireball, dealing 270% (ATK-based) + 20% (SP-based) damage to a target and 190% (ATK-based) + 20% (SP-based) damage to adjacent enemies.
- Level 4 — Unlocks at Level 211: Mirael shoots a fireball, dealing 280% (ATK-based) + 20% (SP-based) damage to a target and 200% (ATK-based) + 20% (SP-based) damage to adjacent enemies.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Dance of Flames**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Mirael uses Fireball Singe as her normal attack for the rest of the battle after casting Winged Flame for the first time. Fireball Singe shoots 2 fireballs each time, each dealing 150% (ATK-based) + 15% (SP-based) damage to the target and 100% (ATK-based) + 15% (SP-based) damage to the adjacent enemies.

- Level 2 — Unlocks at EX. +5: Burns 2 enemies with Bone Sear for the rest of the battle after casting Winged Fame for the first time.
- Level 3 — Unlocks at EX. +10: Increases each fireball damage to 160% (ATK-based) + 15% (SP-based) on the target and 110% (ATK-based) + 15% (SP-based) on adjacent enemies.
- Level 4 — Unlocks at EX. +15: Increases each fireball damage to 170% (ATK-based) + 15% (SP-based) on the target and 120% (ATK-based) + 15% (SP-based) on adjacent enemies.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Mirael increases the burning duration of Bone Sear by 4s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Increases Bone Sear's cooldown by 12 and the number of enemies it burns by 3. Bone Sear also increases Mirael's ATK SPD by 300 for 18s.

## Nara - Wrathful Wraith

*Graveborn · Rogue · Physical*

A cold-blooded killer, lethal against those who dare to show a moment of weakness.

### Ultimate

**Crimson Vengeance**
*Unlocks at Level 1*

- Skill Range: 1 Tiles
- Initial Energy: 750

Nara gains 750 Energy when a battle starts. After charging up briefly, she deals 320% (ATK-based) + 35% (SP-based) damage to the target. If she target's HP ratio is lover than 40%, Nara deals 560% (ATK-based) + 60% (SP-based) true damage instead. In Auto Battle, this skill won't be used against non-boss enemy heroes whose HP ratio is above 40%.

- Level 2: Unlocks at level 51: Increases damage to 330% (ATK-based) + 35% (SP-based), and increases true damage to 570% (ATK-based) + 60% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 340% (ATK-based) + 35% (SP-based), and increases true damage to 580% (ATK-based) + 60% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 350% (ATK-based) + 35% (SP-based), and increases true damage to 590% (ATK-based) + 60% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 360% (ATK-based) + 35% (SP-based), and increases true damage to 600% (ATK-based) + 60% (SP-based).

### Skill1

**Phantom Chains**
*Unlocks at Level 11*

- Cooldown: 4s
- Skill Range: Global

Nara pulls a distant enemy hero toward her when there are no enemy heroes within her normal attack range. The target loses 3.5% + 0.5% (SP-based) HP for every tile they are pulled, up to 250% of Nara's ATK. This skill won't defeat the enemy and prioritizes attacking the closest enemy in a symmetrical position.

- Level 2 — Unlocks at Level 71: Increases the HP lost per tile pulled to 4% + 0.5% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the HP lost per tile pulled to 4,5% + 0.5% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the HP lost per tile pulled to 5% + 0.5% (SP-based).

### Skill2

**Killer Kick**
*Unlocks at Level 31*

- Cooldown: 8s
- Skill Range: 1 Tiles

Nara kicks a nearby enemy, dealing 130% (ATK-based) + 15% (SP-based) damage, knocking them into the air and down for 2s. She then follows up with 3 rapid hits, each dealing 80% (ATK-based) + 8% (SP-based) damage.

- Level 2 — Unlocks at Level 91: Increases kicking damage to 140% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 151: Increases kicking damage to 150% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 211: Increases kicking damage to 160% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Nara increases her ATK by 10% during battle. After an Assist or Defeat, her ATK increases by an extra 15%.

- Level 2: Nara increases her ATK by 12% during battle. After an Assist or Defeat, her ATK increases by an extra 17%.
- Level 3: Nara increases her ATK by 14% during battle. After an Assist or Defeat, her ATK increases by an extra 20%.

### Ex. Skill

**Eerie Execution**
*Unlocks at Mythic+*

- Skill Range: 3 Tiles

After defeating an enemy hero with Crimson Vengeance, Nara releases a 2-tile shockwave, dealing damage equal to 8% of the defeated target's max HP to all enemies within the area. This shockwave also heals all allies within the area by 8% of the defeated target's max HP. The damage dealth and healing from this skill cannot exceed 600% of Nara's ATK.

- Level 2 — Unlocks at EX. +5: Increases damage to 10% of the defeated target's max HP, and healing to 10% of the defeated target's max HP.
- Level 3 — Unlocks at EX. +10: When Nara's Energy is full, she casts Phantom Chains on an enemy outside of her normal attack range with an HP ratio below 40%.
- Level 4 — Unlocks at EX. +15: Increases damage to 15% of the defeated target's max HP, and healing to 15% of the defeated target's max HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After defating an enemy with Crimson Vengeance, Nara instantly recovers 250 Energy.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): When casting Phantom Chains, becomes Unaffected for 3s and permanently reduces the target's Vitality by 30. Also inflicts max HP reduction equal to 20% of the target's max HP. The max HP reduction cannot exceed 250% of the Nara's ATK and lasts until the end of battle.

## Natsu - Fire Dragon Slayer Mage

*Dimensional · Warrior · Magic*

A Dragon Slayer Mage who wields Fire Dragon Slayer Magic.

### Ultimate

**Lightning Fire Dragon's Roar/Fire Dragon King's Roar**
*Unlocks at Level 1*

- Skill Range: 11 tiles
- Initial Energy: 500

During battle preparation, choose between Lightning Fire Dragon mode and Fire Dragon King Mode for Natsu. Lightning Fire Dragon King Mode focuses on debuffing enemies, while Fire Dragon King Mode delivers higher damage. In Lighting Fire Dragon Mode, Natsu deals 1400% (ATK-based) + 160% (SP-based) damage to all enemies within a 3-tile frontal arc and stuns them for 3s. In Fire Dragon King Mode, Natsu deals 2400% (ATK-based) + 280% (SP-based) damage to all enemies within a 3-tile frontal arc.

- Level 2 — Unlocks at Level 51: In Lightning Fire Dragon Mode, Natsu deals 1450% (ATK-based) + 160% (SP-based) damage. In Fire Dragon King Mode, Natsu deals 2600% (ATK-based) + 280% (SP-based) damage.
- Level 3 — Unlocks at Level 111: In Lightning Fire Dragon Mode, Natsu deals 1500% (ATK-based) + 160% (SP-based) damage. In Fire Dragon King Mode, Natsu deals 2600% (ATK-based) + 280% (SP-based) damage.
- Level 4 — Unlocks at Level 171: In Lightning Fire Dragon Mode, Natsu deals 1550% (ATK-based) + 160% (SP-based) damage. In Fire Dragon King Mode, Natsu deals 2700% (ATK-based) + 280% (SP-based) damage.
- Level 5 — Unlocks at Level 231: In Lightning Fire Dragon Mode, Natsu deals 1600% (ATK-based) + 160% (SP-based) damage. In Fire Dragon King Mode, Natsu deals 2800% (ATK-based) + 280% (SP-based) damage.

### Skill1

**Lightning Fire Dragon's Iron Fist/Fire Dragon King's Iron Fist**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 3s
- Skill Range: Global

In Lightning Fire Dragon Mode, deals 500% (ATK-based) + 56% (SP-based) damage to the enemy who has deal the most cumulative damage, while reducing their Haste by 80. The Haste reduction effect diminishes over 5s until it expires. In Fire Dragon King Mode, Natsu strikes an adjacent enemy, dealing damage equal to 44% + 5% (SP-based) of the target's max HP and knocking them down for 0.5s. This damage cannot exceed 1000% (ATK-based) + 100% (SP-based) of Natsu's ATK.

- Level 2 — Unlocks at Level 71: In Lightning Fire Dragon Mode, Natsu deals 520% (ATK-based) + 56% (SP-based) damage. In Fire Dragon King Mode, he strikes an adjacent enemy, dealing damage equal to 46% + 5% (SP-based) of the target's max HP.
- Level 3 — Unlocks at Level 131: In Lightning Fire Dragon Mode, Natsu deals 540% (ATK-based) + 56% (SP-based) damage. In Fire Dragon King Mode, he strikes an adjacent enemy, dealing damage equal to 48% + 5% (SP-based) of the target's max HP.
- Level 4 — Unlocks at Level 191: In Lightning Fire Dragon Mode, Natsu deals 560% (ATK-based) + 56% (SP-based) damage. In Fire Dragon King Mode, he strikes an adjacent enemy, dealing damage equal to 50% + 5% (SP-based) of the target's max HP.

### Skill2

**Fiery Ties**
*Unlocks at Level 31*

- Skill Range: 3 tiles

This skill triggers only once per battle after the first defeat of an ally. Fueled by rage, Natsu increases his ATK and DEF by 27% + 3% (SP-based) of the defeated ally's corresponding stats. Additionally, if the allied Lucy is defeated, Natsu increases his Crit by 5 and Crit DMG Boost by 5.

- Level 2 — Unlocks at Level 91: Natsu's ATK, Phys DEF, and Magic DEF increase by 28% + 3% (SP-based) of the defeated ally's corresponding stats.
- Level 3 — Unlocks at Level 151: Natsu's ATK, Phys DEF, and Magic DEF increase by 29% + 3% (SP-based) of the defeated ally's corresponding stats.
- Level 4 — Unlocks at Level 211: Natsu's ATK, Phys DEF, and Magic DEF increase by 30% + 3% (SP-based) of the defeated ally's corresponding stats.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

In Lightning Fire Dragon Mode, Natsu increases his Haste by 9. In Fire Dragon King Mode, he increases his ATK by 12%.

- Level 2: In Lightning Fire Dragon Mode, Natsu increases his Haste by 12. In Fire Dragon King Mode, he increases his ATK by 16%.
- Level 3: In Lightning Fire Dragon Mode, Natsu increases his Haste by 15. In Fire Dragon King Mode, he increases his ATK by 20%.

### Ex. Skill

**"Salamander" Natsu**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

When Natsu deals damage, he reduces the target's max HP by 40% of the actual damage dealt. This effect does not apply to bosses and the max HP reduction per enemy cannot exceed 800% of Natsu's ATK.

- Level 2 — Unlocks at EX. +5: Natsu reduces the target's max HP by 45% of the actual damage dealt.
- Level 3 — Unlocks at EX. +10: While enemies are under any debuff inflicted by Natsu, their max HP drops by 20% of Natsu's ATK every 0.5s.
- Level 4 — Unlocks at EX. +15: Natsu reduces the target's max HP by 50% of the actual damage dealt.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Natsu causes an enemy to lose HP through any means other than his normal attacks, he burns the enemy for 5s, dealing 80% (ATK-based) damage every 0.5s.

## Nazrik - Soulstalker

*Mauler · Marksman · Physical*

A Marksman blessed by the Herdmaster, skilled at taking down enemies with deadly spear strikes.

### Ultimate

**Rend Rupture**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

4s into battle, Nazrik marks the enemy who has taken the most damage as his Prey and prioritizes them as the target for all his skills. When casting this skill, Nazrik silently prays before hurling a spear with a guaranteed critical hit, dealing 600% (ATK-based) + 70% (SP-based) true damage to an enemy. After a short delay, he triggers all Rend stacks on that enemy, dealing 35% (ATK-based) + 3.5% (SP-based) extra damage per stack.

- Level 2 — Unlocks at Level 51: Increases the damage of this skill's spear hurl to 630% (ATK-based) + 70% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage of this skill's spear hurl to 660% (ATK-based) + 70% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage of this skill's spear hurl to 690% (ATK-based) + 70% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage of this skill's spear hurl to 720% (ATK-based) + 70% (SP-based).

### Skill1

**Savage Wound**
*Unlocks at Level 11*

- Skill Range: 10 tiles

Whenever Nazrik lands a critical hit on an enemy with a spear throw from his normal attacks or skills, he deals extra damage equal to 6.5% + 0.8% (SP-based) of the enemy's initial max HP. The extra damage cannot exceed 180% (ATK-based) + 20% (SP-based). Each hit also reduces the enemy's max HP by the same amount, up to 40%. Against bosses, the max HP reduction does not apply; instead, the extra damage is converted into true damage. Additionally, each hit inflicts 5 stacks of Rend on the enemy, up to 30 stacks. This effect cannot be dispelled. When an enemy affected by Rend casts their Ultimate, they take 35% (ATK-based) + 3.5% (SP-based) damage for each Rend stack they currently have.

- Level 2 — Unlocks at Level 71: Increases the extra damage dealt to 7% + 0.8% (SP-based) of the enemy's max HP.
- Level 3 — Unlocks at Level 131: Increases the extra damage dealt to 7.5% + 0.8% (SP-based) of the enemy's max HP.
- Level 4 — Unlocks at Level 191: Increases the extra damage dealt to 8% + 0.8% (SP-based) of the enemy's max HP.

### Skill2

**Staggering Strike**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 8s
- Skill Range: 10 tiles

Nazrik hurls a spear at the enemy with the highest total healing done, dealing 300% (ATK-based) + 40% (SP-based) damage, stunning them for 3s, and reducing their healing by 90 for 15s.

- Level 2 — Unlocks at Level 91: Increases damage to 330% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 390% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Nazrik increases his Crit by 24 during battle. After inflicting a total of 15 Rend stacks on enemies, he gains an extra 12 Crit.

- Level 2: Nazrik increases his Crit by 30 during battle. After inflicting a total of 15 Rend stacks on enemies, he gains an extra 15 Crit.
- Level 3: Nazrik increases his Crit by 36 during battle. After inflicting a total of 15 Rend stacks on enemies, he gains an extra 18 Crit.

### Ex. Skill

**Pack Tactics**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Nazrik reduces his Prey's Crit Resist by 16. When allied units land a critical hit on his Prey, they inflict 1 stack of Rend. Each ally can apply only 1 Rend stack per second this way.

- Level 2 — Unlocks at EX. +5: Reduces the Prey's Crit Resist by 24.
- Level 3 — Unlocks at EX. +10: When the Prey has at least 15 Rend stacks, reduces their vitality by 50, and increases their damage taken by 12%.
- Level 4 — Unlocks at EX. +15: Reduces the Prey's Crit Resist by 32.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Each time Nazrik lands a critical hit on an enemy, the Crit DMG Boost of that hit increases by 0.8 for every 1% of Nazrik's crit rate.

## Nerion - Bereaved Tide

*Graveborn · Marksman · Magic*

A Marksman who commands the power of the ocean. Once his enemies start to drown in his tides, they are as good as dead.

### Ultimate

**Drowning Doom**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 400

Passive. When an enemy has been under control effects for 6s, they take 350% (ATK-based) + 35% (SP-based) damage and are afflicted with drowning. Nerion deals 30% (ATK-based) more damage to drowning enemies. And both effects last until the end of the battle. This passive effect takes only 4s to trigger on enemies that deal magic damage. Active. Nerion empowers himself with the force of the tide for 12s. While this effect lasts, his ATK and ATK SPD are increased by 22% and 60+ 8 (SP-based) respectively, and his normal attacks gain the Deluge effect: when a normal attack hits, it bounces between drowning enemies, dealing 220% (ATK-based) + 30% (SP-based) extra damage. Each unit can be hit by the bounce up to 1 time.

- Level 2 — Unlocks at Level 51: While empowered by the force of the tide, Nerion's ATK increases to 24%, and the extra damage dealt by Deluge increases to 240% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: While empowered by the force of the tide, Nerion's ATK increases to 26%, and the extra damage dealt by Deluge increases to 260% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: While empowered by the force of the tide, Nerion's ATK increases to 28%, and the extra damage dealt by Deluge increases to 280% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: While empowered by the force of the tide, Nerion's ATK increases to 30%, and the extra damage dealt by Deluge increases to 300% (ATK-based) + 30% (SP-based).

### Skill1

**Tidal Rebuke**
*Unlocks at Level 11*

- Skill Range: 7 tiles

After every 3 normal attacks, Nerion's next normal attack becomes enhanced. Upon hitting a target, the enhanced normal attack knocks the target back 1 tile, deals 270% (ATK-based) + 30% (SP-based) damage, and stuns them for 2s.

- Level 2 — Unlocks at Level 71: Increases damage to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 330% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 360% (ATK-based) + 30% (SP-based).

### Skill2

**Riptide Wrath**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 1s
- Skill Range: 10 tiles

Nerion throws his spear at the area with the most enemies. Upon hitting the target tile, the spear deals 140% (ATK-based) + 20% (SP-based) damage to all enemies within 1 tile. 2s later, a raging current erupts, knocking all enemies within the same area into the air and dealing 210% (ATK-based) + 30% (SP-based) damage.

- Level 2 — Unlocks at Level 91: Increases the spear's damage dealt upon hitting the target tile to 160% (ATK-based) + 20% (SP-based); increases the damage dealt by the following current attack to 240% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the spear's damage dealt upon hitting the target tile to 180% (ATK-based) + 20% (SP-based); increases the damage dealt by the following current attack to 270% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the spear's damage dealt upon hitting the target tile to 200% (ATK-based) + 20% (SP-based); increases the damage dealt by the following current attack to 300% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Abyssal Embrace**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

When a battle starts, Nerion applies the drowning effect to the rearmost enemy. Drowning enemies have their ATK and Haste reduced by 20% and 40 respectively, and take 50% (ATK-based) damage every time they have been under control effects for 0.5s.

- Level 2 — Unlocks at EX. +5: Drowning enemies take 60% (ATK-based) damage every 0.5s while they are under control effects.
- Level 3 — Unlocks at EX. +10: Whenever Nerion applies the drowning effect, he immediately gains a permanent Tidal Shield equal to 600% (ATK-based). The shield takes 60% less damage from magic attacks.
- Level 4 — Unlocks at EX. +15: Drowning enemies take 70% (ATK-based) damage every 0.5s while they are under control effects.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When all non-summoned enemies on the battlefield are under the drowning effect, or if a total of 4 non-summoned enemies have been affected by it, Nerion immediately gains 1000 Energy and becomes permanently empowered by the force of the tide. While permanently empowered, Nerion gains 30 extra Penetration if he has more than 800 Energy.

## Niru - Soul Collector

*Graveborn · Support · Magic*

A Support who is well-versed in enchantments that can ensure allies remain helpful in the field in spirit form.

### Ultimate

**Soul Shepherd**
*Unlocks at Level 1*

- Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Niru prioritizes the weakest ally and cast a spell to protect them for a fatal blow, turning them into a Spirit and restoring their HP to 45% of max HP. The Spirit can only deal 45% + 5% (SP-based) of its original damage while losing an increasing amount of HP every second. Once its HP runs out, the Spirit will be defeated.

- Level 2: Unlocks at level 51: For every (up to 5) non-summoned enemy defeated, the blessed ally restores an extra 10% of max HP when entering the Spirit form.
- Level 3: Unlocks at level 111: For every non-summoned enemy defeated, they ally in Spirit form restores 10% of max HP (up to 5 times for each character).
- Level 4: Unlocks at level 171: Ally in Spirit form deals 55% + 5% (SP-based) of the original damage.
- Level 5: Unlocks at level 231: Ally in Spirit form deals 65% + 5% (SP-based) of the original damage.

### Skill1

**Soul Reaping**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 6s
- Skill Range: Global

Niru attacks the weakest enemy, dealing 120% (ATK-based) + 20% (SP-based) damage plus damage equal to 0.3 times the target's lost HP. The additional damage cannot exceed 450% (ATK-based).

- Level 2 — Unlocks at Level 71: Increases additional damage to 0.35 times of the target's lost HP, up to 525% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases additional damage to 0.4 times of the target's lost HP, up to 600% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases additional damage to 0.45 times of the target's lost HP, up to 600% (ATK-based).

### Skill2

**Spirit Devour**
*Unlocks at Level 31*

- Cooldown: 8s
- Initial Cooldown: 3s
- Skill Range: Global

Niru drains the life force of all enemies, dealin 150% (ATK-based) + 15% (SP-based) damage to each enemy, plus 3% of the target's max HP, up to 70% (ATK-based). He then restores an equal amount of HP to the weakest ally.

- Level 2 — Unlocks at Level 91: The damage dealt to each enemy is increased to 160% (ATK-based) + 15% (SP-based), plus 3,5% of the target's max HP, up to 80% (ATK-based).
- Level 3 — Unlocks at Level 151: The damage dealt to each enemy is increased to 170% (ATK-based) + 15% (SP-based), plus 3% of the target's max HP, up to 90% (ATK-based).
- Level 4 — Unlocks at Level 211: The damage dealt to each enemy is increased to 180% (ATK-based) + 15% (SP-based), plus 5% of the target's max HP, up to 100% (ATK-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Increases HP by 17% during battle.

- Level 2: Increases HP by 23% during battle.
- Level 3: Increases HP by 29% during battle.

### Ex. Skill

**Ethereal Form**
*Unlocks at Mythic+*

- Skill Range: 3 Tiles

Niru casts Ultimate on the nearest ally without consuming Energy when a battle starts, prioritizing the ally behind himself.

- Level 2 — Unlocks at EX. +5: The spirit will not lose HP over time until all allies enter Spirit form for 8s.
- Level 3 — Unlocks at EX. +10: Until all allies enter Spirit form for 10s.
- Level 4 — Unlocks at EX. +15: Until all allies enter Spirit form for 12s.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Niru's Soul Reaping prevents the enemy from recovering HP for 8s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Replaces normal attacks with Spirit Devour, which deals only 75% of the skill's original damage. When Spirit Devour heals Shemira or Daimon, it also increases their Phys DEF and Magic DEF by 60% for 8s.

## Odie - Desert Defender

*Mauler · Marksman · Magic*

A Marksman who is skilled at war of attrition and dealing continuous damage.

### Ultimate

**Corrosive Dart**
*Unlocks at Level 1*

- Cooldown: 2s
- Initial Cooldown: 1s
- Skill Range: 5 tiles
- Initial Energy: 0

Odie fires a Corrosive Dart, dealing 150% (ATK-based) + 20% (SP-based) damage and Dart Poison to an enemy. The poisoned target will receive 30% (ATK-based) damage every second until defeated. Dart Poison cannot be dispelled.

- Level 2 — Unlocks at Level 51: Gains 600 Energy when a poisoned enemy is defeated, but only 200 Energy if the enemy is a summoned unit.
- Level 3 — Unlocks at Level 111: Increases damage to 200% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage to 225% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage to 250% (ATK-based) + 20% (SP-based).

### Skill1

**Triple Tap**
*Unlocks at Level 11*

- Cooldown: 10s
- Skill Range: 5 tiles

Odie deals 60% (ATK-based) + 5% (SP-based) damage to an enemy 3 times. The attacks from this skill are considered normal attacks.

- Level 2 — Unlocks at Level 71: Increases damage to 62% (ATK-based) + 5% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 65% (ATK-based) + 5% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 70% (ATK-based) + 5% (SP-based).

### Skill2

**Venom Surge**
*Unlocks at Level 31*

- Skill Range: Global

Odie prioritizes launching normal attacks at the nearest poisoned target. When the normal attacks hit a poisoned target, the base damage of the target's Dart Poison is permanently increased by 25% (ATK-based), up to 20 + 2 (SP-based) stacks.

- Level 2 — Unlocks at Level 91: Increases the range of normal attacks and Ultimate to 7 tiles.
- Level 3 — Unlocks at Level 151: Increases Dart Poison's base damage to 27%
- Level 4 — Unlocks at Level 211: Increases Dart Poison's base damage to 29%

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Heart Crusher**
*Unlocks at Mythic+*

- Skill Range: Global

Odie immediately defeats poisoned enemies when their HP drops below a threshold equal to 5.2 times the base damage dealt by Dart Poison per second. Each time a poisoned enemy is defeated, the threshold is increased by 0.5 times the base damage dealt by Dart Poison per second, up to 2 times.

- Level 2 — Unlocks at EX. +5: Increases the threshold to 5.7 times the base damage dealt by Dart Poison per second.
- Level 3 — Unlocks at EX. +10: Gains 600 Initial Energy.
- Level 4 — Unlocks at EX. +15: Increases the threshold to 6.2 times the base damage dealt by Dart Poison per second.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Odie increases Triple Tap's damage against poisoned target by 1.5 times the Dart Poison damage per second.

## Orion - Golden Prince

*Lightbearer · Warrior · Magic*

The Prince of the Lightbearer Empire who fights with masterful swordplay and enchantments.

### Ultimate

**Fatal Waltz**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Orion summons a magical rapier at a designated location. For the next 1.5s, it rapidly slashes all enemies within 1 tile, dealing 60% (ATK-based) + 10% (SP-based) damage 8 times. After that, the rapier erupts in a burst of magic, dealing 420% (ATK-based) + 40% (SP-based) damage once more and stunning enemies within range for 3 + 0.3 (SP-based)s.

- Level 2 — Unlocks at Level 51: Increases rapier slash damage to 70% (ATK-based) + 10% (SP-based), and the final magic burst damage to 460% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases rapier slash damage to 80% (ATK-based) + 10% (SP-based), and the final magic burst damage to 500% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases rapier slash damage to 90% (ATK-based) + 10% (SP-based), and the final magic burst damage to 540% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases rapier slash damage to 100% (ATK-based) + 10% (SP-based), and the final magic burst damage to 600% (ATK-based)+ 40% (SP-based).

### Skill1

**Fervent Flurry**
*Unlocks at Level 11*

- Skill Range: Global

Passive. When a battle starts, Orion enchants his rapier for 15 + 2 (SP-based)s. While the enchantment is active, he gains Energy 25% faster, and each instance of damage from his skills or normal attacks applies a stacking Sear effect to enemies for 3s. Each stack of Sear deals damage every second equal to 20% + 2% (SP-based) of the base damage from the instance that applied it. Active. Orion thrusts at the target 4 times in quick succession, dealing 90% (ATK-based) + 10% (SP-based) damage with each thrust.

- Level 2 — Unlocks at Level 71: Increases thrust damage to 100% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases thrust damage to 110% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases thrust damage to 120% (ATK-based) + 10% (SP-based).

### Skill2

**Velvet Glove**
*Unlocks at Level 31*

- Cooldown: 8s
- Initial Cooldown: 2s
- Skill Range: 10 tiles

Passive. Whenever an ally grants Orion a temporary stat buff, the enchantment on his rapier is extended by 10s, and that ally becomes his Supporter. Active. Orion unleashes a magical slash in a 1-tile frontal arc, dealing 340% (ATK-based) + 40% (SP-based) damage and gaining a shield equal to 200% of the damage dealt for 6s. All his Supporters gain 60% of the shield Orion gains.

- Level 2 — Unlocks at Level 91: Increases magical slash damage to 360% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases magical slash damage to 380% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases magical slash damage to 400% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Orion increases his ATK by 9% during battle. If he has Supporters on the battlefield, his ATK increases by an extra 6%.

- Level 2: Orion increases his ATK by 12% during battle. If he has Supporters on the battlefield, his ATK increases by an extra 8%.
- Level 3: Orion increases his ATK by 15% during battle. If he has Supporters on the battlefield. his ATK increases by an extra 10%.

### Ex. Skill

**Royal Prerogative**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Every time Orion gains a Supporter, he receives 1 stack of Authority, up to 3 stacks. Each stack of Authority increases Orion's damage dealt by 14%, reduces his damage taken by 18%, and extends the duration of Sear effects he inflicts by 1s.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt bonus Orion gains from each Authority stack to 16%.
- Level 3 — Unlocks at EX. +10: At 3 Authority stacks, Orion unleashes his full power, permanently activating his rapier enchantment. In addition, his Sear effect is upgraded for the rest of the battle: enemies afflicted for 3s are silenced and have their Vitality reduced by 60 until Sear expires.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt bonus Orion gains from each Authority stack to 18%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After gaining a total of 3 Authority stacks, Orion becomes unaffected for the rest of the battle, and the Sear effect he inflicts deals extra true damage equal to 50% of the damage dealt.

## Pandora - Hope Unleashed

*Dimensional · Support · Magic*

A Support wielding a mysterious box that lets her bring havoc and chaos to the battlefield.

### Ultimate

**Panic Projection**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Pandora's box holds both calamity and hope. Passive. Pandora herself is protected by hope and is not affected by this skill. Active. Pandora opens the box to unleash calamity, causing all units on the battlefield to flee in fright toward their own side for 5s and lose 50% (ATK-based) + 5% (SP-based) HP per 0.5s in the process. When the fright effect wears off, their ATK is reduced by 10% for 8s. This attack reduction effect can stack up to 3 times.

- Level 2 — Unlocks at Level 51: Increases enemy's HP loss to 55% (ATK-based) + 5% (SP-based) every 0.5s.
- Level 3 — Unlocks at Level 111: Increases enemy's HP loss to 60% (ATK-based) + 5% (SP-based) every 0.5s.
- Level 4 — Unlocks at Level 171: Increases enemy's HP loss to 65% (ATK-based) + 5% (SP-based) every 0.5s.
- Level 5 — Unlocks at Level 231: Increases enemy's HP loss to 70% (ATK-based) + 5% (SP-based) every 0.5s.

### Skill1

**Boxed Blessing**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Pandora pulls the rearmost ally into her box, making them invincible but unable to cast skills. After 4s, the ally is released from the box. If Pandora is alive when that happens, the ally gains 1000 Energy, as well as 35% + 5% (SP-based) ATK for the next 10s.

- Level 2 — Unlocks at Level 71: When released from the box, the ally gains 40% + 5% (SP-based) ATK.
- Level 3 — Unlocks at Level 131: When released from the box, the ally gains 45% + 5% (SP-based) ATK.
- Level 4 — Unlocks at Level 191: When released from the box, the ally gains 50% + 5% (SP-based) ATK.

### Skill2

**Tainted Tribute**
*Unlocks at Level 31*

- Cooldown: 5s
- Initial Cooldown: 6s
- Skill Range: Global

Passive. Each time Pandora casts her skills, she restores 290% (ATK-based) + 25% (SP-based) HP and 90 + 10 (SP-based) Energy to the ally she released from her box. At the same time, the box applies Corruption, a permanent debuff that increases damage taken by 10%, to both Pandora and one random enemy not yet affected by Corruption. Pandora's Corruption can stack up to 4 times, while the enemy's Corruption does not stack. Active. Pandora inflicts a random number of unique debuffs on an enemy over the next 10s, prioritizing enemies not already affected by this skill. The number of unique debuffs is equal to Pandora's current Corruption stacks. These debuffs may include: reducing Haste by 45, reducing Energy recovery by 45%, reducing Vitality by 45, or causing the affected unit's normal attacks to have a 45% chance to miss. These effects do not stack.

- Level 2 — Unlocks at Level 91: Increases HP and Energy restored to the ally to 300% (ATK-based) + 25% (SP-based) and 100 + 10 (SP-based), respectively.
- Level 3 — Unlocks at Level 151: Increases HP and Energy restored to the ally to 310% (ATK-based) + 25% (SP-based) and 110 + 10 (SP-based), respectively.
- Level 4 — Unlocks at Level 211: Increases HP and Energy restored to the ally to 320% (ATK-based) + 25% (SP-based) and 120 + 10 (SP-based), respectively.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

During battle, Pandora's max HP increases by 12%, and by an additional 6% after being corrupted by her box.

- Level 2: During battle, Pandora's max HP increases by 18%, and by an additional 9% after being corrupted by her box.
- Level 3: During battle, Pandora's max HP increases by 24%, and by an additional 12% after being corrupted by her box.

### Ex. Skill

**Eternal Legacy**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

After Pandora is defeated, the box stays on the battlefield. It's indestructible, unaffected, and won't be prioritized as a target. It has an Energy cap of 1,000 ad recovers 45 Energy per second. At full Energy the box unleashes Panic Projection again, but without the HP loss effect. Every 5s, it also casts Tainted Tribute on a random enemy but inflicts only one random debuff.

- Level 2 — Unlocks at EX. +5: Increases the box's Energy recovery to 55 per second.
- Level 3 — Unlocks at EX. +10: Panic Projection's ATK reduction effect on enemies becomes permanent.
- Level 4 — Unlocks at EX. +15: Increases the box's Energy recovery to 65 per second.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

The ally pulled into Pandora's box is permanently protected by hope, making them immune to Panic Projection. This effect remains even after Pandora is defeated.

## Pang - Bamboo Guardian

*Wilder · Warrior · Physical*

A serene Warrior who empowers allies when their Energy is high. He always says his true strength isn't in his weapon, but in his mind.

### Ultimate

**Sky Splitter**
*Unlocks at Level 1*

- Cooldown: 2s
- Skill Range: 1 tile
- Initial Energy: 500

Pang enters a meditative state, focusing his chi before unleashing a powerful burst at the end of the meditation. The burst deals 350% (ATK-based) + 50% (SP-based) damage to enemies within 2 tiles. He then enters the Unyielding Force stance, which drains 150 Energy per second while active. Pang remains unaffected while casting this skill. In Unyielding Force stance, Pang increases his Haste by 60 and ATK by 17%, and unlocks Skybreach Strikes. Skybreach Strikes: Pang charges his strength, strikes an enemy 7 times with alternating palm attacks. Each strike deals 70% (ATK-based) damage. The final strike deals 150% (ATK-based) damage and stuns the enemy for 1.5s. When hitting a non-boss enemy, the final strike also prevent Energy recovery for 5s.

- Level 2 — Unlocks at Level 51: Increases the chi burst damage to 380% (ATK-based) + 50% (SP-based), and the ATK bonus granted by Unyielding Force to 19%.
- Level 3 — Unlocks at Level 111: Increases the chi burst damage to 410% (ATK-based) + 50% (SP-based), and the ATK bonus granted by Unyielding Force to 21%.
- Level 4 — Unlocks at Level 171: Increases the chi burst damage to 440% (ATK-based) + 50% (SP-based), and the ATK bonus granted by Unyielding Force to 23%.
- Level 5 — Unlocks at Level 231: Increases the chi burst damage to 470% (ATK-based) + 50% (SP-based), and the ATK bonus granted by Unyielding Force to 25%.

### Skill1

**Radiant Fist**
*Unlocks at Level 11*

- Cooldown: 7s
- Skill Range: 1 tile

Pang strikes an enemy on the head, dealing 300% (ATK-based) + 40% (SP-based) damage. If he is in Unyielding Force stance, this strike deals an extra 12% of the enemy's current HP. The extra damage cannot exceed 240% (ATK-based).

- Level 2 — Unlocks at Level 71: Increase the damage dealt to 320% (ATK-based) + 40% (SP-based), and the extra damage dealt in Unyielding Force stance to 13% of the enemy's current HP. The extra damage cannot exceed 260% (ATK-based).
- Level 3 — Unlocks at Level 131: Increase the damage dealt to 340% (ATK-based) + 40% (SP-based), and the extra damage dealt in Unyielding Force stance to 14% of the enemy's current HP. The extra damage cannot exceed 280% (ATK-based).
- Level 4 — Unlocks at Level 191: Increase the damage dealt to 360% (ATK-based) + 40% (SP-based), and the extra damage dealt in Unyielding Force stance to 15% of the enemy's current HP. The extra damage cannot exceed 300% (ATK-based).

### Skill2

**Zen Ward**
*Unlocks at Level 31*

- Cooldown: 15s
- Skill Range: 1 tile

Active. Pang channels his chi, gaining a 340% (ATK-based) + 40% (SP-based) Chi Barrier for 9s. While the barrier is active, Pang remains unaffected. when the barrier expires, breaks, or is reapplied, it transforms into razor leaves that deal 210% (ATK-based) + 30% (SP-based) damage to Pang's current target. Pang is also unaffected while channeling his chi.

- Level 2 — Unlocks at Level 91: Increases the Chi Barrier's shield value to 380% (ATK-based) + 40% (SP-based) and the razor leaves damage to 230% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the Chi Barrier's shield value to 420% (ATK-based) + 40% (SP-based) and the razor leaves damage to 250% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the Chi Barrier's shield value to 460% (ATK-based) + 40% (SP-based) and the razor leaves damage to 270% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Pang increases his ATK by 9% during the battle. He further increases his ATK by an extra 6% while in Unyielding Force stance.

- Level 2: Pang increases his ATK by 12% during the battle. He further increases his ATK by an extra 8% while in Unyielding Force stance.
- Level 3: Pang increases his ATK by 15% during the battle. He further increases his ATK by an extra 10% while in Unyielding Force stance.

### Ex. Skill

**Spirit Sync**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Pang increases the ATK of any unit shielded by his Chi Barrier by 15%.

- Level 2 — Unlocks at EX. +5: Pang increases the ATK of any unit shielded by his Chi Barrier by 17%.
- Level 3 — Unlocks at EX. +10: When an allied hero (other than Pang) reaches 850 Energy or higher, Pang grants them a Chi Barrier. He can only shield the same ally once every 15s.
- Level 4 — Unlocks at EX. +15: Pang increases the ATK of any unit shielded by his Chi Barrier by 19%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Pang immediately gains a Chi Barrier upon entering the Unyielding Force stance. While in this stance, he gains 30 DEF Penetration.

## Parisa - Ode to Flowers

*Wilder · Mage · Magic*

An elegant mage who enhances her own ATK SPD and that of her allies, she's especially powerful at taking down grouped enemies.

### Ultimate

**Floral Splendor**
*Unlocks at Level 1*

- Skill Range: 10 tiles
- Initial Energy: 0

Parisa marks a non-marked enemy with a flower until the battle ends, dealing 480% (ATK-based) damage to all floral-marked targets and other enemies within 1 tiles of them. If the skill hits the targets multiple times within 2s, the subsequent damage dealt by targets is reduced by 20%.

- Level 2 — Unlocks at Level 51: Increases damage to 490% (ATK-based).
- Level 3 — Unlocks at Level 111: Each defeated enemy who carries Floral Mark grants Parisa 60 + 20 (SP-based) Energy recovery per second in 5s.
- Level 4 — Unlocks at Level 171: Increases damage to 510% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases damage to 520% (ATK-based).

### Skill1

**Floral Inspiration**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 5 tiles

Parisa increases ATK SPD by 22 + 3 (SP-based) and normal attack damage by 22% for 10s for herself and 1 nearest ally.

- Level 2 — Unlocks at Level 71: Increases ATK SPD by 25 + 3 (SP-based), and the normal attack damage by 25%.
- Level 3 — Unlocks at Level 131: Increases ATK SPD by 28 + 3 (SP-based), and the normal attack damage by 28%.
- Level 4 — Unlocks at Level 191: Increases ATK SPD by 30 + 3 (SP-based), and the normal attack damage by 30%.

### Skill2

**Flower Power**
*Unlocks at Level 31*

- Skill Range: 5 tiles

After every 3 normal attacks, Parisa launches a bouquet of flowers that gradually expands towards her target, dealing 200% (ATK-based) + 20% (SP-based) damage to all enemies along the path. Each enemy hit by flowers restores herself an extra 70 Energy. Every bouquet of flowers can recover her Energy up to 3 times.

- Level 2 — Unlocks at Level 91: The flowers deal 205% (ATK-based) + 20% (SP-based) damage.
- Level 3 — Unlocks at Level 151: The flowers deal 210% (ATK-based) + 20% (SP-based) damage.
- Level 4 — Unlocks at Level 211: The flowers deal 215% (ATK-based) + 20% (SP-based) damage.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Falling Blossom**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Parisa marks the nearest enemy in a symmetrical position with a flower when a battle starts.

- Level 2 — Unlocks at EX. +5: Normal attacks hit 1 more target after inflicting 4 marks.
- Level 3 — Unlocks at EX. +10: Normal attacks hit 1 more target after inflicting 3 marks.
- Level 4 — Unlocks at EX. +15: Normal attacks hit 1 more target after inflicting 2 marks.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reduces the required normal attacks to trigger Flower Power by 1.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Floral Inspiration no longer has an initial cooldown. After this skill is cast for the first time, Floral Inspiration targets 1 extra allies, prioritizing those who have dealt the most normal attack damage.

## Perseus - Chosen Champion

*Lightbearer · Warrior · Physical*

A Warrior blessed by the God of Harvest, skilled with spear and shield.

### Ultimate

**Divine Rend**
*Unlocks at Level 1*

- Skill Range: 3 tiles
- Initial Energy: 0

Perseus chooses a direction and marches 3 tiles forward with dazzling spearwork. Along the way, he deals 85% (ATK-based) + 10% (SP-based) damage to adjacent enemies 11 times and continuously knocks them back in the direction of his march. At the end of the march, Perseus performs a mighty shield bash, dealing 280% (ATK-based) + 30% (SP-based) damage to all enemies within 1 tiles and stunning them for 2s. Perseus stays unaffected while casting this skill.

- Level 2 — Unlocks at Level 51: Increases Perseus' damage during his march to 90% (ATK-based) + 10% (SP-based) and his shield bash damage to 290% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases Perseus' damage during his march to 95% (ATK-based) + 10% (SP-based) and his shield bash damage to 300% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases Perseus' damage during his march to 100% (ATK-based) + 10% (SP-based) and his shield bash damage to 310% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases Perseus' damage during his march to 105% (ATK-based) + 10% (SP-based) and his shield bash damage to 320% (ATK-based) + 30% (SP-based).

### Skill1

**Spear-Shield Combo**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 1 tile

Perseus swings both his spear and shield in a circle to strike nearby enemies. With his spear, he deals 200% (ATK-based) + 20% (SP-based) damage to adjacent enemies. With his shield, he deals 140% (ATK-based) + 10% (SP-based) damage to adjacent enemies while gaining a shield value equal to 360% (ATK-based) of his ATK plus 80% of the damage dealt for 6s. While the shield lasts, his ATK SPD increases by 35.

- Level 2 — Unlocks at Level 71: Increases spear swing damage to 210% (ATK-based) + 20% (SP-based) and shield swing damage to 150% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases spear swing damage to 220% (ATK-based) + 20% (SP-based) and shield swing damage to 160% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases spear swing damage to 230% (ATK-based) + 20% (SP-based) and shield swing damage to 170% (ATK-based) + 10% (SP-based).

### Skill2

**Fertile Ground**
*Unlocks at Level 31*

- Skill Range: 1 tile

Before Perseus takes heavy damage, the ground within 1 tile around him turns fertile. Allies standing on this fertile ground have their ATK increased by 14.5% + 1.5% (SP-based) and Phys & Magic DEF increased by 19% + 2.5% (SP-based). When Perseus' HP drops below 40% of his initial HP for the first time, he draws power from the fertile ground, increasing his max HP permanently by 60% + 6% (SP-based) and healing for the same amount. Once this power is drawn the fertile ground withers away permanently.

- Level 2 — Unlocks at Level 91: Allies standing on the fertile ground now have their ATK increased by 15.5% + 1.5% (SP-based) and Phys & Magic DEF increased by 21% + 2.5% (SP-based).
- Level 3 — Unlocks at Level 151: Allies standing on the fertile ground now have their ATK increased by 16.5% + 1.5% (SP-based) and Phys & Magic DEF increased by 23% + 2.5% (SP-based).
- Level 4 — Unlocks at Level 211: Allies standing on the fertile ground now have their ATK increased by 17.5% + 1.5% (SP-based) and Phys & Magic DEF increased by 25% + 2.5% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases his ATK by 9% in battle. Further increases his ATK by 6% when he has temporary stat buffs from allies.

- Level 2: Increases his ATK by 12% in battle. Further increases his ATK by 8% when he has temporary stat buffs from allies.
- Level 3: Increases his ATK by 15% in battle. Further increases his ATK by 10% when he has temporary stat buffs from allies.

### Ex. Skill

**Divine Grace**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Perseus is blessed by Bountiful Grace. When he gains a temporary stat buffs, its effect is increased by 20%. Each temporary stat buff from a different ally also increases his damage dealt by 15% and reduces his damage taken by 15%. This effect stacks up 4 times.

- Level 2 — Unlocks at EX. +5: When Perseus gains a temporary stat buff, its effect is increased by 30%.
- Level 3 — Unlocks at EX. +10: When Perseus has 2 temporary stat buffs from different allies, the damage he deals is converted to true damage, and he comes unaffected. This effect lasts at least 6s each time it's triggered.
- Level 4 — Unlocks at EX. +15: When Perseus gains a temporary stat buff, its effect is increased by 40%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Expands the range of fertile ground by 1 tiles.

## Peggy - Empire's Jewel

*Lightbearer · Support · Physical*

The precious princess of the Lightbearer Empire, guarded by the royal guard as she heals her friends with her magic conch.

### Ultimate

**Princess Rally**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 600

Passive. When a battle starts, Peggy summons 2 royal guards to join the fray. The royal guards inherit 120% + 16% (SP-based) of Peggy's HP and 50% + 7% (SP-based) of her ATK. If Peggy is defeated, all royal guards immediately leave the battlefield. Active. Peggy blows her horn, instantly healing all remaining royal guards for an amount equal to their max HP. If there are fewer than 2 guards remaining, she summons a new royal guard to the battlefield. Peggy then orders these royal guards to protect all allies for 12s. During this time, 70% of the damage taken by all allies is shared evenly among the guards, while the guards' own HP loss is reduced by 75%.

- Level 2 — Unlocks at Level 51: The roval quards inherit 130% + 16% (SP-based) of Peggy's HP and 55% + 7% (SP-based) of her ATK.
- Level 3 — Unlocks at Level 111: The roval quards inherit 140% + 16% (SP-based) of Peggy's HP and 60% + 7% (SP-based) of her ATK.
- Level 4 — Unlocks at Level 171: The roval quards inherit 150% + 16% (SP-based) of Peggy's HP and 65% + 7% (SP-based) of her ATK.
- Level 5 — Unlocks at Level 231: The roval quards inherit 160% + 16% (SP-based) of Peggy's HP and 70% + 7% (SP-based) of her ATK.

### Skill1

**Royal Scroll**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 2s
- Skill Range: Global

Peggy opens a magic scroll, healing all remaining royal guards and 2 other weakest allies for Peggy's 150% (ATK-based) + 18% (SP-based) HP per second for 8s.

- Level 2 — Unlocks at Level 71: Increases the HP restored per second to 160% (ATK-based) + 18% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the HP restored per second to 170% (ATK-based) + 18% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the HP restored per second to 180% (ATK-based) + 18% (SP-based).

### Skill2

**Royal Barrage**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: Global

Peggy summons a royal marksman in the backline to assist in battle. The marksman inherits of Peggy's ATK and fires 3 volleys of armor-piercing arrows, dealing 200% (ATK-based) + 20% (SP-based) damage to 2 frontmost enemies. Enemies hit by the armor-piercing arrows take 22% + 3% (SP-based) more ranged damage for the next 5s. During this time, allied summons' ranged damage against the affected enemies is increased by an extra 14% + 2% (SP-based).

- Level 2 — Unlocks at Level 91: The extra ranged damage dealt to enemies hit by armor-piercing arrows is increased to 23% + 3% (SP-based). For allied summons, their additional ranged damage against these enemies is increased to 16% + 2% (SP-based).
- Level 3 — Unlocks at Level 151: The extra ranged damage dealt to enemies hit by armor-piercing arrows is increased to 24% + 3% (SP-based). For allied summons, their additional ranged damage against these enemies is increased to 18% + 2% (SP-based).
- Level 4 — Unlocks at Level 211: The extra ranged damage dealt to enemies hit by armor-piercing arrows is increased to 25% + 3% (SP-based). For allied summons, their additional ranged damage against these enemies is increased to 20% + 2% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 10. If 2 royal guards are on the battlefield, further increases Haste by 5.

- Level 2: Increases Haste by 12. If 2 royal guards are on the battlefield, further increases Haste by 8.
- Level 3: Increases Haste by 15. If 2 royal guards are on the battlefield, further increases Haste by 10.

### Ex. Skill

**Royal Protection**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

The royal guards can alternate between normal attacks and royal sword moves while Princess' Rally is active, dealing 200% (ATK-based) damage to all enemies within 1 tiles and gaining a permanent shield equal to 80% of the actual damage dealt.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by royal sword moves to 240% (ATK-based).
- Level 3 — Unlocks at EX. +10: The royal guards gain a 1-tile glory aura. All other allies within the aura deal 30% more melee damage; this melee damage bonus is increased by an extra 25% for allied summons.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt by royal sword moves to 280% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When 3 or more allied summons from different allies are alive at the same time, all allied summons gain ATK equal to 30% of Peggy's initial ATK, and Phys & Magic DEF equal to 40% of Peggy's initial Phys & Magic DEF.

## Phraesto - Misty Scorpion

*Hypogean · Tank · Magic*

A cunning Tank who is good at confusing enemies with powerful illusions.

### Ultimate

**Futile Echo**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Initial Cooldown: 1.25s
- Skill Range: 2 tiles
- Initial Energy: 0

Passive: Phraesto sacrifices 12% of his max HP, summoning an identical Illusion during the preparation stage. This Illusion inherits 100% of Phraesto stats and can cast all his skills. When both Phraesto and his Illusion are positioned in the same row, they each receive a 30% damage reduction effect, lasting until one of them is defeated. Active: Phraesto deals 200% (ATK-based) + 20% (SP-based) damage to enemies within 2 tiles, recovering himself 160% (ATK-based) + 15% (SP-based) HP for each enemy hit.

- Level 2: Unlocks at level 51: Increases the damage dealt to 240% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases the damage dealt to 280% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 171: Increases the damage dealt to 320% (ATK-based) + 20% (SP-based).
- Level 5: Unlocks at level 231: Increases the damage dealt to 360% (ATK-based) + 20% (SP-based).

### Skill1

**Crimson Contract**
*Unlocks at Level 11*

- Cooldown: 14s
- Initial Cooldown: 4s
- Skill Range: 1 tile

Phraesto and his Illusion each sign a permanent contract with different allied heroes placed 1 tile behind them when a battle starts, reducing the recipient's HP by 6%. Phraesto increases the recipient's Energy Recovery Speed by 14%, while the llusion increases the recipient's DMG Reduction by 14%. The terms of each contract remain undetected by enemies before the battle starts. Active: Phraesto launches 3 strikes against an enemy in front, dealing 100% (ATK-based) + 10% (SP-based) damage with the first 2 hits and 140% (ATK-based) + 20% (SP-based) damage with the 3rd hit.

- Level 2: Unlocks at level 71: Phraesto grants his recipient an extra 80 Energy. The Illusion grants the recipient a 180% (ATK-based) shield for 6s.
- Level 3: Unlocks at level 131: Increases the damage of the 3rd hit to 210% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 191: Increases the damage of the 3rd hit to 280% (ATK-based) + 20% (SP-based).

### Skill2

**Vicious Sting**
*Unlocks at Level 31*

- Cooldown: 11s
- Skill Range: 1 tile

Phrases to stings an enemy in front, dealing 50% (ATK-based) damage and inflicting them with Paralyzing Venom for 6s. Enemies afflicted with Paralyzing Venom have their Haste reduced by 30 and Vitality reduced by 45. They also lose 2% + 0.4% (SP-based) of their max HP per second, while restoring 3% of the caster's max HP per second. Enemy HP loss can't exceed 40% of Phraesto ATK per second.

- Level 2: Unlocks at level 91: Increases the enemy's lost HP per second to 2.5% + 0.4% (SP-based) of their max HP.
- Level 3: Unlocks at level 151: Increases the max HP ratio restored per second for Paralyzing Venom's caster to 4.5%.
- Level 4: Unlocks at level 211: Increases the enemy's lost HP per second to 3.3% + 0.4% (SP-based) of their max HP.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Phraesto increases the Phys & Magic DEF of both himself and his Illusion by 30%. Whenever one of them loses 10% of max HP, the other gains 15 Energy.

- Level 2: Phraesto increases the Phys & Magic DEF of both himself and his Illusion by 40%. Whenever one of them loses 10% of max HP, the other gains 20 Energy.
- Level 3: Phraesto increases the Phys & Magic DEF of both himself and his Illusion by 50%. Whenever one of them loses 10% of max HP, the other gains 25 Energy.

### Ex. Skill

**Foggy Whisper**
*Unlocks at Mythic+*

- Skill Range: Global

Phraesto taunts the enemy who dealt the most damage if his Illusion is defeated before he is, dealing 500% (ATK-based) damage and stunning them for 4.5s.

- Level 2: Unlocks at Exclusive Weapon level 5: Increases the skill damage to 600% (ATK-based).
- Level 3: Unlocks at Exclusive Weapon level 10: Increases the skill damage to 700% (ATK-based).
- Level 4: Unlocks at Exclusive Weapon level 15: Phraesto summons a new Illusion in front of himself if the previous Illusion is defeated before he is. The new Illusion inherits on 60% of Phraesto's max HP. Triggers once at most per battle.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When both Phraesto and his Illusion are positioned in the same row, they each receive a shield equal to 570% of their ATK when a battle starts, lasting up to 12s.

## Pippa - The Muddled Magician

*Wilder · Mage · Magic*

A scatterbrained young Mage who constantly bungles things, yet somehow walks away unscathed every time.

### Ultimate

**Wild Shift**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Pippa immobilizes 2 rearmost enemies, then teleports them onto a target tile and drops them, dealing 200% (ATK-based) + 50% (SP-based) damage to the enemy on that tile and knocking them down. When auto-cast is on, Pippa prioritizes targeting the tile of the frontmost enemy. Passive. Whenever Pippa casts a skill, the skill has a 20% chance to go out of control. When this happens, the skill target is teleported to a random location on the enemy side of the battlefield, sometimes ending up in very unexpected places! Pippa remains unaffected while casting the skill.

- Level 2 — Unlocks at Level 51: Increases the impact damage to 250% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the impact damage to 300% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the impact damage to 350% (ATK-based)+ 50% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the impact damage to 400% (ATK-based) + 50% (SP-based).

### Skill1

**Mad Missiles**
*Unlocks at Level 11*

- Cooldown: 7s
- Skill Range: 5 tiles

Pippa fires 9 magic missiles at enemies in quick succession, each missile dealing 60% (ATK-based) + 6% (SP-based) damage. If the skill goes out of control, the missiles strike random targets on the battlefield, including allies!

- Level 2 — Unlocks at Level 71: Increases the number of magic missiles fired to 10.
- Level 3 — Unlocks at Level 131: Increases the number of magic missiles fired to 11.
- Level 4 — Unlocks at Level 191: Increases the number of magic missiles fired to 12.

### Skill2

**Botanical Woe**
*Unlocks at Level 31*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: Global

Pippa summons magical plants in the area with the most enemies. The plants cover a 1-tile area and persist for 3s. Every second, the plants deal 140% (ATK-based) + 20% (SP-based) damage to enemies within and reduce their Energy by 150. If this skill goes out of control, the plants last only 1s, drifting like a moonflower.

- Level 2 — Unlocks at Level 91: Increases the impact damage to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the impact damage to 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the impact damage to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 10 during battle. After casting 4 skills without going out of control, Haste is further increased by 5.

- Level 2: Increases Haste by 12 during battle. After casting 4 skills without going out of control, Haste is further increased by 8.
- Level 3: Increases Haste by 15 during battle. After casting 4 skills without going out of control, Haste is further increased by 10.

### Ex. Skill

**Mage's Bloom**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Pippa's skills will not go out of control the first time they are cast, and every skill cast has a 30% chance to trigger mutation. After mutation triggers, whenever Wild Shift, Mad Missiles, or Botanical Woe deals damage, Pippa deals extra true damage equal to 80% of the original damage to enemies adjacent to the target and immobilizes them for 2s.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt to 90% of the original damage.
- Level 3 — Unlocks at EX. +10: Pippa grows more confident in her magic each time she uses it. After she casts her Ultimate 4 times, her magic no longer goes out of control, and her chance to trigger mutation increases to 60%.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt to 100% of the original damage.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Pippa's Wild Shift triggers a mutation, the enemy on the target tile becomes immobilized. The 2 teleported enemies continue falling through portals for 1.5s before landing on the target tile, taking extra damage equal to 20% of their max HP. This extra damage cannot exceed 400% of Pippa's ATK.

## Ravion - Twilight's Burden

*Wilder · Rogue · Physical*

A Rogue who wields throwing blades and assigns objectives to allies, unlocking battle bonuses when allies complete them.

### Ultimate

**Killer Flush**
*Unlocks at Level 1*

- Cooldown: 2s
- Skill Range: Global
- Initial Energy: 0

Ravion launches 15 leaf cards to attack an enemy. Each card deals 40% (ATK-based) + 6% (SP-based) damage plus extra damage equal to 6% of the enemy's lost HP. The extra damage cannot exceed 120% of Ravion's ATK per card. Ravion is unaffected while casting this skill.

- Level 2 — Unlocks at Level 51: Increases each card's damage to 45% (ATK-based) + 6% (SP-based).
- Level 3 — Unlocks at Level 111: Increases each card's damage to 50% (ATK-based) + 6% (SP-based).
- Level 4 — Unlocks at Level 171: Increases each card's damage to 55% (ATK-based) + 6% (SP-based).
- Level 5 — Unlocks at Level 231: Increases each card's damage to 60% (ATK-based) + 6% (SP-based).

### Skill1

**Designated Duty**
*Unlocks at Level 11*

- Skill Range: 1 tile

When a battle starts, Ravion assigns an Objective to each of the 2 rearmost allies. Allies complete their objective by their dealing damage equal to 2000% of Ravion's initial ATK or assisting or defeating an enemy. Upon completion, the ally recovers 150 Energy and increases their ATK by 12% + 1.5% (SP-based) of Ravion's initial ATK for 30s. In boss fights, each Objective is set to be completed exactly 20 seconds after an ally receives it. After 2 allies have completed their Objectives, Ravion actives Mortal Ace. Mortal Ace: Ravion teleports behind the enemy with the highest cumulative damage dealt, reduces their ATK and Phys DEF by 30% for 8s, then strikes them 2 times, each hit dealing 140% (ATK-based) + 20% (SP-based) damage, and knocking them down. Using Mortal Ace also resets Phantom Gambit's cooldown, while Ravion remains unaffected during the Mortal Ace attack.

- Level 2 — Unlocks at Level 71: Increases the ATK boost allies receive from completing the Objective to 13% + 1.5% (SP-based) of Ravion's initial ATK. Increases Mortal Ace's damage to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the ATK boost allies receive from completing the Objective to 14% + 1.5% (SP-based) of Ravion's initial ATK. Increases Mortal Ace's damage to 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the ATK boost allies receive from completing the Objective to 15% + 1.5% (SP-based) of Ravion's initial ATK. Increases Mortal Ace's damage to 200% (ATK-based) + 20% (SP-based).

### Skill2

**Phantom Gambit**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 10s
- Skill Range: 4 tiles

Ravion teleports 3 times, each time targeting a tile within 3 tiles of his current position. The first 2 teleports target the tile with the most enemies, dealing 120% (ATK-based) + 15% (SP-based) damage to all enemies within 1 tiles upon arrival; the third teleport moves Ravion to a tile within rage that is farthest from enemies. Ravion is unaffected while casting this skill.

- Level 2 — Unlocks at Level 91: Increases the impact damage to 130% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the impact damage to 140% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the impact damage to 150% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Ravion increases his ATK by 9% in battle. He further increases his ATK by 6% after his first Mortal Ace attack.

- Level 2: Ravion increases his ATK by 12% in battle. He further increases his ATK by 8% after his first Mortal Ace attack.
- Level 3: Ravion increases his ATK by 15% in battle. He further increases his ATK by 10% after his first Mortal Ace attack.

### Ex. Skill

**Shadow Patron**
*Unlocks at Mythic+*

- Skill Range: 1 tile

After Ravion uses his first Mortal Ace attack, he permanently increases Haste by 25 and ATK by 25% of his initial ATK for himself and any allies who have completed their Objectives.

- Level 2 — Unlocks at EX. +5: Increases the permanent ATK boost after Ravion's first Mortal Ace attack to 30% of his initial ATK.
- Level 3 — Unlocks at EX. +10: When Ravion or an ally with their Objective takes a fatal blow, Life Saver is triggered to prevent their defeat, granting a 200% (ATK-based) shield and 20 Life Drain for 5 s. If an ally triggers Life Saver, they swap positions with Ravion; if Ravion triggers Life Saver, no position swap occurs, but the cooldown of Phantom Gambit is reset. Each unit can trigger Life Saver 1 time per battle. Allies receive extra shield values based on how much progress they've made on their Objective. The closer to completion, the higher the extra shield value, up to 100%.
- Level 4 — Unlocks at EX. +15: Increases the permanent ATK boost after Ravion's first Mortal Ace attack to 35% of his initial ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When an ally accepts the Objective from Ravion, they increase their ATK by 15% and become unaffected, These effects last for 5s.

## Reinier - Symmetric Sin

*Hypogean · Support · Magic*

A Hypogean who pursues order and is good at using spatial magic to send enemies into another dimension.

### Ultimate

**Mutual Reflection**
*Unlocks at Level 1*

- Cooldown: 1.25s
- Initial Cooldown: 1.25s
- Skill Range: Global
- Initial Energy: 0

If non-summoned allies outnumber non-summoned enemies, Reinier selects an enemy, dealing 230% (ATK-based) + 20 (SP-based), and teleporting to another dimension with the target for 10s. Otherwise, only the target will be teleported to another dimension while Reinier remains on the battlefield. If the target is under Steadfast or Unaffected, or if the target is the only non-summoned enemy alive, Reinier will deal 450% (ATK-based) damage instead of entering another dimension. This skill prioritizes the healthiest non-summoned enemy.

- Level 2: Unlocks at level 51: Mutual Reflection works on an extra enemy if non-summoned enemies outnumber non-summoned allies by at least 2. Reduces the duration of transferring this enemy to another dimension to 7s.
- Level 3: Unlocks at level 111: Increases the damage to 250% (ATK-based) + 20 (SP-based). The damage is increased to 460% (ATK-based) if the target is steadfast, unaffected, or the only non-summoned unit alive.
- Level 4: Unlocks at level 171: Increases the damage to 260% (ATK-based) + 20 (SP-based). The damage is increased to 480% (ATK-based) if the target is steadfast, unaffected, or the only non-summoned unit alive.
- Level 5: Unlocks at level 231: Increases the damage to 270% (ATK-based) + 20 (SP-based). The damage is increased to 500% (ATK-based) if the target is steadfast, unaffected, or the only non-summoned unit alive.

### Skill1

**Dynamic Balance**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Reinier switches an adjacent ally's position with an enemy if they're in symmetrical positions. Whenever the enemy takes damage, the ally restores HP equal to 45% of the enemy's taken damage till a battle ends. The total HP recovery amount by this means is no more than 1000% (ATK-based) + 100% (SP-based) in a consecutive 8s.

- Level 2: Unlocks at level 71: Restores allied hero's HP equal to 46% of the damage dealt.
- Level 3: Unlocks at level 131: Restores allied hero's HP equal to 48% of the damage dealt.
- Level 4: Unlocks at level 191: Restores allied hero's HP equal to 50% of the damage dealt.

### Skill2

**Golden Ratio**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: Global

Reinier launches a mighty strike against the healthiest enemy through the portal, interrupting them and dealing 45% (ATK-based) + 3% (SP-based) damage 8 times. Afterward, Reineir punches and knocks them into the air, dealing 120% (ATK-based) damage. If the enemy's HP ratio is above 61.8%, then each hit attaches extra damage equal to 1% of their current HP, up to 20% ATK.

- Level 2: Unlocks at level 91: Reinier senses satisfaction when enemy's HP ratio drops below 61.8% for the first time, recovering 200% (ATK-based) HP and 80 Energy.
- Level 3: Unlocks at level 151: The damage of each strike is increased to 1.2% of the enemy's current HP.
- Level 4: Unlocks at level 211: Reinier shares satisfaction with allies when each enemy's HP ratio drops below 61.8% for the first time, granting all allies 120% (ATK-based) HP and 50 Energy.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Reinier's Dynamic Balance increases the target's ATK by 7% when cast on an ally or reduces the target ATK by 7% when cast on an enemy.

- Level 2: Reinier's Dynamic Balance increases the target's ATK by 10% when cast on an ally or reduces the target ATK by 10% when cast on an enemy.
- Level 3: Reinier's Dynamic Balance increases the target's ATK by 12% when cast on an ally or reduces the target ATK by 12% when cast on an enemy.

### Ex. Skill

**Tuned Art**
*Unlocks at Mythic+*

- Skill Range: Global

Reinier deals 200% (ATK-based) damage to the enemy and knocks them down when casting Dynamic Balance, increasing their damage taken by 25% till the battle ends.

- Level 2: Unlocks at Exclusive Weapon level 5: Increases the damage dealt to the enemy to 250% (ATK-based).
- Level 3: Unlocks at Exclusive Weapon level 10: Reduces the position-switched ally's damage taken by 25% till the battle ends.
- Level 4: Increases damage dealt to the enemy to 300% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reinier increases the allied herp's ATK by 4% till the battle ends if they're in a symmetrical position with an enemy hero.

## Rhys - Fiery Cavalier

*Mauler · Marksman · Physical*

A fiery-tempered Marksman who can continue moving while attacking.

### Ultimate

**Flame Barrage**
*Unlocks at Level 1*

- Skill Range: 10 tiles
- Initial Energy: 0

Passive. Rhys can move while attacking but he is unable to do so for 8s if under control effects. ATK SPD and Haste won't affect his attack animation speed. Every 1 ATK SPD or Haste grants him 2 Crit DMG Boost. Rhys fires at enemies within a arced radius, shooting 6 projectiles across the battlefield, each dealing 280% (ATK-based) + 40% (SP-based) damage to enemies on its path. Rhys then loads his lance with Blast Ammo, allowing his normal attacks to deal 180% (ATK-based) damage to the target and causing 40% (ATK-based) splash damage to enemies in a 1-tile arc behind the target until he is affected by a control effect.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by each projectile against enemies on its path to 290% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by each projectile against enemies on its path to 300% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by each projectile against enemies on its path to 310% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by each projectile against enemies on its path to 320% (ATK-based) + 40% (SP-based).

### Skill1

**Defensive Stance**
*Unlocks at Level 11*

- Cooldown: 12s
- Skill Range: Global

Passive. Rhys gains 10 + 2 (SP-based) Crit. Active. Rhys gains control immunity when taking control effects.

- Level 2 — Unlocks at Level 71: Restores 120% of his ATK as HP upon casting this skill.
- Level 3 — Unlocks at Level 131: Increases the Passive Crit bonus to 12 + 2 (SP-based).
- Level 4 — Unlocks at Level 191: Increases the Passive Crit bonus to 15 + 2 (SP-based).

### Skill2

**Concussive Strike**
*Unlocks at Level 31*

- Cooldown: 10s
- Skill Range: 2 tiles

Rhys loads Shock Ammo to shoot enemies within 2-tile, dealing 220% (ATK-based) + 25% (SP-based) damage and knocking them back 2-tile. He's unable to cast this skill when loaded with Blast Ammo.

- Level 2 — Unlocks at Level 91: Increases damage to 230% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 240% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 250% (ATK-based) + 25% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Rhys increase his Crit DMG Boost by 22 during battle. He gains an extra 8 Crit DMG Boost when his lance is loaded with Blast Ammo.

- Level 2: Rhys increase his Crit DMG Boost by 30 during battle. He gains an extra 10 Crit DMG Boost when his lance is loaded with Blast Ammo.
- Level 3: Rhys increase his Crit DMG Boost by 38 during battle. He gains an extra 12 Crit DMG Boost when his lance is loaded with Blast Ammo.

### Ex. Skill

**Fury Rush**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Rhys gains bonus movement speed when moving on the battlefield. He reaches the max speed 5s into battle and loads Blast Ammo.

- Level 2 — Unlocks at EX. +5: Increases Blast Ammo damage to 220% (ATK-based) and the splash damage to 50% (ATK-based). Increases the splash range to a 2-tile arc behind the target.
- Level 3 — Unlocks at EX. +10: Increases Blast Ammo damage to 230% (ATK-based) and the splash damage to 55% (ATK-based). Increases the splash range to a 2-tile arc behind the target.
- Level 4 — Unlocks at EX. +15: Increases Blast Ammo damage to 240% (ATK-based) and the splash damage to 60% (ATK-based). Increases the splash range to a 2-tile arc behind the target.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reduces the cooldown of Defensive Stance to 3s.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Rhys' Ultimate now stops time until he finishes firing all bullets. If cast while Blast Ammo is loaded, he increases his Crit DMG Boost by 120 and movement speed by 60%, lasting until he's affected by a control effect..

## Rowan - The Roamer

*Lightbearer · Support · Magic*

A witty Support who is skilled at providing high Energy and HP recovery for allies.

### Ultimate

**Fatal Greed**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 1 tile
- Initial Energy: 400

Rowan moves up to 1 tile and throws coins upon reaching the destination, recovering 250 + 30 (SP-based) Energy for surrounding allies within 2 tiles.

- Level 2 — Unlocks at Level 51: Increases Energy recovery to 260 + 30 (SP-based).
- Level 3 — Unlocks at Level 111: Increases Energy recovery to 280 + 30 (SP-based).
- Level 4 — Unlocks at Level 171: Increases Energy recovery to 300 + 30 (SP-based).
- Level 5 — Unlocks at Level 231: Increases Energy recovery to 320 + 30 (SP-based).

### Skill1

**Smart Stall**
*Unlocks at Level 11*

- Skill Range: 1 tile

Rowan places 2 health potions on his trolley when a battle starts. Allies within 2 tiles with HP ratio below 50% automatically use a potion to recover 40% + 4% (SP-based) of their max HP by up to 800% + 65% (SP-based) of Rowan's ATK. Each ally can use up to 1 health potion every 6s.

- Level 2 — Unlocks at Level 71: Increases recovery amount to 42% + 4% (SP-based) of allies' max HP.
- Level 3 — Unlocks at Level 131: Places an energy potion when a battle starts. When the Energy of an ally within 2 tiles exceeds 600, they automatically use this potion to recover 400 Energy.
- Level 4 — Unlocks at Level 191: Increases recovery amount to 45% + 4% (SP-based) of allies' max HP.

### Skill2

**Quack Waltz**
*Unlocks at Level 31*

- Cooldown: 3.25s
- Initial Cooldown: 1s
- Skill Range: Global

Rowan calls on Bradduck to attack an enemy, dealing 150% (ATK-based) + 20% (SP-based) damage and absorbing 70 Energy.

- Level 2 — Unlocks at Level 91: If all health potions have been used up, Bradduck no longer launches attack but instead replenishes Rowan's trolley with a health potion. This effect can be triggered once every 3 times of Quack Waltz.
- Level 3 — Unlocks at Level 151: Increases damage to 190% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 230% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Rowan increases his Haste by 7 during battle. His Haste is increased by an extra 6 before replenishing his trolley with Quack Waltz for the first time.

- Level 2: Rowan increases his Haste by 10 during battle. His Haste is increased by an extra 8 before replenishing his trolley with Quack Waltz for the first time.
- Level 3: Rowan increases his Haste by 12 during battle. His Haste is increased by an extra 10 before replenishing his trolley with Quack Waltz for the first time.

### Ex. Skill

**Great Bargain**
*Unlocks at Mythic+*

- Skill Range: Global

After selling 3 health potions, Rowan places a super health potion that recovers 60% of an ally's max HP and permanently increases their Phys DEF and Magic DEF by 30%. This effect can only trigger once per battle.

- Level 2 — Unlocks at EX. +5: Increases the recovery amount of super health potion to 65% of the ally's max HP, permanently increasing their Phys DEF and Magic DEF by 35%.
- Level 3 — Unlocks at EX. +10: When Bradduck replenishes the health potions, one turns into a super health potion, triggered 1 time per battle.
- Level 4 — Unlocks at EX. +15: Increases the recovery amount of super health potion to 70% of the ally's max HP, permanently increasing their Phys DEF and Magic DEF by 40%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Rowan places 1 more health potion when a battle starts using Smart Stall.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Rowan upgrades his Energy potion into a super Energy potion. It works the same way as the original Energy potion, but upon restoring the target's Energy, it also increases their ATK by 30% for 6s. If Peggy is on the battlefield, Rowan also prepares an additional super health potion for her.

## Rolan - First Crown

*Celestial · Support · Magic*

The first king of the Lightbearer Empire, a commanding Support who rallies his allies in battle.

### Ultimate

**Oath in the Stone**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Rolan draws Excalibur, cleansing the dispellable debuffs from his allies and redistributing the HP of all non-summoned allies so they are at the same percentage. He then increases all allies' max HP by 150% and restores 1000% (ATK-based) + 80% (SP-based) HP. The max HP gained from this skill gradually decays over 12s. Casting this skill also grants Rolan's allies 15% Morale.

- Level 2 — Unlocks at Level 51: Increases HP restored to 1050% (ATK-based) + 80% (SP-based).
- Level 3 — Unlocks at Level 111: Increases HP restored to 1100% (ATK-based) + 80% (SP-based).
- Level 4 — Unlocks at Level 171: Increases HP restored to 1150% (ATK-based) + 80% (SP-based).
- Level 5 — Unlocks at Level 231: Increases HP restored to 1200% (ATK-based) + 80% (SP-based).

### Skill1

**Undying Valor**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 4s
- Skill Range: Global

Passive. When a battle starts, Rolan inspires his allies, granting the allied team 20% Morale. For every 20% Morale the team has, all allies gain ATK equal to 10% + 1% of Rolan's initial ATK. The team's Morale is capped at 100%. During combat, the allied team gains 10% Morale whenever an ally casts an Ultimate. Defeating a non-summoned enemy grants 10% Morale, while losing a non-summoned ally deducts the same amount. If Rolan is defeated, all Morale is permanently lost. Active. Rolan blesses the 2 allies with the highest cumulative damage dealt, making them unaffected for 10s and increasing their ATK by 18% + 2% (SP-based) of Rolan's ATK. If the allied team has at least 60% Morale, the blessed allies also gain 50 Haste while the blessing is active.

- Level 2 — Unlocks at Level 71: Increases the ATK bonus from the blessing to 20% + 2% (SP-based) of Rolan's ATK.
- Level 3 — Unlocks at Level 131: Increases the ATK bonus from the blessing to 22% + 2% (SP-based) of Rolan's ATK.
- Level 4 — Unlocks at Level 191: Increases the ATK bonus from the blessing to 24% + 2% (SP-based) of Rolan's ATK.

### Skill2

**Clemency's Edge**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: Global

Rolan targets the area with the most allies, restoring 240% (ATK-based) + 30% (SP-based) HP to allies within 1 tile and reducing their damage taken by 36% + 3% (SP-based) for 10s. If the allied team has at least 60% Morale, Rolan also targets the area with the most enemies, dealing 240% (ATK-based) + 30% (SP-based) damage to enemies within 1 tile and stunning them for 3s.

- Level 2 — Unlocks at Level 91: Increases the HP restored to 260% (ATK-based) + 30% (SP-based) and the damage dealt to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the HP restored to 280% (ATK-based) + 30% (SP-based) and the damage dealt to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the HP restored to 300% (ATK-based) + 30% (SP-based) and the damage dealt to 300% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Healing by 9 and reduces damage taken by 9%. For every 20% Morale the allied team has, Rolan gains an extra 3 Healing and further reduces his damage taken by 3%.

- Level 2: Increases Healing by 12 and reduces damage taken by 12%. For every 20% Morale the allied team has, Rolan gains an extra 4 Healing and further reduces his damage taken by 4%.
- Level 3: Increases Healing by 15 and reduces damage taken by 15%. For every 20% Morale the allied team has, Rolan gains an extra 5 Healing and further reduces his damage taken by 5%.

### Ex. Skill

**Radiant Reign**
*Unlocks at Mythic+*

- Skill Range: Global

Once the allied team's Morale reaches 100%, Rolan creates a radiant ward. When an ally casts their Ultimate, a radiant clone appears, inheriting 80% of that ally's basic stats and casting their Ultimate again. While the ward is active, Morale will not decrease unless Rolan is defeated. In non-Boss battles, allies inside the ward are immune to stat reductions.

- Level 2 — Unlocks at EX. +5: The radiant clone now inherits 90% of the ally's basic stats.
- Level 3 — Unlocks at EX. +10: The radiant clone now inherits 100% of the ally's basic stats.
- Level 4 — Unlocks at EX. +15: Allies within the radiant ward recover 80% (ATK-based) HP every second. while all enemies within it lose 40% (ATK-based) HP every second.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, the allied team gains an extra 6% Morale for each hero from the faction with the most deployed heroes. If that faction is the Lightbearer Empire or the Celestials, the Morale bonus increases by 4% per hero, and Rolan and heroes from that faction also gain 20 Penetration and take 50% less damage for 8s.

## Saida - Vampiric Vine

*Hypogean · Rogue · Magic*

A cunning Rogue who values survival above all, she plants Drain Seeds to siphon life and Energy from her enemies.

### Ultimate

**Seed Siphon**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 600

Active. Saida teleports in front of an enemy, preventing them from moving or acting. She deals 520% (ATK-based) + 60% (SP-based) damage and drains 220 + 20 (SP-based) Energy from the enemy. Saida remains unaffected while doing this and plants a Drain Seed in the enemy. She prioritizes enemies without a Drain Seed. This seed drops to the ground if its host is defeated or if Saida uses her Ultimate on its host again. Up to 8 Drain Seeds can exist on the battlefield at the same time. In boss fights, Drain Seeds on the ground will not obstruct unit movement. Passive. Every 2.5s, Drain Seeds deal 250% (ATK-based) damage to its host and reduces their Energy by 120.

- Level 2 — Unlocks at Level 51: Increases the skill damage to 540% (ATK-based) + 60% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the skill damage to 560% (ATK-based) + 60% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the skill damage to 580% (ATK-based) + 60% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the skill damage to 600% (ATK-based) + 60% (SP-based).

### Skill1

**Crimson Claim**
*Unlocks at Level 11*

- Cooldown: 6s
- Skill Range: 1 tile

Passive. Saida restores extra HP equal to 100% of the damage dealt by her normal attacks and skills. Any excess healing from this effect is converted into a shield. The shield value cannot exceed 3000% (ATK-based) + 300% (SP-based). Active. Saida forms a blood spike to pierce an enemy, dealing 420% (ATK-based) + 40% (SP-based) damage an interrupting their action. If any Drain Seeds are within 1 tile of the enemy, each one also forms blood spikes to strike that enemy, dealing 30% (ATK-based) damage.

- Level 2 — Unlocks at Level 71: Increase damage to 430% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increase damage to 440% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increase damage to 450% (ATK-based) + 40% (SP-based).

### Skill2

**Revenant Sprout**
*Unlocks at Level 31*

- Skill Range: 1 tile

When Saida is defeated, she consumes a Drain Seed to revive at the seed's position, restoring 10% (HP-based) + 1% (SP-based) HP. She prioritizes the oldest seed available and restores an extra 2.5% (HP-based) for each second the consumed seed existed. The extra HP cannot exceed 50% (HP-based).

- Level 2 — Unlocks at Level 91: Saida restores 3% (HP-based) for each second the consumed seed existed. The extra HP restored cannot exceed 60% (HP-based).
- Level 3 — Unlocks at Level 151: Saida restores 3.5% (HP-based) for each second the consumed seed existed. The extra HP restored cannot exceed 70% (HP-based).
- Level 4 — Unlocks at Level 211: Saida restores 4% (HP-based) for each second the consumed seed existed. The extra HP restored cannot exceed 80% (HP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Saida reduces her damage taken by 12% during battle. She further reduces her damage taken by an extra 2% for each existing Drain Seed, up to a maximum of 10%.

- Level 2: Saida reduces her damage taken by 16% during battle. She further reduces her damage taken by an extra 3% for each existing Drain Seed, up to a maximum of 15%.
- Level 3: Saida reduces her damage taken by 20% during battle. She further reduces her damage taken by an extra 4% for each existing Drain Seed, up to a maximum of 20%.

### Ex. Skill

**Deepening Roots**
*Unlocks at Mythic+*

- Skill Range: Global

Saida reduces the damage dealt by enemies afflicted with a Drain Seed by 35%. Each time she casts her Ultimate, the interval between Drain Seed attack effects is shortened by 0.5s, up to a maximum reduction of 1.5s for the current battle.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by Drain Seeds to 290% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the damage dealt by Drain Seeds to 330% (ATK-based).
- Level 4 — Unlocks at EX. +15: When Saida has shortened the interval between Drain Seed's attack effects to its limit with Deepening Roots, she deals 1200% (ATK-based) damage to all enemies and traps them with blood spikes, preventing them from moving or acting. If an enemy becomes unaffected, they are temporarily freed, but the trap resumes once the unaffected effect ends. Each enemy is always trapped for a total of 45s, losing 160% (ATK-based) HP per second while trapped.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, Saida plants Drain Seeds in 2 nearby allied heroes. These seeds do not harm allies but grant them a shield that can absorb 800% (ATK-based) damage.

## Salazer - Lash of Bantus

*Graveborn · Rogue · Physical*

A Rogue who can imprison enemies with low HP.

### Ultimate

**Rain of Blades**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Salazer summons plenty of Flying Swords to launch 9 strikes to an enemy with the highest HP. Each strike deals 30% (ATK-based) damage plus damage equal to 5% + 0.5% (SP-based) of the target's current HP. Additional damage cannot exceed 150% + 10% (SP-based) of Salazer's ATK. Salazer prioritizes the enemy with the most HP.

- Level 2: Unlocks at level 51: The damage dealt by this skill gratns Salazer 50 Life Drain.
- Level 3: Unlocks at level 111: The damage of each strike is increased to 32% (ATK-based) plus damage equal to 5.5% + 0.5% (SP-based) of the target's current HP.
- Level 4: Unlocks at level 171: The damage of each strike is increased to 34% (ATK-based) plus damage equal to 6% + 0.5% (SP-based) of the target's current HP.
- Level 5: Unlocks at level 231: The damage of each strike is increased to 36% (ATK-based) plus damage equal to 6.5% + 0.5% (SP-based) of the target's current HP.

### Skill1

**Enraptured Whip**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 1 Tiles

Salazer whips enemies within a 2-tile arc, dealing 180% (ATK-based) + 15% (SP-based) damage. When the target's HP ratio drops below 70%, Salazer launches one more attack to enemies within a 2-tile arc, dealing 230% (ATK-based) + 25% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases the damage to 185% (ATK-based) + 15% (SP-based) and the damage of additional whip attack to 235% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage to 190% (ATK-based) + 15% (SP-based) and the damage of additional whip attack to 240% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage to 200% (ATK-based) + 15% (SP-based) and the damage of additional whip attack to 250% (ATK-based) + 25% (SP-based).

### Skill2

**Spirit Shackles**
*Unlocks at Level 31*

- Skill Range: Global

Salazer imprisons an enemy whose HP ratio is less than 70%, dealing 300% (ATK-based) damage and making them unable to move or act for 5 + 1.5 (SP-based)s. The skill can only be applied to each enemy once.

- Level 2 — Unlocks at Level 91: Everytime Salazer imprisons an enemy, he absorbs 8% of the enemy's ATK until the battle ends. The skill can absorb up to 50% of Salazer's ATK in each battle.
- Level 3 — Unlocks at Level 151: Everytime Salazer imprisons an enemy, he absorbs 10% of the enemy's ATK until the battle ends. The skill can absorb up to 50% of Salazer's ATK in each battle.
- Level 4 — Unlocks at Level 211: Everytime Salazer imprisons an enemy, he absorbs 12% of the enemy's ATK until the battle ends. The skill can absorb up to 50% of Salazer's ATK in each battle.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Reduces damage taken by 12% during battle.

- Level 2: Reduces damage taken by 16% during battle.
- Level 3: Reduces damage taken by 20% during battle.

### Ex. Skill

**Soul Drench**
*Unlocks at Mythic+*

- Skill Range: 1 Tiles

Salazer immerses himself in the power of the Spirits and casts Enraptured Whip 1 times without cooldown when a battle starts or an enemy is imprisoned. An extra whip strike will be attempted.

- Level 2 — Unlocks at EX. +5: The Enraptured Whip deals additional damage equal to 5% of the enemy's current HP, granting 50 Life Drain to Salazer. The additional damage cannot exceed 150% of Salazer's ATK.
- Level 3 — Unlocks at EX. +10: Casts Enraptured Whip 2 times without cooldown.
- Level 4 — Unlocks at EX. +15: The Enraptured Whip deals additional damage equal to 5.5% of the enemy's current HP, granting 52 Life Drain to Salazer. The additional damage cannot exceed 160% of Salazer's ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Salazer recovers 150% (ATK-based) HP for every imprisoned enemy.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Salazer increases the damage of Spirit Shackles by 60%. Each time an enemy that he has previously imprisoned is defeated, grants him a shield equal to 100% of that enemy's max HP. The shield lasts for 15s, and its value cannot exceed 1500% of Salazer's ATK.

## Satrana - Ember Enchantress

*Mauler · Mage · Magic*

A Keeper of Flames who can sustain tremendous damage, reduce enemy's Vitality, and deal continuous damage.

### Ultimate

**Fiery Dance**
*Unlocks at Level 1*

- Skill Range: 2 tiles
- Initial Energy: 0

Satrana does the fiery dance, dealing 240% (ATK-based) damage to surrounding enemies within 2 tiles. She is invincible during the effect.

- Level 2 — Unlocks at Level 51: The last strike of this skill charms enemies for 2 + 0.25 (SP-based)s, making them only use normal attacks while charmed.
- Level 3 — Unlocks at Level 111: Increases damage to 260% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases damage to 280% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases damage to 300% (ATK-based).

### Skill1

**Vixen Rush**
*Unlocks at Level 11*

- Cooldown: 6s
- Skill Range: 1 tile

Satrana scratches enemies in a 1-tile arc twice. Each strike deals 110% (ATK-based) damage plus 2.5% + 0.5% (SP-based) target's max HP. The additional damage cannot exceed 75% + 10% (SP-based) of Satrana's ATK. The damage dealt by this skill grants Satrana 100 Life Drain.

- Level 2 — Unlocks at Level 71: Increases damage to 115% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases damage to 120% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases damage to 130% (ATK-based).

### Skill2

**Ignite Passions**
*Unlocks at Level 31*

- Skill Range: 1 tile

Satrana grants Sparks to allies within 2 tiles when a battle starts. When Satrana or allies with Sparks deal damage to an enemy for 3 times, the target is burned, taking damage equal to 0.8% + 0.2% (SP-based) of max HP every 1s and reducing their Vitality by 20. The skill damage cannot exceed 45% + 5% (SP-based) of Satrana's ATK. The effect lasts until the battle ends.

- Level 2 — Unlocks at Level 91: When all enemies or a total of 5 enemies have been ignited, the Vitality reduction is increased to 60.
- Level 3 — Unlocks at Level 151: Increases damage to 1% + 0.2% (SP-based) of the target's max HP.
- Level 4 — Unlocks at Level 211: When all enemy heroes or 5 enemy heroes have been ignited, the damage is increased to 2% of max HP.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Reduces damage taken by 12% during battle.

- Level 2: Reduces damage taken by 16% during battle.
- Level 3: Reduces damage taken by 20% during battle.

### Ex. Skill

**Radiant Vigor**
*Unlocks at Mythic+*

- Skill Range: Global

When an enemy hero is ignited, the magic damage taken by Satrana is reduced by 16% until the battle ends. Satrana grants this effect to a nearby ally when one more enemy hero is ignited.

- Level 2 — Unlocks at EX. +5: Each ignited enemy hero grants Satrana 200 Energy.
- Level 3 — Unlocks at EX. +10: Increases Satrana's magic DMG Reduction to 20%.
- Level 4 — Unlocks at EX. +15: Increases Satrana's magic DMG Reduction to 22%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Vixen Rush's cooldown is removed when all enemy heroes are ignited or when a total of 5 enemy heroes have been ignited.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Increases ignite damage by 100%. The effects that previously required igniting 5 heroes now trigger after igniting 4 heroes.

## Scarlita - Herald of Compassion

*Celestial · Warrior · Physical*

A solemn Warrior who excels at turning the tides in crucial moments and ensuring victory with allies.

### Ultimate

**Divine Quake**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Scarlita slashes the ground in the specified direction to create a 3-tile-wide Rock Wave, dealing 200% (ATK-based) + 20% (SP-based) damage to all enemies in this direction and knocking them back to the edge of the battlefield. Scarlita then charges and strikes, dealing 200% (ATK-based) + 20% (SP-based) damage to enemies within the radius of a 2-tile arc and stunning them for 1s. The skill damage is increased by 10% for each surviving ally besides Scarlita. She is Unaffected when casting this skill.

- Level 2: Unlocks at level 51: Increases the damage dealt by slash and strike to 220% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases the stun duration to 1.5s.
- Level 4: Unlocks at level 171: Increases the damage of this skill by 12% for each surviving ally besides Scarlita.
- Level 5: Unlocks at level 231: Increases the stun duration to 2s.

### Skill1

**Sanctified Verdict**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Scarlita blinks to the backline, ascends to the sky, and hovers over the battlefield. While in the air, she is Invincible, recovering 40 Energy per second, and increasing 2% ATK till the battle ends. 15s into the battle or when there are 2 or fewer surviving non-summoned allies beside her, Scarlita descends near the frontmost enemy. She smashes the ground upon landing, dealing 200% (ATK-based) + 20% (SP-based) damage to the enemies within 2 tiles and knocking them into the air, stunning them for 4s.

- Level 2 — Unlocks at Level 71: Scarlita recovers an extra 150 Energy if she descends after 15s into the battle.
- Level 3 — Unlocks at Level 131: Scarlita gains an extra 15% ATK boost till the end of the battle if she descends after 15s into a battle.
- Level 4 — Unlocks at Level 191: Increases damage to 220% (ATK-based) + 20% (SP-based).

### Skill2

**Valkyrie Spirit**
*Unlocks at Level 31*

- Cooldown: 3s
- Initial Cooldown: 3s
- Skill Range: Global

Scarlita sends the weakest non-summoned ally a blessing while in the air, granting them a shield equal to 15% (HP-based) of Scarlita's max HP for 3s. Every time Scarlita wields her axe after descending on the battlefield, she deals 135% (ATK-based) + 10% (SP-based) damage to the enemies within a 2-tile arc and knocks them down. This skill damage increases by 10% for each surviving non-summoned ally besides herself

- Level 2 — Unlocks at Level 91: Increases the shield value to 18% (HP-based) of Scarlita
- Level 3 — Unlocks at Level 151: Increases the shield value to 20% (HP-based) of Scarlita.
- Level 4 — Unlocks at Level 211: Increases the damage of this skill by 12% for each surviving non-summoned ally other than Scarlita.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Scarlita increases Execution by 4 for each blessing she sends while in the air.

- Level 2: Scarlita increases Execution by 5 for each blessing she sends while in the air.
- Level 3: Scarlita increases Execution by 6 for each blessing she sends while in the air.

### Ex. Skill

**Divine Wrath**
*Unlocks at Mythic+*

- Skill Range: Global

Scarlita deals true damage if there are at least 4 surviving non-summoned allies other than herself on the battlefield

- Level 2 — Unlocks at EX. +5: Scarlita deals true damage if there are at least 3 surviving non-summoned allies other than herself on the battlefield.
- Level 3 — Unlocks at EX. +10: Scarlita's skills knock the non-boss enemies with HP lower than 180% (ATK-based) and HP ratio below 20% out of the battlefield. The enemy sent out the combat this way cannot return and is considered defeated.
- Level 4 — Unlocks at EX. +15: Scarlita's skills knock the non-boss enemies with HP lower than 180% (ATK-based) and HP ratio below 25% out of the battlefield. The enemy sent out the combat this way cannot return and is considered defeated.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Scarlita increases an allied hero's Phys DEF and Magic DEF when using Valkyrie Spirit to protect them, with the amount equal to 50% of Scarlita's own Phys DEF and Magic DEF.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): If an ally's shield ratio drops below 20% while Scarlita is still in the air during Sanctified Verdict, she instantly grants them a shield that blocks 120% (HP-based) damage for 10s. This effect can trigger once per battle. If the shield is not activated by the time Scarlita descends from midair, Sanctified Verdict's ground smash will affect the entire battlefield and deals 75% more damage.

## Seth - Swift Shadow

*Mauler · Rogue · Physical*

A swift Assassin who is skilled at ambushing injured targets.

### Ultimate

**Shadow Strike**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Seth flashes forward toward an enemy, dealing 100% (ATK-based) damage 3 times, then freezes them briefly and jumps to deal 150% (ATK-based) + 20% (SP-based) more damage to the target. Seth becomes invincible and recovers HP equal to 25% of the total damage dealt during this skill. Seth prioritizes selecting the weakest enemy as the target.

- Level 2 — Unlocks at Level 51: Increases damage while jumping to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases HP recovery from each Bloodlust stack to 15% of the total damage dealt.
- Level 4 — Unlocks at Level 171: Increases damage while jumping to 170% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage while jumping to 180% (ATK-based) + 20% (SP-based).

### Skill1

**Predator's Lunge**
*Unlocks at Level 11*

- Cooldown: 6.5s
- Initial Cooldown: 2s
- Skill Range: Global

Seth pounces on the weakest enemy in range and deals 150% (ATK-based) + 15% (SP-based) damage plus 25% of the target's lost HP. The additional damage cannot exceed 400% of his ATK.

- Level 2 — Unlocks at Level 71: Increases damage to 160% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 170% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 180% (ATK-based) + 15% (SP-based)..

### Skill2

**Hunter Instinct**
*Unlocks at Level 31*

- Skill Range: Global

Seth gains stacks of Bloodlust when the HP of a non-summoned enemy first falls below 33%, up to 3 stacks. Each stack permanently increases his Haste by 10 + 1.5 (SP-based) and Life Drain by 7 + 1 (SP-based). Seth gains 25% Phys and Magic DEF when he first triggers Bloodlust.

- Level 2 — Unlocks at Level 91: Gains a stack of Bloodlust when the HP of a non-summoned enemy first falls below 50%.
- Level 3 — Unlocks at Level 151: Increases Haste by 12 + 1.5 (SP-based) and Life Drain by 10 + 1 (SP-based) permanently with each stack of Bloodlust.
- Level 4 — Unlocks at Level 211: Gains 25 Crit when he first triggers Bloodlust.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Hunting Spree**
*Unlocks at Mythic+*

- Skill Range: Global

Seth immediately resets the cooldown of Predator's Lunge and recovers 200 Energy when a non-summoned enemy is defeated.

- Level 2 — Unlocks at EX. +5: Increases damage of Predator's Lunge by an extra 15% for each casting, up to 5 stacks.
- Level 3 — Unlocks at EX. +10: Increases Energy recovery to 240.
- Level 4 — Unlocks at EX. +15: Increases Energy recovery to 260.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Seth reduces the target's Phys DEF by an extra 15% for 6s per stack of Bloodlust if he already carries Bloodlust when casting Predator's Lunge.

## Shadewing - Undying Vow

*Graveborn · Rogue · Magic*

A Rogue who fights with instinct and curse, he deals continuous damage that slowly pushes his enemies toward death.

### Ultimate

**Crimson Venom**
*Unlocks at Level 1*

- Skill Range: 10 tiles
- Initial Energy: 0

Shadewing inflicts Crimson Venom on an enemy for 10s. While affected by Crimson Venom, the enemy takes damage every second equal to 60% (ATK-based) + 8% (SP-based), plus extra damage equal to 5% of the enemy's lost HP. The extra damage cannot exceed 100% (ATK-based).

- Level 2 — Unlocks at Level 51: Increases Crimson Venom's base damage per second to 65% (ATK-based) + 8% (SP-based).
- Level 3 — Unlocks at Level 111: Increases Crimson Venom's base damage per second to 70% (ATK-based) + 8% (SP-based).
- Level 4 — Unlocks at Level 171: Increases Crimson Venom's base damage per second to 75% (ATK-based) + 8% (SP-based).
- Level 5 — Unlocks at Level 231: Increases Crimson Venom's base damage per second to 80% (ATK-based) + 8% (SP-based).

### Skill1

**Razor Talons**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Shadewing sinks his claw into an enemy's chest, dealing 70% (ATK-based) damage. He then rips it free, tearing the wound open and dealing 70% (ATK-based) damage again. The enemy continues to take 120% (ATK-based) + 20% (SP-based) damage per second for the next 5s.

- Level 2 — Unlocks at Level 71: Increases the damage of the two claw strikes to 75% (ATK-based) and the damage dealt per second from the resulting wound to 140% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage of the two claw strikes to 80% (ATK-based) and the damage dealt per second from the resulting wound to 160% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage of the two claw strikes to 85% (ATK-based) and the damage dealt per second from the resulting wound to 180% (ATK-based) + 20% (SP-based).

### Skill2

**Withering Curse**
*Unlocks at Level 31*

- Skill Range: 1 tile

When a battle starts, Shadewing soars into the enemy formation, inflicting Withering Curse on all enemies. During the flight, Shadewing is invincible. Withering Curse reduces enemies' Phys & Magic DEF by 20% and converts any continuous damage they take into curse value. When the curse value reaches the lesser of 20% of an enemy's max HP or 400% of Shadewing's initial ATK, the curse lashes out, dealing damage equal to 25% + 4% (SP-based) of the enemy's max HP. This damage cannot exceed 600% (ATK-based) + 90% (SP-based). The curse lashes out at most once every 3s per enemy.

- Level 2 — Unlocks at Level 91: Increases the damage dealt when the curse lashes out to 30% + 4% (SP-based) of the enemy's max HP. This damage cannot exceed 700% (ATK-based) + 90% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt when the curse lashes out to 35% + 4% (SP-based) of the enemy's max HP. This damage cannot exceed 800% (ATK-based) + 90% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt when the curse lashes out to 40% + 4% (SP-based) of the enemy's max HP. This damage cannot exceed 900% (ATK-based) + 90% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Curse Feast**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Every time Withering Curse lashes out, Shadewing recovers 100 Energy and permanently increases his damage dealt by 6%, up to 36%. When an Enemy with Crimson Venom is defeated, Shadewing reclaims the venom's residual essence and recovers 50 Energy for each second of Crimson Venom's remaining duration.

- Level 2 — Unlocks at EX. +5: Increases the max damage boost Shadewing can gain from Withering Curse's lash to 42%.
- Level 3 — Unlocks at EX. +10: Converts 85% of the damage dealt by Withering Curse's lash into true damage.
- Level 4 — Unlocks at EX. +15: Increases the max damage boost Shadewing can gain from Withering Curse's lash to 48%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, Shadewing targets the ally 1 tile in front of him and drains 10% of their current HP. He also gains a 30% ATK boost, 30 Life Drain, and a shield equal to 500% of the HP drained, up to 500% of his ATK. The effects last until the end of the battle.

## Shakir - Furious Howl

*Mauler · Rogue · Physical*

A ferocious Warrior who can dominate the battlefield, especially in his Wolf Mode.

### Ultimate

**Ravaging Claws**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Shakir morphs into a wolf and smashes a tile, knocking up the enemy there, and dealing 190% (ATK-based) damage to enemies within 2 tiles, during which he is Unaffected. Shakir consumes 60 Energy per second to maintain his wolf shape. Shakir generates a Lupine Aura in a range of 2-tile while in the wolf shape, dealing damage to all enemies within the frontal radius of the arc with normal attacks. Allies within the range of Lupine Aura reduce 20% + 2% (SP-based) taken damage and increase 10 + 3 (SP-based) Haste.

- Level 2: Reduce the allies' damage taken within Lupine Aura by 20% + 2% (SP-based) and increase their Haste by 15 + 3 (SP-based).
- Level 3: Reduce the allies' damage taken within Lupine Aura by 25% + 2% (SP-based) and increase their Haste by 15 + 3 (SP-based).
- Level 4: Reduce the allies' damage taken within Lupine Aura by 25% + 2% (SP-based) and increase their Haste by 20 + 3 (SP-based).
- Level 5: Reduce the allies' damage taken within Lupine Aura by 25% + 2% (SP-based) and increase their Haste by 25 + 3 (SP-based).

### Skill1

**Savage Cleave**
*Unlocks at Level 11*

- Cooldown: 6s
- Skill Range: 1 tile

Shakir launches 3 consecutive strikes at an enemy, dealing 90% (ATK-based) + 10% (SP-based) damage with his first 2 attacks and 160% + 20% (SP-based) damage with his 3rd attack. While in Wolf Form, this skill damages enemies within a frontal 1-tile arc.

- Level 2: The 3rd attack deals 180% + 20% (SP-based) damage.
- Level 3: The 3rd attack deals 200% + 20% (SP-based) damage.
- Level 4: The 3rd attack deals 220% + 20% (SP-based) damage.

### Skill2

**Wolf's Will**
*Unlocks at Level 31*

Passive. Shakir gains 25 Ranged DEF. In Wolf Form, he is Unaffected and gains 30 + 5 (SP-based) Life Drain. Each non-summoned ally within Lupine Aura him 5% + 1% (SP-based) ATK.

- Level 2: Increases passive Life Drain bonus to 40 + 5 (SP-based).
- Level 3: Increases passive Ranged DEF bonus to 30.
- Level 4: The bonus ATK from each non-summoned ally within Lupine Aura is increased to 7.5% + 1% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Shakir reduces his damage taken by 9% during battle. His damage taken is further reduced by 4% if at least 2 non-summoned allies are buffed by his Lupine Aura.

- Level 2: Shakir reduces his damage taken by 12% during battle. His damage taken is further reduced by 5% if at least 2 non-summoned allies are buffed by his Lupine Aura.
- Level 3: Shakir reduces his damage taken by 15% during battle. His damage taken is further reduced by 7% if at least 2 non-summoned allies are buffed by his Lupine Aura.

### Ex. Skill

**All-Conquering**
*Unlocks at Mythic+*

Shakir can cast his Ultimate once his Energy exceeds 700. Shakir stays in Wolf Form and consumes no Energy within 5s each time after casting the Ultimate.

- Level 2 — Unlocks at EX. +5: Shakir stays in Wolf Form and consumes no Energy within 7s each time after casting his Ultimate.
- Level 3 — Unlocks at EX. +10: Each non-summoned ally within Lupine Aura can share the same bonus ATK from Wolf's Will.
- Level 4 — Unlocks at EX. +15: Shakir stays in Wolf Form and consumes no Energy within 8s each time after casting his Ultimate.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Shakir reduces the target's Vitality by 60 within 4s of using the 3rd hit of Savage Cleave.

## Shemira - Corpsemaker

*Graveborn · Mage · Magic*

A mage skilled in commanding ghosts, capable of stealing health during combat.

### Ultimate

**Phantom Procession**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Passive. Any ghosts summoned by Ghostly Tribute join the bombardment. Active. Shemira summons 10 ghosts to bombard random enemies for 10s. Each ghost deals 110% (ATK-based) + 15% (SP-based) damage to an enemy target. When a ghost deals damage, Shemira heals herself for 50% + 5% (SP-based) of the damage dealt. When the ghost returns to her, she heals herself again for 50% + 5% (SP-based) of that damage. The percentage of the ghosts' damage drops to 50% once any enemy has been struck 15 times or more by the ghosts. The strike count resets whenever Shemira casts her Ultimate.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by each ghost to 120% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by each ghost to 130% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by each ghost to 140% (ATK-based) + 15% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by each ghost to 150% (ATK-based) + 15% (SP-based).

### Skill1

**Sacrificial Orb**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 2s
- Skill Range: 4 tiles

Shemira sacrifices 10% of her current HP to summon the Wailing Orb from the spectral rift 4 tiles away, dealing 320% (ATK-based) + 40% (SP-based) damage to enemies in its path.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 340% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 380% (ATK-based) + 40% (SP-based).

### Skill2

**Ghastly Tribute**
*Unlocks at Level 31*

- Cooldown: 8s
- Initial Cooldown: 4s
- Skill Range: Global

Passive. Whenever allies' HP or shield value loss reaches 50% of Shemira's max HP, she summons 1 ghost to her side. Shemira can summon up to 5 ghosts outside her Ultimate. Active. Shemira sacrifices 15% of her current HP to deal true damage to a single enemy equal to 24% + 3% (SP-based) of their max HP. This damage cannot exceed 800% (ATK-based). If Shemira has any ghost summoned, she sacrifices one to strike the target and enemies within 1 tile of the target, dealing true damage equal to 20% + 2% (SP-based) of their max HP. The damage each enemy takes cannot exceed 500% (ATK-based).

- Level 2 — Unlocks at Level 91: Increases the damage dealt to a single enemy to 26% + 3% (SP-based) of their max HP.
- Level 3 — Unlocks at Level 151: Increases the damage dealt to a single enemy to 28% + 3% (SP-based) of their max HP.
- Level 4 — Unlocks at Level 211: Increases the damage dealt to a single enemy to 30% + 3% (SP-based) of their max HP.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Shemira's Energy recovery from attacks increases by 24% during battle. After summoning 3 ghosts, her Energy recovery from attacks increases by an extra 6%.

- Level 2: Shemira's Energy recovery from attacks increases by 32% during battle. After summoning 3 ghosts, her Energy recovery from attacks increases by an extra 8%.
- Level 3: Shemira's Energy recovery from attacks increases by 40% during battle. After summoning 3 ghosts, her Energy recovery from attacks increases by an extra 10%.

### Ex. Skill

**Spectral Barrier**
*Unlocks at Mythic+*

- Skill Range: Global

Whenever Shemira takes a total of 30% of her max HP in damage or reaches the max number of summoned ghosts, she sacrifices 1 ghost to gain a shield that lasts for 5s. The shield can absorb 250% (ATK-based) damage. When the shield expires, Shemira unleashes its remaining power again all enemies, dealing damage equal to the shield's remaining value.

- Level 2 — Unlocks at EX. +5: Increases the shield's value to 270% (ATK-based).
- Level 3 — Unlocks at EX. +10: When a ghost attacks its target during Shemira's Ultimate, it deals extra true damage equal to 3% of the target's max HP. This damage cannot exceed 90% (ATK-based). The attack also inflicts Max HP Reduction, lowering the target's max HP by the amount of damage dealt.
- Level 4 — Unlocks at EX. +15: Increases the shield's value to 300% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Each time a hero is defeated, Shemira summons 1 ghost.

## Silven - Heir of Glory

*Lightbearer · Marksman · Magic*

A Marksman with a strong sense of chivalry, skilled in using magic to control flying swords and manipulate gravity.

### Ultimate

**Aloft Edge**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Silven summons 6 flying blades. For the next 8s, normal attacks will launch the summoned blades at enemies, with each blade dealing 70% (ATK-based) + 9% (SP-based) damage.

- Level 2 — Unlocks at Level 51: Each blade deals 75% (ATK-based) + 9% (SP-based) damage.
- Level 3 — Unlocks at Level 111: Each blade deals 80% (ATK-based) + 9% (SP-based) damage.
- Level 4 — Unlocks at Level 171: Each blade deals 85% (ATK-based) + 9% (SP-based) damage.
- Level 5 — Unlocks at Level 231: Each blade deals 90% (ATK-based) + 9% (SP-based) damage.

### Skill1

**Gravity Collapse**
*Unlocks at Level 11*

- Cooldown: 0.125s
- Skill Range: 12 tiles

When a flying blade sent by Silven's normal attacks hits an enemy, it leaves a Blademark. After performing 4 normal attacks, Silven's next normal attack turns into Gravity Collapse on the enemy with the most Blademarks. Gravity Collapse deals 200% (ATK-based) + 30% (SP-based) damage, knocks the enemy down for 2s, and detonates all Blademarks on hat enemy to deal an extra 36% (ATK-based) + 3% (SP-based) damage. If Aloft Edge is active, increases the range of Gravity Collapse by 1 tile, and launches extra flying blades, dealing 48% (ATK-based) + 6% (SP-based) damage 6 times.

- Level 2 — Unlocks at Level 71: Increases the damage of Gravity Collapse to 220% (ATK-based) + 30% (SP-based). While Aloft Edge is active, increases damage per blade to 52 (ATK-based) + 6% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage of Gravity Collapse to 220% (ATK-based) + 30% (SP-based). While Aloft Edge is active, increases damage per blade to 56 (ATK-based) + 6% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage of Gravity Collapse to 220% (ATK-based) + 30% (SP-based). While Aloft Edge is active, increases damage per blade to 60 (ATK-based) + 6% (SP-based).

### Skill2

**Tempered Field**
*Unlocks at Level 31*

- Skill Range: 10 tiles

When a battle starts, Silven sets up a Tempered Field around himself, increasing his Ranged DEF by 48 while the field is active. Silven's flying blades sharpen when passing through the field, dealing extra true damage equal to 1.3% + 0.2% (SP-based) of the target's max HP, up to 14% (ATK-based) + 2% (SP-based). The field disappears if Silven moves, and will reappear after he stands still for 3s.

- Level 2 — Unlocks at Level 91: Increases extra true damage to 1.4% + 0.2% (SP-based) of the target's max HP, up to 16% (ATK-based) + 2% (SP-based).
- Level 3 — Unlocks at Level 151: Increases extra true damage to 1.4% + 0.2% (SP-based) of the target's max HP, up to 18% (ATK-based) + 2% (SP-based).
- Level 4 — Unlocks at Level 211: Increases extra true damage to 1.4% + 0.2% (SP-based) of the target's max HP, up to 20% (ATK-based) + 2% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Oath of Fealty**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

When Silven receives a temporary stat buff from an ally, he immediately recovers 300 Energy and permanently gains 4 Penetration. He also permanently increases the ATK SPD of both himself and that ally by 16. This effect can only by triggered once per ally.

- Level 2 — Unlocks at EX. +5: Increases the Penetration Silven gains to 6.
- Level 3 — Unlocks at EX. +10: After the effect triggers 2 times, Silven gains an extra 15% ATK.
- Level 4 — Unlocks at EX. +15: Increases the Penetration Silven gains to 8.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When up against powerful foes, Silven's knightly spirit kick in, allowing him to deal 25% more damage to enemies whose current HP ratio is higher than 50%.

## Silvina - The Taken Breath

*Graveborn · Rogue · Physical*

An Assassin who can prevent enemies from casting skills, and teleport to their side instantly at the start of battle.

### Ultimate

**Shadow Slayer**
*Unlocks at Level 1*

- Cooldown: 2s
- Initial Cooldown: 2s
- Skill Range: 1 Tiles
- Initial Energy: 400

Silvina deals 300% (ATK-based) + 50% (SP-based) damage to an enemy and reduces their Energy by 200.

- Level 2: Unlocks at level 51: Increases damage to 320% (ATK-based) + 50% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 340% (ATK-based) + 50% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 360% (ATK-based) + 50% (SP-based).
- Level 5: Unlocks at level 231: Increases the Energy reduction to 300.

### Skill1

**First Strike**
*Unlocks at Level 11*

- Skill Range: Global

Silvina marks the closest enemy in a symmetrical position, flashes next to them, and launches an attack when a battle starts, dealing 300% (ATK-based) + 25% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases damage to 320% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 340% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: This attack stuns the enemy for 5s.

### Skill2

**Blade Vortex**
*Unlocks at Level 31*

- Skill Range: 1 Tiles

Silvina's normal attack becomes Whirl Assault for the first 12s of battle. Each Whirl Assault deals 140% (ATK-based) + 10% (SP-based) damage. Defeating the marked enemy prolongs the Whirl Assault duration by 6 + 2 (SP-based)s.

- Level 2 — Unlocks at Level 91: Each Whirl Assault deals 150% (ATK-based) + 10% (SP-based) damage.
- Level 3 — Unlocks at Level 151: Each Whirl Assault deals 160% (ATK-based) + 10% (SP-based) damage.
- Level 4 — Unlocks at Level 211: Each Whirl Assault deals 170% (ATK-based) + 10% (SP-based) damage.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Increases Crit by 24 during battle.

- Level 2: Increases Crit by 32 during battle.
- Level 3: Increases Crit by 40 during battle.

### Ex. Skill

**Shield of Light**
*Unlocks at Mythic+*

- Skill Range: 1 Tiles

Silvina gains a shield that can block up to 450% (ATK-based) damage after casting First Strike.

- Level 2 — Unlocks at EX. +5: Increases shield value to 500% (ATK-based).
- Level 3 — Unlocks at EX. +10: When a marked enemy is defeated, Silvina frightens enemies within 2 tiles of the defeated enemy for 4s while Blade Vortex is in effect.
- Level 4 — Unlocks at EX. +15: Increases shield value to 600% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Silvina also reduces the target's Vitality by 60 for 3s with each Whirl Assault.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Silvina increases the damage dealt by First Strike by an extra 250% (ATK-based). While Blade Vortex is active, she gains 50 ATK SPD. Her normal attacks against the enemy marked by First Strike also deal extra damage equal to 12% (ATK-based) of the target's lost HP. The estra damage cannot exceed 240% (ATK-based). If an allied Isabella is deployed, whenever Silvina gains a shield from Shield of Light, she also grants Isabella a shield of equal value.

## Sinbad - Seaside Savant

*Lightbearer · Rogue · Physical*

An agile Rogue adept at assessing the battlefield and countering the enemy.

### Ultimate

**Whizzing Edge**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 300

Passive. Sinbad's skills also deal normal attack damage and his casting speed is affected by both his ATK SPD and Haste. Active. Sinbad lands as many hits as possible on the enemy over the next 3s, dealing 100% (ATK-based) + 15% (SP-based) damage per hit. After these successive attacks, he delivers one final strike that deals 240% (ATK-based) damage.

- Level 2 — Unlocks at Level 51: Increases the damage of each successive hit to 105% (ATK-based) + 15% (SP-based), and the final strike to 250% (ATK-based).
- Level 3 — Unlocks at Level 111: Increases the damage of each successive hit to 110% (ATK-based) + 15% (SP-based), and the final strike to 260% (ATK-based).
- Level 4 — Unlocks at Level 171: Increases the damage of each successive hit to 115% (ATK-based) + 15% (SP-based), and the final strike to 270% (ATK-based).
- Level 5 — Unlocks at Level 231: Increases the damage of each successive hit to 120% (ATK-based) + 15% (SP-based), and the final strike to 280% (ATK-based).

### Skill1

**Tracker's Instincts**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 6s
- Skill Range: Global

6s into a battle, Sinbad vaults behind his allies and starts assessing his enemies' strengths. He marks the enemy dealing the most damage as the "hitter" and the one taking the most damage as the "guard." These marks last for 30s. Sinbad then charges at the "hitter" and then the "guard", dealing 120% (ATK-based) + 10% (SP-based) damage to each target 4 times. The attack also reduces the "hitter's" ATK by 45% and increases the "guard's" damage taken by 25%. Both debuffs expire when their respective marks expire. When a marked enemy is defeated or when the marks expire, Sinbad starts to assess his enemies again and becomes unaffected during this time. The debuffs are reduces to 20% of the original effect when used against Bosses.

- Level 2 — Unlocks at Level 71: Reduce the "hitter's" ATK by 50% and increases the "guard's" damage taken by 30%.
- Level 3 — Unlocks at Level 131: Reduce the "hitter's" ATK by 55% and increases the "guard's" damage taken by 35%.
- Level 4 — Unlocks at Level 191: Reduce the "hitter's" ATK by 60% and increases the "guard's" damage taken by 40%.

### Skill2

**Duo Cut**
*Unlocks at Level 31*

- Cooldown: 4s
- Skill Range: 1 tile

Sinbad swings his double-headed blade twice, dealing 210% (ATK-based) + 20% (SP-based) damage per hit to his target.

- Level 2 — Unlocks at Level 91: Increases the damage of each hit to 220% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of each hit to 230% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of each hit to 240% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK SPD by 21 during battle.

- Level 2: Increases ATK SPD by 27 during battle.
- Level 3: Increases ATK SPD by 33 during battle.

### Ex. Skill

**Adaptive Prowess**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Sinbad studies the fighting styles of the "hitter" and the "guard" to strengthen the debuffs he applies. If the "hitter" deals more normal attack damage, Sinbad's debuff will reduce their ATK SPD by 60; if they deal more skill damage, the debuff will reduce their Energy Recovery efficiency by 60%. For the "guard", if they depend more on healing from allies or themselves, Sinbad's debuff will reduce their Vitality by 60; if they rely more on damage mitigations, the debuff will reduce their Phys DEF and Magic DEF by 30%.

- Level 2 — Unlocks at EX. +5: If the "hitter" deals more normal attack damage, Sinbad will reduce their ATK SPD by 80; if they deal more skill damage, he will reduce their Energy Recovery efficiency by 80% If the "guard" relies more on healing from allies or themselves, Sinbad will reduce their Vitality by 80; if they rely more on damage mitigations, he will reduce their Phys DEF and Magic DEF by 40%.
- Level 3 — Unlocks at EX. +10: If an enemy is marked as "hitter" or "guard" in two consecutive assessments, their ATK is further reduced by 20% if marked as "hitter", and they take 10% more damage if marked as "guard".
- Level 4 — Unlocks at EX. +15: Reduces the "hitter's" ATK by an extra 30%. Increases the "guard's" damage taken by an extra 15%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Duo Cut deals 140% (ATK-based) more damage to enemies marked as "hitter" or "guard."

## Smokey & Meerky - Wasteland Apothecary

*Mauler · Support · Magic*

A Support who can heal and imbue buffs to nearby allies continuously.

### Ultimate

**Special Aroma**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 2 tiles
- Initial Energy: 0

After the battle starts, Smokey & Meerky immediately create a special aroma within 2 tiles, continuously emitting its effects while channeling. While the aroma is present, Smokey & Meerky recover 50 Energy per second, and all allies inside the area of effect regain 21% (ATK-based) per second. Passive: Smokey & Meerky cannot maintain the aroma if they are under Control Effects and cannot recreate it for 4 seconds once it is interrupted. Active: Smokey & Meerky heal all allies within the aroma by 170% (ATK-based) + 15% (SP-based), and the aroma permanently enhances as follows: - Improved Aroma I: Expands the area of effect by 1 tile. - Improved Aroma II: Grants 30 haste to all allies within the aroma.

- Level 2: HP recovery increases to 24% (ATK-based) per second.
- Level 3: HP recovery increases to 27% (ATK-based) per second.
- Level 4: HP recovery increases to 29% (ATK-based) per second.
- Level 5: HP recovery increases to 31% (ATK-based) per second.

### Skill1

**Energizing Formula**
*Unlocks at Level 11*

- Skill Range: 5 tiles

Smokey & Meerky increase the ATK of all allies within the aroma by 16% + 1% (SP-based). Additionally, for each non-summoned ally affected, they recover 5 Energy per second.

- Level 2: ATK buff increases to 18% + 1% (SP-based).
- Level 3: Recover 8 additional Energy per second for every non-summoned ally affected.
- Level 4: ATK buff increases to 20% + 1% (SP-based).

### Skill2

**Quick Recovery**
*Unlocks at Level 31*

- Cooldown: 5s
- Initial Cooldown: 1s
- Skill Range: 2 tiles

Smokey & Meerky instantly heal all allies within the aroma by 90% (ATK-based) + 10% (SP-based).

- Level 2: Healing increases to 100% (ATK-based) + 10% (SP-based).
- Level 3: Healing increases to 110% (ATK-based) + 10% (SP-based).
- Level 4: Healing increases to 120% (ATK-based) + 10% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Smokey & Meerky increase their ATK by 6% during battle. If 3 or more non-summoned allies other than Smokey & Meerky are within the aroma, they increase their ATK by an additional 9%.

- Level 2: Smokey & Meerky increase their ATK by 8% during battle. If 3 or more non-summoned allies other than Smokey & Meerky are within the aroma, they increase their ATK by an additional 12%.
- Level 3: Smokey & Meerky increase their ATK by 10% during battle. If 3 or more non-summoned allies other than Smokey & Meerky are within the aroma, they increase their ATK by an additional 15%.

### Ex. Skill

**Withering Potion**
*Unlocks at Mythic+*

- Skill Range: 4 tiles

The Special Aroma gains a third upgrade, increasing its area of effect by 1 tile. Additionally, when the skill reaches its third enhancement for the first time, the aroma is empowered for 10 seconds, causing all enemies within range to lose 12% of their max HP per second. However, the HP lost cannot exceed 200% of Smokey & Meerky’s ATK.

- Level 2: Unlocks at Exclusive Weapon level 5: Enemy HP loss per second increases to 14%.
- Level 3: Unlocks at Exclusive Weapon level 10: Enemies in range stunned for 0.1s every time they lose HP.
- Level 4: Unlocks at Exclusive Weapon level 15: Enemy HP loss per second increases to 15%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Whenever Smokey & Meerky use Special Aroma, their healing is increased by 30% (ATK-based).

## Solise - Floral Wonder

*Wilder · Support · Magic*

A gentle but strong-minded Mage with a deep bond to nature, able to channel both healing and offensive magic at will.

### Ultimate

**Life's Embrace**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 450

Solise enters a nature-attuned state, releasing 3 waves of healing across the battlefield that each restores 140% (ATK-based) + 22% (SP-based) HP to affected allies. If an allied Bulbsprite is affected by one of her healing waves, it sends a water ring from its host' position, dealing 30% (ATK-based) + 3% (SP-based) damage to all enemies. Solide becomes unaffected while casting this skill.

- Level 2 — Unlocks at Level 51: Increases healing to 160% (ATK-based) + 22% (SP-based).
- Level 3 — Unlocks at Level 111: Increases healing to 180% (ATK-based) + 22% (SP-based).
- Level 4 — Unlocks at Level 171: Increases healing to 200% (ATK-based) + 22% (SP-based).
- Level 5 — Unlocks at Level 231: Increases healing to 220% (ATK-based) + 22% (SP-based).

### Skill1

**Lifebloom Buds**
*Unlocks at Level 11*

- Skill Range: Global

When a battle starts, Solise sends a Bulb to each non-summoned ally, blessing them with nature's gift. These Bulbs provide 40% (ATK-based) + 10% (SP-based) healing to their host every 3s. Solise becomes unaffected while casting this skill. During battle, each Bulb can store any excess healing its host receives. When this stores healing reaches 600% of Solise's initial ATK, the Bulb blooms into a Bulbsprite. The Bulbsprite permanently increases its host's ATK by a value equal to 15% + 1.5% (SP-based) of Solise' initial ATK. Even when Solise is defeated in battle, the effects from her Bulbs and Bulbsprites stay active. But they can't grow or respond to her anymore.

- Level 2 — Unlocks at Level 71: Increases the healing provided by a Bulb to 60% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the healing provided by a Bulb to 80% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the healing provided by a Bulb to 100% (ATK-based) + 10% (SP-based).

### Skill2

**Floral Favor**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 3s
- Skill Range: Global

Solise infuses her magic into potions to help restore 190% (ATK-based) + 25% (SP-based) HP to the weakest 2 allies. When Solise heals an ally who already has a Bulbsprite with them, her healing grants a permanent shield that absorbs 250% (ATK-based) + 25% (SP-based) damage. The shield value cannot exceed 900% (ATK-based).

- Level 2 — Unlocks at Level 91: Increases healing to 210% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 151: Increases healing to 230% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 211: Increases healing to 250% (ATK-based) + 25% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 10% during battle. Gains an extra 5% ATK when an allied Bulbsprite is present.

- Level 2: Increases ATK by 12% during battle. Gains an extra 8% ATK when an allied Bulbsprite is present.
- Level 3: Increases ATK by 14% during battle. Gains an extra 11% ATK when an allied Bulbsprite is present.

### Ex. Skill

**Resonant Bloom**
*Unlocks at Mythic+*

- Skill Range: Global

When a Bulb blooms into a Bulbsprite, it grants its host a permanent blessing, increasing their Phys & Magic DEF by a value equal to 4% of Solise's initial ATK. When the total excess healing a Bulbsprite's host receives reaches 600% of Solise's initial ATK, the Bulbsprite permanently levels up, and its host gains ATK equal to 7% of Solise's initial ATK. The Bulbsprite can be upgraded this way up to 3 times.

- Level 2 — Unlocks at EX. +5: Once a Bulb blooms into a Bulbsprite, its host gains Phys & Magic DEF equal to 6% of Solise's initial ATK.
- Level 3 — Unlocks at EX. +10: After a Bulbsprite reaches its max level, it permanently increases its host's max HP by 450% of Solise's initial ATK.
- Level 4 — Unlocks at EX. +15: Once a Bulb blooms into a Bulbsprite, its host gains Phys & Magic DEF equal to 8% of Solise's initial ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

While Solise is casting Life's Embrace, damage dealt by Bulbsprite triggers extra damage equal to 2% of the total excess healing it has stored during its Bulbsprite phase. The extra damage cannot exceed 110% of Solise's initial ATK.

## Sonja - Crimson Queenpin

*Lightbearer · Warrior · Physical*

A dashing Warrior who forms alliances and shares power with allies.

### Ultimate

**Tempest Thrusts**
*Unlocks at Level 1*

- Skill Range: 3 tiles
- Initial Energy: 0

Sonja delivers 8 Piercing Strikes on enemies in a designated frontal area (3-tile wide and 3-tile long), each dealing 35% (ATK-based) + 4% (SP-based) damage. Each strike also deals extra damage equal to 4% of the enemy's current HP, up to 160% of Sonja's own ATK. She then charges to the far end of the struck area, dealing 180% (ATK-based) + 20% (SP-based) damage to enemies within it. While casting this skill, Sonja is immune to all control effects.

- Level 2 — Unlocks at Level 51: Increases the damage of each Piercing Strike to 40% (ATK-based) + 4% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage of each Piercing Strike to 45% (ATK-based) + 4% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage of each Piercing Strike to 50% (ATK-based) + 4% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage of Sonja's charge to 220% (ATK-based) + 20% (SP-based).

### Skill1

**Crimson Covenant**
*Unlocks at Level 11*

- Skill Range: 1 tile

When a battle starts, Sonja forms Crimson Covenant with two allies placed to her left and right (prioritizing those in the front over those in the back), increasing their ATK by 10% + 1% (SP-based) and their Phys & Magic DEF by 15% + 1.5% (SP-based). While Crimson Covenant is active, the two allies gain an extra 3% + 0.3% (SP-based) ATK and 4% + 0.4% (SP-based) Phys & Magic DEF every 6s, stacking up to 6 times. Sonja is immune to all control effects while casting this skill. Crimson Covenant is terminated if either of the buffed allies is defeated. In this case, Sonja absorbs the accumulated stat bonuses from both allies, gaining them for herself until the battle ends.

- Level 2 — Unlocks at Level 71: Increases Crimson Covenant's initial ATK bonus to 13% + 1% (SP-based), and its initial Phys & Magic DEF bonus to 18% + 1.5% (SP-based).
- Level 3 — Unlocks at Level 131: Grants allies with Crimson Covenant an extra 4% + 0.3% (SP-based) ATK and 5% + 0.4% (SP-based) Phys & Magic DEF every 6s.
- Level 4 — Unlocks at Level 191: Increases Crimson Covenant's initial ATK bonus to 16% + 1% (SP-based), and its initial Phys & Magic DEF bonus to 21% + 1.5% (SP-based).

### Skill2

**Stunning Reception**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Sonja spins, slashing enemies within 1 tile twice with her cloak. Each slash deals 120% (ATK-based) + 10% (SP-based) damage and stuns the enemies hit for 1 + 0.1 (SP-based)s.

- Level 2 — Unlocks at Level 91: Increase the damage of each slash to 130% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 151: Increase the damage of each slash to 140% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 211: Extends the stun duration to 1.5 + 0.1 (SP-based)s.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Sonja increases her Haste by 7.2 during battle. She gains an extra 7.2 Haste after casting Tempest Thrusts for the first time.

- Level 2: Sonja increases her Haste by 9.6 during battle. She gains an extra 9.6 Haste after casting Tempest Thrusts for the first time.
- Level 3: Sonja increases her Haste by 12 during battle. She gains an extra 12 Haste after casting Tempest Thrusts for the first time.

### Ex. Skill

**Unbreakable Bond**
*Unlocks at Mythic+*

- Skill Range: Global

Sonja gains 100 extra Initial Energy. She permanently enhances Crimson Covenant after casting her first Tempest Thrusts. Instead of only gaining stat bonuses when a buffed ally is defeated, she continuously benefits from the accumulated stat bonuses while the buffed allies are alive.

- Level 2 — Unlocks at EX. +5: Increases Sonja's Initial Energy to 200.
- Level 3 — Unlocks at EX. +10: Enhancing the Crimson Covenant also reduces the damage taken by 40% for a covenant member if any other member is alive. 50% of the reduced damage is shared by other members, but this will not cause them to be defeated.
- Level 4 — Unlocks at EX. +15: Enhancing the Crimson Covenant also reduces damage shared by other members to 40% of the total amount reduced.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Sonja converts 20% of the damage dealt by Tempest Thrusts into self-healing.

## Soren - Silent Fury

*Mauler · Rogue · Physical*

A silent yet fierce Rogue, adept at using terrain to outmatch enemies.

### Ultimate

**Whirlwind Swing**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Soren selects a tile and rushes there to swing his weapon, dealing 250% (ATK-based) + 10% (SP-based) damage to adjacent enemies and knocking them back 1 tile. If the targets collide with allies, enemies, terrain, or battlefield borders along their path, they take 400% (ATK-based) + 20% (SP-based) damage and are stunned for 2.5s. This skill prioritizes targeting the tile that will cause the most enemies to collide when cast automatically.

- Level 2 — Unlocks at Level 51: Soren deals 400% (ATK-based) + 20% (SP-based) damage an stuns another enemy for 2.5s if the target knocked back by this skill collides with them.
- Level 3 — Unlocks at Level 111: Increases the collision damage to 410% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the collision damage to 420% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the collision damage to 430% (ATK-based) + 20% (SP-based).

### Skill1

**Repel Sweep**
*Unlocks at Level 11*

- Cooldown: 11s
- Skill Range: 1 tile

Soren swings his weapon to deal 180% (ATK-based) + 10% (SP-based) damage to an enemy in melee range, knocking them back 1 tile. If the target collides with allies, enemies, terrain, or battlefield borders along their path, they take 250% (ATK-based) + 20% (SP-based) damage and are stunned for 1.5s. Soren repositions himself to ensure maximum collisions between targets when casting this skill.

- Level 2 — Unlocks at Level 91: Increases base damage to 210% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the collision damage to 270% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Extends the stun duration upon collision to 2s.

### Skill2

**Deflecting Swing**
*Unlocks at Level 31*

- Skill Range: 1 tile

Soren reduces the damage taken from a single attack that exceeds 10% of his max HP by 70%, resetting the cooldown of Repel Sweep. This effect can be triggers once every 7 - 1 (SP-based)s.

- Level 2 — Unlocks at Level 71: Increases the DMG reduction ratio to 80%.
- Level 3 — Unlocks at Level 131: Increases the DMG reduction ratio to 90%.
- Level 4 — Unlocks at Level 191: Reduces the skill cooldown to 6 - 1 (SP-based)s.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: MIncreases Haste by 20 during battle.

### Ex. Skill

**Dusk Rejuvenation**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Soren gains 60 Haste and recovers 4% of his max HP and 40 Energy per second for 12s when his HP ratio drops below 60%. This effect can only be triggered once per battle.

- Level 2 — Unlocks at EX. +5: Soren removes all control effects when this skill is triggered. It can b triggered repeatedly in a single battle, with a cooldown of 25s.
- Level 3 — Unlocks at EX. +10: Increases the bonus Haste to 80 while this skill is active.
- Level 4 — Unlocks at EX. +15: Increases the HP recovery to 5% of max HP per second while this skill is active.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Increases the knockback distance of the Repel Sweep to 2 tiles when Deflecting Swing is triggered, dealing extra damage equal to 50% of the blocked damage.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): If an enemy hit by Whirlwind Swing or Repel Sweep collides with an any unit, terrain, or battlefield boundaries while being knocked back, restores 80 Energy to Soren. This also grants Soren a shield equal to 100% (ATK-based) for the rest of the battle and refreshes the cooldown of Deflecting Swing. This effect can be triggered once per skill cast.

## Sylphira - Sovereign of Song

*Celestial · Rogue · Magic*

A Rogue who commands the power of melody, capable of defeating enemies by playing different tunes.

### Ultimate

**Grand Finale**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Passive. Sylphira lights up 1 beats on her score every 1s. 1 extra beats light up whenever an enemy is affected by an interruption effect or defeated; each ally can trigger this once per second per enemy. Once 12 beats are lit, Sylphira activates her score, increasing her ATK by 50% + 4% (SP-based) and Haste by 25 + 2.5 (SP-based). In addition, the musical effect of the skill triggers Resonance, spreading the skill's effect to up to 2 enemies within 2 tiles of the target. Active. Sylphira glides into the 2-tile area with the most enemies, dealing 400% (ATK-based) + 40% (SP-based) damage to enemies within range and creating a 2-tile Harmonic Domain that lasts for 10 + 1 (SP-based)s. Enemies within the domain are silenced while Sylphira becomes unaffected as long as she remains inside. After that, she performs 5 musical phrases, dealing 120% (ATK-based) + 20% (SP-based) damage to her target and reducing their max HP by the same amount.

- Level 2 — Unlocks at Level 51: Increases the musical phrase damage to 130% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the musical phrase damage to 140% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the musical phrase damage to 150% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the musical phrase damage to 160% (ATK-based) + 20% (SP-based).

### Skill1

**Punishing Rhythm**
*Unlocks at Level 11*

- Cooldown: 14s
- Initial Cooldown: 5s
- Skill Range: 1 tile

Sylphira uses her tuning fork to perform Legato, striking the target with 3 rhythmic hits. Each hit deals 150% (ATK-based) + 20% (SP-based) damage to the target and reduces their Energy by 120.

- Level 2 — Unlocks at Level 71: Increases Legato's damage per hit to 160% (ATK-based) + 20% (SP-based); increases Energy reduction to 130.
- Level 3 — Unlocks at Level 131: Increases Legato's damage per hit to 170% (ATK-based) + 20% (SP-based); increases Energy reduction to 140.
- Level 4 — Unlocks at Level 191: Increases Legato's damage per hit to 180% (ATK-based) + 20% (SP-based); increases Energy reduction to 150.

### Skill2

**Piercing Silence**
*Unlocks at Level 31*

- Cooldown: 18s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Sylphira drives her tuning fork into the enemy, briefly controlling them and dealing 200% (ATK-based) + 20% (SP-based) damage. She then charges it with melody to trigger Staccato, dealing 320% (ATK-based) + 40% (SP-based) damage to the target and all nearby enemies within 1 tile while knocking them down for 2s. Sylphira is immune to control effects while casting this skill.

- Level 2 — Unlocks at Level 91: Increases the damage of Staccato to 340% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of Staccato to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of Staccato to 380% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Haste by 6 during battle. Every time she lights up a beat, she increases her Haste by 1. Once her score is activated, she further increases her Haste by 6.

- Level 2: Increases Haste by 8 during battle. Every time she lights up a beat, she increases her Haste by 1. Once her score is activated, she further increases her Haste by 8.
- Level 3: Increases Haste by 10 during battle. Every time she lights up a beat, she increases her Haste by 1. Once her score is activated, she further increases her Haste by 10.

### Ex. Skill

**Harmonic Refrain**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Once her score is activated, Sylphira starts playing it. The score then plays 1 times automatically every 8s. Every time the score plays, it removes all dispellable debuffs from Sylphira and restores 40% of her max HP and 250 Energy. While the score is active, collecting more beats makes it play 10% faster and further increases Sylphira's Haste by 3, up to 10 stacks.

- Level 2: Unlocks at Exclusive Equipment Level 5: Increases the HP recovered to 50%.
- Level 3: Increases the HP recovered to 50%.
- Level 4: When the score plays, it also deals true damage equal to 25% of max HP to the nearest 2 enemies within 2 tiles of Sylphira. This damage cannot exceed 1000% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Once her score is activated, Sylphira performs Tremolo to enhance her normal attacks. The enhanced normal attacks gain 50 Life Drain and deal extra true damage equal to 18% of the target's max HP. The extra true damage dealt cannot exceed 600% (ATK-based).

## Taichi & Agumon - Courage Duo

*Dimensional · Warrior · Physical*

Taichi is a fifth grader with strong leadership and the drive to take action, and he holds the Crest of Courage. His partner is Agumon, an energetic Digimon.

### Ultimate

**Gaia Force**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Agumon uses Baby Flame as his normal attack, dealing 150% (ATK-based) damage to an enemy. The first time Agumon uses his Ultimate, he Digivolves into Wargreymon, permanently increasing his HP by 100% and ATK by 50%, and unlocking new skills. When casting Ultimate as Wargreymon, he fires Gaia Force at his current target, dealing 160% (ATK-based) + 20% (SP-based) damage 7 times to enemies within 3 tiles of the target area. Damage dealt to enemies at the center is increased to 220% (ATK-based) + 30% (SP-based). Wargreymon is unaffected while casting this skill. Passive. Taichi does not directly ioin the battle, remaining invincible on the sidelines. Everv 3s. Taichi cheers for Agumon, restoring 150 Energy for him. If Agumon has not yet Digivolved into Wargreymon, the Energy restored by this cheer is increased by 250.

- Level 2 — Unlocks at Level 51: Increases Gaia Force's damage per hit to 170% (ATK-based) + 20% (SP-based); increases damage taken by enemies at the center to 240% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 111: Increases Gaia Force's damage per hit to 180% (ATK-based) + 20% (SP-based); increases damage taken by enemies at the center to 260% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 171: Increases Gaia Force's damage per hit to 190% (ATK-based) + 20% (SP-based); increases damage taken by enemies at the center to 280% (ATK-based) + 30% (SP-based).
- Level 5 — Unlocks at Level 231: Increases Gaia Force's damage per hit to 200% (ATK-based) + 20% (SP-based); increases damage taken by enemies at the center to 300% (ATK-based) + 30% (SP-based).

### Skill1

**Brave Tornado**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: Global

Wargreymon spins at high speed, piercing through all enemies one by one before returning to his original position. He deals 420% (ATK-based) + 40% (SP-based) damage to each enemy hit and stuns them for 2s. Wargreymon is invincible while casting this skill. Damage from this skill gains 60 extra DEF Penetration.

- Level 2 — Unlocks at Level 71: Increases damage dealt to every enemy in his path to 440% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage dealt to every enemy in his path to 460% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage dealt to every enemy in his path to 480% (ATK-based) + 40% (SP-based).

### Skill2

**Recovery Shield**
*Unlocks at Level 31*

- Cooldown: 14s
- Initial Cooldown: 9s
- Skill Range: Global

Wargreymon gains a shield equal to 700% (ATK-based) + 100% (SP-based) for 10s. While the shield is active, Wargreymon remains unaffected. When the shield expires, Wargreymon recovers HP equal to 150% (ATK-based) + 10% (SP-based) of the remaining shield value. When Agumon Digivolves into Wargreymon, Wargreymon immediately gains the shield from this skill.

- Level 2 — Unlocks at Level 91: Increases the shield value granted by this skill to 800% (ATK-based) + 100% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the shield value granted by this skill to 900% (ATK-based) + 100% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the shield value granted by this skill to 1000% (ATK-based) + 100% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 9% during battle. After assisting or defeating a non-summoned enemy, increases ATK by an extra 6%.

- Level 2: Increases ATK by 12% during battle. After assisting or defeating a non-summoned enemy, increases ATK by an extra 8%.
- Level 3: Increases ATK by 15% during battle. After assisting or defeating a non-summoned enemy, increases ATK by an extra 10%.

### Ex. Skill

**Dramon Killer**
*Unlocks at Mythic+*

- Cooldown: 10s
- Initial Cooldown: 4s
- Skill Range: 1 tile

Wargreymon slashes the enemy 3 times, with each slash causing them to lose 140% (ATK-based) HP. If only 1 enemy remains on the battlefield and their HP is below 650% (ATK-based), Wargreymon instead dashes through the enemy and instantly defeats them.

- Level 2 — Unlocks at EX. +5: :Increases the HP loss caused to 160% (ATK-based).
- Level 3 — Unlocks at EX. +10: When Wargreymon deals damage to an enemy with a skill or normal attack, he deals extra damage equal to 15% of the enemy's lost HP. This extra damage cannot exceed Wargreymon's 180% (ATK-based).
- Level 4 — Unlocks at EX. +15: Increases the HP loss caused to 180% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, Wargreymon shares the power of courage with allies, increasing his own ATK and the ATK of all allies positioned behind him by 25% of his ATK for 20s. If Gabumon receives the power of courage, he gains 300 extra Energy.

## Talene - Resurging Flame

*Celestial · Mage · Magic*

An elegant Mage who specializes in converting HP into magic power and possesses the ability of self-resurrection.

### Ultimate

**Divine Conflagration**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Talene flies to a designated tile in the center of the battlefield, consumes 12.5% of her max HP and 250 Energy per second to shoot a 5-tile flame, dealing 150% + 20% (SP-based) damage and extra damage equal to 170% + 5% (SP-based) of her lost HP to enemies within range. The extra damage is shared among all hit enemies. Talene can cast this skill even when she is out of Energy, but the HP consumed per second will increase to 20% This skill ends when there are no more enemies within range.

- Level 2 — Unlocks at Level 51: Increases damage dealt per second to 160% (ATK-based) + 20% (SP-based) and extra damage to 190% (ATK-based) + 5% (SP-based) of her lost HP.
- Level 3 — Unlocks at Level 111: Increases damage dealt per second to 170% (ATK-based) + 20% (SP-based) and extra damage to 210% (ATK-based) + 5% (SP-based) of her lost HP
- Level 4 — Unlocks at Level 171: Increases damage dealt per second to 180% (ATK-based) + 20% (SP-based) and extra damage to 230% (ATK-based) + 5% (SP-based) of her lost HP
- Level 5 — Unlocks at Level 231: Increases damage dealt per second to 190% (ATK-based) + 20% (SP-based) and extra damage to 250% (ATK-based) + 5% (SP-based) of her lost HP

### Skill1

**Radiant Resurgence**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: Global

Passive. Whenever Talene loses 10% of her max HP, she will release a warm current that restores 40% (ATK-based) HP for the weakest allied hero. Whenever she restores 10% of her max HP, she will unleash a torrent that deals 50% (ATK-based) damage to the healthiest enemy. Active. Talene consumes 20% of her max HP to summon Divine Fire in the area with the most enemies, dealing 200% (ATK-based) + 10% (SP-based) damage that comes with an extra 40 + 3 (SP-based) Life Drain to adjacent enemies.

- Level 2 — Unlocks at Level 71: Increases damage dealt to 215% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage dealt to 230% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage dealt to 240% (ATK-based) + 10% (SP-based).

### Skill2

**Blazing Ascension**
*Unlocks at Level 31*

- Skill Range: 3 tiles

Talene transforms into a ball of flame whenever she is defeated. During this state, she cannot be attacked as she is not considered alive, and she can restore 8% of her max HP per second as well as benefit from allies' skills When her HP reaches above 65%, she will resurrect and bring about an explosion, dealing 150% (ATK-based) + 10% (SP-based) damage to enemies within 2 tiles and knocking them 1 tile back. After each resurrection, her Vitality during the flame state will be reduced permanently by 33.

- Level 2 — Unlocks at Level 91: After each resurrection, Talene's Vitality will be reduced by 32.
- Level 3 — Unlocks at Level 151: After each resurrection, Talene's Vitality will be reduced by 31
- Level 4 — Unlocks at Level 211: After each resurrection, Talene's Vitality will be reduced by 30.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Talene increases her ATK by 8% for up to 32% whenever she has consumed 50% of her max HP.

- Level 2: Talene increases her ATK by 9% for up to 36% whenever she has consumed 50% of her max HP.
- Level 3: Talene increases her ATK by 10% for up to 40% whenever she has consumed 50% of her max HP.

### Ex. Skill

**Pyre of Renewal**
*Unlocks at Mythic+*

- Skill Range: Global

Talene grants Pyre of Renewal to the frontmost allied hero other than herself from the beginning of the battle until the end. Pyre of Renewal carrier will deal damage equal to 50% of their ATK per second to adjacent enemies and restore HP equal to 25% of their damage dealt. Every time the carrier is healed by an amount equal to 500% of their ATK, a kindling will be generated next to them to permanently enhance Talene's Pyre of Renewal, increasing its damage dealt by 50% for up to 3 stacks.

- Level 2 — Unlocks at EX. +5: Increases Pyre of Renewal carrier's damage dealt to adjacent enemies to 55% of their ATK, and HP recovery to 30% of their damage dealt.
- Level 3 — Unlocks at EX. +10: Increases Pyre of Renewal carrier's damage dealt to adjacent enemies to 60% of their ATK, and HP recovery to 35% of their damage dealt.
- Level 4 — Unlocks at EX. +15: When Pyre of Renewal reaches the maximum number of stacks and its carrier is defeated, all stacks will be consumed to transform the carrier into a ball of flame. The carrier will then resurrect in 3s with 50% of their max HP. This effect can only be triggered once in each battle.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Talene increases her HP recovered per second to 15% while in the flame state when defeated for the first time in a battle.

## Tasi - Fairy of Dreams

*Wilder · Mage · Magic*

A lively and agile Mage, skilled at inflicting control effects on multiple enemies.

### Ultimate

**Eternal Dreamscape**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Tasi summons a dream that lasts for 3.5 + 0.5 (SP-based)s, hypnotizing all enemies. Hypnotized enemies cannot move or act and take 70% (ATK-based) + 12% (SP-based) damage per second.

- Level 2 — Unlocks at Level 51: Increases damage per second to 80% (ATK-based) + 12% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage per second to 90% (ATK-based) + 12% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage per second to 100% (ATK-based) + 12% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage per second to 110% (ATK-based) + 12% (SP-based).

### Skill1

**Dream Dance**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 3s
- Skill Range: 10 tiles

Tasi consumes 10% of her current HP to deal damage equal to 110% + 10% (SP-based) of her consumed HP to adjacent enemies, stunning them for 0.5s. The damage dealt will be no less than 60% (ATK-based). She then flies to the farthest enemy and applies the same effect to adjacent enemies. However, the second hit on the same enemy will deal only 50% of the original damage.

- Level 2 — Unlocks at Level 71: Increases damage to 120% + 10% (SP-based) of her consumed HP.
- Level 3 — Unlocks at Level 131: Increases damage to 130% + 10% (SP-based) of her consumed HP.
- Level 4 — Unlocks at Level 191: Increases damage to 140% + 10% (SP-based) of her consumed HP.

### Skill2

**Fluttering Dream**
*Unlocks at Level 31*

- Skill Range: Global

Tasi enters her dream realm and transforms into a butterfly upon losing 50% (HP-based) HP. In this form, she becomes invincible, recovering 120% (ATK-based) + 10% (SP-based) HP per second while dealing 45% (ATK-based) + 5% (SP-based) damage to adjacent enemies. This effect lasts for 3s, and Tasi can cast this skill up to 2 times in one battle.

- Level 2 — Unlocks at Level 91: Increases damage per second to 50% (ATK-based) + 5% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage per second to 55% (ATK-based) + 5% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage per second to 60% (ATK-based) + 5% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Tasi increases her ATK by 9% during battle. After casting Eternal Dreamscape, she gains an extra 6% ATK while the dream lasts.

- Level 2: Tasi increases her ATK by 12% during battle. After casting Eternal Dreamscape, she gains an extra 8% ATK while the dream lasts.
- Level 3: Tasi increases her ATK by 15% during battle. After casting Eternal Dreamscape, she gains an extra 10% ATK while the dream lasts.

### Ex. Skill

**Shimmering Dust**
*Unlocks at Mythic+*

- Skill Range: Global

Tasi gains 70 Haste and reduces damage taken by 90% for 5s after casting Eternal Dreamscape. During this time, Dream Dance no longer costs Tasi's HP to cast and has no cooldown. Its damage counts as if Tasi had consumed 10% of her current HP, and she will prioritize targeting the farthest hypnotized enemy.

- Level 2 — Unlocks at EX. +5: Gains 100 Haste after casting Eternal Dreamscape.
- Level 3 — Unlocks at EX. +10: Adds 40 extra Penetration when dealing damage to hypnotized enemies with Dream Dance.
- Level 4 — Unlocks at EX. +15: Gains 130 Haste after casting Eternal Dreamscape.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Tasi gains an extra attempt to cast Fluttering Dream each time she assists or kills a non-summoned enemy.

## Temesia - Lightsavior

*Lightbearer · Tank · Physical*

A fearless Tank excels at sustainable charging and smashing the enemies' backline.

### Ultimate

**Knight's Heart**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 0

Passive. Temesia does not perform normal attacks. Instead, she selects the farthest enemy and charges toward them dealing 125% (ATK-based) damage + 10% (SP-based) damage to all enemies in her path. Upon reaching the target, she changes direction and restores 180 Energy. Temesia's attack animation speed is not affected by her ATK SPD or Haste. Each point of ATK SPD or Haste increases her charge damage by 1%. Active. Temesia summons her mount Dawn to leap forward, dealing 300% (ATK-based) damage to adjacent enemies and knocking them down. Her charge speed will be increased by 10% (ATK-based) afterward, up to 2 stacks.

- Level 2 — Unlocks at Level 51: Increases damage dealt by Temesia's charge to 130% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 111: Increases damage dealt by Temesia's charge to 140% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 171: Increases damage dealt by Temesia's charge to 150% (ATK-based) + 10% (SP-based).
- Level 5 — Unlocks at Level 231: Increases damage dealt by Temesia's charge to 160% (ATK-based) + 10% (SP-based).

### Skill1

**Iron Heel**
*Unlocks at Level 11*

- Skill Range: 2 tiles

Temesia commands her mount Down to kick an enemy while changing the charge direction, dealing 150% (ATK-based) + 15% (SP-based) damage and inflicting an interruption effect. Reduces the enemy's damage dealt by 15% (ATK-based) for 5s.

- Level 2 — Unlocks at Level 71: Restores 10% (ATK-based) of lost HP when changing the charge direction.
- Level 3 — Unlocks at Level 131: Increases damage to 160% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 170% (ATK-based) + 15% (SP-based).

### Skill2

**Courage Sword**
*Unlocks at Level 31*

- Cooldown: 15s
- Skill Range: 3 tiles

Temesia wields her broadsword to attack adjacent enemies four times while charging, dealing damage that is equal to 40% (ATK-based) + 5% (SP-based) of the targets' ATK. Each damage doesn't exceed 70% (ATK-based) + 7% (SP-based) of her ATK.

- Level 2 — Unlocks at Level 91: Each damage is increased to 45% (ATK-based) + 5% (SP-based) of the targets' ATK.
- Level 3 — Unlocks at Level 151: Each damage is increased to 50% (ATK-based) + 5% (SP-based) of the targets' ATK.
- Level 4 — Unlocks at Level 211: Each damage is increased to 60% (ATK-based) + 5% (SP-based) of the targets' ATK..

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Temesia increases her ATK by 11% (ATK-based) during battle. She also gains an extra 2% ATK the first time she casts Knight's Heart.

- Level 2: Temesia increases her ATK by 14% (ATK-based) during battle. She also gains an extra 3% ATK the first time she casts Knight's Heart.
- Level 3: Temesia increases her ATK by 18% (ATK-based) during battle. She also gains an extra 4% ATK the first time she casts Knight's Heart.

### Ex. Skill

**Invincible Fury**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Temesia permanently becomes Unaffected after casting Knight's Heart 2 times, turning the charge damage into true damage.

- Level 2 — Unlocks at EX. +5: Restores 1% of her max HP per second under this status.
- Level 3 — Unlocks at EX. +10: Restores 1.2% of her max HP per second under this status.
- Level 4 — Unlocks at EX. +15: Restores 1.4% of her max HP per second under this status.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Reduces the enemy's Phys DEF by 1% when hit by Knight's Heart, up to 6 stacks.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Temesia takes 30% less damage while charging. Her Iron Heel skill also deals extra damage equal to 30% of the target's max HP while granting her a 300% (ATK-based) shield. The extra damage cannot exceed 600% (ATK-based).

## Thador - Ironsworn General

*Wilder · Tank · Physical*

A tough and reliable Tank who can summon ritual zones.

### Ultimate

**Moonveil Manifest**
*Unlocks at Level 1*

- Skill Range: 0 tiles
- Initial Energy: 400

Thador slams the ground with his shield, dealing 320% (ATK-based) + 30% (SP-based) damage to enemies within 2 tiles and conjuring a ritual zone for the Moonveil Rite. The ritual zone lasts for 12s and reduces the Crit DMG DEF of enemies within by 40. When enemies have accumulated damage totaling 1500% of Thador's initial ATK while inside the zone, he unleashes a shadow eruption dealing 160% of Team ATK damage to each enemy inside the zone. Each ally is then healed for 80% of the eruption's total damage dealt. The eruption can trigger once per Moonveil Rite.

- Level 2 — Unlocks at Level 51: Increases the damage of the eruption to 170% of the Team ATK.
- Level 3 — Unlocks at Level 111: Increases the damage of the eruption to 180% of the Team ATK.
- Level 4 — Unlocks at Level 171: Increases the damage of the eruption to 190% of the Team ATK.
- Level 5 — Unlocks at Level 231: Increases the damage of the eruption to 200% of the Team ATK.

### Skill1

**Darkmoon Pact**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Passive. During battle preparation, Thador designates the ally placed 1 tile behind him as his lieutenant. While Thador remains alive, his lieutenant gains 15 + 1.5 (SP-based) Crit. Active. Thador grants both himself and his lieutenant a shield that absorbs 350% (ATK-based) + 35% (SP-based) damage for 8s.

- Level 2 — Unlocks at Level 71: Increases the shield value granted by this skill to 360% (ATK-based) + 35% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the shield value granted by this skill to 370% (ATK-based) + 35% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the shield value granted by this skill to 380% (ATK-based) + 35% (SP-based).

### Skill2

**Crescent Cleave**
*Unlocks at Level 31*

- Cooldown: 6s
- Initial Cooldown: 1s
- Skill Range: 2 tiles

Thador swings his curved blade in a 2-tile crescent arc, dealing 310% (ATK-based) + 30% (SP-based) damage to enemies in front of him and knocking them down for 1.5s.

- Level 2 — Unlocks at Level 91: Increases damage to 320% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 330% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 340% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Reduces damage taken by 12% during battle.

- Level 2: Reduces damage taken by 16% during battle.
- Level 3: Reduces damage taken by 20% during battle.

### Ex. Skill

**Umbral Descent**
*Unlocks at Mythic+*

- Skill Range: Global

When Thador's lieutenant casts Ultimate for the first time, Thador summons the Darkmoon over the battlefield. While active, the Darkmoon deals 80% (ATK-based) damage to each enemy every 0.5s and reduces their Phys & Magic DEF by 55%. After 6s, the Darkmoon fades, dealing 520% (ATK-based) damage to each enemy. This effect can trigger once per battle.

- Level 2 — Unlocks at EX. +5: Increases damage when the effect ends to 540% (ATK-based).
- Level 3 — Unlocks at EX. +10: Grants Thador's lieutenant 350 Energy when a battle starts.
- Level 4 — Unlocks at EX. +15: Increases damage when the effect ends to 560% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Thador restores 5% of his max HP every second as long as his lieutenant is alive.

## Thoran - Fallen King

*Graveborn · Tank · Physical*

A Tank who can revive himself and reflect damage back to attackers.

### Ultimate

**Soul Retaliation**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: 1 Tiles
- Initial Energy: 200

Thoran charges up for a moment to slash at enemies within range, dealing 200% (ATK-based) + 20% (SP-based) damage plus 180% (ATK-based) of the damage received during the charge. He also gains 20% Life Drain. Thoran is Unaffected while casting this skill.

- Level 2: Unlocks at level 51: Increases additional damage to 200% (ATK-based) of the damage received during the charge.
- Level 3: Unlocks at level 111: Thoran's soul will complete the slash if this skill is interrupted.
- Level 4: Unlocks at level 171: Increases additional damage to 220% (ATK-based) of the damage received during the charge.
- Level 5: Unlocks at level 231: Increases additional damage to 240% (ATK-based) of the damage received during the charge.

### Skill1

**Soul Plunder**
*Unlocks at Level 11*

- Cooldown: 15s
- Initial Cooldown: 3s
- Skill Range: Global

Thoran targets the non-soul-plundered enemy with the highest HP and drains 18% + 1.5% (SP-based) of the target's current HP to increase his max HP by the same amount. He also causes this target to receive 13% more damage for the rest of the battle. Drained HP limit: 600% (ATK-based) of Thoran's ATK.

- Level 2: Unlocks at level 71: Increases drained HP to 20% + 1.5% (SP-based) of the enemy's current HP.
- Level 3: Unlocks at level 131: Increases the enemy's received damage to 16% for the rest of the battle.
- Level 4: Unlocks at level 191: Increases the enemy's received damage to 17% for the rest of the battle.
- Level 5: Enhancement: Thoran's Ultimate drains an additional 20% of the current HP from all enemies affected by Soul Plunder to increase his max HP by the same amount.

### Skill2

**Resurrection**
*Unlocks at Level 31*

- Skill Range: 2 Tiles

Thoran will resurrect with 40% (HP-based) + 4% (SP-based) HP restored after a short time when defeated. This effect can be triggered once per battle.

- Level 2: Unlocks at level 91: Thoran can revive himself with 50% (HP-based) + 4% (SP-based) HP.
- Level 3: Unlocks at level 151: Thoran can revive himself with 60% (HP-based) + 4% (SP-based) HP.
- Level 4: Unlocks at level 211: Gains 500 Energy when the skill is triggered.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Thoran's normal attacks and skills increase his Energy Recovery by 24%. His Energy Recovery is increased by an extra 6% when Resurrection is not triggered.

- Level 2: Increases Energy Recovery to 32%; additional increase when Resurrection is not triggered to 8%.
- Level 3: Increases Energy Recovery to 40%; additional increase when Resurrection is not triggered to 10%.

### Ex. Skill

**Soul Pact**
*Unlocks at Mythic+*

- Skill Range: Global

Before a battle starts, Thoran signs a pact with the ally 1 tile behind him, agreeing to take 50% of the damage for this ally until the battle ends. When Thoran takes a fatal blow, this ally sacrifices 85% of their current HP to save and heal Thoran by 150% of this amount. After that, Thoran no longer takes damage for this ally.

- Level 2 — Unlocks at EX. +5: 25% of the damage dealt by this ally heals Thoran when the pact exists.
- Level 3 — Unlocks at EX. +10: Increases the healing amount that Thoran receives from the ally's damage dealt to 30%.
- Level 4 — Unlocks at EX. +15: Increases the healing amount that Thoran receives from the ally's damage dealt to 35%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Thoran drains another 20% of the current HP from all enemies affected by Soul Plunder when casting Soul Retaliation, increasing his max HP by the same amount.

## Tilaya - Wild Blade

*Wilder · Warrior · Physical*

A Warrior with a massive sword who fights by harnessing the power of plants.

### Ultimate

**Wrath of the Wilds**
*Unlocks at Level 1*

- Skill Range: 2 tiles
- Initial Energy: 0

Passive. When a battle starts, Tilaya loses 70% HP and gains Vine Ward, a shield that blocks up to 120% (HP-based) + 12% (SP-based) damage. Vine War automatically recovers 10% (HP-based) + 1% (SP-based) shield value every second and makes Tilaya unaffected while active. When Vine Ward breaks, it enter a 3s cooldown, after which its shield value is restored to 45% (HP-based). Active. Tilaya swings her greatsword 8 times, hitting enemies within a 2-tile arc in front. Each swing deals 60% (ATK-based) damage tiwce. While casting this skill, Tilaya reduces her damage taken 70%; every time she takes 4 hits, she performs an additional swing, up to 12 swings total. If no enemies are within range, Tilaya charges toward the nearest enemy and continues casting this skill. Tilaya's Haste stat does not affect this skill when used actively.

- Level 2 — Unlocks at Level 51: Increases each swing hit's damage to 65% (ATK-based) when this skill is used actively.
- Level 3 — Unlocks at Level 111: Increases each swing hit's damage to 70% (ATK-based) when this skill is used actively.
- Level 4 — Unlocks at Level 171: Increases each swing hit's damage to 75% (ATK-based) when this skill is used actively.
- Level 5 — Unlocks at Level 231: Increases each swing hit's damage to 80% (ATK-based) when this skill is used actively.

### Skill1

**Mighty Slash**
*Unlocks at Level 11*

- Cooldown: 6s
- Initial Cooldown: 2s
- Skill Range: 1 tile

Tilaya charges briefly and launches a powerful strike on her target, dealing 220% (ATK-based) damage. If Vine Ward is active, she restores its shield value by 160% + 15% (SP-based) of the damage dealt.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 230% (ATK-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 240% (ATK-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 250% (ATK-based).

### Skill2

**Wildwood Resonance**
*Unlocks at Level 31*

- Cooldown: 15s
- Skill Range: 1 tile

Tilaya's greatsword resonates with nearby plants, causing her attacks to deal extra damage equal to 6% + 1% (SP-based) of her curent shield value for 10s. This extra damage cannot exceed 200% (ATK-based). When Tilaya casts this skill, the duration of the resonance is extended by 3.5s for each ally within 2 tiles.

- Level 2 — Unlocks at Level 91: Increases the extra damage to 7% + 1% (SP-based) of Tilaya's current shield value.
- Level 3 — Unlocks at Level 151: Increases the extra damage to 8% + 1% (SP-based) of Tilaya's current shield value.
- Level 4 — Unlocks at Level 211: Increases the extra damage to 9% + 1% (SP-based) of Tilaya's current shield value.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increase Vitality by 11 during battle.

- Level 2: Increase Vitality by 15 during battle.
- Level 3: Increase Vitality by 19 during battle.

### Ex. Skill

**Verdant Growth**
*Unlocks at Mythic+*

- Skill Range: 1 tile

The first time Vine Ward breaks, it instantly recover 120% (HP-based) shield value without triggering its cooldown. For subsequent Vine Ward breaks, the shield value recovered after cooldown is increased to 60% (HP-based).

- Level 2 — Unlocks at EX. +5: Increases the shield value recovered after Vine Ward's cooldown to 70% (HP-based).
- Level 3 — Unlocks at EX. +10: After Vine Ward remains active for 15s, its bond with nature deepens. While active, it increases the max HP by 40% and Phys & Magic DEF by 60% for all allies within 2 tiles. The max HP gained from this effect cannot exceed 80% of Tilaya's initial max HP.
- Level 4 — Unlocks at EX. +15: Increases the shield value recovered after Vine Ward's cooldown to 80% (HP-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Increases Vine Ward's shield value recover to 15% (HP-based) per second while Tilaya casts her Ultimate.

## Ulmus - Grove Keeper

*Wilder · Tank · Physical*

A resilient Tank who can withstand attacks and become more offensive in battle.

### Ultimate

**Ancient Tenacity**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 0

Passive. When Ulmus' HP ratio drops below 30% for the first time, he retreats to the backline and takes root to recover 30% (HP-based) + 2% (SP-based) HP. When rooted, Ulmus is Unaffected and unable to move. His normal attacks become ranged and deal an additional 50% damage to enemies surrounding the primary target. Active. Ulmus attacks an enemy, knocking the target and adjacent enemies into the air, dealing 200% (ATK-based) + 20% (SP-based) damage plus an extra 4% (HP-based) damage. This skill prioritizes the area with the most enemies within his attack range.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to 210% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt to 220% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt to 230% (ATK-based) + 20% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt to 240% (ATK-based) + 20% (SP-based).

### Skill1

**Verdant Barrier**
*Unlocks at Level 11*

- Cooldown: 14s
- Initial Cooldown: 3s
- Skill Range: Global

Ulmus gains a 25% (HP-based) + 3% (SP-based) shield that lasts 10s. When the shield breaks, it deals 160% (ATK-based) + 15% (SP-based) damage to surrounding enemies. If Ulmus is rooted, he will grant the shield to the frontmost ally instead.

- Level 2 — Unlocks at Level 71: Increases the shield value to 28% (HP-based) + 3% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the shield value to 32% (HP-based) + 3% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the shield value to 35% (HP-based) + 3% (SP-based).

### Skill2

**Way of the Forest**
*Unlocks at Level 31*

- Skill Range: Global

Passive. Ulmus recovers 3.5% + 0.5% (SP-based) of his lost HP per second. When rooted, he will instead recover 30 + 4 (SP-based) Energy per second.

- Level 2 — Unlocks at Level 91: Increases the HP recovery per second to 4% + 0.5% (SP-based), or the Energy recovery to 32 + 4 (SP-based).
- Level 3 — Unlocks at Level 151: Increases the HP recovery per second to 4.5% + 0.5% (SP-based), or the Energy recovery to 34 + 4 (SP-based).
- Level 4 — Unlocks at Level 211: Increases the HP recovery per second to 5% + 0.5% (SP-based), or the Energy recovery to 36 + 4 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases max HP by 17% during battle.

- Level 2: Increases max HP by 23% during battle.
- Level 3: Increases max HP by 29% during battle.

### Ex. Skill

**Prowling Roots**
*Unlocks at Mythic+*

- Skill Range: Global

Ulmus extends his roots to trap vulnerable enemies on the battlefield. Whenever an enemy target is knocked down, knocked into the air or affected by other displacement effects, Ulmus binds the target to the ground, increasing the knockdown duration by 2 and dealing 80% (ATK-based) damage. This effect can only affect the same enemy once every 10s.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt to 100%.
- Level 3 — Unlocks at EX. +10: Gains 60 Life Drain when dealing damage with this skill.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt to 120%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Ulmus knocks back adjacent enemies by 1 tile when the shield granted by Verdant Barrier breaks or vanishes.

## Vala - Phantom of Oakenfell

*Lightbearer · Rogue · Physical*

An Assassin who can switch between ranged attack and melee attack modes during battles, and pose a huge threat to backline enemies.

### Ultimate

**Swift Shift**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

When Vala casts the skill at an empty tile, she jumps to the tile and switches to Skyblaster Mode. She prioritizes shooting the marked enemy, dealing 450% (ATK-based) + 40% (SP-based) damage and stunning them for 4s. When Vala casts the skill at an enemy, she switches to Sword Mode. She rushes to slash the target, dealing 420% (ATK-based) + 25% (SP-based) true damage. And all her normal attacks become melee attacks. In Auto Battle, Vala switches to Sword Mode and prioritizes the marked enemy if their HP ratio is lower than 50%. Otherwise, she switches to Skyblaster Mode to shoot the enemy and remains at a safe distance.

- Level 2 — Unlocks at Level 51: In Skyblaster Mode, Vala deals 40% more damage to enemy with a HP ratio higher than 50%.
- Level 3 — Unlocks at Level 111: In Sword Mode, Vala's normal attacks and skills deal extra damage to enemy with a HP ratio lower than 50%. Damage dealt equals to 10% of the target's lost HP, up to 300% of Vala's ATK.
- Level 4 — Unlocks at Level 171: In Skyblaster Mode, Vala deals 45% more damage to enemy with a HP ratio higher than 50%.
- Level 5 — Unlocks at Level 231: In Sword Mode, Vala's normal attacks and skills deal extra damage to enemy with a HP ratio lower than 50%. Damage dealt equals to 12% of the target's lost HP, up to 300% of Vala's ATK.

### Skill1

**Notice Beforehand**
*Unlocks at Level 11*

- Skill Range: Global

Vala sends a notice to mark the farthest enemy when a battle starts. She prioritizes attacking the noticed enemy, absorbing 90 + 10 (SP-based) Energy for each hit. When the noticed enemy is defeated, Vala sends a new notice to mark the farthest enemy if she is in Skyblaster Mode or to the nearest if she is in Sword Mode.

- Level 2 — Unlocks at Level 71: Increases Energy absorbed to 100 + 10 (SP-based).
- Level 3 — Unlocks at Level 131: Increases Energy absorbed to 110 + 10 (SP-based).
- Level 4 — Unlocks at Level 191: Increases Energy absorbed to 120 + 10 (SP-based).

### Skill2

**Checkmate**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: 7 tiles

In Skyblaster Mode, Vala shoots with an exclusive anesthetic bullet, dealing 230% (ATK-based) + 20% (SP-based) damage to an enemy and reducing their Haste by 60 for 8s. In Sword Mode, Vala hits the enemy 3 times, dealing 100% (ATK-based) + 8% (SP-based) damage each hit and stunning them for 1s.

- Level 2 — Unlocks at Level 91: Increases bullet damage to 240% (ATK-based) + 20% (SP-based) or each sword hit damage to 105% (ATK-based) + 8% (SP-based).
- Level 3 — Unlocks at Level 151: Increases bullet damage to 250% (ATK-based) + 20% (SP-based) or each sword hit damage to 110% (ATK-based) + 8% (SP-based).
- Level 4 — Unlocks at Level 211: Increases bullet damage to 260% (ATK-based) + 20% (SP-based) or each sword hit damage to 115% (ATK-based) + 8% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Vala increases her ATK by 9% during battle. She also gains an extra 3% ATK every time a non-summoned enemy is defeated.

- Level 2: Vala increases her ATK by 12% during battle. She also gains an extra 4% ATK every time a non-summoned enemy is defeated.
- Level 3: Vala increases her ATK by 15% during battle. She also gains an extra 5% ATK every time a non-summoned enemy is defeated.

### Ex. Skill

**Night Maneuver**
*Unlocks at Mythic+*

- Skill Range: 3 tiles

Vala blends into the darkness when the marked enemy is defeated, making her untargetable until all other allies are defeated. During this time, her movement speed increases by 60% and Haste by 80 for 10s.

- Level 2 — Unlocks at EX. +5: Increases her movement speed by 80% and Haste by 100 when in darkness.
- Level 3 — Unlocks at EX. +10: Recovers 40% of her max HP when the marked enemy is defeated.
- Level 4 — Unlocks at EX. +15: Increases her movement speed by 90% and Haste by 120 when in darkness.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Vala increases her damage dealt to the marked enemy by 10%.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Enemies marked by Notice Beforehand deal 20% less damage. While in Skyblaster mode, Vala gains 100 more Energy every time she attacks the marked enemy. In Sword mode, she instead gains an extra 30 Execution.

## Valen - Roving Swordsman

*Lightbearer · Warrior · Physical*

A Warrior who is skilled at dealing AoE damage and becomes stronger under his enhanced mode.

### Ultimate

**Thunder Swordwork**
*Unlocks at Level 1*

- Cooldown: 1s
- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Valen selects a tile and launches 7 Swift Strikes at the selected tile and its adjacent tiles. Each strike deals 70% (ATK-based) + 10% (SP-based) damage to all targets. Valen is invincible while striking. After striking, Valen gains Invigoration for 12s, increasing his ATK by 20%.

- Level 2 — Unlocks at Level 51: Increasing damage to 75% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 111: Increasing damage to 80% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 171: Increasing damage to 85% (ATK-based) + 10% (SP-based).
- Level 5 — Unlocks at Level 231: Increasing damage to 90% (ATK-based) + 10% (SP-based).

### Skill1

**Unseen Blade**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Valen strikes the target 3 times. Each strike deals 100% (ATK-based) + 10% (SP-based) damage. During Invigoration, Valen generates forked lightning with each strike, dealing equal damage to the target and up to 2 nearby enemies within 2 tiles.

- Level 2 — Unlocks at Level 71: Increases damage to 105% (ATK-based) + 10% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 110% (ATK-based) + 10% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 115% (ATK-based) + 10% (SP-based).

### Skill2

**Fury Thunder Strike**
*Unlocks at Level 31*

- Cooldown: 11s
- Skill Range: 2 tiles

Valen casts his lightning strike only when he gains Invigoration, dealing 190% (ATK-based) + 20% (SP-based) damage to all enemies within 2 tiles.

- Level 2 — Unlocks at Level 91: Increases damage to 200% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 210% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 220% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Eternal Thunder**
*Unlocks at Mythic+*

- Skill Range: Global

Valen gains permanent Invigoration. When casting Thunder Swordwork during Invigoration, he permanently gains 10% ATK bonus, up to 10 stacks.

- Level 2 — Unlocks at EX. +5: Increases each stack of ATK bonus to 12%.
- Level 3 — Unlocks at EX. +10: Triggers a lightning strike during a normal attack after gaining Invigoration, dealing equal amount of normal attack damage to an enemy within 2 tiles.
- Level 4 — Unlocks at EX. +15: Increases each stack of ATK bonus to 13%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Valen inflicts a 3s stun with his Fury Thunder Strike.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Valen gains 500 initial Energy. Whenever his lightning deals damage to an enemy, he gains 60 extra Energy and reduces that enemy's Haste by 20 and movement speed by 30 for 2s.

## Valka - Forsaken Blade

*Graveborn · Warrior · Physical*

A gentle yet determined Warrior, masterful in the art of the greatsword.

### Ultimate

**Phantom Slasher**
*Unlocks at Level 1*

- Skill Range: 1 Tiles
- Initial Energy: 1000

Passive. Valka applies a stack of panic to an enemy with her normal attacks, lasting 10s. After 4 stacks, the enemy is struck with a sudden fear of battle, falling into a panic state for 10ss and losing 10 Haste. Valka can only cast Blooming Terror on adjacent enemies who are in a panic state. This skill consumes 100 Energy and removes the enemy's panic status, stunning them while executing two powerful slashes. Each slash deals true damage equal to 6% + 1.5% (SP-based) of the target's max HP and recovers 350% (ATK-based) + 50% (SP-based) of Valka's HP. Afterward, Valka draws her sword to land another slash, dealing true damage equal to 12% + 2% (SP-based) of the target's max HP and knocking them down. Each slash damage is capped at 400% (ATK-based). While casting, Valka is Unaffected and can only use this skill on the enemy once every 6 + 0.4 (SP-based)s.

- Level 2 — Unlocks at Level 51: When used actively, increases the damage of each of the first two slashes to 7.5% + 1.5% (SP-based) of the enemy's max HP, and the damage of the final slash to 13.5% + 2% (SP-based) of their max HP. Each slash damage is capped at 500% (ATK-based).
- Level 3 — Unlocks at Level 111: When used actively, increases the damage of each of the first two slashes to 9% + 1.5% (SP-based) of the enemy's max HP, and the damage of the final slash to 15% + 2% (SP-based) of their max HP. Each slash damage is capped at 600% (ATK-based).
- Level 4 — Unlocks at Level 171: When used actively, increases the damage of each of the first two slashes to 10.5% + 1.5% (SP-based) of the enemy's max HP, and the damage of the final slash to 16.5% + 2% (SP-based) of their max HP. Each slash damage is capped at 700% (ATK-based).
- Level 5 — Unlocks at Level 231: When used actively, increases the damage of each of the first two slashes to 12% + 1.5% (SP-based) of the enemy's max HP, and the damage of the final slash to 18% + 2% (SP-based) of their max HP. Each slash damage is capped at 800% (ATK-based).

### Skill1

**Deathbloom Scheme**
*Unlocks at Level 11*

- Cooldown: 5s
- Skill Range: 1 Tiles

Valka refines her combat skills and masters new sword techniques as she levels up. Each sword technique is considered a normal attack with its own cooldown. Masters "Soul Slicer": When there is more than one adjacent enemy, Valka consumes 300 Energy to deliver 2 slashes, each dealing 140% (ATK-based) + 20% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Masters "Wrecking Blade": When there is only one adjacent enemy, Valka consumes 300 Energy to perform a slash, dealing 190% (ATK-based) + 25% (SP-based) damage and knocking the enemy down for 1s.
- Level 3 — Unlocks at Level 131: Masters "Restless Chase": When there are no adjacent enemy, Valka consumes 150 Energy to roll toward the nearest enemy within 3 tiles, dodging high-arcing projectiles from normal attacks and gaining a shield that blocks 220% (ATK-based) damage. She then executes a powerful slash, dealing 150% (ATK-based) + 15% (SP-based) damage.
- Level 4 — Unlocks at Level 191: Increases the damage of each Soul Slicer slash to 180% (ATK-based) + 15% (SP-based) damage. Increases the damage of the first Wrecking Blade slash to 170% (ATK-based) + 20% (SP-based) damage and the second slash to 230% (ATK-based) + 25% (SP-based) damage. Increases the damage of each Restless Chase to 180% (ATK-based) + 15% (SP-based) damage.

### Skill2

**Spectral Bulwark**
*Unlocks at Level 31*

- Skill Range: 1 Tiles

When a battle starts, Valka gains a shield that blocks 24% (HP-based) damage for each ally within 1 tile, up to a maximum of 72% (HP-based). In addition, Valka increases the ATK SPD of these allies by 50 + 5 (SP-based) until the battle ends.

- Level 2 — Unlocks at Level 91: Increases shield value to 26% (HP-based) for each ally within range, and the maximum shield value to 78% (HP-based).
- Level 3 — Unlocks at Level 151: Increases shield value to 28% (HP-based) for each ally within range, and the maximum shield value to 84% (HP-based).
- Level 4 — Unlocks at Level 211: Increases shield value to 30% (HP-based) for each ally within range, and the maximum shield value to 90% (HP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Increases ATK SPD by 18 during battle.

- Level 2: Increases ATK SPD by 24 during battle.
- Level 3: Increases ATK SPD by 30 during battle.

### Ex. Skill

**Soulshock Riposte**
*Unlocks at Mythic+*

- Skill Range: 1 Tiles

Upon taking Ultimate skill damage from an enemy within her attack range, Valka instantly blocks the attack and becomes immune to the damage. She then casts Blooming Terror on the attacker without consuming Energy or removing the enemy's panic status. Instead, she recovers 250 Energy. While casting, Valka is Unaffected and can only use this skill on the same enemy once every 10s.

- Level 2 — Unlocks at EX. +5: Increases Energy recovery from Blooming Terror to 300 after blocking.
- Level 3 — Unlocks at EX. +10: Within 10s of casting this skill, increases own ATK SPD by 80and Life Drain by 60.
- Level 4 — Unlocks at EX. +15: Increases Energy recovery from Blooming Terror to 350 after blocking.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

While shield granted by Spectral Bulwark is active, Valka recovers 50 extra Energy from launching normal attacks.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Valka's Ultimate damage increases by 0.6% with each point of her ATK SPD and Haste. Whenever she casts her Ultimate, she also gains a shield as if Spectral Bulwark had triggered, with a shield value of 30% (HP-based).

## Velara - Pale Votary

*Wilder · Support · Magic*

A support who summons a circle that weakens enemies and empowers allies within it.

### Ultimate

**Ruthless Rite**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Passive. When a battle starts, Velara summons 4 dormant magic circles on the battlefield. Each circle awakens after accumulating 1000 Energy. When a circle awakens, it affects all units within 2 tiles, restoring 40% (ATK-based) + 8% (SP-based) HP to allies and reducing enemies' Haste by 30 + 5 (SP-based). Active. Velara channels her Energy into one of her dormant circles until it awakens. If all circles are already awakened, she instead expands their area of effect to cover the entire battlefield and transfers 30% + 3% (SP-based) of basic stats from all enemies, then evenly distributing them among all allied units, lasting for 10s. The transferred stats that each ally receives cannot exceed 45% of Velara's starting stats. In boss fights, allies will always receive the maximum amount of transferred stats.

- Level 2 — Unlocks at Level 51: Awakened magic circle restores 50% (ATK-based) + 80% (SP-based) HP to allies and reduces enemies' Haste by 35 + 5 (SP-based).
- Level 3 — Unlocks at Level 111: Awakened magic circle restores 60% (ATK-based) + 80% (SP-based) HP to allies and reduces enemies' Haste by 40 + 5 (SP-based).
- Level 4 — Unlocks at Level 171: Awakened magic circle restores 70% (ATK-based) + 80% (SP-based) HP to allies and reduces enemies' Haste by 45 + 5 (SP-based).
- Level 5 — Unlocks at Level 231: Awakened magic circle restores 80% (ATK-based) + 80% (SP-based) HP to allies and reduces enemies' Haste by 50 + 5 (SP-based).

### Skill1

**Sinbound Shackles**
*Unlocks at Level 11*

- Cooldown: 12s
- Initial Cooldown: 5s
- Skill Range: Global

Velara immobilizes the enemy with the highest cumulative damage dealt, reducing their Haste by 50 + 10 (SP-based) and their Phys & Magic DEF by 45% + 6% (SP-based) for 5s. Each awakened magic circle extends this duration by 0.5s.

- Level 2 — Unlocks at Level 71: Increases the Haste reduction to 55 + 10 (SP-based), and Phys & Magic DEF reduction to 50% + 6% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the Haste reduction to 60 + 10 (SP-based), and Phys & Magic DEF reduction to 55% + 6% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the Haste reduction to 70 + 10 (SP-based), and Phys & Magic DEF reduction to 60% + 6% (SP-based).

### Skill2

**Merciful Harvest**
*Unlocks at Level 31*

- Skill Range: Global

If Velara is placed within a magic circle when a battle starts, that circle is immediately awakened. Otherwise, the circle farthest from her position is awakened instead. Passive. Every 3s, each magic circle gains Energy based on the stat reduction debuffs on enemies within 2 tiles. For each unique ally who inflicted any of those debuffs, the circle gains 24 + 4 (SP-based) Energy.

- Level 2 — Unlocks at Level 91: Increases the Energy gained from each debuff to 26 + 4 (SP-based).
- Level 3 — Unlocks at Level 151: Increases the Energy gained from each debuff to 28 + 4 (SP-based).
- Level 4 — Unlocks at Level 211: Increases the Energy gained from each debuff to 32 + 4 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Velara increases her Haste by 12 during battle. When all her magic circles are awakened, her Haste is increased by an extra 3.

- Level 2: Velara increases her Haste by 15 during battle. When all her magic circles are awakened, her Haste is increased by an extra 4.
- Level 3: Velara increases her Haste by 18 during battle. When all her magic circles are awakened, her Haste is increased by an extra 5.

### Ex. Skill

**Graceful Edict**
*Unlocks at Mythic+*

- Skill Range: Global

When a magic circle awakens, it fires a mystic bolt to the weakest unit within 2 tiles. If the unit is an ally, they gain a 500% (ATK-based) shield for 8s; if it's an enemy, they take 300% (ATK-based) damage. Each awakened magic circle increases value applied or damage dealt by this skill by 10%.

- Level 2 — Unlocks at EX. +5: Increases the shield value granted by Graceful Edict to 550% (ATK-based) and the damage it deals to 350%.
- Level 3 — Unlocks at EX. +10: Every 10s in battle, each awakened magic circle fires a mystic bolt at the weakest unit on the battlefield.
- Level 4 — Unlocks at EX. +15: Increases the shield value granted by Graceful Edict to 600% (ATK-based) and the damage it deals to 400%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After all magic circles are awakened, casting Ruthless Rite expands their area of effect to cover the entire battlefield until the battle ends. Each subsequent cast makes allied units unaffected and increases their damage dealt by 5% for 5s.

## Viperian - Shadow Serpent

*Graveborn · Mage · Magic*

A Graveborn Mage who specializes in life rituals and is able to deal a lot of AoE damage.

### Ultimate

**Spiritual Viper**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 250

Passive. Viperian burns HP as much as possible when a battle starts, sending Darkvipers to possess all enemies until his HP is below 60%. During this skill, he is Unaffected while losing 7% max HP for each Darkviper deployed. Every possessed enemy drops 20 Energy on Hit, losing 1% (HP-based) HP per second to sustain the survivability of the Darkviper on them. Viperian calls a Darkviper back to recover 14% (HP-based) HP when is HP ratio is below 30%. Active. Viperian deals 280% (ATK-based) + 20% (SP-based) damage to all possessed enemies. He inflicts the nearest enemy with the same effect and Darkviper possession if no enemy on the battlefield is possessed.

- Level 2: Unlocks at level 51: Increases damage to 290% (ATK-based) + 20% (SP-based).
- Level 3: Unlocks at level 111: Increases damage to 300% (ATK-based) + 20% (SP-based).
- Level 4: Unlocks at level 171: Increases damage to 310% (ATK-based) + 20% (SP-based).
- Level 5: Unlocks at level 231: Increases damage to 320% (ATK-based) + 20% (SP-based).

### Skill1

**Soul Ravager**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 1s
- Skill Range: 5 Tiles

Viperian drains HP from the healthiest enemy, dealing 210% (ATK-based) + 25% (SP-based) damage and recovering HP that equals the damage dealt.

- Level 2 — Unlocks at Level 71: Increases damage to 220% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to 230% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to 240% (ATK-based) + 25% (SP-based).

### Skill2

**Enchantment Fang**
*Unlocks at Level 31*

- Cooldown: 15s
- Initial Cooldown: 10s
- Skill Range: Global

Passive: Darkvipers launch Tearing Bite once every 3s during the battle, dealing 65% (ATK-based) damage once to all the possessed enemies. Active: Viperian burns 10% max HP to enhance the next Tearing Bite, dealing 140% (ATK-based) damage to the target and reducing thier Energy by 60 + 15 (SP-based).

- Level 2 — Unlocks at Level 91: Increases Common Tearing Bite damage to 75% (ATK-based).
- Level 3 — Unlocks at Level 151: Increases Enhanced Tearing Bite damage to 150% (ATK-based).
- Level 4 — Unlocks at Level 211: Reduces the target's Energy by 100 + 15 (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 Tiles

Increases Haste by 12 during battle.

- Level 2: Increases Haste by 16 during battle.
- Level 3: Increases Haste by 20 during battle.

### Ex. Skill

**Crimson Waltz**
*Unlocks at Mythic+*

- Cooldown: 30s
- Initial Cooldown: 10s
- Skill Range: Global

Viperian burns 30% (HP-based) HP 10s into a battle if his HP ratio is above 90%, dealing 420% (ATK-based) damage to all enemies. He is Unaffected during the skill casting. This skill can be triggered once every 30s.

- Level 2 — Unlocks at EX. +5: Increases damage to 450% (ATK-based).
- Level 3 — Unlocks at EX. +10: Darkvipers gain 2 enhancements after the skill is cast.
- Level 4 — Unlocks at EX. +15: Increases damage to 480% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Darkvipers return when the possessed enemies are defeated, recovering 14% (HP-based) HP and 80 Energy for Viperian.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Damage dealt by Darkvipers benefits from 10 extra Life Drain. The first time an enemy's HP percentage falls below 60%, Viperian sends out an extra Darkviper, prioritizing enemies who are not already possessed by a Darkviper, or who have dealt the most damage. Each enemy can be possessed by up to 2 Darkvipers at the same time.

## Voracia - Feastweaver

*Mauler · Mage · Magic*

An elegant gourmet and deadly Mage who effortlessly slices through enemies in battle.

### Ultimate

**The Main Course**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 600

Passive. When Voracia deals damage to at least 3 enemies or all surviving enemies with a skill, her appetite awakens, immediately granting Fervor to that skill. Active. Voracia remains unaffected. She summons a plate covering a 1-tile radius on a target tile. She uses her threads to pull enemies within 2 tiles onto the plate, knocking them down for 4s. Voracia then samples the "food" on the plate, dealing 800% (ATK-based) + 100% (SP-based) damage to each enemy and healing herself for 45% + 4% (SP-based) of the actual damage dealt. If enhanced by Fervor, this skill gains 70 Penetration when dealing damage. In Auto Battle, this skill prioritizes the area with the most enemies.

- Level 2 — Unlocks at Level 51: Increases the damage dealt to 850% (ATK-based) + 100% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt to 900% (ATK-based) + 100% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt to 950% (ATK-based) + 100% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt to 1000% (ATK-based) + 100% (SP-based).

### Skill1

**Prime Cut**
*Unlocks at Level 11*

- Cooldown: 5s
- Initial Cooldown: 5s
- Skill Range: 10 tiles

Voracia slashes through the area with the most enemies using her dining knife, dealing 450% (ATK-based) + 50% (SP-based) damage to each enemy within 7 tiles. If enhanced by Fervor, she performs an extra slash that deals 220% (ATK-based) + 25% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases basic slash damage to 460% (ATK-based) + 50% (SP-based) and the extra slash's damage to 230% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 131: Increases basic slash damage to 470% (ATK-based) + 50% (SP-based) and the extra slash's damage to 240% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 191: Increases basic slash damage to 480% (ATK-based) + 50% (SP-based) and the extra slash's damage to 250% (ATK-based) + 25% (SP-based).

### Skill2

**Vino Inferno**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: 10 tiles

Voracia splashes red wine over a 1-tile area, prioritizing the area with the most enemies. She then roasts enemies in the area with magic for 5s, dealing 45% (ATK-based) + 6% (SP-based) damage every 0.5s. If enhanced by Fervor, the wine ignites at the end of the roast, bursting into flames and dealing an extra 240% (ATK-based) + 30% (SP-based) damage to enemies within range.

- Level 2 — Unlocks at Level 91: Increases roast damage to 50% (ATK-based) + 6% (SP-based) and the extra flame damage to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases roast damage to 55% (ATK-based) + 6% (SP-based) and the extra flame damage to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases roast damage to 60% (ATK-based) + 6% (SP-based) and the extra flame damage to 300% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Voracia increases her ATK by 9% during battle. Once her appetite awakens, she increases her ATK further by 6%.

- Level 2: Voracia increases her ATK by 12% during battle. Once her appetite awakens, she increases her ATK further by 8%.
- Level 3: Voracia increases her ATK by 15% during battle. Once her appetite awakens, she increases her ATK further by 10%.

### Ex. Skill

**Chef's Choice**
*Unlocks at Mythic+*

- Skill Range: 10 tiles

Once all her skills have gained Fervor, Voracia opens her jaws and devours the enemy with the highest cumulative damage dealt, dealing 900% (ATK-based) damage and gaining 35% of that enemy's basic stats. For each devour, the value gained per stat cannot exceed 50% of her corresponding initial stat value. If the target is not a boss, they also permanently lose all Energy.

- Level 2 — Unlocks at EX. +5: Increases the basic stats absorbed per devour to 37.5%, and raises the cap for each absorbed stat to 55% of the initial value of Voracia's corresponding stat.
- Level 3 — Unlocks at EX. +10: When casting this skill, Voracia devours an additional enemy with the next highest cumulative damage dealt.
- Level 4 — Unlocks at EX. +15: Increases the basic stats absorbed per devour to 40%, and raises the cap for each absorbed stat to 60% of the initial value of Voracia's corresponding stat.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When The Main Course deals damage, it also inflicts max HP reduction equal to 35% of the damage dealt.

## Walker - Wildland Outlaw

*Lightbearer · Rogue · Physical*

A steadfast Rogue who undertakes the bounties of the mightiest enemies and defeats them.

### Ultimate

**Six-Shot**
*Unlocks at Level 1*

- Skill Range: 10 tiles
- Initial Energy: 0

Walker loads his revolver with 6 bullets, randomly shooting at enemies in front, prioritizing enemies not hit during this cast. Each bullet deals 50% (ATK-based) damage plus 5% + 1% (SP-based) of the target's max HP (the bonus damage is up to 60% (ATK-based)), stunning the target for 1.5 + 0.2 (SP-based)s. Subsequent hits on the same target deal 50% damage.

- Level 2: Unlocks at level 51: When the enemies in front include a target marked with Bounty Pursuit, the remaining bullets will be directed at the targeted enemy after shooting all others.
- Level 3: Unlocks at level 111: Increases damage to 55% (ATK-based).
- Level 4: Unlocks at level 171: Increases damage to 60% (ATK-based).
- Level 5: Unlocks at level 231: Increases stun duration to 2 + 0.2 (SP-based)s.

### Skill1

**Shotgun Blast**
*Unlocks at Level 11*

- Skill Range: 2 tiles

Walker shoots 3 penetrative bullets using normal attacks, dealing damage to enemies in the frontal area. His main target will always receive damage from 3 bullets, each with 34% (ATK-based) + 6% (SP-based) damage. Walker's normal attack range cannot be buffed any further.

- Level 2: Unlocks at level 71: Walker's normal attacks stun enemies for 0.125s upon dealing critical hits.
- Level 3: Unlocks at level 131: Increases each bullet's damage dealt to 37% (ATK-based) + 6% (SP-based).
- Level 4: Unlocks at level 191: Increases each bullet's damage dealt to 40% (ATK-based) + 6% (SP-based).

### Skill2

**Bounty Pursuit**
*Unlocks at Level 31*

- Skill Range: Global

Walker claims the bounty on the enemy with the highest accumulated damage dealt 10s after a battle starts. Walker prioritizes attacking this enemy upon claiming the bounty, increasing his damage dealt by 25% + 5% (SP-based) and reducing his damage taken by 18% + 5% (SP-based). Walker gains 5 + 3 (SP-based) Crit Boost (up to 15 + 9 (SP-based)) till the battle ends when the targeted enemy is defeated.

- Level 2: Unlocks at level 91: Upon claiming the bounty, Walker fires 3 shots at the enemy who is marked with it. Each shot deals 50% (ATK-based) damage plus the damage equal to 4% of the target's lost HP (the bonus damage is up to 25% (ATK-based)).
- Level 3: Unlocks at level 151: Walker can claim the bounty again after the previous targeted enemy is defeated.
- Level 4: Unlocks at level 211: Upon claiming the bounty, Walker fires 3 shots at the enemy who is marked with it. Each shot deals 55% (ATK-based) damage plus the damage equal to 4% of the target's lost HP (the bonus damage is up to 25% (ATK-based)).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Crit DMG Boost by 30 during battle.

- Level 2: Increases Crit DMG Boost by 40 during battle.
- Level 3: Increases Crit DMG Boost by 50 during battle.

### Ex. Skill

**Aerial Thunder**
*Unlocks at Mythic+*

- Skill Range: Global

Walker throws a grenade at each of the 3 enemies when a battle starts, then uses his revolver to detonate the grenade. The enemies within a 1-tile arc will be stunned for 2s, taking 140% (ATK-based) damage and losing 10% Phys DEF in 15s upon grenades exploding. The above skill effect only takes effect once when multiple grenades hit the same target.

- Level 2: Unlocks at Exclusive Weapon level 5: Reduces the enemies' Crit Resist by 10 in 15s.
- Level 3: Unlocks at Exclusive Weapon level 10: Increases damage to 150%.
- Level 4: Unlocks at Exclusive Weapon level 15: Increases damage to 160%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Walker gains a shield equal to 20% of max HP when dealing damage to the targeted enemy for the first time. This shield lasts till the target is defeated.

- Level 2 — Unlocks at Supreme+ (100 Shadow Essence): Walker increases his Crit by 20. When his normal attack deals critical damage to an enemy carrying a bounty, increases the damage of this attack by 60% and grants it 100 Life Drain.

## Yamato & Gabumon - Cool Duo

*Dimensional · Mage · Magic*

Yamato is a level-headed, responsible fifth grader who holds the Crest of Friendship. His partner is Gabumon, a Digimon who cares deeply about his friends.

### Ultimate

**Cocytus Breath**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 400

Gabumon uses Petit Fire as his normal attack, dealing 100% (ATK-based) damage to an enemy. The first time Gabumon casts his Ultimate, he Digivolves into Metalgarurumon, permanently increasing his ATK by 40% and Haste by 25, and unlocking new skills. When casting Ultimate as Metalgarurumon, he jumps to a target tile and unleashes Cocytus Breath in an area (4-tile long, 3-tile wide). This causes enemies within the area to lose 28% (ATK-based) + 2% (SP-based) HP every 0.5s and freezes them for 3s. Passive. Yamato does not directly join the battle, remaining invincible on the sidelines. When a battle starts and whenever Gabumon casts his Ultimate, Yamato cheers for Gabumon, increasing Gabumon's ATK bv 15% for 5s. While this effect is active, Gabumon recovers an extra 150 Energy every second if he has not yet Digivolved into Metalgarurumon.

- Level 2 — Unlocks at Level 51: Enemies affected by Cocytus Breath lose 30% (ATK-based) + 2% (SP-based) HP every 0.5s.
- Level 3 — Unlocks at Level 111: Enemies affected by Cocytus Breath lose 32% (ATK-based) + 2% (SP-based) HP every 0.5s.
- Level 4 — Unlocks at Level 171: Enemies affected by Cocytus Breath lose 34% (ATK-based) + 2% (SP-based) HP every 0.5s.
- Level 5 — Unlocks at Level 231: Enemies affected by Cocytus Breath lose 36% (ATK-based) + 2% (SP-based) HP every 0.5s.

### Skill1

**Garuru Tomahawk**
*Unlocks at Level 11*

- Cooldown: 9s
- Skill Range: Global

Metalgarurumon fires a massive Freeze Bomber. Upon hitting the main target, it deals 360% (ATK-based) + 48% (SP-based) damage to them and 180% (ATK-based) + 24% (SP-based) damage to other enemies within 1 tile.

- Level 2 — Unlocks at Level 71: Increases damage to the main target to 400% (ATK-based) + 48% (SP-based); increases damage to other enemies within 1 tile to 200% (ATK-based) + 24% (SP-based).
- Level 3 — Unlocks at Level 131: Increases damage to the main target to 440% (ATK-based) + 48% (SP-based); increases damage to other enemies within 1 tile to 220% (ATK-based) + 24% (SP-based).
- Level 4 — Unlocks at Level 191: Increases damage to the main target to 480% (ATK-based) + 48% (SP-based); increases damage to other enemies within 1 tile to 240% (ATK-based) + 24% (SP-based).

### Skill2

**Garuru Howling**
*Unlocks at Level 31*

- Cooldown: 25s
- Skill Range: 1 tile

Metalgarurumon howls, increasing his ATK by 19% + 2.5% (SP-based) and Haste by 40 for 16s.

- Level 2 — Unlocks at Level 91: Increases bonus ATK to 21% + 2.5% (SP-based).
- Level 3 — Unlocks at Level 151: Increases bonus ATK to 23% + 2.5% (SP-based).
- Level 4 — Unlocks at Level 211: Increases bonus ATK to 25% + 2.5% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Energy recovery from attacks by 18% during battle. After Digivolving, increases Energy recovery from attacks by an extra 12%.

- Level 2: Increases Energy recovery from attacks by 24% during battle. After Digivolving, increases Energy recovery from attacks by an extra 16%.
- Level 3: Increases Energy recovery from attacks by 30% during battle. After Digivolving, increases Energy recovery from attacks by an extra 20%.

### Ex. Skill

**Grace Cross Freezer**
*Unlocks at Mythic+*

- Cooldown: 12s
- Skill Range: Global

Metalgarurumon fires 10 small missiles, distributed evenly among all enemies. When a missile hits, it deals 60% (ATK-based) damage to all enemies within 1 tile of the target. During a single cast, if the same enemy has taken 4 hits from this skill, all subsequent hits on that enemy deal 50% less damage. During battle preparation, for each ally deployed within 1 tile of Gabumon, this skill permanently fires 2 more missiles, up to 6 extra missiles.

- Level 2 — Unlocks at EX. +5: When a missile hits, it deals 70% (ATK-based) damage to all enemies within 1 tile of the target.
- Level 3 — Unlocks at EX. +10: During a single cast, if an enemy has taken 4 hits from this skill, that enemy is immediately frozen for 2s and takes 360% (ATK-based) extra damage.
- Level 4 — Unlocks at EX. +15: When a missile hits, it deals 80% (ATK-based) damage to all enemies within 1 tile of the target.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Gabumon Digivolves, his Bond of Friendship activates. Gabumon and allies who were initially deployed within 1 tiles of him recover 150% (ATK-based) HP per second for 8s. If Agumon receives this effect, the duration is extended to 12s. For each ally affected, Gabumon permanently increases his ATK by 5%, up to 15%.

## Zandrok - Watchful Edge

*Mauler · Warrior · Physical*

A fierce and resolute centaur warrior, his charges can obliterate anything that stands in his way.

### Ultimate

**Savage Slash**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 0

Zandrok raises his axe and slams down on the enemy, destroying all obstacles within 2 tiles of their position. The impact deals 12% (HP-based) + 2% (SP-based) damage to enemies in the area nd knocks them in the air for 1s.

- Level 2 — Unlocks at Level 51: Increases the damage to 14% (HP-based) + 2% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage to 16% (HP-based) + 2% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage to 18% (HP-based) + 2% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage to 20% (HP-based) + 2% (SP-based).

### Skill1

**Rallying Roar**
*Unlocks at Level 11*

- Skill Range: Global

Passive. When a battle starts, Zadrok summons illusions of himself that charge forward in a 5-tile-wide wedge formation toward the enemy side, dealing 10% (HP-based) damage and destroying all obstacles in their path. Any allies they pass through, including Zandrok, become inspired. Inspired Zandrok and allies gain 50% + 5% (SP-based) and 20% + 2% (SP-based) extra max HP respectively until the battle ends, with their current HP remaining unchanged. They also increase their Life Drain by 40 + 4 (SP-based), Haste by 20, and movement speed by 100% for 8s. Active. Zandrok inspires his allies within 2 tiles, increasing their Life Drain by 25 + 4 (SP-based) and Haste by 14 for 8s. Unstackable.

- Level 2 — Unlocks at Level 71: Increases his allies' Life Drain by 30 + 4 (SP-based) and their Haste by 16 when Zandrok casts this skill.
- Level 3 — Unlocks at Level 131: Increases his allies' Life Drain by 35 + 4 (SP-based) and their Haste by 18 when Zandrok casts this skill.
- Level 4 — Unlocks at Level 191: Increases his allies' Life Drain by 40 + 4 (SP-based) and their Haste by 20 when Zandrok casts this skill.

### Skill2

**Shock Stomp**
*Unlocks at Level 31*

- Cooldown: 7s
- Initial Cooldown: 2s
- Skill Range: 1 tile

Zandrok stomps the ground, dealing damag eequal to 12% + 1.5% (SP-based) of his max HP to enemies within 1 tile and stunning them for 1.5s.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 13% + 1.5% (SP-based) of Zandrok's max HP.
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 14% + 1.5% (SP-based) of Zandrok's max HP.
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 15% + 1.5% (SP-based) of Zandrok's max HP.

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Zandrok increases his max HP by 12% during battle. He further increases his max HP by an extra 6% while the temporary buffs granted by Rallying Roar are active.

- Level 2: Zandrok increases his max HP by 18% during battle. He further increases his max HP by an extra 9% while the temporary buffs granted by Rallying Roar are active.
- Level 3: Zandrok increases his max HP by 24% during battle. He further increases his max HP by an extra 12% while the temporary buffs granted by Rallying Roar are active.

### Ex. Skill

**Hunter's Fury**
*Unlocks at Mythic+*

- Skill Range: 1 tile

While Zandrok's HP is higher than 50% of his initial max HP, his normal attacks deal extra damage equal to 4% of his max HP.

- Level 2 — Unlocks at EX. +5: Increases the extra damage to 5% of Zandrok's max HP.
- Level 3 — Unlocks at EX. +10: Enhances the next nromal attack of allies inspired by Rallying Roar, making it deal extra damage equal to 15% of their own max HP. This extra damage cannot exceed 100% of Zandrok's max HP.
- Level 4 — Unlocks at EX. +15: Increases the extra damage to 6% of Zandrok's max HP.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Any excess healing Zandrok receives is converted into max HP. The total max HP gained from this effect cannot exceed 50% of his initial max HP.

## Zanie - Timeless Tinkerer

*Lightbearer · Marksman · Physical*

A Marksman who specializes in machinery and can deploy turrets during combat.

### Ultimate

**Vein Pulse**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 9

Passive. Zanie has her max HP reduced by 15%. When a battle starts, she deploys 2 laser turrets, that inherit 140% of her max HP and 80% of her ATK. These turrets are immobile and unaffected. Each turret fires lasers at random enemies within 5 tiles, dealing damage equal to 100% of the laser turret's ATK. If the 2 turrets start the battle within 2 tiles of each other, they become linked, combining their energy to fire at the nearest enemy, dealing damage equal to 55% of the laser turrets' total ATK every 0.5s. This combined attack also reduces the target's shield value by up to 30% of the laser turrets' total ATK. Active. Zanie increases ATK SPD by 15 + 4 (SP-based) and ATK by 20% + 2% (SP-based) for herself and her laser turrets for 10s. During this time, laser turret attacks deal extra damage equal to 3% of the target's current HP, up to 60% of the laser turret's ATK.

- Level 2 — Unlocks at Level 51: When actively used, increases ATK SPD by 20 + 4 (SP-based).
- Level 3 — Unlocks at Level 111: When actively used, increases ATK SPD by 25 + 4 (SP-based).
- Level 4 — Unlocks at Level 171: When actively used, increases ATK SPD by 30 + 4 (SP-based).
- Level 5 — Unlocks at Level 231: When actively used, increases ATK SPD by 35 + 4 (SP-based).

### Skill1

**Iron Defense**
*Unlocks at Level 11*

- Skill Range: 1 tile

Passive. When a battle starts, Zanie builds a gun turret in front of her. The turret inherits 70% of her max HP and ATK. Its normal attack has a range of 3 tiles and deals damage equal to 100% + 10% (SP-based) of the gun turret's ATK, prioritizing the enemy closest to any laser turret. After 2 normal attacks, the gun turret charges up its next attack into a devastating heavy barrage that fires 6 consecutive rounds at the enemy. Each round deals damage equal to 50% of the gun turret's ATK, stuns the enemy for 0.5s, and knocks them back.

- Level 2 — Unlocks at Level 71: The gun turret now inherits 75% of Zanie's max HP and ATK.
- Level 3 — Unlocks at Level 131: The gun turret now inherits 80% of Zanie's max HP and ATK.
- Level 4 — Unlocks at Level 191: The gun turret now inherits 85% of Zanie's max HP and ATK.

### Skill2

**Field Repairs**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 6s
- Skill Range: Global

Passive. When her gun turret is destroyed, Zanie moves to its remains to fully repair it and grant it a shield that can block 500% (ATK-based) damage. She then returns to her original position. This effect can only be triggered once per battle. Active. Zanie moves to the weakest laser turret to repair it, restoring 300% (ATK-based) + 45% (SP-based) HP and granting it a shield that blocks 500% (ATK-based) + 50% (SP-based) damage. Zanie then returns to her original position.

- Level 2 — Unlocks at Level 91: When actively used, increases HP restored to a turret to 350% (ATK-based) + 45% (SP-based).
- Level 3 — Unlocks at Level 151: When actively used, increases HP restored to a turret to 400% (ATK-based) + 45% (SP-based).
- Level 4 — Unlocks at Level 211: When actively used, increases HP restored to a turret to 450% (ATK-based) + 45% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases Penetration by 12 during battle.

- Level 2: Increases Penetration by 16 during battle.
- Level 3: Increases Penetration by 20 during battle.

### Ex. Skill

**Precision Overload**
*Unlocks at Mythic+*

- Cooldown: 12s
- Initial Cooldown: 15s
- Skill Range: Global

Every 22s, Zanie upgrades one of her turrets, increasing its max HP and ATK by 40% and expanding its range by 1 tiles. She will prioritize upgrading the frontmost laser turret. Each turret can only be upgraded once per battle.

- Level 2 — Unlocks at EX. +5: Max HP and ATK boosts for upgraded turrets are increased to 50%.
- Level 3 — Unlocks at EX. +10: Reduces this skill's cooldown to 15s.
- Level 4 — Unlocks at EX. +15: Max HP and ATK boosts for upgraded turrets are increased to 60%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a laser turret hits an enemy, it burns them, reducing their ATK by 20% and dealing damage equal to 100% of the turret's ATK per second for 5s. The burn effect cannot stack. If the turret is linked to the other laser turret, the burn effect also reduces the enemy's Phys DEF by 30%.

## Zorya - Watcher in Stone

*Graveborn · Warrior · Magic*

A Warrior who can turn into stone and quickly recover HP.

### Ultimate

**Guardian's Ring**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 0

Passive. Zorya's skill are powerful and have short cooldowns, but she can only use them while awake. When a battle starts, Zorya enter a dormant state. While dormant, she remains invincible and recovers 85 Energy and 7% max HP per second. Once her Energy is full, Zorya awakens and join the fight. Every time Zorya awakens, she jumps to the area with the most enemies, dealing 300% (ATK-based) + 4% (SP-based) damage to enemies within 2 tiles and stunning them for 2s. While awake, she is steadfast and consumes 70 Energy per second. When her Energy is fully depleted, she returns to her dormant state. Zorya's Energy cannot be modified by sources other than this skill. Instead, for every 10 Energy she would have gained, her ATK permanently increases by 1%, stacking up to 100 times.

- Level 2 — Unlocks at Level 51: Increases Zorya's landing damage to 320% (ATK-based) + 4% (SP-based).
- Level 3 — Unlocks at Level 111: Increases Zorya's landing damage to 340% (ATK-based) + 4% (SP-based).
- Level 4 — Unlocks at Level 171: Increases Zorya's landing damage to 360% (ATK-based) + 4% (SP-based).
- Level 5 — Unlocks at Level 231: Increases Zorya's landing damage to 380% (ATK-based) + 4% (SP-based).

### Skill1

**Gargoyle Rampart**
*Unlocks at Level 11*

- Cooldown: 8s
- Initial Cooldown: 4s
- Skill Range: 2 tiles

Passive. When Zorya awakens, her skin hardens like stone, reducing her damage taken by 70%. This effect gradually fades over 10s. Active. Zorya summons arcane wings that sweep forward in a 2-tile arc, dealing 270% (ATK-based) + 30% (SP-based) damage to enemies hit and knocking them down for 2s.

- Level 2 — Unlocks at Level 71: Increases this skill's damage to 280% (ATK-based) + 30% (SP-based) when actively used.
- Level 3 — Unlocks at Level 131: Increases this skill's damage to 290% (ATK-based) + 30% (SP-based) when actively used.
- Level 4 — Unlocks at Level 191: Increases this skill's damage to 300% (ATK-based) + 30% (SP-based) when actively used.

### Skill2

**Devouring Strike**
*Unlocks at Level 31*

- Cooldown: 8s
- Skill Range: 2 tiles

Passive. While awake, Zorya gains bloodlust, increasing her Life Drain by 20. Whenever an enemy hero is defeated within 2 tiles, she immediately heals herself for 30% of her max HP. Active. Zorya deals 85% (ATK-based) + 10% (SP-based) damage to all enemies within 2 tiles twice. Then, she launches an intimidating strike on the targets within range, dealing 250% (ATK-based) + 30% (SP-based) damage, plus extra damage equal to 15% of their lost HP. The extra damage cannot exceed 150% (ATK-based).

- Level 2 — Unlocks at Level 91: Increases the damage of the two active strikes to 90% (ATK-based) + 10% (SP-based) and the base damage of the intimidating strike to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of the two active strikes to 95% (ATK-based) + 10% (SP-based) and the base damage of the intimidating strike to 270% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of the two active strikes to 100% (ATK-based) + 10% (SP-based) and the base damage of the intimidating strike to 280% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases damage dealt by 9% during battle. If there are 2 or more enemies within 2 tiles, increases damage dealt by an extra 3%.

- Level 2: Increases damage dealt by 12% during battle. If there are 2 or more enemies within 2 tiles, increases damage dealt by an extra 4%.
- Level 3: Increases damage dealt by 15% during battle. If there are 2 or more enemies within 2 tiles, increases damage dealt by an extra 5%.

### Ex. Skill

**Intimidating Field**
*Unlocks at Mythic+*

- Skill Range: 2 tiles

While Zorya is awake, she creates a 2-tile forcefield around herself, causing all enemies within it to lose 80% movement speed and 60 Haste, while increasing her own Haste by 20. Whenever an allied hero casts their Ultimate, the Haste bonus from the forcefield permanently increases by 15, stacking up to 4 times.

- Level 2 — Unlocks at EX. +5: Increases the Haste granted by the forcefield to 30.
- Level 3 — Unlocks at EX. +10: As long as Zorya's HP ratio remains above 50%, she stays unaffected.
- Level 4 — Unlocks at EX. +15: Increases the Haste granted by the forcefield to 40.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Zorya would take a fatal blow, she channels all her Energy to survive and immediately enters her dormant state. This effect can trigger once per battle.

## Karma - Twinborn Malice

*Graveborn · Tank · Physical*

### Ultimate

**Unfettered Carnage**
*Unlocks at Level 1*

- Skill Range: 1 tile
- Initial Energy: 500

Karma strikes an enemy with his battleaxe, dealing 400% (ATK-based) + 40% (SP-based) damage and stunning the target for 2.5s. After 1s, an explosion erupts within 1 tile of the impact tile, dealing 400% (ATK-based) + 50% (SP-based) damage plus extra damage equal to 40% of the total healing Karma has received since this skill was last cast. The extra damage cannot exceed 500% (ATK-based). Karma recovers 10% HP for each non-summoned enemy hit by the explosion. For each non-summoned enemy defeated during the battle, this healing increases by that same amount.

- Level 2 — Unlocks at Level 51: Increases the explosion's base damage to 420% (ATK-based) + 50% (SP-based) and the HP restored per enemy hit to 11% of his max HP.
- Level 3 — Unlocks at Level 111: Increases the explosion's base damage to 440% (ATK-based) + 50% (SP-based) and the HP restored per enemy hit to 12% of his max HP.
- Level 4 — Unlocks at Level 171: Increases the explosion's base damage to 460% (ATK-based) + 50% (SP-based) and the HP restored per enemy hit to 13% of his max HP.
- Level 5 — Unlocks at Level 231: Increases the explosion's base damage to 500% (ATK-based) + 50% (SP-based) and the HP restored per enemy hit to 15% of his max HP.

### Skill1

**Toxic Mosh Pit**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 1 tile

Kar drenches himself in special potions, leaving behind a pool with a 1-tile radius at his location that lasts for 6s. The pool deals 100% (ATK-based) + 10% (SP-based) damage every second to enemies within it and restores 140% (ATK-based) + 20% (SP-based) HP to Karma every second. At the same time, Mar swings his battleaxe to deal 300% (ATK-based) + 30% (SP-based) damage to nearby enemies.

- Level 2 — Unlocks at Level 71: Increases HP restored per second to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases HP restored per second to 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases HP restored per second to 200% (ATK-based) + 20% (SP-based).

### Skill2

**Bottled Bloodlust**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 4s
- Skill Range: 1 tile

Kar downs a potion, restoring 20% of his max HP every second for 5s. Mar then unleashes a rapid 3-hit axe flurry against enemies in a 1-tile frontal arc, dealing 140% (ATK-based) + 20% (SP-based) damage per hit. The final hit also knocks targets down for 2s.

- Level 2 — Unlocks at Level 91: Increases the damage of each axe strike to 160% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of each axe strike to 180% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of each axe strike to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Karma gains 11 Vitality during battle.

- Level 2: Karma gains 15 Vitality during battle.
- Level 3: Karma gains 19 Vitality during battle.

### Ex. Skill

**Sanguine Growth**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Karma grows stronger from the healing he receives. For every 35% of his initial max HP he receives in healing, his max HP increases by 40% (up to 200%) and he grows slightly larger in size. At max stacks, Karma also gains 60% Phys & Magic DEF and 50 Resilience, and the damage range of Unfettered Carnage, Toxic Mosh Pit, and Bottled Bloodlust is increased by 1 tile.

- Level 2 — Unlocks at EX. +5: Increases the max HP gained each time to 45% and the max HP increase limit to 225%. At max stacks, Karma gains an extra 70% Phys & Magic DEF.
- Level 3 — Unlocks at EX. +10: Once the max HP increase from this skill reaches its limit, Karma permanently gains steadfast. In addition, his axe strikes from Toxic Mosh Pit and Bottled Bloodlust deal 15% (HP-based) extra magic damage on hit.
- Level 4 — Unlocks at EX. +15: Increases the max HP gained each time to 50% and the max HP increase limit to 250%. At max stacks, Karma gains 80% Phys & Magic DEF.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

- Skill Range: 1 tile

While affected by his own potions, Karma takes 50% less damage. This effect cannot stack.

## Aster - Chaos Observer

*Hypogean · Mage · Magic*

An ancient being from the Sea of Stars, heralding its arrival with blazing stars and devouring all things with black holes.

### Ultimate

**Stellar Flare**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 200

Aster consumes 600 Energy to target 1 tile, summoning a Star to deal 360% (ATK-based) + 30% (SP-based) damage to enemies within 1 tile. He then supercharges all of his Stars, causing each Star to deal 240% (ATK-based) + 30% (SP-based) damage to enemies within 1 tile and stun them for 2s. Supercharged Stars burn for 6s, dealing 36% (ATK-based) + 6% (SP-based) damage per second to enemies within 1 tile. Up to 3 of Aster's Stars can exist on the battlefield at the same time. If this limit is reached, summoning a new Star replaces the oldest Star with the fewest enemies in range. Only 1 of Aster's own Stars can exist on each tile. When cast automatically, this skill prioritizes tiles with the most enemies that do not overlap with any of his other Stars.

- Level 2 — Unlocks at Level 51: Increases the damage dealt when a Star is supercharged to 270% (ATK-based) + 30% (SP-based), and its burn damage to 42% (ATK-based) + 6% (SP-based) per second.
- Level 3 — Unlocks at Level 111: Increases the damage dealt when a Star is supercharged to 300% (ATK-based) + 30% (SP-based), and its burn damage to 48% (ATK-based) + 6% (SP-based) per second.
- Level 4 — Unlocks at Level 171: Increases the damage dealt when a Star is supercharged to 330% (ATK-based) + 30% (SP-based), and its burn damage to 54% (ATK-based) + 6% (SP-based) per second.
- Level 5 — Unlocks at Level 231: Increases the damage dealt when a Star is supercharged to 360% (ATK-based) + 30% (SP-based), and its burn damage to 60% (ATK-based) + 6% (SP-based) per second.

### Skill1

**Gravitic Maw**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 4s
- Skill Range: Global

Passive. Whenever Aster summons a Star, 1 Planet is created on an adjacent tile, prioritizing the tile occupied by the adjacent enemy with the lowest HP. This deals 120% (ATK-based) damage to the enemy on that tile. Each Planet orbits its Star once every 6s, dealing 90% (ATK-based) damage to enemies it collides with. An enemy can take this damage 1 time every 3s. Whenever a Planet completes an orbit. it deals 180% (ATK-based) damage to enemies on the central tile. Active. Aster commands all his Stars and Black Holes on the battlefield, pulling enemies within 2 tiles of them toward the nearest Star or Black Hole and dealing 270% (ATK-based) + 30% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases the pull damage to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the pull damage to 330% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the pull damage to 360% (ATK-based) + 30% (SP-based).

### Skill2

**Darklight Pulse**
*Unlocks at Level 31*

- Cooldown: 12s
- Initial Cooldown: 2s
- Skill Range: Global

Aster fires pulse beams along 3 lines that cover the most enemies, dealing 210% (ATK-based) + 30% (SP-based) damage to enemies hit. He also gains a shield equal to 90% + 9% (SP-based) of the total actual damage dealt by this skill. The shield lasts 9s. Each time a pulse beam hits an enemy, it also reduces the target's shield value by up to 270% (ATK-based) + 30% (SP-based).

- Level 2 — Unlocks at Level 91: Increases damage dealt to 240% (ATK-based) + 30% (SP-based) and shield value reduction to 300% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage dealt to × 270% (ATK-based) + 30% (SP-based) and shield value reduction to 330% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage dealt to 300% (ATK-based) + 30% (SP-based) and shield value reduction to 360% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Aster increases his ATK by 2% during battle. Whenever he summons a Star, his ATK increases by an extra 2%, up to 6%. After converting Stars into Black Holes, his ATK increases further by 6%.

- Level 2: Aster increases his ATK by 4% during battle. Whenever he summons a Star, his ATK increases by an extra 4%, up to 12%. After converting Stars into Black Holes. his ATK increases further by 9%.
- Level 3: Aster increases his ATK by 6% during battle. Whenever he summons a Star, his ATK increases by an extra 6%, up to 18%. After converting Stars into Black Holes. his ATK increases further by 12%.

### Ex. Skill

**Starless Hollows**
*Unlocks at Mythic+*

- Skill Range: Global

Passive. After summoning 3 Stars, Aster permanently converts all his Stars into Black Holes and devours the Planets orbiting them. From then on, Stars summoned through Stellar Flare are created directly as Black Holes. Initially, each Black Hole deals 30% (ATK-based) true damage plus extra true damage equal to 2% of the target's max HP to enemies within 1 tile every second. The total damage cannot exceed 60% (ATK-based). When supercharged by Stellar Flare, Black Holes do not burn. Instead, each Black Hole drains 30% ATK and 30 Haste from every enemy within range. The ATK drained increases the damage of all Black Holes, while the Haste drained increases the frequency at which they deal continuous damage. These increases cannot exceed 60% and 60%, respectively. The cumulative ATK a single enemy can lose through this effect cannot exceed 60% of Aster's initial ATK.

- Level 2 — Unlocks at EX. +5: Increases the true damage dealt by Black Holes to enemies within range to 60% (ATK-based) plus 4% of the target's max HP. The total damage cannot exceed 120% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the true damage dealt by Black Holes to enemies within range to 90% (ATK-based) plus 6% of the target's max HP. The total damage cannot exceed 180% (ATK-based).
- Level 4 — Unlocks at EX. +15: When a Black Hole is supercharged by Stellar Flare, it deals 180% (ATK-based) extra true damage to enemies within range. When an enemy hero is defeated within a Black Hole's range, that Black Hole devours them and restores 333 Energy to Aster.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Aster expands Gravitic Maw's pull range to 3 tiles. Aster gains 60% Energy recovery efficiency before converting his Stars into Black Holes. Once converted, he ascends to a higher dimension and becomes permanently invincible until he is the last surviving hero on his team.

## Senea - Deathless Songstress

*Graveborn · Marksman · Magic*

A marksman who captivates crowds with her singing and cripples enemies with relentless normal attacks and projectiles.

### Ultimate

**Grave Crescendo**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Passive. Senea's normal attacks mesmerize enemies on hit for 8s, reducing their ATK by 10%. When a mesmerized enemy is defeated, they turn into a spectral spectator. Senea can have up to 5 spectral spectators. Active. Upon reaching 1,000 Energy, Senea consumes 200 Energy to begin an impassioned performance. During the performance, Senea gains 120 ATK SPD and automatically casts her normal attacks at her current attack rate. Each of these normal attacks consumes 100 Energy, though this cost decreases as her ATK SPD and Haste increase. These attacks also deal extra true damage equal to 8% + 1.2% (SP-based) of the target's max HP and inflict max HP Reduction equal to 100%. The extra true damage cannot exceed 140% (ATK-based). The performance ends when Senea's Energy is depleted.

- Level 2 — Unlocks at Level 51: While Senea's Ultimate is active, increases the extra true damage dealt by each normal attack to 9% + 1.2% (SP-based) of the target's max HP. This extra true damage cannot exceed 150% (ATK-based).
- Level 3 — Unlocks at Level 111: While Senea's Ultimate is active, increases the extra true damage dealt by each normal attack to 10% + 1.2% (SP-based) of the target's max HP. This extra true damage cannot exceed 160% (ATK-based).
- Level 4 — Unlocks at Level 171: While Senea's Ultimate is active, increases the extra true damage dealt by each normal attack to 11% + 1.2% (SP-based) of the target's max HP. This extra true damage cannot exceed 170% (ATK-based).
- Level 5 — Unlocks at Level 231: While Senea's Ultimate is active, increases the extra true damage dealt by each normal attack to 12% + 1.2% (SP-based) of the target's max HP. This extra true damage cannot exceed 180% (ATK-based).

### Skill1

**Melodic Cascade**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 1s
- Skill Range: Global

Senea launches 1 extra projectile with each normal attack. Whenever she receives a temporary stat buff from an ally, the number of extra projectiles increases by 1, up to a maximum of 5. Each ally can trigger this effect only once. After Senea hits an enemy with a normal attack projectile, that enemy takes 25% less damage from projectiles launched by her subsequent normal attacks. Active. Senea performs a special normal attack, replacing the projectiles with 2 musical notes, each dealing 150% (ATK-based) + 18% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases the damage dealt by each musical note to 160% (ATK-based) + 18% (SP-based) when this skill is used actively.
- Level 3 — Unlocks at Level 131: Increases the damage dealt by each musical note to 170% (ATK-based) + 18% (SP-based) when this skill is used actively.
- Level 4 — Unlocks at Level 191: Increases the damage dealt by each musical note to 180% (ATK-based) + 18% (SP-based) when this skill is used actively.

### Skill2

**Swell of Sorrow**
*Unlocks at Level 31*

- Cooldown: 10s
- Skill Range: Global

Senea sings a brilliant melody, sending sound waves across the battlefield that deal 170% (ATK-based) + 20% (SP-based) damage to all enemies 3 times. If there are any spectral spectators on the battlefield, each one scatters petals in time with the music, restoring 50 Energy and 100% (ATK-based) HP to Senea.

- Level 2 — Unlocks at Level 91: Increases the impact damage to 180% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the impact damage to 190% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the impact damage to 200% (ATK-based) + 20% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 9% during battle, and by an extra 6% when 3 spectral spectators are present.

- Level 2: Increases ATK by 12% during battle, and by an extra 8% when 3 spectral spectators are present.
- Level 3: Increases ATK by 15% during battle, and by an extra 10% when 3 spectral spectators are present.

### Ex. Skill

**Crimson Solo**
*Unlocks at Mythic+*

- Skill Range: Global

For every 3 normal attacks Senea unleashes during Grave Crescendo, she attracts 1 extra spectral spectator. Once Senea has at least 3 spectral spectators, a stage rises beneath her and she begins a solo performance, remaining steadfast throughout. During the solo performance, each time she lands 15 normal attack hits, every spectral spectator on the battlefield throws a rose at her current target. Each rose deals 190% (ATK-based) true damage.

- Level 2 — Unlocks at EX. +5: Increases the true damage dealt by each spectral spectator's rose to 195% (ATK-based).
- Level 3 — Unlocks at EX. +10: If defeated during her solo performance, Senea enters spirit form. While under control effects or in spirit form, she continues to use normal attacks, but they deal 15% less damage with 30 less ATK SPD.
- Level 4 — Unlocks at EX. +15: Increases the true damage dealt by each spectral spectator's rose to 200% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Senea immediately attracts 2 spectral spectators when a battle starts.

## Estrilda - Knight of Valor

*Lightbearer · Rogue · Physical*

A light cavalry warrior who fights for her family's honor, moving freely across the battlefield and piercing enemy defenses with her lance.

### Ultimate

**Piercing Onslaught**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 300

Estrilda targets a tile and charges across the battlefield toward it three times, each time along a different straight path. Each of the first two charges deals 220% (ATK-based) + 30% (SP-based) damage to enemies in her path and stuns them for 2s. The final charge goes from the enemy edge of the battlefield to the allied edge of the battlefield, dealing 330% (ATK-based) + 45% (SP-based) damage to enemies in her path and stunning them for 3s. Estrilda is invincible during these charges. After the skill ends, Estrilda leaps to the allied edge of the battlefield, landing on the tile whose axis line covers the most enemies, and casts Ride Down.

- Level 2 — Unlocks at Level 51: Increases the damage of each of the first two charges to 240% (ATK-based) + 30% (SP-based) and the final charge to 360% (ATK-based) + 45% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage of each of the first two charges to 260% (ATK-based) + 30% (SP-based) and the final charge to 390% (ATK-based) + 45% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage of each of the first two charges to 280% (ATK-based) + 30% (SP-based) and the final charge to 420% (ATK-based) + 45% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage of each of the first two charges to 300% (ATK-based) + 30% (SP-based) and the final charge to 450% (ATK-based) + 45% (SP-based).

### Skill1

**Gallant Charge**
*Unlocks at Level 11*

- Cooldown: 7s
- Skill Range: 1 tile

When a battle starts, Estrilda casts Ride Down. Ride Down: After a brief wind-up, Estrilda charges to the enemy edge of the battlefield, dealing 240% (ATK-based)+ 30% (SP-based) damage to enemies in her path. She pushes the first enemy she strikes forward along her path. If she collides with another enemy, she switches targets and pushes the new enemy instead, continuing until she reaches the edge. The enemy pushed to the edge is knocked into the air, taking 320% (ATK-based) + 32% (SP-based) extra damage before being knocked down for 3s. Estrilda remains unaffected throughout the process. Active. Estrilda sweeps her lance. dealing 240% (ATK-based) + 30% (SP-based) damage to adiacent enemies.

- Level 2 — Unlocks at Level 71: Increases Ride Down's damage to enemies in the path to 260% (ATK-based) + 30% (SP-based) and the lance sweep's damage to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases Ride Down's damage to enemies in the path to 280% (ATK-based) + 30% (SP-based) and the lance sweep's damage to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases Ride Down's damage to enemies in the path to 300% (ATK-based) + 30% (SP-based) and the lance sweep's damage to 300% (ATK-based) + 30% (SP-based).

### Skill2

**Lance Flurry**
*Unlocks at Level 31*

- Cooldown: 12s
- Skill Range: 1 tile

Estrilda unleashes a rapid series of lance strikes against an enemy, dealing 45% (ATK-based) + 6% (SP-based) damage 7 times and reducing their ATK by 30% + 3% (SP-based) for 12s. If she is at the enemy edge of the battlefield, each hit deals 20% (ATK-based) + 2% (SP-based) extra damage.

- Level 2 — Unlocks at Level 91: Increases damage per hit to 50% (ATK-based) + 6% (SP-based) and the ATK reduction to 30% + 3% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage per hit to 55% (ATK-based) + 6% (SP-based) and the ATK reduction to 30% + 3% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage per hit to 60% (ATK-based) + 6% (SP-based) and the ATK reduction to 30% + 3% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 12% during battle.

- Level 2: Increases ATK by 16% during battle.
- Level 3: Increases ATK by 20% during battle.

### Ex. Skill

**Pennon of Valor**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Whenever Ride Down brings Estrilda to the enemy's edge of the battlefield, she plants a Pennon of Valor at her position for 15s. Allies within 2 tiles of the Pennon gain ATK equal to 25% of Estrilda's ATK and take 20% reduced damage.

- Level 2 — Unlocks at EX. +5: Increases the ATK bonus granted to allies within the Pennon of Valor's range to 30% and the damage reduction to 25%.
- Level 3 — Unlocks at EX. +10: Estrilda marks any enemy she pushes to the enemy edge of the battlefield with Ride Down. Marked enemies take 25% increased damage for 15s.
- Level 4 — Unlocks at EX. +15: Increases the ATK bonus granted to allies within the Pennon of Valor's range to 35% and the damage reduction to 30%.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After Piercing Onslaught ends, Estrilda recovers 300% (ATK-based) HP and gains a 300% (ATK-based) shield. After Ride Down ends, she gains 25 Penetration and 20% ATK for 15s.

## Baden - The Abomination

*Graveborn · Rogue · Physical*

A Rogue who commands phantoms in battle, striking enemies down with various combat techniques.

### Ultimate

**Omen's Grasp**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Baden and all his phantoms attack a designated enemy in unison, delivering 4 successive strikes and keeping the target stunned throughout. The first 3 strikes each deal 150% (ATK-based) + 15% (SP-based) damage. The final strike deals 420% (ATK-based) + 50% (SP-based) true damage to the target and enemies within 1 tile of them. It also drains 200% (ATK-based) + 20% (SP-based) HP from the target and inflicts an equal amount of max HP reduction. This skill also prevents the target from recovering HP and Energy for 8s. Baden remains invincible while casting this skill. In Auto Battle, this skill prioritizes the weakest enemy.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by the final strike to 440% (ATK-based) + 50% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by the final strike to 460% (ATK-based) + 50% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by the final strike to 480% (ATK-based) + 50% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by the final strike to 500% (ATK-based) + 50% (SP-based).

### Skill1

**Wraithbrand**
*Unlocks at Level 11*

- Cooldown: 9s
- Initial Cooldown: 1s
- Skill Range: 1 tile

Passive. When a battle starts, Baden curses enemies in a straight line in front of him, dealing 250% (ATK-based) + 30% (SP-based) true damage. The curse summons a phantom near an afflicted non-boss enemy the first time their HP ratio drops below 50%. For afflicted boss enemies, a phantom is summoned each time they lose HP equal to 600% of Baden's initial ATK. Phantoms use normal attacks and prioritize the enemy whose curse summoned them. They inherit 60% + 5% (SP-based) of Baden's basic stats and remain invincible. Each boss can generate up to 2 phantoms this way. Active. Baden impales his current target, stunning them for 3s and stealing 20% + 2% (SP-based) of their max HP, up to 200% + 20% (SP-based) of his ATK, along with 100 Energy. He then deals 240% (ATK-based) + 30% (SP-based) damage.

- Level 2 — Unlocks at Level 71: Increases the damage dealt by the active strike to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt by the active strike to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt by the active strike to 300% (ATK-based) + 30% (SP-based).

### Skill2

**Soul Sunder**
*Unlocks at Level 31*

- Cooldown: 9s
- Initial Cooldown: 2s
- Skill Range: 1 tile

Baden and his phantoms unleash 5 slashes in unison. The first 4 slashes deal a total of 260% (ATK-based) + 30% (SP-based) damage to the current target. The final slash sends out a sword shock, dealing 260% (ATK-based) + 30% (SP-based) damage to enemies within 2 tiles and reducing their Vitality by 20 + 2 (SP-based) for 8s. This effect stacks up to 3 times.

- Level 2 — Unlocks at Level 91: ncreases the total damage dealt by the first 4 slashes to 280% (ATK-based) + 30% (SP-based) and the damage dealt by the final slash to 280% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the total damage dealt by the first 4 slashes to 300% (ATK-based) + 30% (SP-based) and the damage dealt by the final slash to 300% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the total damage dealt by the first 4 slashes to 320% (ATK-based) + 30% (SP-based) and the damage dealt by the final slash to 320% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Baden increases his Penetration by 9 during battle, and by an extra 6 while any phantoms Baden created are on the battlefield.

- Level 2: Baden increases his Penetration by 12 during battle, and by an extra 8 while any phantoms Baden created are on the battlefield.
- Level 3: Baden increases his Penetration by 15 during battle, and by an extra 10 while any phantoms Baden created are on the battlefield.

### Ex. Skill

**Revenant's Due**
*Unlocks at Mythic+*

- Skill Range: Global

When a battle starts, the Wraithbrand curse deals 100% increased damage with a guaranteed critical strike, and inflicts max HP reduction equal to 70% of the actual damage dealt. Each phantom summoned by the curse steals 15% of its target's ATK, granting that amount to both Baden and itself. The ATK gained from each steal cannot exceed 15% of Baden's initial ATK.

- Level 2 — Unlocks at EX. +5: Increases the ATK stolen to 17% of the target's ATK and the cap for each steal to 17% of Baden's initial ATK.
- Level 3 — Unlocks at EX. +10: Baden immediately summons a phantom to fight alongside him when a battle starts. This phantom prioritizes his current target.
- Level 4 — Unlocks at EX. +15: Increases the ATK stolen to 20% of the target's ATK and the cap for each steal to 20% of Baden's initial ATK.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When Baden is defeated, if any phantoms he created remain on the battlefield, he possesses one of them and will not be prioritized by enemies for the next 8s, and damage taken is reduced by 35%. This effect can trigger up to 3 times per battle.

## Marene - Roaring Tempest

*Celestial · Mage · Magic*

A hotheaded Mage who unleashes raging storms to vanquish her enemies.

### Ultimate

**Storm's Wrath**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Marene soars into the air and summons a storm that lasts for 4s. It immediately deals damage to all enemies equal to 30% + 3% (SP-based) of their HP, up to 500% + 50% (SP-based) of her ATK. While the storm is active, Marene continuously knocks all enemies into the air, reducing their Ranged DEF by 20. Additionally, Marene activates Tempest Eye 2 times per second, calling down lightning strikes that deal 110% (ATK-based) + 15% (SP-based) true damage to all enemies. The activation frequency scales with her Haste, up to a maximum of 8 activations per second. Marene remains invincible when casting this skill.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by Tempest Eye through this skill to 120% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by Tempest Eye through this skill to 130% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by Tempest Eye through this skill to 140% (ATK-based) + 15% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by Tempest Eye through this skill to 150% (ATK-based) + 15% (SP-based).

### Skill1

**Gathering Gale**
*Unlocks at Level 11*

- Cooldown: 14s
- Skill Range: Global

Passive. Marene amplifies the Haste buffs her allies grant her by 100% and retains the Haste gained even after those buffs expire. Haste bonuses from the same buff do not stack. Active. Marene channels her Tempest Eye for 2s, activating it 2 times per second. Each activation generates a small gust of wind at an enemy's position, dealing 110% (ATK-based) + 15% (SP-based) damage to enemies within 1 tile of the target. Targets are selected from front to back, prioritizing different enemies. The activation frequency scales with her Haste, up to a maximum of 8 activations per second.

- Level 2 — Unlocks at Level 71: Increases the damage dealt by Tempest Eye through this skill to 115% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt by Tempest Eye through this skill to 120% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt by Tempest Eye through this skill to 125% (ATK-based) + 15% (SP-based).

### Skill2

**Twin Cyclone**
*Unlocks at Level 31*

- Cooldown: 16s
- Initial Cooldown: 3s
- Skill Range: Global

Marene conjures 2 clusters of wind blades and launches them at the nearest and farthest enemies, respectively. The blades circle and slash at their targets for 2s, dealing 110% (ATK-based) + 15% (SP-based) damage to the targets and enemies within 2 tiles of them every 0.5s.

- Level 2 — Unlocks at Level 91: Increases the damage dealt to 115% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage dealt to 120% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage dealt to 125% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Marene increases her ATK by 6%. Each activation of Tempest Eye increases her ATK by an extra 0.6%, stacking up to 30 times.

- Level 2: Marene increases her ATK by 8%. Each activation of Tempest Eye increases her ATK by an extra 0.8%, stacking up to 30 times.
- Level 3: Marene increases her ATK by 10%. Each activation of Tempest Eye increases her ATK by an extra 1%, stacking up to 30 times.

### Ex. Skill

**Aeon Tempest**
*Unlocks at Mythic+*

- Skill Range: Global

When the Haste bonus Marene gains from allies reaches 60, she enters Windborne state, becoming steadfast and taking 45% less damage and ignoring 45% of enemies' Ranged DEF when dealing damage. Once her Tempest Eye has activated 30 times, she unleashes a massive thunderstorm that permanently covers the battlefield. It deals 110% (ATK-based) true damage to all enemies every second and unleashes powerful gusts every 5s that knock all enemies into the air and destroy all obstacles.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt per second to 130% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the damage dealt per second to 150% (ATK-based).
- Level 4 — Unlocks at EX. +15: The thunderstorm can sweep enemies off the battlefield. This effect only applies to enemies who are neither steadfast nor unaffected, with remaining HP below 1000% of Marene's ATK and an HP ratio below 35%. Enemies swept away this way cannot return to the battlefield and are considered defeated.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

- Skill Range: Global

The small gusts summoned by Gathering Gale and the wind blades created by Twin Cyclone are infused with lightning. Each hit deals an extra 30% (ATK-based) true damage and stuns the target for 0.25s, and permanently reduces the target's Vitality by 4, stacking up to 15 times.

## Thane - The Exalted

*Lightbearer · Warrior · Physical*

A master Lightbearer swordsman who dominates the battlefield with swift, precise strikes. He constantly hones his skills through sparring.

### Ultimate

**Thousandfold Edge**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Thane becomes invincible and unleashes 8 slashes on random enemies across the battlefield. Each slash deals 210% (ATK-based) + 25% (SP-based) damage and applies a Sword Mark. After the final slash, he detonates all Sword Marks, dealing 200% (ATK-based) + 20% (SP-based) true damage to enemies within 1 tiles. If an enemy takes damage from multiple Sword Mark detonations, subsequent hits deal 50% less damage. Each duel Thane successfully completes adds 2 slashes to this skill. After he completes 3 duels, his swordsmanship reaches perfection, and this skill counts as a normal attack.

- Level 2 — Unlocks at Level 51: Increases slash damage to 220% (ATK-based) + 25% (SP-based).
- Level 3 — Unlocks at Level 111: Increases slash damage to 230% (ATK-based) + 25% (SP-based).
- Level 4 — Unlocks at Level 171: Increases slash damage to 240% (ATK-based) + 25% (SP-based).
- Level 5 — Unlocks at Level 231: Increases slash damage to 250% (ATK-based) + 25% (SP-based).

### Skill1

**Duelist's Gambit**
*Unlocks at Level 11*

- Skill Range: Global

After a battle starts, Thane blinks to the rearmost enemy hero in his column and challenges them to a duel. He then repeats this in the column to his left, followed by the column to his right. Each duel lasts for 4s. During the duel, both heroes prioritize attacking each other and can only use normal attacks. If Thane has at least 20% HP remaining when the duel ends, the duel is considered successfully completed, restoring 50% + 5% (SP-based) of Thane's max HP and permanently increasing his basic stats by 12% + 1.5% (SP-based). Thane remains unaffected during duels. After he completes 3 duels, his unaffected status lasts until the end of the battle.

- Level 2 — Unlocks at Level 71: Thane permanently increases his basic stats by 13% + 1.5% (SP-based) upon successfully completing a duel.
- Level 3 — Unlocks at Level 131: Thane permanently increases his basic stats bv 14% + 1.5% (SP-based) upon successfully completing a duel.
- Level 4 — Unlocks at Level 191: Thane permanently increases his basic stats bv 15% + 1.5% (SP-based) upon successfully completing a duel.

### Skill2

**Crosscut Flurry**
*Unlocks at Level 31*

- Cooldown: 6s
- Skill Range: 1 tile

Thane slashes at his target 3 times from different directions. Each slash hits enemies along a 3-tile line through the target, dealing 120% (ATK-based) + 15% (SP-based) damage. This skill counts as a normal attack. Its cooldown resets whenever Thane begins a duel.

- Level 2 — Unlocks at Level 91: Increases the impact damage to 130% (ATK-based) + 15% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the impact damage to 140% (ATK-based) + 15% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the impact damage to 150% (ATK-based) + 15% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Thane increases his ATK SPD by 15 during battle, and by an extra 9 after successfully completing 1 duel.

- Level 2: Thane increases his ATK SPD by 20 during battle, and by an extra 12 after successfully completing 1 duel.
- Level 3: Thane increases his ATK SPD by 25 during battle, and by an extra 15 after successfully completing 1 duel.

### Ex. Skill

**Phantom Riposte**
*Unlocks at Mythic+*

- Skill Range: Global

Thane takes 50% less damage from enemies' non-normal attacks. Whenever he is about to take damage from a non-normal attack, he summons a phantom that counterattacks the attacker, dealing 160% (ATK-based) damage. Each enemy can trigger this effect only once every 3s.

- Level 2 — Unlocks at EX. +5: Increases the damage dealt by phantom slashes to 180% (ATK-based).
- Level 3 — Unlocks at EX. +10: Crosscut Flurry summons one extra phantom for each duel Thane has successfully completed. These phantoms dash through the target, dealing 180% (ATK-based) damage. All phantoms also deal an extra 100% (ATK-based) true damage. After Thane successfully completes 2 duels, every hit of Crosscut Flurry is guaranteed to critically strike, with each point of Crit further increasing its critical damage by 1.
- Level 4 — Unlocks at EX. +15: Increases the damage dealt by phantom slashes to 200% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Thane identifies the weaknesses of enemies he attacks. For 15s, he deals 20% more damage to these enemies and takes 20% less damage from them; they also take 12% more damage from normal attacks.

## Aneva - Abyssal Slayer

*Hypogean · Warrior · Physical*

A ruthless killing machine who tears through enemies with a chainsaw.

### Ultimate

**Execution Rush**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 500

Passive. Whenever an enemy within 3 tiles of Aneva is knocked down or suffers max HP reduction equal to 20% of their initial max HP, she summons a guillotine beside them. The guillotine taunts the target and deals 60% (ATK-based) + 6% (SP-based) physical damage to them every 1s. It starts with 5 HP and loses 1 HP every 1s and each time it is hit by a normal attack. After executing the same target for 3s without interruption, it permanently reduces their movement speed by 50% and their ATK SPD by 30. If the target is knocked down again during execution, the guillotine recovers 2 HP and its max HP increases by the same amount. It can gain up to 2 max HP in total. Active. Aneva charges from the edge of the battlefield along a 3-tile-wide line that passes through the most enemies. She deals 620% (ATK-based) + 60% (SP-based) damage to enemies in her path, knocks them down, and applies max HP reduction equal to 150% (ATK-based) + 10% (SP-based). She then returns to her original position. Aneva is invincible while casting this skill.

- Level 2 — Unlocks at Level 51: Increases damage dealt to 630% (ATK-based) + 60% (SP-based) when this skill is used actively.
- Level 3 — Unlocks at Level 111: Increases damage dealt to 640% (ATK-based) + 60% (SP-based) when this skill is used actively.
- Level 4 — Unlocks at Level 171: Increases damage dealt to 650% (ATK-based) + 60% (SP-based) when this skill is used actively.
- Level 5 — Unlocks at Level 231: Increases damage dealt to 660% (ATK-based) + 60% (SP-based) when this skill is used actively.

### Skill1

**Rending Hook**
*Unlocks at Level 11*

- Cooldown: 10s
- Skill Range: Global

Aneva throws a chain at the target and gains a 500% (ATK-based) chainsaw shield for 8s. While the shield lasts, she deals 50% (ATK-based) damage to enemies within 1 tile every 0.5s. She then pulls herself to the target, knocks them down, and runs them over repeatedly, dealing 120% (ATK-based) total damage. She finishes with a stomp that deals 220% (ATK-based) + 20% (SP-based) damage to the target and surrounding enemies within 1 tile. Each enemy within 1 tile of her landing spot increases the shield by 100% (ATK-based) + 10% (SP-based). This skill prioritizes the enemy hero surrounded by the most other enemy units. On its first cast, it targets the enemy hero closest to Aneva's mirrored position instead.

- Level 2 — Unlocks at Level 71: Increases crushing damage to 130% (ATK-based) and stomp damage to 230% (ATK-based) + 20% (SP-based).
- Level 3 — Unlocks at Level 131: Increases crushing damage to 140% (ATK-based) and stomp damage to 240% (ATK-based) + 20% (SP-based).
- Level 4 — Unlocks at Level 191: Increases crushing damage to 150% (ATK-based) and stomp damage to 250% (ATK-based) + 20% (SP-based).

### Skill2

**Shredstorm**
*Unlocks at Level 31*

- Cooldown: 6s
- Initial Cooldown: 3s
- Skill Range: 1 tile

Aneva spins, slashing several times with her saw blade. The attack deals 270% (ATK-based) + 30% (SP-based) damage to enemies within 1 tile and reduces their Phys DEF by 20% for 10s. During this time, they also lose 85% (ATK-based) HP per second.

- Level 2 — Unlocks at Level 91: Increases the damage of each slash to 280% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the damage of each slash to 290% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the damage of each slash to 300% (ATK-based) + 30% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Aneva takes 16% less damage during battle. Each guillotine she summons reduces her damage taken by a further 2%, up to a total reduction of 24%.

- Level 2: Aneva takes 18% less damage during battle. Each guillotine she summons reduces her damage taken by a further 3%, up to a total reduction of 30%.
- Level 3: Aneva takes 20% less damage during battle. Each guillotine she summons reduces her damage taken by a further 4%, up to a total reduction of 36%.

### Ex. Skill

**Death Sentence**
*Unlocks at Mythic+*

- Skill Range: Global

When Aneva's Ultimate applies its active effect to an enemy, she upgrades that enemy's current guillotine and any she summons for them afterward. An upgraded guillotine's current and max HP are both set to 10. If the target is knocked down again during execution, the guillotine can still recover HP, but its max HP no longer increases. It also deals an extra 100% (ATK-based) true damage to the target every 1s. While it executes a non-boss target, their Vitality is reduced by 60 and all their stat buffs are temporarily disabled.

- Level 2 — Unlocks at EX. +5: Increases the true damage an upgraded guillotine deals every 1s to 110% (ATK-based).
- Level 3 — Unlocks at EX. +10: Increases the true damage an upgraded quillotine deals every 1s to 120% (ATK-based).
- Level 4 — Unlocks at EX. +15: When an enemy hero is defeated, Aneva immediately summons an upgraded guillotine on their tile to destroy their body. She gains 30% of their basic stats. The total gained for each stat is capped at 90% of her own initial value for that stat. Rending Hook and Shredstorm also apply max HP reduction equal to 20% of the actual damage they deal. Each enemy hero defeated increases this ratio by 20%, up to a maximum max HP reduction of 60% of the actual damage dealt. When the first enemy hero is defeated, Aneva immediately summons guillotines beside enemies within 3 tiles of her, and does so again every 10s. Each enemy hero defeated after that reduces this interval by 3s and increases the guillotines' damage by 50%. These effects can trigger up to 2 times.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, Aneva summons a guillotine to execute the enemy hero closest to her mirrored position. When she casts Rending Hook, she gains an enhanced chainsaw shield. While it lasts, she takes 30% less damage and is unaffected.

## Sherlock Holmes - Master of Deduction

*Dimensional · Support · Physical*

A brilliant detective who deduces his enemies' next moves and counters them before they can act.

### Ultimate

**Case Closed**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

Before battle, Sherlock Holmes summons a projection at his mirrored position that inherits 150% of his stats. He then simulates combat between the projection and enemies within 1 tile of it for up to 8s. This simulation does not count toward the battle duration. When it ends, the projection disappears, and enemies who attacked it are marked as Suspects. The Suspect who dealt the most damage to the projection is designated as the Culprit. In boss fights, if there is only one enemy in range, Sherlock Holmes skips the simulation and designates that enemy as the Culprit. Passive. Sherlock Holmes gathers 3 clues on each Suspect every second during battle. Once he has gathered 100 clues on a Suspect, he exposes them, reducing their Energy recovery efficiency by 60% and their basic stats by 24% + 3% (SP-based). He gathers 2 extra clues each second on the Culprit and on Suspects affected by control effects. If the Culprit is also under a control effect, the extra clue gains stack. Active. Sherlock Holmes exposes all enemies' weaknesses for 10s, reducing their damage dealt by 15% + 1.5% (SP-based) and increasing their damage taken by 12% + 1% (SP-based). These effects are 100% stronger against Suspects.

- Level 2 — Unlocks at Level 51: Increases the basic stat reduction inflicted on fully exposed Suspects to 26% + 3% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the basic stat reduction inflicted on fully exposed Suspects to 28% + 3% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the basic stat reduction inflicted on fully exposed Suspects to 30% + 3% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the basic stat reduction inflicted on fully exposed Suspects to 32% + 3% (SP-based).

### Skill1

**Process of Elimination**
*Unlocks at Level 11*

- Cooldown: 8s
- Skill Range: 8 tiles

Passive. The simulation area becomes the Crime Scene. Sherlock Holmes gathers 3 extra clues each second on Suspects within this area. Active. Sherlock Holmes throws his pipe at a chosen location, dealing 240% (ATK-based) + 30% (SP-based) damage to enemies within 1 tile. For the next 8s, their ATK is reduced by 30% + 3% (SP-based). Suspects hit are also blinded for 8s. This skill prioritizes the area with the most Suspects.

- Level 2 — Unlocks at Level 71: Increases the damage dealt to 260% (ATK-based) + 30% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt to 280% (ATK-based) + 30% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt to 300% (ATK-based) + 30% (SP-based).

### Skill2

**Contingency Plan**
*Unlocks at Level 31*

- Cooldown: 10s
- Skill Range: Global

Sherlock Holmes deploys mechanical devices to set up defensive countermeasures, granting the frontmost ally and the weakest ally shields equal to 380% (ATK-based) + 40% (SP-based). Each shield lasts 10s. While shielded, these allies take 30% + 3% (SP-based) less damage from Suspects.

- Level 2 — Unlocks at Level 91: Increases the shield value to 400% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases the shield value to 420% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases the shield value to 440% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Sherlock Holmes gains 9 Haste and an extra 6 Haste when a Suspect is exposed or defeated.

- Level 2: Sherlock Holmes gains 12 Haste and an extra 8 Haste when a Suspect is exposed or defeated.
- Level 3: Sherlock Holmes gains 15 Haste and an extra 10 Haste when a Suspect is exposed or defeated.

### Ex. Skill

**Reichenbach Ruse**
*Unlocks at Mythic+*

- Skill Range: Global

After the simulation, Sherlock Holmes sends a projection into battle in his place. It inherits 100% of his stats and gains 200 extra initial Energy. Holmes stays behind the scenes, remaining invincible until the projection is defeated. While behind the scenes, he gathers clues 150% more efficiently.

- Level 2 — Unlocks at EX. +5: Increases the projection's initial Energy to 300.
- Level 3 — Unlocks at EX. +10: Exposed Suspects face harsher treatment: they receive 99% less healing and shielding from others and suffer 10% more HP loss.
- Level 4 — Unlocks at EX. +15: Increases the projection's initial Energy to 400.

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

After the simulation, Suspects who cast their Ultimate during it are silenced for 7s. Those who didn't are disarmed for 7s. If a Suspect is a boss, it suffers 22.1% more HP loss for 13s.

## Tephesia - Lady Languor

*Graveborn · Support · Magic*

An indolent vampire who commands her thralls through blood pacts to aid her in battle.

### Ultimate

**Crimson Blessing**
*Unlocks at Level 1*

- Skill Range: Global
- Initial Energy: 400

When a battle starts, Tephesia sacrifices 10% of her HP to turn the ally positioned 1 tile in front of her into a vampire thrall. The thrall's attack range is set to 1 tile, and it receives 90% less healing from non-Graveborn allies. It gains 50% + 5% (SP-based) of Tephesia's initial ATK, 35% + 3% (SP-based) of her initial HP, and 25% + 2% (SP-based) DMG Reduction. Each second, the thrall loses 3% of its HP and heals Tephesia for the same amount. While the thrall is alive, 30% + 3% (SP-based) of the damage Tephesia deals is converted into healing for both of them. Active. Tephesia sacrifices 10% of her current HP to deploy a blood circle around her thrall for 6s and sends the thrall into Bloodlust state for 6s. granting it 65 Haste and 60 + 6 (SP-based) Life Drain. Each second, enemies within 2 tiles take 64% (ATK-based) + 8% (SP-based) damage. When the circle expires, they take an extra 320% (ATK-based) + 40% (SP-based) true damage. Each time an enemy within the circle loses 10% of their HP, 1 blood orb is generated, up to a maximum of 12. Each blood orb increases the damage dealt when the circle expires by 10%. If there is no thrall on the battlefield, Tephesia treats herself as a thrall.

- Level 2 — Unlocks at Level 51: Increases the blood circle's damage per second to 68% (ATK-based) + 8% (SP-based) and the true damage it deals when it expires to 340% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the blood circle's damage per second to 72% (ATK-based) + 8% (SP-based) and the true damage it deals when it expires to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the blood circle's damage per second to 76% (ATK-based) + 8% (SP-based) and the true damage it deals when it expires to 380% (ATK-based) + 40% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the blood circle's damage per second to 80% (ATK-based) + 8% (SP-based) and the true damage it deals when it expires to 400% (ATK-based) + 40% (SP-based).

### Skill1

**Bloodbat Swarm**
*Unlocks at Level 11*

- Cooldown: 10s
- Initial Cooldown: 3s
- Skill Range: 10 tiles

Tephesia sacrifices 8% of her current HP to summon a swarm of bats around her thrall, dealing 240% (ATK-based) + 30% (SP-based) damage to enemies within 2 tiles. The bats then latch on to those enemies for 5s, dealing 48% (ATK-based) + 6% (SP-based) damage per second.

- Level 2 — Unlocks at Level 71: Increases the bat swarm's initial damage to 260% (ATK-based) + 30% (SP-based). Once the bats latch on, they deal 52% (ATK-based) + 6% (SP-based) damage per second.
- Level 3 — Unlocks at Level 131: Increases the bat swarm's initial damage to 280% (ATK-based) + 30% (SP-based). Once the bats latch on, they deal 56% (ATK-based) + 6% (SP-based) damage per second.
- Level 4 — Unlocks at Level 191: Increases the bat swarm's initial damage to 300% (ATK-based) + 30% (SP-based). Once the bats latch on, they deal 60% (ATK-based) + 6% (SP-based) damage per second.

### Skill2

**Dilapidating Languor**
*Unlocks at Level 31*

- Cooldown: 10s
- Initial Cooldown: 8s
- Skill Range: 10 tiles

Tephesia places the Mark of Languor on the enemy hero who has dealt the most damage to her thrall, dealing 300% (ATK-based) + 40% (SP-based) damage. For 6s, the target loses 90 Haste, 50% ATK, and 50% movement speed.

- Level 2 — Unlocks at Level 91: Increases damage to 330% (ATK-based) + 40% (SP-based).
- Level 3 — Unlocks at Level 151: Increases damage to 360% (ATK-based) + 40% (SP-based).
- Level 4 — Unlocks at Level 211: Increases damage to 390% (ATK-based) + 40% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Tephesia gains 18 Energy while attacking during battle. When her thrall's HP ratio is at or above 60%, she gains an extra 12 Energy while attacking.

- Level 2: Tephesia gains 24 Energy while attacking during battle. When her thrall's HP ratio is at or above 60%, she gains an extra 16 Energy while attacking.
- Level 3: Tephesia gains 30 Energy while attacking during battle. When her thrall's HP ratio is at or above 60%, she gains an extra 20 Energy while attacking.

### Ex. Skill

**Blood Tribute**
*Unlocks at Mythic+*

- Skill Range: 1 tile

The thrall's Bloodlust state becomes a permanent aura that also grants Bloodlust to allies within 2 tiles. Whenever an orb is generated, Tephesia and her thrall each recover HP equal to 300% (ATK-based) of Tephesia's ATK.

- Level 2 — Unlocks at EX. +5: Increases the healing each time a blood orb is generated to 360% (ATK-based).
- Level 3 — Unlocks at EX. +10: Tephesia makes her thrall permanently unaffected. Whenever the thrall assists or defeats a non-summoned enemy, it immediately recovers 30% (HP-based) HP. For the first 10s of battle, Tephesia can't be targeted and takes 25% less damage while her thrall is alive.
- Level 4 — Unlocks at EX. +15: Increases the healing each time a blood orb is generated to 420% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

Allies in Bloodlust state cause 20% more melee HP loss.

## Grezhul - The Corrupted

*Graveborn · Warrior · Magic*

An imperial guard who rides a skeletal horse, leaving deadly flames in his wake. Unstoppable when breaching enemy defenses, he crushes all who stand before him.

### Ultimate

**Dread Rider**
*Unlocks at Level 1*

- Initial Cooldown: 1s
- Skill Range: Global
- Initial Energy: 0

Passive. Grezhul starts battle on a warhorse, gaining a 60% (HP-based) Dread Shield and 40% movement speed. While mounted, his normal attacks deal 140% (ATK-based) damage. Any excess healing he receives restores his Dread Shield by the same amount, up to 180% (HP-based). When his Dread Shield breaks, Grezhul is knocked off his mount. Active. When casting his Ultimate, Grezhul uses his sword to detonate the target enemy's soul, dealing 200% (ATK-based) + 28% (SP-based) AoE damage 3 times to enemies within 1 tile of the target. If mounted, he restores Dread Shield by 60% (HP-based). If he's been knocked off, he immediately remounts and gains a 60% (HP-based) Dread Shield.

- Level 2 — Unlocks at Level 51: Increases the damage dealt by each soul detonation to 220% (ATK-based) + 28% (SP-based).
- Level 3 — Unlocks at Level 111: Increases the damage dealt by each soul detonation to 240% (ATK-based) + 28% (SP-based).
- Level 4 — Unlocks at Level 171: Increases the damage dealt by each soul detonation to 260% (ATK-based) + 28% (SP-based).
- Level 5 — Unlocks at Level 231: Increases the damage dealt by each soul detonation to 280% (ATK-based) + 28% (SP-based).

### Skill1

**Soulreaver Flurry**
*Unlocks at Level 11*

- Cooldown: 6s
- Skill Range: 1 tile

Grezhul slashes enemies 3 times, dealing 120% (ATK-based) + 18% (SP-based) damage with each slash. While mounted on his warhorse, his slashes cover a 1-tile arc in front of him, and each slash deals extra damage equal to 5% + 0.5% (SP-based) of the enemy's lost HP, capped at 100% (ATK-based) + 10% (SP-based).

- Level 2 — Unlocks at Level 71: Increases the damage dealt by each slash to 140% (ATK-based) + 18% (SP-based).
- Level 3 — Unlocks at Level 131: Increases the damage dealt by each slash to 160% (ATK-based) + 18% (SP-based).
- Level 4 — Unlocks at Level 191: Increases the damage dealt by each slash to 180% (ATK-based) + 18% (SP-based).

### Skill2

**Dreadhoof Stomp**
*Unlocks at Level 31*

- Cooldown: 8s
- Skill Range: 5 tiles

Grezhul leaps in front of an enemy, dealing 240% (ATK-based) + 33% (SP-based) damage to enemies within 1 tile of his landing point and knocking them down for 1s. This skill's cooldown resets whenever Grezhul assists or defeats an enemy. He can leap up to 4 tiles and cast this skill while moving. He is unaffected while casting it. This skill can only be cast while Grezhul is mounted on his warhorse.

- Level 2 — Unlocks at Level 91: Increases landing damage to 270% (ATK-based) + 33% (SP-based).
- Level 3 — Unlocks at Level 151: Increases landing damage to 300% (ATK-based) + 33% (SP-based).
- Level 4 — Unlocks at Level 211: Increases landing damage to 330% (ATK-based) + 33% (SP-based).

### Unlocks at Legendary+

**Hero Focus**
*Unlocks at Legendary+*

- Skill Range: 1 tile

Increases ATK by 9% during battle. Gains an extra 6% ATK while mounted on his warhorse.

- Level 2: Increases ATK by 12% during battle. Gains an extra 8% ATK while mounted on his warhorse.
- Level 3: Increases ATK by 15% during battle. Gains an extra 10% ATK while mounted on his warhorse.

### Ex. Skill

**Withering Flames**
*Unlocks at Mythic+*

- Skill Range: 1 tile

Passive. While Dread Shield is active, doomfire burns within 1 tile of Grezhul, causing enemies in range to lose a total of 60% (ATK-based) HP every second. Enemies are instantly defeated if their HP falls below both 120% (ATK-based) and 20% of their max HP. When Grezhul assists or defeats an enemy, or after his doomfire has burned boss enemies for a total of 20s, the HP loss caused by doomfire increases by 50%, and enemies in range lose 30 Haste.

- Level 2 — Unlocks at EX. +5: Increases the HP loss caused by doomfire each second to 70% (ATK-based) and its execution HP threshold to 140% (ATK-based).
- Level 3 — Unlocks at EX. +10: Additionally, Grezhul steals 15% of the Phys & Magic DEF of enemies within the doomfire's range. The amount gained this way is capped at 45% of his initial Phys & Magic DEF.
- Level 4 — Unlocks at EX. +15: Increases the HP loss caused by doomfire each second to 80% (ATK-based) and its execution HP threshold to 160% (ATK-based).

### Unlocks at Supreme+

**Enhance Force**
*Unlocks at Supreme+*

When a battle starts, Grezhul grants a 60% (HP-based) Dread Shield to the frontmost melee ally deployed within 1 tile of him. Each instance of damage taken by a unit protected by Dread Shield is reduced by an amount equal to 80% of that unit's ATK, up to 80% of the original damage.
