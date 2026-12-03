import { composeSpritePageCopy } from '@/lib/sprite-copy'
import {
  SPRITE_VARIANT_ORDER,
  SPRITES,
  SPRITES_CAPTURED_AT,
  type SpriteEntry,
} from '@/lib/sprites'

/** Admin Panel sprite codes (kept local to avoid circular imports with lobby-hacks). */
const SPRITE_LOBBY_HACKS: Record<string, { code: string; note?: string }> = {
  'gold-jonesy-sprite': { code: 'JonesyIsGolden' },
  'cheat-master-adventure-sprite': { code: 'Born2Play' },
  'cheat-master-8-bit-sprite': { code: '8BitBlast' },
  'cheat-master-sonic-sprite': { code: 'GottaGoFast' },
  'cheat-master-tails-sprite': { code: 'IWannaFlyHigh' },
  'cheat-master-jonesy-sprite': { code: 'Play4All' },
  'cheat-master-bush-sprite': {
    code: 'GatherAndCraft',
    note: 'Finish the required “Wrixel’s Get Crafty” story quests first.',
  },
}

export type SpriteHowToStep = {
  title: string
  body: string
}

export type SpritePageModel = {
  sprite: SpriteEntry
  ability: string
  abilityScale?: string
  variantBonus?: string
  location: string
  howToGet: SpriteHowToStep[]
  lobbyHack?: { code: string; note?: string }
  familyVariants: SpriteEntry[]
  related: SpriteEntry[]
  faqs: { question: string; answer: string }[]
  description: string
  liveOverride: boolean
  poolLabel: string
  /** Unique multi-paragraph about copy (anti-thin-content). */
  about: string[]
  bestFor: string
  tips: string[]
}

const TREASURE_HUNTER_FAMILIES = new Set([
  "Halfpeel'd",
  'Re-Pete',
  "Barry O'Fish",
  'Chester',
  'Exmarks',
  'Wayfinder',
  'Kelper',
  'Sweet Dreams',
  "Lil' Squibbly",
  "Lil' Flacko",
  'Plundarrgh',
  'Transponder Snail',
  "Lil' Uzi Vert Jr.",
  'Mini Miku',
  'Squiplash',
  'Zee',
])

const TREASURE_HUNTER_LOCATION =
  'Crossbones Isle — tear down a Wanted Poster for a Sprite Treasure Map, then dig the buried Sprite Chest. Regular chests can also roll a Sprite.'

/** Base companion powers. Treasure Hunters families are 1 Nov 2026; Override families stay catalogued. */
const FAMILY_ABILITY: Record<
  string,
  {
    ability: string
    abilityScale?: string
    location?: string
    live?: boolean
    upcoming?: boolean
    pool?: 'Treasure Hunters' | 'Override'
  }
> = {
  Jonesy: {
    ability:
      'Recover some health or shields a short time after you take damage.',
    abilityScale: 'Heal amount increases with each Sprite level.',
    location: 'Commonly spotted near high and mountainous areas; also starter pick, chests, and Cheat Codes.',
    live: true,
  },
  Bush: {
    ability: 'Grants a bush camouflage on you after a short delay.',
    abilityScale:
      'Time between bush activations shortens with each level. At max level, eliminations can grant a bush instantly.',
    location: 'Starter Sprite option, chests, pumpkins, and Cheat Code chests.',
    live: true,
  },
  Adventure: {
    ability: 'Upgrades a random item in your inventory each time the Sprite levels up.',
    abilityScale: 'Automatically extracts at level 5.',
    location: 'Starter Sprite option, chests, pumpkins, and Cheat Code chests.',
    live: true,
  },
  '8-Bit': {
    ability:
      'Your first chest this match yields an 8-Bit Shotgun, with a score multiplier tied to that weapon.',
    location: 'Cheat Code chests, regular chests, and pumpkins.',
    live: true,
  },
  'Storm Scout': {
    ability: 'Applies Overdrive after you take enough storm damage.',
    abilityScale: 'At max level, also reveals future storm circles.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Onigiri: {
    ability: 'Applies Overdrive after eating or drinking a consumable.',
    abilityScale: 'Overdrive duration increases with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Overshield: {
    ability: 'Grants Overshield that scales with Sprite level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  'Mega Man': {
    ability: 'Slip and slide with reduced friction.',
    abilityScale: 'Slide distance increases with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Birthday: {
    ability: 'Opening chests has a chance to spawn a piece of cake.',
    abilityScale: 'At max level, eliminations can also spawn cake.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  'Dumpster Dive': {
    ability:
      'Food provides bonus healing. Find food when jumping out of props, with a small chance from containers.',
    location: 'Fortnitemares loot pool — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  Morgana: {
    ability: 'Increases the effectiveness of healing items.',
    abilityScale: 'Healing bonus grows with Sprite level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Pond: {
    ability: 'Jump shortly after landing to trigger a Super Jump. Charges refill over time.',
    abilityScale: 'Jump height and charge rate improve with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Sonic: {
    ability: 'Gotta go fast — sprint speed increases with each Sprite level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Tails: {
    ability: 'Hover in mid-air with Tails’ help.',
    abilityScale: 'Hover speed increases with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Shadow: {
    ability: 'Automatically reloads unequipped weapons over time.',
    abilityScale:
      'Reload speed improves with each level. At max level, also reloads the equipped weapon.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  'Crash Bandicoot': {
    ability:
      'Trigger a Whirlwind while airborne that knocks back and damages nearby opponents.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Blinky: {
    ability: 'Grants cloak for a short duration after taking damage.',
    location:
      'Defeat a Pac-Man Ghost on the island, or roll from Cheat Codes / chests / pumpkins.',
    live: true,
  },
  Killswitch: {
    ability:
      'Enter Hangtime with improved accuracy while aiming as you jump or fall.',
    abilityScale: 'Aerial accuracy increases with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Jackrabbit: {
    ability: 'Perform another jump while mid-air.',
    abilityScale: 'Cooldown between jumps decreases with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  'X-Ray': {
    ability: 'Periodically marks nearby enemies.',
    abilityScale: 'Mark speed and ping radius increase with each level.',
    location: 'Cheat Code chests, chests, and pumpkins.',
    live: true,
  },
  Vampire: {
    ability: 'Recover health when you damage an enemy.',
    location: 'Fortnitemares loot pool — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  'The Deer': {
    ability: 'Melee attacks deal more damage.',
    abilityScale: 'Melee bonus increases with each level.',
    location: 'Fortnitemares loot pool — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  'Spooky Dash': {
    ability:
      'Jump in the air to Spooky Dash and phase through some objects. Charges refill over time.',
    location: 'Fortnitemares loot pool — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  Klombo: {
    ability:
      'Grants random items as it levels. Only levels by consuming health or shield items.',
    abilityScale: 'Item quality rises with level. Automatically extracts at level 5.',
    location:
      'Often spotted near high / mountainous POIs (Lifty Lodge, Green Hill Zone, Golden Grove, Stone Sanctum) — still RNG, not a pin.',
    live: true,
  },
  Crown: {
    ability:
      'Only levels by winning matches (faster with Crown Wins). Awards extra Crown Wins after a Victory Royale.',
    abilityScale: 'New Crown variants unlock after mastering prior finishes.',
    location: 'Win matches while carrying Crown; mastery chain unlocks Gold / Cheat Master / etc.',
    live: true,
  },
  Honey: {
    ability:
      'Ranged hits have a chance to spawn bees at the hit location.',
    location: 'Added mid-Override — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  'One Wish Willow': {
    ability:
      'Extract enemies’ equipped Sprites on elimination and push nearby foes when damaged. Removing it marks you on the map.',
    location: 'Added mid-Override — Cheat Codes, chests, and pumpkins.',
    live: true,
  },
  Ironmouse: {
    ability:
      'When health is low: regen, Cloak, and low gravity for a short window.',
    abilityScale: 'Heal amount during the window scales with Sprite level.',
    location: 'Rare Mythic roll — Relic / Sprite Chests and Locator routes when she is live.',
    live: true,
  },
  "Halfpeel'd": {
    ability: 'Marks eliminations on the map.',
    abilityScale: 'Effect radius increases with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  'Re-Pete': {
    ability: 'Increases reload speed, with a chance that reloading refunds ammo.',
    abilityScale: 'Reload speed and ammo-refund chance increase with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  "Barry O'Fish": {
    ability: 'Reduces tactical sprint stamina drain when in water.',
    abilityScale: 'Grants Slap at max level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  Chester: {
    ability: 'Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage.',
    abilityScale: 'Extra-loot chance increases with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  Exmarks: {
    ability: 'Reveals nearby Treasure Maps and Wanted Posters.',
    abilityScale: 'Spawns a Treasure Map at max level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  Wayfinder: {
    ability: 'Reveals nearby Sprites and grants more items when opening Buried Chests.',
    abilityScale: 'Sprite detection radius increases with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  Kelper: {
    ability: 'Restores health over time when in water.',
    abilityScale: 'Heal amount increases with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  'Sweet Dreams': {
    ability: 'Grants a random item at each level, exploding with Mythic loot at max level.',
    abilityScale: 'Loot value increases at each level. Auto-extracts at max.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  "Lil' Squibbly": {
    ability: 'Jumping into a fishing hole fishes it and gives some bonus loot.',
    abilityScale: 'Bonus loot improves as you level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  "Lil' Flacko": {
    ability: 'Creates a small shockwave on landing, knocking back enemies.',
    abilityScale: 'Knockback strength increases with each level.',
    location: `${TREASURE_HUNTER_LOCATION} Also reported from the A$AP Rocky boss on the $.$. Rocky.`,
    live: true,
    pool: 'Treasure Hunters',
  },
  Plundarrgh: {
    ability: 'Opening a Chest grants increased pickaxe speed and movement speed.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  'Transponder Snail': {
    ability:
      'Grants extra resources on pickup. Teammates who also have this Sprite equipped get some extra resources too.',
    abilityScale: 'Bonus resources increase with each level.',
    location: TREASURE_HUNTER_LOCATION,
    live: true,
    pool: 'Treasure Hunters',
  },
  "Lil' Uzi Vert Jr.": {
    ability: 'Generates a Chug Splash effect when restoring shields.',
    abilityScale: 'Cooldown decreases with each level (community reports ~18s → ~10s by level 5).',
    location:
      'Week-2 Treasure Hunters Sprite (Captain’s Day 8 Nov). Hunt Wanted Posters / Sprite Chests on Crossbones Isle — Fortune’s Fort is the live fort POI.',
    live: true,
    pool: 'Treasure Hunters',
  },
  'Mini Miku': {
    ability: 'Grants a Friendship Bubble when you emote with other players.',
    abilityScale: 'Cooldown decreases with each level.',
    location:
      'Captain’s Day 15 Nov (Miku & Teto at Friendship Villa). Wanted Posters / Sprite Chests on Crossbones Isle. Fortune + Cursed finishes share the same hunt; Gold is later (Oscar week / 22 Nov list).',
    live: true,
    pool: 'Treasure Hunters',
  },
  Squiplash: {
    ability: 'Deploys a Healing Smoke Bomb when your health is low.',
    abilityScale: 'Cooldown drops; duration and healing increase with each level.',
    location:
      'Captain’s Day 15 Nov with Mini Miku. Wanted Posters / Sprite Chests. Fortune + Cursed finishes in the same hunt; Gold later.',
    live: true,
    pool: 'Treasure Hunters',
  },
  Zee: {
    ability: 'Grants regenerating Zero Point dash charges.',
    abilityScale: 'Max charges increase and recharge time decreases with each level.',
    location:
      'Secret rare Sprite enabled with the 15 Nov Captain’s Day window (Zero Point–style). Hard to find — Lucky Locator / trade / rare chest rolls. Collection entry may stay hidden until you own it.',
    live: true,
    pool: 'Treasure Hunters',
  },
  // Catalogued families (may be vaulted) — still get real pages instead of the thin fallback stub.
  Air: {
    ability: 'Elemental Air Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued Override-era family; chest / Cheat Code odds only when Epic re-enables it.',
    live: false,
  },
  Aura: {
    ability: 'Aura Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; not a guaranteed Treasure Hunters poster drop.',
    live: false,
  },
  Batman: {
    ability: 'Batman collab Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Collab catalog entry; event / chest return windows vary.',
    live: false,
  },
  Boss: {
    ability: 'Boss Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued prestige family; verify the Sprite menu before farming.',
    live: false,
  },
  'Burnt Peanut': {
    ability: 'Burnt Peanut Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Meme catalog family; drop table only when enabled.',
    live: false,
  },
  Demon: {
    ability: 'Demon Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; confirm live pool before poster nights.',
    live: false,
  },
  Dream: {
    ability: 'Dream Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; may be vaulted outside event windows.',
    live: false,
  },
  Duck: {
    ability: 'Duck Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; Quack finishes on live families are the XP-share tool.',
    live: false,
  },
  Earth: {
    ability: 'Elemental Earth Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Elemental catalog set; chest odds only when elemental Sprites return.',
    live: false,
  },
  Fire: {
    ability: 'Elemental Fire Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Elemental catalog set; confirm enablement before farming.',
    live: false,
  },
  Fishy: {
    ability: 'Fishy Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued coastal-flavoured family; live water power is Barry / Kelper in Treasure Hunters.',
    live: false,
  },
  Ghost: {
    ability: 'Ghost Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Spooky catalog family (separate from Blinky’s Pac-Man Ghost farm).',
    live: false,
  },
  Grim: {
    ability: 'Grim Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; verify Sprite menu before farming.',
    live: false,
  },
  'John Wick': {
    ability: 'John Wick collab Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Collab catalog entry; returns are event-tied when they happen.',
    live: false,
  },
  King: {
    ability: 'King Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued prestige family — not the same loop as Crown’s Victory Royale mastery.',
    live: false,
  },
  Llama: {
    ability: 'Llama Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Classic Fortnite humour catalog family; enablement varies.',
    live: false,
  },
  'Peeky Peely': {
    ability: 'Peeky Peely Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Peely catalog family; confirm live pool before farming.',
    live: false,
  },
  Pollo: {
    ability: 'Pollo Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; verify Sprite menu before farming.',
    live: false,
  },
  Punk: {
    ability: 'Punk Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; verify live enablement for ranked use.',
    live: false,
  },
  Seven: {
    ability: 'Seven Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Lore catalog family; story / event returns vary.',
    live: false,
  },
  Striker: {
    ability: 'Striker Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Catalogued family; prefer live Treasure Hunters combat Sprites for ranked.',
    live: false,
  },
  'Vini Jr.': {
    ability: 'Vini Jr. Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Sports collab catalog entry; time-boxed when live.',
    live: false,
  },
  Water: {
    ability: 'Elemental Water Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Elemental catalog set; live Crossbones swim power is Barry O’Fish / Kelper.',
    live: false,
  },
  'Zero Point': {
    ability: 'Zero Point Sprite — confirm the live in-game tooltip when this family is enabled.',
    location: 'Lore catalog family — for live dash rarity see Zee in Treasure Hunters.',
    live: false,
  },
}

const VARIANT_BONUS: Record<string, string> = {
  Quack:
    'Gives 50% Sprite XP to all other Sprites in your inventory — strong for leveling a full pocket before extract.',
  Gold: 'Gain 3× bonus XP from eliminations while this Sprite is equipped.',
  'Cheat Master':
    'Button Mash — all directional inputs count as correct when entering world Cheat Codes.',
  'Loot Hacker': 'Increases the chance of spawning items from your Loot Hacks.',
  'Bounty Hunter':
    'Chance to find Sprites when eliminating opponents. Only gains Sprite XP from eliminations (unless the Sprite has special XP rules).',
  'Trick or Treat': 'Chance to find candy when opening containers.',
  Cube: 'Rare cube finish of this family — same base power, separate collection entry.',
  Galaxy: 'Galaxy finish — same base power, separate collection entry.',
  Gummy: 'Gummy finish — same base power, separate collection entry.',
  Holofoil: 'Holofoil finish — same base power, separate collection entry.',
  Gem: 'Gem finish — same base power, separate collection entry.',
  Fortune: 'Reveals nearby Chests — the Treasure Hunters jeweled finish.',
  Cursed:
    'Better odds of finding rare Sprite variants, but water damages you while it is equipped.',
}

const STARTER_FAMILIES = new Set(['Jonesy', 'Bush', 'Adventure'])

function lobbyHackForSprite(sprite: SpriteEntry) {
  return SPRITE_LOBBY_HACKS[sprite.slug]
}

function howToGetSteps(sprite: SpriteEntry, lobbyHack?: { code: string; note?: string }): SpriteHowToStep[] {
  const steps: SpriteHowToStep[] = []
  const family = sprite.family
  const variant = sprite.variant

  if (STARTER_FAMILIES.has(family) && (variant === 'Rare' || variant === 'Epic')) {
    steps.push({
      title: 'Starter pick',
      body: `${family} is one of the Override starter Sprites. Pick it at match start if your collection is empty.`,
    })
  }

  if (lobbyHack) {
    steps.push({
      title: `Lobby Hack · ${lobbyHack.code}`,
      body: lobbyHack.note
        ? `Redeem in the Override Admin Panel (Ranked OFF). ${lobbyHack.note}`
        : 'Redeem in the Override Admin Panel (Ranked OFF). Duplicates usually convert to Sprite Dust.',
    })
  }

  if (variant === 'Quack') {
    steps.push({
      title: 'Sprite Mastery (Quack page)',
      body: 'Quack finishes unlock from the last Sprite Mastery page in Override. Finish that page before Season 5 — mastery does not roll into Treasure Hunters.',
    })
  }

  if (variant === 'Gold' && family !== 'Crown') {
    steps.push({
      title: 'Hush Boss / Gold rolls',
      body: 'Gold finishes can drop from defeating the Hush Boss, Gold Cheat Code chests, or rare chest / pumpkin rolls.',
    })
  }

  if (variant === 'Cube') {
    steps.push({
      title: 'Cube loot table',
      body: 'Cube finishes are low-percentage rolls from Sprite Chests, rare chests, vaults, and Locator routes — not a separate map pin.',
    })
  }

  if (family === 'Blinky') {
    steps.push({
      title: 'Pac-Man Ghost',
      body: 'Defeat a Pac-Man Ghost on the island for a Blinky chance, or roll the family from Cheat Codes / chests.',
    })
  }

  if (family === 'Crown') {
    steps.push({
      title: 'Win to level · master to unlock finishes',
      body: 'Crown only gains XP from Victory Royales (faster with Crown Wins). Higher finishes unlock by mastering the previous Crown variant.',
    })
  }

  if (TREASURE_HUNTER_FAMILIES.has(family)) {
    if (family === "Lil' Uzi Vert Jr.") {
      steps.push({
        title: 'Week-2 Captain’s Day Sprite',
        body: "Lil' Uzi Vert Jr. landed with the 8 Nov Captain’s Day. Open Sprite Chests / Wanted Poster digs on Crossbones Isle — Fortune’s Fort is the live fort POI.",
      })
    }
    if (family === 'Mini Miku' || family === 'Squiplash') {
      steps.push({
        title: '15 Nov Captain’s Day Sprite',
        body: `${family} joined with Miku & Teto at Friendship Villa (15 Nov). Farm Wanted Posters / Sprite Chests island-wide — not a lobby code.`,
      })
    }
    if (family === 'Zee') {
      steps.push({
        title: 'Secret rare (Zero Point style)',
        body: 'Zee is the season’s ultra-rare regenerating dash Sprite. Expect sparse rolls — Locators and rare chests help more than a named POI.',
      })
    }
    if (variant === 'Cursed') {
      steps.push({
        title: 'Cursed drop table',
        body: 'Cursed finishes returned Saturday 7 Nov (water damages you; better rare-variant odds). Confirm the in-game tooltip before farming them on purpose.',
      })
    }
    steps.push({
      title: 'Wanted Poster → Sprite Treasure Map',
      body: 'Tear down a Wanted Poster on Crossbones Isle. It becomes a Sprite Treasure Map that marks a buried Sprite Chest. Dig it with your pickaxe and open it.',
    })
    if (family === 'Exmarks') {
      steps.push({
        title: 'Exmarks finds the hunt',
        body: 'Exmarks reveals nearby Treasure Maps and Wanted Posters, and spawns a Treasure Map at max level. Catch this family first if you are starting from zero.',
      })
    }
    if (family === 'Wayfinder') {
      steps.push({
        title: 'Wayfinder pings Sprites',
        body: 'Wayfinder reveals nearby Sprites and adds extra loot to Buried Chests. Pair it with Exmarks when you are mapping a rotation.',
      })
    }
    if (family === "Lil' Flacko") {
      steps.push({
        title: 'A$AP Rocky / $.$. Rocky',
        body: "Lil' Flacko is also reported from the A$AP Rocky boss fight on the $.$. Rocky battleship POI — Shock Rocket included.",
      })
    }
    steps.push({
      title: 'Chests and knocks',
      body: 'Regular chests can roll a Sprite. You can also take one off a player who is carrying it. Sprite Chests from maps are the guaranteed path.',
    })
  } else {
    steps.push({
      title: 'Cheat Codes, chests & pumpkins',
      body: 'Priority farm: Cheat Code chests (blue → Rare, purple → Epic/Legendary, gold → Mythic / variants). Regular chests and Fortnitemares pumpkins are lower odds.',
    })
  }

  steps.push({
    title: 'Extract to keep it',
    body: 'Finding a Sprite only buffs this match. Extract at an Extraction Site or with a Portable Extractor (or win the match) to bank it in your collection and earn Sprite Dust.',
  })

  return steps
}

function fallbackAbility(family: string): string {
  return `${family} is in our Chapter 7 Sprite catalog. Open the in-game Sprite tooltip for the live Override power — seasonal rotations can vault older families.`
}

export function spritesByFamily(family: string): SpriteEntry[] {
  const order = new Map(SPRITE_VARIANT_ORDER.map((v, i) => [v, i]))
  return SPRITES.filter((s) => s.family === family).sort((a, b) => {
    const ai = order.get(a.variant as (typeof SPRITE_VARIANT_ORDER)[number]) ?? 99
    const bi = order.get(b.variant as (typeof SPRITE_VARIANT_ORDER)[number]) ?? 99
    if (ai !== bi) return ai - bi
    return a.shortName.localeCompare(b.shortName)
  })
}

export function allSpriteSlugs() {
  return SPRITES.map((s) => s.slug)
}

export function buildSpritePage(slug: string): SpritePageModel | null {
  const sprite = SPRITES.find((s) => s.slug === slug)
  if (!sprite) return null

  const fam = FAMILY_ABILITY[sprite.family]
  const ability = fam?.ability ?? fallbackAbility(sprite.family)
  const abilityScale = fam?.abilityScale
  const variantBonus = VARIANT_BONUS[sprite.variant]
  const location =
    fam?.location ??
    'No unique POI pin — farm Cheat Code chests, Sprite Chests, pumpkins, and Locator tools across the island.'
  const lobbyHack = lobbyHackForSprite(sprite)
  const howToGet = howToGetSteps(sprite, lobbyHack)
  const familyVariants = spritesByFamily(sprite.family)
  const related = SPRITES.filter(
    (s) => s.variant === sprite.variant && s.family !== sprite.family
  ).slice(0, 8)

  const poolLabel = fam?.upcoming
    ? 'Later this season'
    : fam?.pool === 'Treasure Hunters'
      ? 'Treasure Hunters'
      : fam?.live
        ? 'Override live'
        : 'Catalog / may be vaulted'

  const composed = composeSpritePageCopy({
    sprite,
    ability,
    abilityScale,
    variantBonus,
    location,
    poolLabel,
    familyVariantCount: familyVariants.length,
    familyVariantNames: familyVariants.map((v) => v.shortName),
  })

  const faqs = [
    {
      question: `How do I get the ${sprite.name}?`,
      answer: howToGet.map((s) => s.body).join(' '),
    },
    {
      question: `What does the ${sprite.family} Sprite do?`,
      answer: abilityScale ? `${ability} ${abilityScale}` : ability,
    },
    ...composed.faqs,
    ...(variantBonus
      ? [
          {
            question: `What does the ${sprite.variant} finish add on ${sprite.shortName}?`,
            answer: variantBonus,
          },
        ]
      : []),
    {
      question: `Do I keep ${sprite.shortName} after the match?`,
      answer: `Only if you extract (Extraction Site, Portable Extractor) or win. An unextracted ${sprite.shortName} stays match-only and will not bank into your ${sprite.family} collection.`,
    },
  ]

  return {
    sprite,
    ability,
    abilityScale,
    variantBonus,
    location,
    howToGet,
    lobbyHack,
    familyVariants,
    related,
    faqs,
    description: composed.description,
    liveOverride: Boolean(fam?.live),
    poolLabel,
    about: composed.about,
    bestFor: composed.bestFor,
    tips: composed.tips,
  }
}

export const SPRITE_PAGES_REVIEWED = SPRITES_CAPTURED_AT
