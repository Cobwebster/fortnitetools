import { CURRENT_SEASON } from '@/lib/season'
import type { SpriteEntry } from '@/lib/sprites'

export type FamilyCopy = {
  /** Unique 2–4 sentence overview of the family (not a template stub). */
  overview: string
  /** Short use-case line. */
  bestFor: string
  /** Concrete play tips. */
  tips: string[]
}

/**
 * Per-family unique copy. Kept separate from ability tooltips so every Sprite
 * page can lead with readable prose instead of ability + how-to boilerplate only.
 */
export const FAMILY_COPY: Record<string, FamilyCopy> = {
  Jonesy: {
    overview:
      'Jonesy is the forgiving starter Sprite — a slow heal/shield tick after you take damage so mid-fight mistakes cost less. New collections often start here because the power is easy to read and still useful after the first extract.',
    bestFor: 'Solo stabilising after chip damage; early-collection starter pick',
    tips: [
      'Take Jonesy when your first games are about surviving third-parties, not contesting Mythics.',
      'Level it before swapping — the heal amount scales and matters more than the icon.',
      'Once you own Exmarks or Wayfinder on Treasure Hunters, demote Jonesy to a pocket backup.',
    ],
  },
  Bush: {
    overview:
      'Bush turns you into a walking shrub after a delay — old Fortnite humour with real reset value. Strong when you need to break line of sight after a lost peek rather than win a pure aim duel.',
    bestFor: 'Resets, third-partying from cover, meme rotations',
    tips: [
      'Don’t emote mid-bush if you are already spotted — the camouflage is for the next fight, not the current one.',
      'Max level bush-on-elim is a different Sprite; farm levels before treating it as a fight tool.',
      'Pair with quiet drops; loud POIs spoil the joke immediately.',
    ],
  },
  Adventure: {
    overview:
      'Adventure upgrades a random inventory item each level and auto-extracts at 5 — a loot escalator more than a combat aura. Carry it when your ground loot is ugly and you still want a path to a usable kit.',
    bestFor: 'Bad drop recoveries and “upgrade my trash” mid-games',
    tips: [
      'Keep at least one upgradeable gun so the level procs are not wasted on heals only.',
      'Plan the extract once you hit high levels — Adventure wants to leave, not sit in your pocket forever.',
      'Starter-friendly, but Treasure Hunters loot Sprites usually outclass it once you have a Wanted Poster loop.',
    ],
  },
  '8-Bit': {
    overview:
      '8-Bit front-loads the match with an 8-Bit Shotgun and a score loop tied to that weapon. It is a identity Sprite: you lean into the shotgun fantasy instead of treating it as a passive heal.',
    bestFor: 'Aggressive shotgun openers and score challenges',
    tips: [
      'Contest early chests if you rolled 8-Bit — the first chest identity is the whole pitch.',
      'Don’t drop the shotgun for a random purple AR unless the fight forced you to.',
      'Cheat Code purple/gold routes still beat pumpkin RNG for farming the finish.',
    ],
  },
  'Storm Scout': {
    overview:
      'Storm Scout rewards players who intentionally take storm damage for Overdrive, then — at max level — reads future circles. It is a edge-rotator’s Sprite, not a mid-zone passive.',
    bestFor: 'Edge plays, storm surfs, late-circle information',
    tips: [
      'Only buy the storm-damage tax when you already have heals banked.',
      'Max-level circle intel is the real prize; treat early levels as Overdrive practice.',
      'Pair with mobility so the Overdrive window becomes a reposition, not a heal panic.',
    ],
  },
  Onigiri: {
    overview:
      'Onigiri converts consumables into Overdrive windows. If your kit is chug-heavy, this Sprite turns every sip into a temporary power spike instead of only topping bars.',
    bestFor: 'Chug-centric mid-games and staged push timings',
    tips: [
      'Hold a consumable for the fight start rather than sipping the second you loot it.',
      'Duration scales — leveled Onigiri is meaningfully different from the base roll.',
      'Works best when you already path through healing loot, not dry AR fights.',
    ],
  },
  Overshield: {
    overview:
      'Overshield is a straight tank layer that grows with Sprite level. No fancy proc — just more effective HP for players who win by not getting deleted on first contact.',
    bestFor: 'Hot drop tanking and box-fight HP stacks',
    tips: [
      'Level it; flat Overshield without scale is the weakest version of the idea.',
      'Still bring real heals — Overshield is a cushion, not a replacement.',
      'Stronger when you plan to take first contact rather than third-party from 80m.',
    ],
  },
  'Mega Man': {
    overview:
      'Mega Man lowers friction so slides travel farther — a movement identity Sprite for players who already think in slide peeks and floor routes.',
    bestFor: 'Slide peeks, low-ground rotates, movement tech',
    tips: [
      'Practice the new slide length in Creative or bot lobbies before ranked.',
      'Combine with high ground drops where slide exits matter.',
      'Less useful if you never leave builds — the power wants open floor.',
    ],
  },
  Birthday: {
    overview:
      'Birthday turns chests (and max-level elims) into cake RNG. It is a loot-spice Sprite for players who already open every container on the path.',
    bestFor: 'Loot-heavy mid-games and challenge farming',
    tips: [
      'Chest density POIs amplify Birthday more than quiet coastal drops.',
      'Max-level elim cake is a different economy — push levels before judging it.',
      'Don’t skip extract just because you are waiting on one more cake roll.',
    ],
  },
  'Dumpster Dive': {
    overview:
      'Dumpster Dive buffs food healing and finds snacks when you leap out of props. It is a Fortnitemares-flavoured sustain Sprite that rewards prop play and scavenger routes.',
    bestFor: 'Prop jumping, food sustain, Fortnitemares-style loot routes',
    tips: [
      'Jump props on purpose — the food find is part of the kit, not a joke proc.',
      'Keep food slots free so the bonus healing has somewhere to go.',
      'Weaker if the lobby has already stripped every dumpster and fridge.',
    ],
  },
  Morgana: {
    overview:
      'Morgana amplifies healing items so every chug and splash goes further. Quietly strong in long mid-games where shield economy decides who can take the next peak.',
    bestFor: 'Heal economy, duo/trio support pockets',
    tips: [
      'Prioritise quality heals — Morgana multiplies what you already carry.',
      'Level scaling is the difference between “nice” and “this chug wins the trade.”',
      'Support players should pocket Morgana even when the fragger wants a damage Sprite.',
    ],
  },
  Pond: {
    overview:
      'Pond stores Super Jump charges after landings — vertical mobility on a cooldown. Use it when your drop or rotate needs a second burst without burning a shockwave or launchpad.',
    bestFor: 'Vertical rotates, roof peeks, charge-managed mobility',
    tips: [
      'Don’t waste the post-landing jump on flat ground with no destination.',
      'Watch charge refill — Pond players who spam get caught dry mid-rotate.',
      'Pairs well with high roofs and ridge lines where one Super Jump equals a free angle.',
    ],
  },
  Sonic: {
    overview:
      'Sonic is pure sprint fantasy — each level makes Gotta Go Fast more literal. Bring it when your win condition is getting to the next POI or storm edge before the lobby does.',
    bestFor: 'Rotates, third-parties, storm races',
    tips: [
      'Sprint Sprite ≠ free win; you still need a gun when you arrive.',
      'Level early — the speed gap is the whole identity.',
      'Great with edge drops where the first rotate decides the mid-game.',
    ],
  },
  Tails: {
    overview:
      'Tails adds mid-air hover so peeks and crosses gain hangtime. It is a precision movement Sprite for players who already shoot while airborne.',
    bestFor: 'Air peeks, pad exits, hover aim',
    tips: [
      'Hover speed scales — leveled Tails feels like a different tool.',
      'Use hover to finish a jump path, not to float in the open for free sprays.',
      'Strong with launch pads and cannon exits on Crossbones Isle.',
    ],
  },
  Shadow: {
    overview:
      'Shadow reloads stowed guns over time (and the equipped gun at max level). Inventory management becomes automatic — ideal when you swap AR/shotgun constantly.',
    bestFor: 'Swap-heavy fight kits and reload-starved loadouts',
    tips: [
      'Keep two primary guns you actually swap between so Shadow’s timer works.',
      'Max level changing equipped reload is the breakpoint — push mastery for that alone.',
      'Less value if you only ever hard-commit one SMG.',
    ],
  },
  'Crash Bandicoot': {
    overview:
      'Crash’s airborne Whirlwind knocks and chips nearby foes — a dunk tool when you jump into boxes or pad into a cluster. It rewards intentional air entries, not random bunny hops.',
    bestFor: 'Pad dunks, box crashes, chaotic close fights',
    tips: [
      'Jump with a plan — Whirlwind without a landing angle is just noise.',
      'Great as a third-party opener when two teams are already cracked.',
      'Don’t treat it as a mobility Sprite; the power is the dunk.',
    ],
  },
  Blinky: {
    overview:
      'Blinky cloaks you briefly after taking damage — a panic stealth window tied to the Pac-Man Ghost fantasy. Farm Ghosts when they are up, or accept chest RNG like every other Override finish.',
    bestFor: 'Disengage after first shot, Ghost event farming',
    tips: [
      'Cloak after chip damage is for resetting, not for starting the duel already lit up.',
      'Ghost eliminations are the flavour farm path — check the island when Pac-Man content is live.',
      'Still extract; cloak does not bank the Sprite for you.',
    ],
  },
  Killswitch: {
    overview:
      'Killswitch improves aerial aim during Hangtime. If your fights start from pads, cannons, or roof drops, this Sprite turns those entries into cleaner sprays.',
    bestFor: 'Pad/cannon entries and jump-shot AR fights',
    tips: [
      'Practice Hangtime sprays — the Sprite multiplies skill you already have.',
      'Aerial accuracy scales; base Killswitch is only a taste.',
      'Pair with real mobility items so you create Hangtime on demand.',
    ],
  },
  Jackrabbit: {
    overview:
      'Jackrabbit is a double-jump Sprite with a cooldown that shrinks as you level. Vertical freedom for players who hate being stuck under a ramp.',
    bestFor: 'Roof contests, escape jumps, high-ground retakes',
    tips: [
      'Save the second jump for the moment you are actually trapped.',
      'Cooldown scaling is the progression — early Jackrabbit feels clunky on purpose.',
      'Combine with shotgun peeks where the extra hop breaks tracking.',
    ],
  },
  'X-Ray': {
    overview:
      'X-Ray periodically marks nearby enemies — free information without a flint-knock scan. Perfect for players who rotate into fog of war and hate blind corners.',
    bestFor: 'Info rotates, third-party timing, bush/camp checks',
    tips: [
      'Play around the mark cadence; it is not a permanent wallhack.',
      'Radius and speed scale — leveled X-Ray is a different scouting tool.',
      'Use marks to decide whether to take the fight, not only to spray doors.',
    ],
  },
  Vampire: {
    overview:
      'Vampire returns health on damage dealt — a Fortnitemares sustain fantasy that rewards clean trades. Bring it when you expect prolonged gunfights rather than one-tap shotgun openers.',
    bestFor: 'Trade fights, SMG sprays, sustain duels',
    tips: [
      'Damage you deal has to land — miss rates cancel the fantasy.',
      'Still carry heals; lifesteal is a top-up, not a full tank kit.',
      'Stronger in chaotic mid-games than in pure sniper poke lobbies.',
    ],
  },
  'The Deer': {
    overview:
      'The Deer buffs melee damage — niche, violent, and very intentional. Equip it when you actually plan pickaxe finishes or melee mythics, not as a default pocket Sprite.',
    bestFor: 'Melee finishes and meme pickaxe fights',
    tips: [
      'If you are not swinging, swap it — the power does nothing for AR players.',
      'Level the melee bonus before judging the family.',
      'Fortnitemares loot paths are the historic farm flavour.',
    ],
  },
  'Spooky Dash': {
    overview:
      'Spooky Dash is a mid-air phase dash through some objects with regenerating charges. Think of it as a spooky movement charge system for escapes and cheeky angles.',
    bestFor: 'Phase escapes, object clips, charge-managed movement',
    tips: [
      'Learn which objects you can actually phase — guessing gets you stuck.',
      'Charge refill is the resource; panic-dashing dry is how you die next fight.',
      'Great for breaking box pressure when a normal jump is already pre-aimed.',
    ],
  },
  Klombo: {
    overview:
      'Klombo only levels by consuming heals/shields and pays you random items as it grows, auto-extracting at 5. It is a committed “feed the dinosaur” loop that wants a heal-rich inventory.',
    bestFor: 'Heal-fed loot escalators near mountain POIs',
    tips: [
      'Bank chugs before you expect Klombo to level — empty bags stall it.',
      'Auto-extract at 5 means plan the bank moment; don’t get surprised mid-fight.',
      'Mountain / high POI flavour is a hint, not a guaranteed pin.',
    ],
  },
  Crown: {
    overview:
      'Crown only progresses off Victory Royales (faster with Crown Wins) and then pays extra crowns on wins. It is a long-horizon mastery Sprite for players already winning lobbies, not a drop-in combat aura.',
    bestFor: 'Crown grinders and win-focused mastery chains',
    tips: [
      'Don’t equip Crown for hot drops unless you already expect to win the lobby.',
      'Mastery unlocks higher finishes — treat the family as a ladder, not a single icon.',
      'XP rules are special; elim-focused variants play differently than heal Sprites.',
    ],
  },
  Honey: {
    overview:
      'Honey can spawn bees on ranged hits — chaotic zone control that punishes clumps. Mid-Override addition that still rewards spray-heavy kits.',
    bestFor: 'Spray fights, doorway denial, chaotic mid-range',
    tips: [
      'Bees need hits to land — blank AR fire wastes the fantasy.',
      'Stronger in doorways and boxes than in open field sniper lanes.',
      'Farm Cheat Codes / chests like other Override families when Honey is live.',
    ],
  },
  'One Wish Willow': {
    overview:
      'One Wish Willow steals equipped Sprites on elim and pushes foes when you take damage — then marks you when removed. High-risk collector tool for Sprite hunters who also like selfish mid-fight pressure.',
    bestFor: 'Sprite hunting and contested collector lobbies',
    tips: [
      'Expect to be marked when you drop it — plan the unequip moment.',
      'Hunt players who are clearly carrying rare finishes.',
      'Push-on-damage helps disengage after you already won the Sprite steal.',
    ],
  },
  Ironmouse: {
    overview:
      'Ironmouse is a low-HP panic kit: regen, Cloak, and low gravity when you are cracked. Mythic-adjacent rarity fantasy — when she is live, she is a clutch Sprite, not a casual pocket.',
    bestFor: 'Clutch low-HP resets in high-stakes fights',
    tips: [
      'The window starts when you are already low — don’t invent that state on purpose without a plan.',
      'Heal amount in the window scales; leveled Ironmouse clutches harder.',
      'Locator / Relic / rare chest language beats random pumpkin hopes.',
    ],
  },
  "Halfpeel'd": {
    overview:
      "Halfpeel'd marks eliminations on the map — a pirate-season info Sprite for teams that want death markers as callouts. Launch-week Treasure Hunters staple for fraggers who still help the trio rotate.",
    bestFor: 'Team info after fights; Crossbones Wanted Poster loops',
    tips: [
      'Radius scales — leveled Halfpeel’d marks matter for third-parties across a bay.',
      'You still need the Wanted Poster → map → dig loop to collect finishes reliably.',
      'Fortune / Cursed finishes keep the same base mark power with different side rules.',
    ],
  },
  'Re-Pete': {
    overview:
      'Re-Pete speeds reloads and can refund ammo — the gunfight tempo Sprite of Treasure Hunters. Ideal when your kit is hungry SMGs or pumps that stall on empty mags.',
    bestFor: 'Reload-starved sprays and mid-fight tempo',
    tips: [
      'Ammo refund chance scales; don’t judge Re-Pete on a single dry mag.',
      'Pair with weapons you actually empty — sniper poke underuses it.',
      'Dig Sprite Chests on Crossbones; this family is built for the poster meta.',
    ],
  },
  "Barry O'Fish": {
    overview:
      "Barry O'Fish cuts tactical sprint drain in water and eventually grants Slap — Crossbones’ swimming Sprite. If your rotates hug coastline and canals, Barry turns water from a trap into a lane.",
    bestFor: 'Coastal rotates, swim escapes, water lane fights',
    tips: [
      'Max-level Slap is the breakpoint — push levels before coastal ranked nights.',
      'Still watch Cursed finishes: water damage + swim Sprite is a contradiction.',
      'Poster digs remain the farm; Barry does not spawn from a unique pier pin alone.',
    ],
  },
  Chester: {
    overview:
      'Chester adds extra Treasure Chest loot chances and nullifies fall damage — a loot-and-ledge Sprite for players who dive roofs and open every chest on the path.',
    bestFor: 'Chest routes, roof dives, fall-damage ignores',
    tips: [
      'Extra-loot chance scales; leveled Chester pays for the Wanted Poster time.',
      'Fall nullify enables aggressive roof peeks — use height you would otherwise fear.',
      'Pair with Fortune finishes when you also want chest radar.',
    ],
  },
  Exmarks: {
    overview:
      'Exmarks reveals nearby Treasure Maps and Wanted Posters and can spawn a map at max level — the onboarding Sprite of Treasure Hunters. If your collection is empty, this is the family that teaches the island’s Sprite economy.',
    bestFor: 'Starting collections; finding posters/maps efficiently',
    tips: [
      'Equip Exmarks first when you are learning Crossbones Isle routes.',
      'Max-level map spawn is a free loop — worth the mastery push.',
      'Once your map sense is strong, swap to a combat Sprite and keep Exmarks as a farm pocket.',
    ],
  },
  Wayfinder: {
    overview:
      'Wayfinder reveals nearby Sprites and fattens Buried Chest loot — the collector’s radar. Run it when you are hunting specific finishes or helping a friend complete a family.',
    bestFor: 'Sprite hunting and Buried Chest value',
    tips: [
      'Detection radius scales — leveled Wayfinder changes how wide you sweep.',
      'Pair with Exmarks on farm days: posters + Sprite radar.',
      'In ranked, swap off once the lobby densifies and fights matter more than radar.',
    ],
  },
  Kelper: {
    overview:
      'Kelper regenerates health in water — a coastal sustain Sprite that makes Crossbones’ shoreline a heal station. Quietly strong for edge players who already live on the tide line.',
    bestFor: 'Shoreline sustain and swim-out resets',
    tips: [
      'Heal amount scales; base Kelper is a trickle, leveled Kelper is a plan.',
      'Avoid Cursed if you need water — the finishes fight each other.',
      'Still dig posters; Kelper is not a fishing-minigame replacement.',
    ],
  },
  'Sweet Dreams': {
    overview:
      'Sweet Dreams drops random loot each level and explodes into Mythic loot at max before auto-extracting. It is a high-variance escalator — bring it when you accept RNG as the point.',
    bestFor: 'RNG loot climbs and auto-extract bank moments',
    tips: [
      'Plan the max-level extract; Sweet Dreams wants to leave with the Mythic bang.',
      'Don’t expect consistent AR upgrades — variance is the kit.',
      'Great for collection nights, riskier as your only ranked combat Sprite.',
    ],
  },
  "Lil' Squibbly": {
    overview:
      "Lil' Squibbly fishes a hole when you jump in and adds bonus loot — Treasure Hunters’ fishing Sprite. Path holes on purpose instead of treating them as scenery.",
    bestFor: 'Fishing-hole routes and coastal loot spice',
    tips: [
      'Jump the hole; walking past wastes the identity.',
      'Bonus loot scales — leveled Squibbly is worth the detour.',
      'Combine with Barry/Kelper on full coastal loadout nights.',
    ],
  },
  "Lil' Flacko": {
    overview:
      "Lil' Flacko shockwaves on landing — A$AP-adjacent knockback for dunks and roof drops. Also called out on the $.$. Rocky boss path, so it straddles poster farming and ship fights.",
    bestFor: 'Landing dunks and Rocky ship contests',
    tips: [
      'Knockback strength scales; practice landings so you don’t yeet yourself off pad.',
      'Rocky boss route is a bonus farm, not the only path — posters still matter.',
      'Use it to break box defense, not as a passive heal replacement.',
    ],
  },
  Plundarrgh: {
    overview:
      'Plundarrgh spikes pickaxe and move speed after opening a chest — a post-loot tempo Sprite. Open, then immediately rotate or crack a wall while the buff is hot.',
    bestFor: 'Chest-into-push tempo and farm-and-move routes',
    tips: [
      'The buff wants an action after the chest — don’t AFK in the attic.',
      'Chain chests on a POI to keep refreshing the fantasy.',
      'Strong with dense chest POIs; weak if you only open one chest per rotate.',
    ],
  },
  'Transponder Snail': {
    overview:
      'Transponder Snail boosts resource pickups and shares a bonus with teammates who also run it — the squad mat Sprite of Treasure Hunters. Stack it when your trio actually builds.',
    bestFor: 'Build fights and trio resource economy',
    tips: [
      'Tell teammates to equip it too — the share is the point.',
      'Resource bonus scales; leveled snails fund late-game cones.',
      'Less value in zero-build habits — swap to a gunfight Sprite if you never edit.',
    ],
  },
  "Lil' Uzi Vert Jr.": {
    overview:
      "Lil' Uzi Vert Jr. turns shield restores into a Chug Splash-style pulse on a cooldown that tightens with levels. Week-2 Captain’s Day family — shield timing becomes a mini support ult.",
    bestFor: 'Shield-timed team pulses; Fortune’s Fort farm weeks',
    tips: [
      'Hold a shield item for the fight, then proc the splash on purpose.',
      'Cooldown reports drop toward ~10s by level 5 — mastery matters.',
      'Fortune’s Fort is flavour for the week-2 window; posters still work island-wide.',
    ],
  },
  'Mini Miku': {
    overview:
      'Mini Miku grants a Friendship Bubble when you emote with others — the social Captain’s Day Sprite from Friendship Villa week. It rewards playing with the lobby (or your trio) instead of mute-solo sweating every second.',
    bestFor: 'Emote-timed team bubbles; Miku/Teto week collections',
    tips: [
      'Cooldown shrinks with levels — practiced emote timing becomes a real heal window.',
      'Don’t emote in the open while a third party is already spraying.',
      'Fortune / Cursed / later Gold finishes keep the same bubble fantasy with different side rules.',
    ],
  },
  Squiplash: {
    overview:
      'Squiplash deploys Healing Smoke when you go low — a panic sustain cloud from the same 15 Nov Captain’s Day window as Mini Miku. It is a “I almost died” Sprite that still wants you to respect cooldown.',
    bestFor: 'Low-HP panic heals and smoke resets',
    tips: [
      'Duration and healing scale; leveled Squiplash is a real reset, base is a teaser.',
      'Smoke helps teams too — don’t waste it in a 1v1 you already lost.',
      'Farm with Mini Miku week posters; finishes share the hunt.',
    ],
  },
  Zee: {
    overview:
      'Zee is the ultra-rare regenerating Zero Point dash Sprite — sparse rolls, secret-collection energy, dash charges that refill. Treat every Zee sighting as a hunt win, not a casual pocket swap.',
    bestFor: 'Rare dash mobility and collector flex finishes',
    tips: [
      'Charges and recharge scale — leveled Zee is a movement kit, not a single panic dash.',
      'Lucky Locator / trades / rare chests beat wandering without a plan.',
      'Collection UI may hide Zee until owned — that is intentional scarcity framing.',
    ],
  },
  // Catalogued / older families (may be vaulted) — still unique prose so pages are not stubs.
  Air: {
    overview:
      'Air sits in the Chapter 7 Sprite catalog as an elemental mobility-flavoured family. Tooltips can rotate with seasons — treat in-game text as live truth if Air returns to chests.',
    bestFor: 'Catalog collectors; confirm live tooltip before ranked use',
    tips: [
      'Check whether Air is actually rolling before you path a farm night for it.',
      'Elemental families often share chest/Cheat Code routes when live.',
      'Variant finishes still matter for collection completion even if the power is vaulted.',
    ],
  },
  Aura: {
    overview:
      'Aura is a catalogued Chapter 7 family kept for collectors who still chase finishes. If it is not in the live Wanted Poster / chest table, the page is here for the icon and mastery history.',
    bestFor: 'Collection completion and tooltip checks',
    tips: [
      'Verify live pool status in the Sprite menu before farming.',
      'Older Override finishes may still appear in screenshots and challenges.',
      'Use Lobby Hacks only when a code exists for a specific finish.',
    ],
  },
  Batman: {
    overview:
      'Batman Sprites are collab catalog entries — collection bait with cape energy. Confirm whether the family is in the active chest table before spending a night on posters for it.',
    bestFor: 'Collab collectors and screenshot flex finishes',
    tips: [
      'Collab Sprites sometimes return with events — watch MOTD.',
      'Finishes still differentiate Rare through fancy variants for the binder.',
      'Don’t assume boss synergy unless the live season says so.',
    ],
  },
  Boss: {
    overview:
      'Boss is a catalogued prestige-flavoured family name — treat live tooltips as authoritative. Pages exist so searchers chasing the icon still land on ability + how-to context.',
    bestFor: 'Catalog lookup and variant browsing',
    tips: [
      'If Boss is vaulted, spend farm time on Treasure Hunters live families instead.',
      'Variant bonuses (Gold, Cube, etc.) still apply when the finish exists.',
      'Cross-check with the Sprites hub for what is actually dropping.',
    ],
  },
  'Burnt Peanut': {
    overview:
      'Burnt Peanut is a meme-adjacent catalog family — peanut energy with Chapter 7 binder value. Confirm live drop status; otherwise this page is the reference card for finishes you already own.',
    bestFor: 'Meme collection and binder completion',
    tips: [
      'Meme Sprites still follow extract rules — bank them or lose them.',
      'Check variant list below for every finish we snapshotted.',
      'Live power text always wins over remembered Mid-season patch notes.',
    ],
  },
  Demon: {
    overview:
      'Demon is catalogued with aggressive fantasy branding. If it is not in the current chest/poster table, keep the page as a finish reference rather than a farm guide.',
    bestFor: 'Aggressive fantasy collectors; verify live pool',
    tips: [
      'Vaulted does not mean useless for collection XP history.',
      'Compare finishes in the variant grid before trading.',
      'Prefer live Treasure Hunters combat Sprites for ranked nights.',
    ],
  },
  Dream: {
    overview:
      'Dream is a softer catalog family kept for completionists. Use the in-game tooltip if Dream returns; otherwise treat this as the FortniteTools snapshot card.',
    bestFor: 'Binder completion and tooltip verification',
    tips: [
      'Don’t hot-drop farm nights for vaulted Dream finishes.',
      'Variant cosmetics still matter to collectors even without live power.',
      'Link out to extract guides when you do find one in a returning pool.',
    ],
  },
  Duck: {
    overview:
      'Duck sits near Quack-adjacent humour in the catalog. Quack finishes elsewhere are the XP-share kings — Duck’s own live power needs an in-game check when it is enabled.',
    bestFor: 'Meme / catalog collectors',
    tips: [
      'If you want XP share, look for Quack finishes on families that are actually live.',
      'Duck pages still list every snapshotted finish for searchers.',
      'Confirm drop sources before chasing posters for Duck alone.',
    ],
  },
  Earth: {
    overview:
      'Earth is an elemental catalog family. When elemental Sprites are enabled they usually share Override chest logic; when vaulted, this page remains the finish encyclopedia entry.',
    bestFor: 'Elemental binder slots; verify season pool',
    tips: [
      'Elemental sets often rotate together — check siblings Air/Fire/Water too.',
      'Live tooltip > wiki memory.',
      'Extract still applies if you somehow roll one from a returning chest.',
    ],
  },
  Fire: {
    overview:
      'Fire is the aggressive half of the elemental catalog set. Confirm whether Fire is rolling before you build a farm route around it in Treasure Hunters.',
    bestFor: 'Elemental collectors; confirm live enable',
    tips: [
      'If Fire is vaulted, spend posters on Exmarks / combat TH families.',
      'Finishes still differentiate the binder.',
      'Watch patch MOTD for elemental returns.',
    ],
  },
  Fishy: {
    overview:
      'Fishy is a coastal-flavoured catalog family — conceptually near Barry/Squibbly humour but not a substitute for those live Treasure Hunters powers.',
    bestFor: 'Catalog fish theme collectors',
    tips: [
      'For live water power, prefer Barry O’Fish or Kelper.',
      'Keep Fishy pages for finish lookup and nostalgia farms if it returns.',
      'Always extract — catalog rarity does not auto-bank.',
    ],
  },
  Ghost: {
    overview:
      'Ghost is a spooky catalog family distinct from Blinky’s Pac-Man loop. Use live tooltips when Ghost is enabled; otherwise this is the finish reference card.',
    bestFor: 'Spooky binder slots',
    tips: [
      'Don’t confuse Ghost with Blinky’s Ghost-defeat farm path.',
      'Fortnitemares windows are when spooky families historically spike.',
      'Variant grid below is the collection checklist.',
    ],
  },
  Grim: {
    overview:
      'Grim is a darker catalog family kept for collectors chasing ominous finishes. Verify drop tables before dedicating a Session to it.',
    bestFor: 'Dark fantasy collection',
    tips: [
      'If vaulted, treat as encyclopedia only.',
      'Gold / Cube style finishes still matter for completionists.',
      'Live combat value should be confirmed in-menu.',
    ],
  },
  'John Wick': {
    overview:
      'John Wick Sprites are collab catalog prestige — assassin branding with binder gravity. Confirm whether Wick is in the active pool before farming like a weekly Captain’s Day Sprite.',
    bestFor: 'Collab prestige collectors',
    tips: [
      'Collabs can return with shop or event windows — watch leaks + MOTD.',
      'Finishes are the long-term value if the power is off-pool.',
      'Extract immediately if you roll a Wick you care about.',
    ],
  },
  King: {
    overview:
      'King is a prestige-flavoured catalog family. It is easy to confuse with Crown’s win-only mastery rules — check the tooltip; they are not the same loop.',
    bestFor: 'Prestige binder; don’t confuse with Crown',
    tips: [
      'Crown is the Victory Royale mastery Sprite — King is its own catalog line.',
      'Confirm live enable before farm nights.',
      'Use the variant grid to see which finishes we actually snapshotted.',
    ],
  },
  Llama: {
    overview:
      'Llama is classic Fortnite loot humour in Sprite form. Catalogued for collectors; live drop status decides whether it is a farm target or a binder ghost.',
    bestFor: 'Llama meme collectors',
    tips: [
      'If you want loot RNG that is live, Sweet Dreams / Chester may be better TH bets.',
      'Keep Llama pages indexed for people searching the icon.',
      'Extract rules never change for meme Sprites.',
    ],
  },
  'Peeky Peely': {
    overview:
      'Peeky Peely is banana-branded catalog chaos. Fun binder entry; confirm whether Peely’s Sprite line is actually dropping before you path a whole session around it.',
    bestFor: 'Peely collectors and meme finishes',
    tips: [
      'Peely energy ≠ automatic live pool — check the Sprite screen.',
      'Variant finishes still complete the banana binder.',
      'Prefer live TH families for ranked combat power.',
    ],
  },
  Pollo: {
    overview:
      'Pollo is a catalogued family with food-fight energy. Keep the page for searchers; verify enablement before farming posters solely for Pollo.',
    bestFor: 'Catalog completion',
    tips: [
      'Food-adjacent live power may exist on other families (Dumpster Dive, etc.).',
      'Use variant grid as the checklist.',
      'Don’t skip extract on rare Pollo rolls.',
    ],
  },
  Punk: {
    overview:
      'Punk is an attitude catalog family — collection flair more than a guaranteed live combat plan. Confirm the pool, then decide if the power is worth a ranked slot.',
    bestFor: 'Style collectors; verify live power',
    tips: [
      'If Punk is off-pool, spend time on Re-Pete / Flacko style live kits.',
      'Finishes still matter for completionists.',
      'Tooltip in-client is source of truth.',
    ],
  },
  Seven: {
    overview:
      'Seven references Fortnite’s broader Seven mythos in Sprite form. Catalogued for lore collectors; enablement decides whether it is a farm target.',
    bestFor: 'Lore / Seven collectors',
    tips: [
      'Lore Sprites sometimes resurface with story events.',
      'Track finishes even when the power is vaulted.',
      'Cross-link season hub when Seven story beats are live.',
    ],
  },
  Striker: {
    overview:
      'Striker sounds like a fight Sprite on paper — still confirm the live tooltip and drop table. This page keeps finishes searchable either way.',
    bestFor: 'Aggressive catalog lookup',
    tips: [
      'If you need a live fight Sprite, Re-Pete / Lil’ Flacko are safer TH bets.',
      'Check variants before trading.',
      'Extract immediately on rare Striker rolls.',
    ],
  },
  'Vini Jr.': {
    overview:
      'Vini Jr. is a collab/catalog sports-flavoured Sprite line. Treat live enablement seriously — collab families are often time-boxed.',
    bestFor: 'Sports collab collectors',
    tips: [
      'Collab returns are MOTD / shop adjacent more than poster staples.',
      'Binder finishes are the long tail.',
      'Don’t assume permanent chest odds.',
    ],
  },
  Water: {
    overview:
      'Water closes the elemental catalog trio with Air and Fire. For live coastal power on Crossbones, Barry O’Fish and Kelper are the Treasure Hunters answers — Water is the older catalog sibling.',
    bestFor: 'Elemental binder; prefer Barry/Kelper for live water',
    tips: [
      'Live swim power → Barry / Kelper first.',
      'Water finishes still complete elemental sets.',
      'Confirm any returning elemental week before farming.',
    ],
  },
  'Zero Point': {
    overview:
      'Zero Point is the mythic Fortnite energy brand in Sprite form. Zee is the live Treasure Hunters ultra-rare dash fantasy with Zero Point flavour — don’t confuse the catalog Zero Point family with Zee’s current hunt.',
    bestFor: 'Lore collectors; see Zee for live dash rarity',
    tips: [
      'Hunting live dash charges? Start with Zee’s page and rare roll advice.',
      'Zero Point catalog finishes still matter for completionists.',
      'Tooltip + current season pool beat legacy naming.',
    ],
  },
}

const VARIANT_ANGLE: Record<string, (name: string, family: string) => string> = {
  Rare: (name, family) =>
    `${name} is the entry ${family} finish most players see first — same family power, lower prestige than Epic+ rolls, still worth extracting so the family appears in your collection.`,
  Epic: (name, family) =>
    `${name} sits above Rare in the ${family} ladder. Expect the same base ability with a nicer finish for collection ranking and flex.`,
  Legendary: (name, family) =>
    `${name} is a high-tier ${family} finish. Farm priority jumps when you are closing a family binder, not only when you need the raw ability.`,
  Mythic: (name, family) =>
    `${name} is the Mythic ${family} card — treat chest/poster luck accordingly and extract early if the lobby is hunting collectors.`,
  Fortune: (name, family) =>
    `${name} is the Treasure Hunters jeweled ${family} finish: chest radar on top of the family power. Ideal when you are still looting between fights.`,
  Cursed: (name, family) =>
    `${name} is the Cursed ${family} finish — better rare-variant odds, but water hurts you. Equip it for hunt nights, swap off before long swims.`,
  Gold: (name, family) =>
    `${name} is the Gold ${family} finish with 3× elimination XP while equipped. Bring it to fight lobbies where you will actually farm elims, not AFK chest routes.`,
  Quack: (name, family) =>
    `${name} is the Quack ${family} finish: 50% Sprite XP shared to other Sprites in inventory. Best pocket tool when you are leveling a whole haul before extract.`,
  Cube: (name, family) =>
    `${name} is the Cube ${family} finish — same power, rare collection identity. Locator / rare chest language beats hoping for a named POI.`,
  Galaxy: (name) =>
    `${name} is a Galaxy finish — cosmetic prestige on the same ability. Chase it for the binder, not because the power suddenly changed.`,
  Gummy: (name) =>
    `${name} is a Gummy finish of the same family power. Extract it for collection rank even if you swap off for ranked fights.`,
  Holofoil: (name) =>
    `${name} is Holofoil prestige on the underlying family ability. Flex finish; play the power as written on the tooltip.`,
  Gem: (name) =>
    `${name} is a Gem finish — binder candy with the same combat rules as its family base.`,
  'Cheat Master': (name, family) =>
    `${name} adds Cheat Master Button Mash on top of ${family} — world Cheat Codes become far less punishing while you keep the family power.`,
  'Loot Hacker': (name, family) =>
    `${name} boosts Loot Hack item odds while keeping ${family}’s ability. Equip it on nights you actually run hacks.`,
  'Bounty Hunter': (name, family) =>
    `${name} is Bounty Hunter ${family}: Sprite finds on elims, but XP rules skew toward eliminations. Fight more, chest less.`,
  'Trick or Treat': (name) =>
    `${name} adds candy-from-containers odds on top of the family power — seasonal spice for container-dense routes.`,
}

export function composeSpritePageCopy(input: {
  sprite: SpriteEntry
  ability: string
  abilityScale?: string
  variantBonus?: string
  location: string
  poolLabel: string
  familyVariantCount: number
  familyVariantNames: string[]
}): {
  about: string[]
  bestFor: string
  tips: string[]
  faqs: { question: string; answer: string }[]
  description: string
} {
  const { sprite, ability, abilityScale, variantBonus, location, poolLabel, familyVariantCount } =
    input
  const copy = FAMILY_COPY[sprite.family] ?? {
    overview: `${sprite.family} appears in our Chapter 7 Sprite catalog snapshot (${CURRENT_SEASON.label}). Live drop tables move — confirm the in-game Sprite screen before you spend a night farming it.`,
    bestFor: 'Catalog reference; verify live pool before farming',
    tips: [
      `Open the in-game tooltip for ${sprite.shortName} before ranked use.`,
      'Wanted Posters / Sprite Chests are the Treasure Hunters backbone when a family is enabled.',
      'Extract or win to bank any finish you care about.',
    ],
  }

  const variantLine =
    VARIANT_ANGLE[sprite.variant]?.(sprite.name, sprite.family) ??
    `${sprite.name} is the ${sprite.variant} finish of the ${sprite.family} family — same core ability, separate collection entry.`

  const abilityLine = abilityScale
    ? `In-match power: ${ability} ${abilityScale}`
    : `In-match power: ${ability}`

  const poolLine = `${sprite.shortName} is filed under ${poolLabel} on FortniteTools (season framing: ${CURRENT_SEASON.label}). Where it shows up: ${location}`

  const collectionLine = `Our snapshot lists ${familyVariantCount} ${sprite.family} finish${familyVariantCount === 1 ? '' : 'es'}${
    input.familyVariantNames.length
      ? ` — including ${input.familyVariantNames.slice(0, 4).join(', ')}${input.familyVariantNames.length > 4 ? ', and more' : ''}`
      : ''
  }. This page is specifically for ${sprite.name}, not a generic ${sprite.family} stub.`

  const about = [
    copy.overview,
    variantLine,
    abilityLine,
    poolLine,
    collectionLine,
    variantBonus
      ? `${sprite.variant} side rule while ${sprite.shortName} is equipped: ${variantBonus}`
      : `${sprite.variant} ${sprite.shortName} uses the base ${sprite.family} rules without an extra named finish bonus in our notes.`,
  ]

  const faqs = [
    {
      question: `Is ${sprite.shortName} different from other ${sprite.family} Sprites?`,
      answer: `${sprite.shortName} keeps the ${sprite.family} ability (${ability}) but is the ${sprite.variant} collection finish. ${
        variantBonus ? `Its finish bonus: ${variantBonus}` : 'No extra finish bonus is listed beyond the family power.'
      } You still need to extract or win to bank it.`,
    },
    {
      question: `Should I equip ${sprite.shortName} in ${CURRENT_SEASON.shortLabel}?`,
      answer: `Best-fit note: ${copy.bestFor}. Pool label on this page: ${poolLabel}. If the Sprite menu shows it vaulted, keep the page for collection reference and run a live family instead.`,
    },
    {
      question: `How rare is ${sprite.name}?`,
      answer:
        sprite.family === 'Zee'
          ? `${sprite.shortName} rolls are intentionally sparse — Locator / rare chests / trades beat blind wandering.`
          : `Rarity is finish-dependent: ${sprite.variant} sits in our catalog with ${familyVariantCount} ${sprite.family} variants snapshotted. Poster digs and chest RNG still rule Treasure Hunters farms.`,
    },
  ]

  const description = `${sprite.name} Fortnite Sprite (${CURRENT_SEASON.shortLabel}): ${ability} ${copy.bestFor}. How to get ${sprite.shortName}, ${sprite.variant} notes, and all ${sprite.family} variants.`

  return {
    about,
    bestFor: copy.bestFor,
    tips: copy.tips,
    faqs,
    description: description.slice(0, 160),
  }
}
