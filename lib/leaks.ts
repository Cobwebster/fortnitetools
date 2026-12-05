export type LeakCategory = 'shop' | 'gameplay' | 'cosmetics' | 'season' | 'chapter'
export type LeakStatus = 'active' | 'watching' | 'shipped' | 'dead'

export interface LeakPost {
  slug: string
  title: string
  excerpt: string
  category: LeakCategory
  status: LeakStatus
  /** ISO date the leak was first widely reported / we filed it */
  date: string
  /** Optional: when Epic confirmed or when it hit live */
  confirmedDate?: string
  readTime: number
  featured?: boolean
  image?: string
  tags: string[]
  content: string
}

export const leakCategories: {
  id: LeakCategory
  label: string
  description: string
}[] = [
  {
    id: 'shop',
    label: 'Shop',
    description: 'Item Shop, Pirate Shop Access, and free-claim systems.',
  },
  {
    id: 'gameplay',
    label: 'Gameplay',
    description: 'Weapons, timers, Power Hours, and BR systems still in files.',
  },
  {
    id: 'cosmetics',
    label: 'Cosmetics',
    description: 'Sprites, collab kits, and locker rows before they go live.',
  },
  {
    id: 'season',
    label: 'Season',
    description: 'Treasure Hunters calendar and mid-season event teasers.',
  },
  {
    id: 'chapter',
    label: 'Chapter',
    description: 'Chapter 8 and long-horizon file finds — furthest from confirmed.',
  },
]

export const LEAK_STATUS_LABEL: Record<LeakStatus, string> = {
  active: 'Unconfirmed',
  watching: 'Watching',
  shipped: 'Shipped',
  dead: 'Likely cut',
}

export const leaks: LeakPost[] = [
  {
    slug: 'blue-team-leader-fortnite-crew-reward',
    title:
      'Blue Team Leader Fortnite Crew Reward (Dec 2026): Blue Team Pack Dates',
    excerpt:
      'Reported: Blue Team Leader returns after ~8 years as a Fortnite Crew reward — subscribe between 5 and 14 Dec 2026 to qualify; eligible subscribers (including re-subs since 21 Aug) get the Blue Team Pack in the locker from 23 Dec. Original skin was a 2018 PS Plus pack. Unconfirmed until Epic posts.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-05',
    readTime: 6,
    featured: true,
    tags: [
      'blue team leader fortnite',
      'blue team leader crew',
      'blue team pack fortnite',
      'fortnite crew reward december 2026',
      'blue team leader return',
      'fortnite crew blue team',
      'playstation plus blue team leader',
      'fortnite exclusive skin return',
    ],
    content: `
## What was reported

Community reports on **5 December 2026** say **Blue Team Leader** — a long-exclusive Chapter 1 outfit — is returning as a **Fortnite Crew** reward after roughly **eight years** off the acquisition path. Treat every date and eligibility rule below as **reported / unconfirmed** until Epic publishes an official Crew or news post.

Reported terms circulating with the claim:

| Detail | Reported value |
| --- | --- |
| Qualify window | Subscribe to **Fortnite Crew** between **5 December** and **14 December 2026** |
| Delivery | Eligible subscribers receive the **“Blue Team Pack”** in the locker from **23 December 2026** |
| Re-subscribe note | Players who **re-subscribed since 21 August** are said to remain eligible if they meet the December window |
| Price | No separate Item Shop price — framed as a **Crew subscription** grant, not a V-Buck tile |

Nothing in Epic’s public **[Crew changes](https://www.fortnite.com/news/big-changes-to-fortnite-crew-launching-december-5)** post names Blue Team Leader. The official December Crew Pack is still **N.E.K.O.** — see **[Crew / N.E.K.O. page](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)**. Do **not** cancel or buy Crew solely on an unconfirmed pack name.

## Original Blue Team Leader (verified context)

**Blue Team Leader** is a **Rare** outfit from **Chapter 1, Season 2**. It shipped with **PlayStation Plus Celebration Pack 1** around **14–16 February 2018**, typically bundled with the **Blue Streak** glider. It was a **platform / subscription pack** reward, not an Item Shop rotation, and it has **not** had a documented shop sale since.

That scarcity is why a 2026 Crew return would matter: the skin sits in the same “closed window” bucket as other early PS Plus / Twitch Prime exclusives. Epic’s Crew FAQ still says Crew Pack items are for subscribers and may return to subscribers later — but that FAQ language is about **Crew Packs**, not a guaranteed revival of every old promo outfit. Frame a Blue Team Leader grant as a **reported Crew reward**, not as a confirmed Item Shop unvault.

## How this ties to December 2026 Crew changes

**5 December 2026** is the day Epic’s broader **[Fortnite Crew overhaul](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)** lands: tiered monthly V-Bucks (**1,000–1,600** by tenure), **+20% XP** for subscribers (**+10%** for non-Crew party members), **OG Pass ending**, and **Crew Pack outfits ending** with December’s **N.E.K.O.** pack. Crew itself continues at **$11.99 USD**; Battle Pass, Music Pass, LEGO Pass, and Rocket Pass Premium stay included.

A reported **Blue Team Pack** in mid-to-late December would sit **after** the N.E.K.O. final Crew Pack framing — more like a **subscriber grant / legacy-style reward** than a new monthly Crew Pack outfit line. That reading is **inference**, not Epic wording. Cross-check the in-game Crew tab and [News](/news) before assuming the pack is live.

Reported eligibility that calls out **re-subs since 21 August** also echoes how Epic handles **tenure credit** for the new V-Bucks tiers (resubscribe windows and continuous-subscription math on the Crew page). Again: similar *shape*, not a confirmation that Blue Team Leader is part of that FAQ.

## What is confirmed vs reported

**Confirmed (public record / Epic Crew posts):** Blue Team Leader’s **2018 PS Plus** origin; December 2026 Crew overhaul on **5 Dec**; **N.E.K.O.** as the **final Crew Pack** outfit; Crew price and pass inclusions.

**Reported only:** Blue Team Leader returning via Crew; **5–14 Dec** subscribe window; **Blue Team Pack** locker grant from **23 Dec**; August re-sub eligibility note.

**Not announced:** Exact pack contents beyond the outfit name (glider? wrap? styles?), whether non-PlayStation accounts get a full recreation, leave date, or any Item Shop alternative.

## Quick FAQ

**Is Blue Team Leader coming back to Fortnite?**
**Reported**, not officially confirmed. Coverage on **5 Dec 2026** frames it as a **Crew reward**, not a shop tile.

**When do I need to subscribe?**
Reports say **5–14 December 2026**. Verify in the Crew tab / Epic news before paying.

**When does the Blue Team Pack arrive?**
Reports say locker delivery from **23 December 2026** for eligible subscribers.

**Was Blue Team Leader a Crew skin originally?**
**No.** It was a **PlayStation Plus Celebration Pack 1** reward in **February 2018**.

**How does this relate to N.E.K.O.?**
**N.E.K.O.** is the official **final Crew Pack** outfit. A Blue Team Pack would be a **separate reported grant** during the same Crew-change month — details: **[Crew changes page](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)**.

**Filed:** 5 December 2026. Status: **Watching** (reported Crew reward; await Epic confirmation).
`,
  },
  {
    slug: 'fortnite-creative-design-mode-update',
    title:
      'Fortnite Creative Design Mode (Dec 5): Free Camera, Preview & Prefabs',
    excerpt:
      'Official v44.00 (5 Dec 2026): Design Mode adds a free-camera Edit Mode on PC, console and mobile, instant Preview Mode, gizmo move/rotate/scale, prefab base-icon select, Quickbar previews, ready-to-play modes (Gun Game, Only Up, Prop Hunt, CTF, Detonation), 9 Ambiances, and new island defaults (Edit & Copy = Everyone; Enable Destruction off).',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-12-05',
    confirmedDate: '2026-12-05',
    readTime: 7,
    featured: true,
    tags: [
      'fortnite creative design mode',
      'fortnite design mode',
      'fortnite creative 1.0 update',
      'fortnite creative free camera',
      'fortnite creative preview mode',
      'fortnite creative ambiances',
      'fortnite creative gun game prefab',
      'fortnite creative v44.00',
      'uefn design mode',
    ],
    content: `
## What shipped

With **Fortnite Ecosystem / Creative v44.00** on **5 December 2026** — the same day as **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** — Epic shipped **Design Mode**, a new editing interface for **Fortnite Creative** on **PC, console, and mobile**. Epic’s developer documentation and **[44.00 release notes](https://dev.epicgames.com/documentation/fortnite/44-00-fortnite-ecosystem-updates-and-release-notes)** describe it as a free-camera way to build instead of editing only through your character and the Phone Tool.

**Phone Mode** remains available and unchanged. First-time Creative players start in Design Mode; returning creators start in Phone Mode with a prompt pointing to Design Mode. You can switch anytime from the **Menu** tab; Fortnite remembers the last mode used. Design Mode also works in **UEFN Live Edit** sessions hosted from a PC (joinable from any platform).

Same-day creator stack: **[UEFN custom player outfits & Engagement Payout changes](/leaks/uefn-custom-player-outfits-engagement-payouts)**.

## Edit Mode and Preview Mode

Design Mode has two states:

- **Edit** — fly a **free camera** with **no gravity and no collision**, so you can reach any spot on the island quickly.
- **Preview** — drop into your island with your Fortnite character at the camera’s position to run, jump, and test weapons **without starting a full game**.

Toggle Edit / Preview at the top of the screen or with **P** (rebindable). In co-op, one creator can Preview while others keep editing; your character stays visible to teammates while you edit.

## Selection, gizmo, and toolbar

Click or tap an object to select it (white outline). An on-screen **gizmo** handles **move, rotate, and scale**. **Surface snapping** is on by default. A contextual toolbar keeps common actions close: **Focus**, **Snap to Surface**, gizmo mode, **Reset**, **Copy**, **Delete**, plus **Mirror** on building pieces and **Customize** on devices.

**Prefabs** show a **base icon** — click it to select the **whole prefab** in one action, or click a part to edit only that piece. The **Quickbar** places assets one at a time or in a row, with **full prefab previews** while placing (not a generic box).

## Workspace Toolbar and island defaults

A new top **Workspace Toolbar** sits beside the Edit / Preview toggle with quick access to **Quick Menu**, **Content**, **Island Settings**, and **Map**, plus a **smaller / compact memory bar**. Design Mode’s Quick Menu covers Grid Snap, Rotation Angle Snap, Building as Prop, and touch Gesture / Virtual Pad options.

**New islands in 44.00** change two defaults:

| Setting | New default |
| --- | --- |
| **Island Edit & Copy Permission** | **Everyone** (was Private) — switch back to **Private** if you do not want joiners editing |
| **Enable Destruction** | **Off** (replaces Enable Vehicle Destruction; pickaxes/weapons/vehicles will not break objects while it is off) |

Pre–44.00 islands keep their previous permission and destruction values.

## Ready-to-play game modes and Ambiances

Epic ships **ready-to-play game modes** you can drop on an island with devices already connected, including **Gun Game**, **Only Up**, **Prop Hunt**, **Capture the Flag**, and **Detonation**. An island holds **one** game mode at a time; placing another asks for confirmation before replacing.

**Nine preset Ambiances** set time of day, weather, and look: **Sunset**, **Spooky**, **Snowy**, **Rain**, **Night**, **Fog**, **Daylight**, **Aurora**, and **Arid**. Same one-at-a-time rule as game modes. Everything stays editable after you drop it.

## Price and platforms

Design Mode is part of the **free Creative / UEFN tooling** update — no separate V-Buck purchase. Available on **PC, console, and mobile** Creative sessions.

## Quick FAQ

**When did Fortnite Creative Design Mode launch?**
**5 December 2026** with **v44.00**, alongside Fortnite Infinite Season 1 (official Epic docs).

**Is Phone Mode gone?**
**No.** Phone Mode stays; you can switch from the Menu tab.

**What is Preview Mode?**
Instant character testing at the camera position **without** starting a full match.

**Do new islands allow everyone to edit?**
**By default, yes** (Edit & Copy Permission = Everyone). Set **Private** if you want the old behaviour.

**Where do custom outfits fit?**
Separate UEFN feature on the same day — **[custom outfits & payouts](/leaks/uefn-custom-player-outfits-engagement-payouts)**.

**Filed:** 5 December 2026. **Confirmed:** 5 December 2026. Status: **Shipped**.
`,
  },
  {
    slug: 'shakira-fortnite-skin',
    title:
      'Shakira Fortnite Skin (Infinite Season 1): Icon Collab — What We Know',
    excerpt:
      'Shakira appears in Fortnite Infinite Season 1 coverage from the 5 Dec 2026 launch trailer (also shown early via Xbox). Framed alongside Thor and Cyclops among season skins; Battle Pass vs Item Shop and exact price still unconfirmed. Prior Fortnite presence: Hips Don’t Lie and Whenever, Wherever Jam Tracks.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-05',
    readTime: 5,
    featured: true,
    tags: [
      'shakira fortnite',
      'shakira fortnite skin',
      'shakira fortnite infinite',
      'shakira icon series fortnite',
      'shakira battle pass fortnite',
      'fortnite infinite shakira',
      'hips dont lie fortnite',
      'shakira fortnite collab',
    ],
    content: `
## What we know so far

On **5 December 2026**, the **Fortnite Infinite: Season 1** launch trailer wave showed a **Shakira** outfit among the season’s highlighted skins, alongside Marvel looks such as **Thor** and **Cyclops**. Multiple outlets reported the trailer after an early Xbox share of the Infinite launch video; Epic’s own Infinite framing the same day is **“Victory is only the beginning”** with Runs, an all-new map, and **Stormbreaker** — full season context: **[Fortnite Infinite Season 1](/leaks/fortnite-infinite-season-1)**.

Treat Shakira as a **season collab skin shown in trailer / key coverage**, not as a fully documented locker row until Epic lists unlock path and price in-game.

## Battle Pass, Icon Series, and price

Coverage disagrees on the unlock path:

- Some reports place Shakira in the **Infinite Season 1 Battle Pass** roster glimpsed in the trailer
- Others call out **Icon Series** packaging without a confirmed shop tile
- Epic has **not** (at filing) published a dedicated Shakira news post with V-Buck price, bundle contents, or leave date

| Question | Status |
| --- | --- |
| Is there a Shakira skin? | **Shown / widely reported** in Infinite Season 1 trailer coverage |
| Battle Pass vs Item Shop | **Unconfirmed** — wait for the live pass / shop |
| Icon Series label | **Reported** by outlets; confirm on the in-game rarity tag |
| Extra cosmetics (emote, back bling, wrap) | **Not announced** |
| Price | **Not announced** |

Do not spend V-Bucks or assume a free Battle Pass unlock until the client shows the row.

## Release timing

**Fortnite Infinite: Season 1** launches **5 December 2026** after the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** Chapter 7 finale (**2:00 PM ET / 7:00 PM UK**). Season cosmetics typically unlock once the new season client is live post-event / downtime — Epic has not published a separate Shakira drop hour.

Season 1 is widely reported to run about **90 days**, into early **March 2027** (scheduling context also on the Infinite page). That window is about the season, not a guaranteed Shakira leave date.

## Past Shakira presence in Fortnite

Shakira is not brand-new to Fortnite’s music systems. Two of her songs — **“Hips Don’t Lie”** and **“Whenever, Wherever”** — were already available as **Jam Tracks** / Festival catalogue entries before this outfit. The Infinite trailer look is the first widely reported **playable Shakira character skin**, separate from those audio tracks.

That pattern matches other Icon-style music collabs: Jam Tracks can land months before (or without) a full outfit. Extra emotes inspired by her choreography are a common fan expectation — still **speculation** until Epic lists them.

## Same-season skin context

Infinite Season 1’s trailer and teasers also highlight:

- **Thor** and **Cyclops** (Marvel / *Avengers: Doomsday* wave) — see **[Avengers: Doomsday / LEGO](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)**
- Remix / new takes on **Brite Bomber** and **Peely**
- Additional unnamed Battle Pass-style characters in trailer roundups

Shakira sits in that launch cosmetic stack as the major **music / celebrity** highlight next to the Marvel row — exact pass tier order remains **unconfirmed**.

## Quick FAQ

**Is Shakira coming to Fortnite?**
**Yes in trailer / season coverage** for **Infinite Season 1** (5 Dec 2026). Official shop/pass tile details are still catching up.

**Is the Shakira skin in the Battle Pass?**
**Unconfirmed.** Some reports say yes; wait for the live Infinite Battle Pass list.

**Is it Icon Series?**
**Reported** by several outlets — confirm rarity in-game.

**Were Shakira songs already in Fortnite?**
**Yes** — **Hips Don’t Lie** and **Whenever, Wherever** as Jam Tracks.

**When can I unlock it?**
After **Infinite Season 1** is live on **5 December 2026**. Exact unlock (pass level vs shop) **not announced**.

**Filed:** 5 December 2026. Status: **Watching** (trailer-shown; unlock path / price pending).
`,
  },
  {
    slug: 'fortnite-player-count-record-december-2026',
    title:
      'Fortnite Player Count Record Dec 5 2026: 16M+ Concurrent Before Out of Time',
    excerpt:
      'On 5 Dec 2026 Fortnite broke its tracked all-time concurrent record with more than 16 million players online about two hours before Out of Time (2 PM ET / 7 PM UK). ~10M were online as a Treasure Hours boost began; Epic acknowledged login/matchmaking trouble. Final peak may still rise after the event.',
    category: 'season',
    status: 'active',
    date: '2026-12-05',
    readTime: 6,
    featured: true,
    tags: [
      'fortnite player count record',
      'fortnite concurrent players',
      'fortnite 16 million players',
      'fortnite out of time player count',
      'fortnite all time player record',
      'fortnite servers down december 5',
      'fortnite login issues december 2026',
      'fortnite infinite launch players',
    ],
    content: `
## What happened on 5 December 2026

On **Saturday 5 December 2026**, Fortnite’s public concurrent-player trackers showed the game climbing past **16 million** players online at once — roughly **two hours before** the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** Chapter 7 finale (**2:00 PM ET / 7:00 PM UK**). Earlier the same afternoon, counts were already near **~10 million** as a **two-hour Treasure Hours** token boost window ran (see **[Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)**).

Epic’s status page logged **Fortnite Login & Matchmaking Issues** starting **16:27 UTC** (**11:27 AM ET**), stating some players may have difficulty logging in or matchmaking, and marked the incident **resolved at 16:38 UTC**. Community coverage also quoted Fortnite Status acknowledging login/matchmaking trouble and saying a fix was in progress during the surge. Servers were under clear load from the finale / Infinite launch crowd.

**Important:** tracker peaks move every few minutes. The **final** all-time high for the day may still be **higher** once Out of Time finishes and **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** opens — treat mid-afternoon “16M+” figures as a **broken previous record**, not necessarily the day’s last word.

## How these numbers are measured

Public Fortnite concurrent charts typically read Epic’s **Fortnite Data API** on a short interval (often about every **10 minutes**, with a short delay). The headline “players online” total usually covers **connected clients** across Battle Royale, Reload, LEGO, Festival, Creative islands, and lobbies — not only players in a single match. “In a match” is tracked separately and is lower than the online total.

Because of that lag and definition, different sites can show slightly different peaks for the same hour. Prefer Epic’s own status notes for outages, and treat third-party peaks as **best available public telemetry**, not a notarized Epic press number unless Epic posts one.

## Previous concurrent records (verified context)

Recent widely cited highs before today:

| Event | Date | Concurrent figure (public reporting) |
| --- | --- | --- |
| **Remix: The Finale** (Juice WRLD / Eminem / Snoop / Ice Spice concert) | **30 November 2024** | About **14.3 million** concurrent (tracker / press); Epic also framed **14M+** as a record **in-game concert** crowd |
| **The Big Bang** | **December 2023** | About **11.6 million** concurrent reported during the event |
| **Travis Scott Astronomical** (concert benchmark often cited) | **2020** | About **12.3 million** concurrent in later retrospectives |
| **Galactus** live event | **2020** | Epic previously cited about **15.3 million** players for that event — a figure that sat above some later “API era” tracker highs depending on how you compare eras |

API-era trackers that only store recent history may list Remix’s **~14.3M** as the prior high they can chart, while older Epic social posts (Galactus) sit outside that dataset. Either way, a sustained **16M+** online reading on **5 Dec 2026** clears the Remix-era tracker ceiling that outlets had been using as the modern record.

## Why the count spiked

Same calendar stack:

1. Final **Treasure Hours** before doors (**11:20 AM–1:20 PM ET**)
2. **[Community Day](/leaks/fortnite-community-day-golden-umbrella)** login / Twitch Drop windows
3. **Out of Time** Drake concert finale at **2:00 PM ET**
4. Immediate handoff into **Fortnite Infinite: Season 1**

That combination — last boosted chests, free rewards, a one-time musical finale, and a branded new era — is classic Fortnite peak-hour fuel. Login queues and matchmaking failures are common when the online graph goes vertical; today’s Epic acknowledgement matches that pattern.

## Quick FAQ

**Did Fortnite break its player record on 5 December 2026?**
**Yes on public concurrent trackers** — **more than 16 million** online before Out of Time, above the prior ~14.3M Remix-era tracker high. Epic may still post an official wrap number later.

**What time was the surge?**
Climb began through the afternoon; **16M+** readings were reported about **two hours before** the **2 PM ET** event, after ~**10M** during Treasure Hours.

**Were servers down?**
Epic confirmed **login and matchmaking issues** mid-surge and worked a fix; a short status incident was opened and resolved the same hour. Check [status.epicgames.com](https://status.epicgames.com/) for anything new.

**Will the record go higher during the event?**
**Possibly.** Live events often peak at showtime. This page will read as a pre-event break; the day’s ultimate high may still move.

**Filed:** 5 December 2026. Status: **Active** (record broken pre-event; final peak may still update).
`,
  },

  {
    slug: 'angry-birds-fortnite-egg-wars',
    title:
      'Angry Birds x Fortnite (Dec 16): Egg Wars UEFN Map & Cosmetics — What We Know',
    excerpt:
      'Official (3 Dec): Angry Birds: Egg Wars — Rovio’s first UEFN game, with Team Unite — launches in Fortnite on 16 Dec 2026 (4 teams of 3). Cosmetics teased/leaked for ~16 Dec; prices not announced. Timed ahead of The Angry Birds Movie 3 (23 Dec).',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-03',
    readTime: 5,
    featured: true,
    tags: [
      'angry birds fortnite',
      'angry birds egg wars fortnite',
      'angry birds fortnite collab',
      'angry birds fortnite release date',
      'angry birds fortnite skins',
      'uefn angry birds',
      'angry birds fortnite december 2026',
      'egg wars fortnite',
      'rovio fortnite',
    ],
    content: `
## What Rovio announced

On **3 December 2026**, **Rovio** officially announced that **Angry Birds: Egg Wars** — the franchise’s first game built with **UEFN** (Unreal Editor for Fortnite) — launches inside Fortnite on **16 December 2026**. Coverage from [PocketGamer.biz](https://www.pocketgamer.biz/angry-birds-expands-to-fortnite-roblox-and-more-ahead-of-third-movie/) and Angry Birds’ official social posts confirm the date. Development is with **Team Unite**.

That island date is **confirmed**. Separately, a **leaked / teased** trailer also points to **Angry Birds cosmetics** in the Item Shop around **16 December**. Specific outfits, items, and prices are **not announced** — frame shop cosmetics as **expected / leaked**, not as an Epic shop post.

## Release date and price

| Piece | Status |
| --- | --- |
| **Angry Birds: Egg Wars** (UEFN island) | **Official** — **16 December 2026** |
| Angry Birds Item Shop cosmetics | **Leaked / teased** around **16 Dec** — tiles **not announced** |
| Prices | Cosmetics: **not announced**. UEFN islands are free to play |

## How Egg Wars plays

Official framing: **12 players** in **four teams of three**. Teams protect their eggs, attack rival bases, and defend against **pig** attacks, using **birds with unique abilities**. Full ability names and loadouts are **not detailed** beyond that until the island ships or Rovio / Epic publish a kit list.

## Cosmetics (leaked / expected)

A trailer tied to the announcement window **teases Angry Birds cosmetics** for around **16 December**. Still **not** public: outfit names or styles, back blings / pickaxes / wraps / emotes, bundle composition, or V-Buck prices. Islands are free to enter; cosmetics would cost **V-Bucks** if they appear. Watch **[upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)** and the [Item Shop tracker](/tools/item-shop).

## Why now — movie and multi-platform push

Egg Wars is part of Rovio’s wider push ahead of ***The Angry Birds Movie 3*** (theatres **23 December 2026**). The same window includes **Angry Birds Tower Defense** on Roblox (the franchise’s first tower-defence game), **Angry Birds: Once Upon a Slingshot** on **Nex Playground**, an **Imagine Island** event (**3 December 2026 – 4 January 2027**), and new mobile titles **Angry Birds Match** and **Angry Birds Smash** (Smash by **Cypher Games** under licence).

Rovio frames the franchise as **17 years** old, with **5 billion+** mobile downloads and roughly **13.8 billion** hours played. Fortnite’s Egg Wars drop sits days before the film and near the leaked **[Winterfest 2026](/leaks/fortnite-winterfest-2026-dates)** start (**17 December**) — a crowded holiday calendar, not Winterfest itself.

## Confirmed vs leaked

**Confirmed (Rovio / PocketGamer, 3 Dec 2026):** Egg Wars on **16 December 2026**; UEFN; Team Unite; four teams of three; egg defence / rival bases / pig attacks; birds with unique abilities.

**Leaked / teased:** Angry Birds Item Shop cosmetics around **16 Dec**.

**Not announced:** Cosmetic names, prices, bundles, or leave dates.

## Quick FAQ

**When does Angry Birds come to Fortnite?**
**Egg Wars** launches **16 December 2026** (official). Cosmetics are **leaked / teased** for around the same date.

**Is Egg Wars free?**
**Yes for the island.** Cosmetics would cost V-Bucks if they ship — prices **not announced**.

**Are there Angry Birds skins?**
**Teased / leaked** for around **16 Dec**, not officially named or priced.

**How many players?**
**12** — **four teams of three**.

**Filed:** 3 December 2026. Status: **Watching** (island date official; shop cosmetics leaked / expected).
`,
  },
  {
    slug: 'uefn-custom-player-outfits-engagement-payouts',
    title:
      'UEFN Custom Skins (Dec 5): Custom Player Outfits & the Engagement Payout Change Explained',
    excerpt:
      'Official: from 5 Dec 2026 (v44.00), UEFN creators can publish custom player outfits via Unreal Canvas / imports. New islands that permanently replace outfits (published on/after 2 Dec) lose Engagement Payouts; pre–2 Dec islands get grace until 31 Mar 2027. Prop-hunt-style temporary swaps stay eligible. Design Mode also lands 5 Dec.',
    category: 'gameplay',
    status: 'watching',
    date: '2026-12-03',
    confirmedDate: '2026-12-05',
    readTime: 6,
    featured: true,
    tags: [
      'uefn custom skins',
      'uefn custom player outfits',
      'fortnite uefn engagement payouts',
      'custom outfits uefn december 2026',
      'uefn canvas custom character',
      'fortnite creative design mode',
      'uefn developer rule 1.23',
      'fortnite custom skins island payouts',
      'uefn prop hunt custom outfits',
    ],
    content: `
## What Epic announced

Epic’s post **[Custom player character outfits are coming to UEFN](https://www.fortnite.com/news/custom-player-character-outfits-are-coming-to-uefn)** confirms that from **5 December 2026** with **v44.00**, UEFN creators can replace the player character’s outfit with a **custom outfit** that is **production-ready and publishable**. This is **official** creator tooling on the same day as **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** — not a Battle Royale shop drop.

## What creators can do

Creators can **replace** the player outfit with a custom one; **create** outfits in **Unreal Canvas** from a **text prompt** or **reference images** (generates a mesh fitted to the Fortnite skeleton — **no modelling or rigging**); use included models such as **Nano Banana 2** (images) and **Tripo3D** (3D meshes) with a **monthly generation allowance**, or bring **your own API keys**; generate **environment assets** in Canvas; **import** a skeletal mesh skinned to the Fortnite skeleton and set it up with **Verse**; and tune **walking, sprinting, jumping, gliding**, and related movement via **Verse** or the **character prefab**.

## Engagement Payouts — the change

**Engagement Payouts** share Item Shop revenue with island developers. Islands that keep using players’ **equipped cosmetics** still earn.

- **New islands published on or after 2 December 2026** that **permanently replace** the player’s Outfit with a custom one are **not eligible**
- Islands **published before 2 December** that already do this get a **grace period until 31 March 2027**
- **Increasing** custom outfit use or availability voids the grace period
- Those islands can still monetise via **in-island transactions**

**Exception:** a **temporary** replacement applied by a **defined rule** to every player in the **same role** (for example **prop hunt** or **infection**) needs **no disclosure** and **stays eligible**.

## Developer Rule 1.23

On **5 December**, Epic adds **Developer Rule 1.23 Custom Outfits**: you may replace equipped Outfits with custom ones if you do **not** re-create existing Fortnite Outfits and do **not** sell them as in-island transactions (rule **4.4.6**). You **must disclose** custom Outfit use before publishing.

Epic calls this a **first step**. Future payouts may factor which Fortnite cosmetics an island supports (**Cars**, **Emotes**, **Jam Tracks**, and more).

## Same-day creator tools and Design Mode

Also around this update: ready-made **store** and **pass** templates on **Fab** (**5 Dec**); **Monetization Benchmarks** (conversion rate, ARPDAU, ARPPU) added to the Creator Portal last month; **2027** plans for multi-module IIT support across a creator’s islands and **A/B testing**; livestream **“Jumpstarting IIT with Shop and Pass Templates in UEFN”** on **@FortniteCreate** YouTube — **7 December**, **2:00 PM ET** (**19:00 UK**).

Some creators have publicly complained that the payout change hurts games built around custom characters — note that neutrally; this page does not quote individuals.

The same **5 December / v44.00** update also brings **Design Mode** — full write-up: **[Fortnite Creative Design Mode](/leaks/fortnite-creative-design-mode-update)** (free camera, Preview Mode, prefabs, Ambiances, new island defaults).

## Price

No player-facing V-Buck “custom skin” shop product. This is creator tooling — generation allowances, API keys, Fab templates, and in-island monetisation are the cost surfaces.

## Quick FAQ

**When do custom skins come to UEFN?**
**5 December 2026** with **v44.00** (official).

**Do custom skin maps get Engagement Payouts?**
Permanent custom outfits on islands published **on or after 2 Dec 2026**: **no**. Pre–2 Dec islands: grace period until **31 March 2027** (voided if custom use increases). Temporary role-based replacements stay eligible.

**What about prop hunt?**
Temporary same-role replacements need **no disclosure** and **remain eligible**.

**Can players buy custom skins in islands?**
Creators **may not** sell custom outfits as in-island transactions. Disclose custom Outfit use before publishing; do not recreate existing Fortnite Outfits.

**Filed:** 3 December 2026. **Updated:** 5 December 2026. Status: **Watching** (official; ships with v44.00 on 5 Dec — see Design Mode page).
`,
  },
  {
    slug: 'game-of-thrones-fortnite-skins-return',
    title:
      'Game of Thrones Fortnite Skins Return Dec 8: Daenerys, Jon Snow & Night King Prices',
    excerpt:
      'Leaked weekly shop schedule: Game of Thrones returns 8 Dec 2026 (00:00 UTC Tuesday shop). Not officially confirmed. Original Ice and Fire launch prices (Mar 2026): Daenerys/Jon 1,800, Night King 1,500, full bundle 4,000. Same leak week: Elf 5 Dec, Fubuki & Pekora 6 Dec, Chill Vibez 7 Dec.',
    category: 'shop',
    status: 'active',
    date: '2026-12-03',
    readTime: 5,
    featured: true,
    tags: [
      'game of thrones fortnite',
      'game of thrones fortnite return',
      'daenerys fortnite',
      'jon snow fortnite',
      'night king fortnite',
      'ice and fire fortnite bundle',
      'claim the throne fortnite',
      'game of thrones fortnite shop december',
      'fortnite item shop december 8',
    ],
    content: `
## What the leaked shop schedule says

A **leaked weekly Item Shop schedule** lists **Game of Thrones** returning on **8 December 2026**. That is the **Tuesday** shop — resets at **00:00 UTC** (midnight UK), so the “Dec 8” shop goes live at **00:00 UTC on 8 December**.

The return is **not officially confirmed**. Exact returning items are also **not confirmed** from the schedule alone — verify tiles on the [Item Shop tracker](/tools/item-shop) after reset. Full calendar: **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)**.

## Original Ice and Fire release

The first **Game of Thrones × Fortnite** collab arrived on **20 March 2026** in **Chapter 7 Season 2** as the **Ice and Fire** set, and stayed until **30 March 2026**.

### Launch prices (were)

These were the **launch** prices. Returns usually keep the same price, but that is **not guaranteed**:

| Item | Launch price |
| --- | --- |
| **Daenerys Targaryen** (with **Dragon’s Eggs** back bling, **Dragonglass Blade** pickaxe) | **1,800** |
| **Jon Snow** (with **House Stark Shield** back bling, **Longclaw** pickaxe) | **1,800** |
| **Night King** outfit | **1,500** |
| **Dragon’s Eggs** back bling | **300** |
| **Dragonglass Blade** pickaxe | **500** |
| **House Stark Shield** back bling | **300** |
| **Night King’s Falx** back bling (with **Night King’s Falx** pickaxe) | **800** |
| **Drogon** glider | **1,200** |
| **Mother of Dragons** emote | **400** |
| **Claim the Throne** emote (Game of Thrones theme by **Ramin Djawadi**) | **500** |
| **Ice and Fire Bundle** (all **12** items) | **4,000** (vs **7,200** separately) |

## Same leaked week (5–8 Dec)

| Shop day (00:00 UTC) | What’s listed |
| --- | --- |
| **5 Dec** | **[Elf on the Shelf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** — sold as **Sidekicks** |
| **6 Dec** | **[Hololive — Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** |
| **7 Dec** | **Chill Vibez Pack** after ~**1,000** days |
| **8 Dec** | **Game of Thrones** return |

**Chill Vibez Pack** was a **Chapter 5 Season 1** starter pack with **Reverie**, **Dreamzy Handbag**, **Reverie’s Dreamstaff**, **Rave Wrap**, and **600** V-Bucks; last sold until **19 March 2024**. Return price: **not announced**.

## Confirmed vs not

**Leaked:** Game of Thrones slot on **8 December 2026** (00:00 UTC).

**Historical:** Ice and Fire launched **20 March 2026**, left **30 March 2026**, at the prices above.

**Not confirmed:** Exact returning SKUs, whether the full 12-item set returns together, return prices, or leave date.

## Claim the Throne

**Claim the Throne** plays the **Game of Thrones** theme by **Ramin Djawadi**. It was part of the original **12**-item set and the **4,000** V-Buck bundle. Whether it returns on **8 Dec** stays **unconfirmed** until tiles appear.

## Quick FAQ

**When is Game of Thrones back in the Fortnite shop?**
A **leaked** schedule puts it on **8 December 2026** (**00:00 UTC**). **Not** officially confirmed.

**How much is Daenerys?**
At launch: **1,800** V-Bucks (with Dragon’s Eggs and Dragonglass Blade). Return price usually matches but is **not guaranteed**.

**Is there a bundle?**
Original **Ice and Fire Bundle**: **4,000** V-Bucks for **12** items. Whether it returns on **8 Dec** is **unconfirmed**.

**Is the Claim the Throne emote coming back?**
It was in the original set. The leak does not name tiles — likely **if** the full set returns, not locked.

**Filed:** 3 December 2026. Status: **Unconfirmed** (leaked shop date; verify after reset).
`,
  },
  {
    slug: 'fortnite-linux-proton-steam-deck',
    title:
      'Fortnite on Linux Is Out (Beta via Proton) — But Not on Steam Deck: What Epic Said',
    excerpt:
      'Official (2 Dec 2026): Fortnite installs on Linux in beta via the Epic Games Launcher + Proton with EAC Linux v2. Secure Boot required; Bazzite, CachyOS, Fedora, Omarchy, Ubuntu tested. Steam Deck / Steam Machine not supported — Epic: “The ball is in Valve’s court.” No tournaments yet.',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-12-02',
    confirmedDate: '2026-12-02',
    readTime: 5,
    featured: true,
    tags: [
      'fortnite on linux',
      'fortnite linux proton',
      'fortnite steam deck',
      'fortnite eac linux v2',
      'fortnite linux beta',
      'easy anti-cheat linux fortnite',
      'fortnite bazzite fedora ubuntu',
      'can you play fortnite on steam deck',
      'fortnite linux secure boot',
    ],
    content: `
## What Epic announced

On **2 December 2026**, Epic Online Services published **EAC Linux v2 Brings Fortnite to Linux in Beta**. Fortnite can now be **installed and launched on Linux in beta** through the **Epic Games Launcher** (running via **Proton**) on distributions that meet Epic’s security requirements.

This is an **official** beta path — not a community port. Epic’s post is the source of truth for what works today and what does not.

## How it works

Players install Fortnite through the **Epic Games Launcher** on a supported Linux setup. The launcher itself runs via **Proton**. Anti-cheat is **Easy Anti-Cheat Linux v2**.

Epic is clear that **EAC Linux v2 does not install or load a kernel module**. It uses security features already built into the **mainline Linux kernel**, plus Epic’s own **eBPF** logic and an anti-cheat **service that runs only while Fortnite is running**.

## Security requirements (Epic / reports)

Epic says your distribution must meet its security requirements, including **Secure Boot enabled with a key Epic recognises**, and that you must configure the system per Epic’s **player guide**.

Requirements listed by Epic and by reports covering the same launch also include **TPM 2.0 / measured boot**, a **signed kernel and modules**, **IOMMU**, **kernel lockdown**, and **BPF LSM**. Treat that list as the bar Epic is enforcing for this beta — follow the official player guide for your distro rather than guessing.

## Distros tested so far

Epic says it has successfully tested Fortnite with EAC Linux v2 on **Bazzite**, **CachyOS**, **Fedora**, **Omarchy**, and **Ubuntu**.

Any distro that meets the requirements (Secure Boot with a recognised key, plus Epic’s configuration steps) should be compatible in principle. Distro maintainers who want to work with Epic can contact **linux-gaming@epicgames.com**.

## Steam Deck and Steam Machine are not supported

**Steam Deck** and **Steam Machine** are **not** supported. Epic’s FAQ states they do not currently support the **Secure Boot** features EAC v2 relies on.

Epic says Fortnite will support Steam’s devices **if Valve supports Secure Boot in their BIOS settings and signs SteamOS**, or helps deliver an **alternate Linux anti-cheat solution**. Epic’s short line: **“The ball is in Valve’s court.”**

So: Linux desktop / laptop installs that clear Epic’s security bar — yes (beta). Deck / Steam Machine — **not yet**.

## Tournaments

**Tournaments are not supported on Linux yet.** Epic says tournaments have special integrity requirements that this beta path does not meet.

## What’s next for other games

After battle-testing EAC Linux v2 with Fortnite, Epic plans to **open it to other developers**. That is a future step — Fortnite is the first public EAC Linux v2 title called out in this post.

## Price and install path

Fortnite itself remains free-to-play. There is **no** separate “Linux edition” price announced. You need a working Epic Games account, the Epic Games Launcher on a qualifying Linux setup, and a system that passes the security checks in Epic’s guide.

## Quick FAQ

**Can I play Fortnite on Steam Deck?**
**Not with this beta.** Steam Deck and Steam Machine lack the Secure Boot features EAC v2 needs. Epic says support depends on Valve enabling Secure Boot / signing SteamOS or helping with an alternate anti-cheat path.

**Does Easy Anti-Cheat install a kernel driver on Linux?**
**No.** EAC Linux v2 does not install or load a kernel module. It uses mainline kernel security features, Epic’s eBPF logic, and a service that runs only while Fortnite is running.

**Which Linux distros work?**
Epic has tested **Bazzite**, **CachyOS**, **Fedora**, **Omarchy**, and **Ubuntu**. Other distros that meet Epic’s Secure Boot / configuration requirements should be compatible — check the player guide.

**Can I play tournaments on Linux?**
**Not yet.** Tournament integrity requirements are not supported on this Linux beta path.

## Source

- Epic Online Services: [EAC Linux v2 Brings Fortnite to Linux in Beta](https://onlineservices.epicgames.com/news/eac-linux-v2-brings-fortnite-to-linux-in-beta)

**Filed:** 2 December 2026. **Confirmed:** 2 December 2026. Status: **Shipped** (Linux beta via Epic / Proton; Steam Deck **not** supported).
`,
  },
  {
    slug: 'elf-on-the-shelf-fortnite-scout-elf-sidekick',
    title:
      'Elf on the Shelf x Fortnite (Dec 5): Scout Elf Sidekick, Pickaxe & Emote',
    excerpt:
      'Official: Scout Elf Sidekick on 5 Dec 2026 (variants, pickaxe, emote). Leaked shop schedule confirms it in the 5 Dec shop sold as Sidekicks. Price still not announced. Same day as Out of Time / Infinite Season 1.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-02',
    readTime: 4,
    featured: true,
    tags: [
      'elf on the shelf fortnite',
      'scout elf fortnite',
      'fortnite scout elf sidekick',
      'elf on the shelf fortnite collab',
      'fortnite sidekick december 2026',
      'elf on the shelf fortnite release date',
      'fortnite christmas sidekick',
      'lumistella fortnite',
    ],
    content: `
## Update — 3 December: leaked shop slot

A **leaked weekly Item Shop schedule** confirms **Elf on the Shelf** in the **5 December 2026** shop, sold under **Sidekicks**. That lines up with Lumistella’s official Sidekick framing. Price and exact bundle SKU remain **not announced**. Same leak week also lists Hololive on **6 Dec** and **[Game of Thrones](/leaks/game-of-thrones-fortnite-skins-return)** on **8 Dec** — see **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)**.

## What was announced

On **2 December 2026**, **The Lumistella Company** (owner of **The Elf on the Shelf**) announced it is working with **Epic Games** to bring the **Scout Elf** into Fortnite. Coverage from **License Global** and Lumistella’s own Santaverse **“25 days”** blog confirm the crossover is **official**.

The **Scout Elf** joins Fortnite as a new **Sidekick** on **5 December 2026**, with **“Elf-approved” variants** players can choose from, plus a **pickaxe** and an **emote**. In-game framing: the Scout Elf **visits from the North Pole** to tag along as a sidekick.

Earlier file finds had already spotted a **Scout Elf Sidekick** — those leaks line up with the official date.

## Release date

**5 December 2026** — the same packed day as the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** Chapter 7 finale and the launch of **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)**. Winterfest itself is still a separate leak window (**17 December** onward on the **[Winterfest 2026 dates](/leaks/fortnite-winterfest-2026-dates)** page).

## What’s included

Confirmed from Lumistella / Epic’s collab framing:

- **Scout Elf Sidekick** — companion cosmetic, not a wearable outfit
- **Elf-approved variants** you can choose from
- A **pickaxe**
- An **emote**

Exact style names, bundle composition, and shop tile layout are **not announced**.

## Price

**Not announced.** There is no public V-Buck price or confirmed Item Shop bundle SKU yet. Wait for live tiles on the [Item Shop tracker](/tools/item-shop) rather than assuming a bundle total.

## What is a Sidekick in Fortnite?

On this site’s earlier Sidekick write-ups (for example **[Puss in Boots](/leaks/puss-in-boots-fortnite-collab-leak)**), a **Sidekick** is a **companion cosmetic that follows your character**. It is **not** an outfit and does **not** replace your skin. Licensed critters and small characters often land in the Sidekick slot while a humanoid lead (when there is one) takes the outfit row. Scout Elf fits that pattern: the elf tags along; it is not a playable skin.

## How the deal came together

Lumistella co-CEO **Christa Pitts** said **Fortnite approached them** to join its seasonal activation — Fortnite reached out to Elf on the Shelf, not the other way around. The Elf on the Shelf blog also notes Fortnite is **recommended for ages 13+**.

## Same-day context (5 December)

5 December is already stacked:

| Beat | Page |
| --- | --- |
| Out of Time live event / Captain X reveal | [Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal) |
| Fortnite Infinite: Season 1 launch | [Infinite Season 1](/leaks/fortnite-infinite-season-1) |
| Scout Elf Sidekick + pickaxe + emote | This page |
| Winterfest (leaked later) | [Winterfest 2026 dates](/leaks/fortnite-winterfest-2026-dates) — leaked **17 Dec** start |

Treat Scout Elf as a **seasonal collab drop on finale / Infinite day**, not as the start of Winterfest itself.

## Confirmed vs not

**Confirmed (Lumistella / Epic collab announce):** Scout Elf Sidekick on **5 Dec 2026**; Elf-approved variants; pickaxe; emote; North Pole visit framing; ages **13+** recommendation on the Elf blog.

**Not announced:** V-Buck price, exact bundle SKU, individual style names, leave date, or whether Access / free paths apply.

## Quick FAQ

**When does the Elf on the Shelf Fortnite collab release?**
**5 December 2026**, as a **Scout Elf Sidekick** with variants, a pickaxe, and an emote.

**Is Scout Elf a skin?**
**No** — it is a **Sidekick** (companion that follows you), not a wearable outfit.

**How much does it cost?**
**Not announced.** Wait for Item Shop tiles.

**Is this part of Winterfest?**
It lands on **5 Dec**, the same day as Out of Time / Infinite. Winterfest is separately leaked for **[17 December](/leaks/fortnite-winterfest-2026-dates)**. Do not conflate the two until Epic ties them together.

**Filed:** 2 December 2026. **Updated:** 3 December 2026. Status: **Watching**.
`,
  },
  {
    slug: 'hololive-fubuki-pekora-fortnite-collab',
    title:
      'Hololive x Fortnite (Dec 6): Shirakami Fubuki & Usada Pekora Skins — What We Know',
    excerpt:
      'Leaked 6 Dec 2026 shop: Shirakami Fubuki & Usada Pekora bundle with 2 back blings, 2 pickaxes, an emote, a wrap, kicks and 2 mics, plus a separate 4-track Jam Tracks bundle. Silhouette teasers from 2 Dec still stand. Prices not announced.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-02',
    readTime: 4,
    featured: true,
    tags: [
      'hololive fortnite',
      'shirakami fubuki fortnite',
      'usada pekora fortnite',
      'fubuki pekora fortnite collab',
      'hololive fortnite 2026',
      'fortnite vtuber collab',
      'say fanfare fortnite',
      'fortnite hololive fubuki pekora',
    ],
    content: `
## Update — 5 December: leaked bundle contents

Alongside the **6 December 2026** shop date, leaked set notes now list:

- **Outfit bundle** — **Shirakami Fubuki** and **Usada Pekora** with **2** back blings, **2** pickaxes, **1** emote, **1** wrap, **kicks**, and **2** mics
- **Separate Jam Tracks bundle** — **4** tracks

**V-Buck prices** and exact track titles are still **not announced**. Treat composition as a **leak** until the Sunday shop tiles appear (**00:00 UTC**). Calendar context: **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)**.

## Update — 3 December: leaked shop date

A **leaked weekly Item Shop schedule** puts **Shirakami Fubuki** and **Usada Pekora** in the Item Shop on **6 December 2026** — the **Sunday** shop that goes live at **00:00 UTC**. Prices are still **not announced**. Treat the date as a **leak** until tiles appear; see **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)** and the same-week **[Game of Thrones return](/leaks/game-of-thrones-fortnite-skins-return)** (**8 Dec**).

## What was teased

On **2 December 2026**, Hololive VTubers **Shirakami Fubuki** and **Usada Pekora** both posted matching **#Fortnite** **#PR** teasers. The posts show **two silhouettes** with a Fortnite logo featuring **rabbit ears** and a **fox tail**, and tell fans to **stay tuned**.

That was a **tease**, not a shop launch. Skins, bundles, and prices remain **not announced** — only a **leaked** **6 December** shop slot has been added since.

## Who are Fubuki and Pekora?

**Shirakami Fubuki** is the white-haired fox VTuber who debuted in **2018** as part of Hololive’s **first generation**.

**Usada Pekora** is the rabbit-eared VTuber who debuted in **2019** in Hololive’s **third generation**. She was the **third-most-watched VTuber of 2025** with **47.5 million hours watched** (per Dexerto).

Together, the silhouettes + logo flourishes (fox tail / rabbit ears) line up cleanly with those two characters — still treat any specific outfit styles as **unannounced** until Epic or Hololive show them.

## Fortnite’s 2026 VTuber track record

If Fubuki and Pekora ship, they would be the **4th and 5th** VTubers in Fortnite’s 2026 wave:

| Order | Talent | Rough 2026 window | Notes |
| --- | --- | --- | --- |
| 1 | **Kizuna AI** | January | Earlier Icon-style VTuber drop |
| 2 | **Hoshimachi Suisei** (Hololive) | March | Icon Series skin; Jam Tracks **“BIBBIDIBA”** and **“Stellar Stellar”** |
| 3 | **Ironmouse** | September | Returned in the **[1 Dec shop](/leaks/upcoming-item-shop-leaks)** |
| 4–5 | **Fubuki & Pekora** (teased) | **Leaked 6 Dec 2026** shop | Matching 2 Dec teasers; prices **not announced** |

Suisei’s Hololive crossover is the closest precedent for another Hololive drop: Icon Series packaging plus Festival / Jam Track extras. Nothing in the Fubuki / Pekora teasers confirms the same bundle shape.

## Unconfirmed Festival mix report

A day before the teasers, a dataminer posted what was said to be a **Fortnite Festival mix** of Fubuki’s song **“Say! Fanfare!”**. Whether that mix is still in development is **unclear** — treat it as **unconfirmed** until Epic or Hololive show Festival tiles.

## Release date, skins, and price

| Detail | Status |
| --- | --- |
| Teaser date | **2 December 2026** (official Hololive / talent posts) |
| Shop day (leaked) | **6 December 2026** (Sunday shop, live **00:00 UTC**) — **not** officially confirmed |
| Outfit names / styles | **Not announced** (two outfits reported) |
| Bundle composition | **Leaked:** 2 back blings, 2 pickaxes, emote, wrap, kicks, 2 mics + separate 4 Jam Tracks |
| V-Buck prices | **Not announced** |
| Festival / Jam Tracks | **4-track** Jam bundle **leaked**; Festival mix of “Say! Fanfare!” still **unconfirmed** |

Do not buy V-Bucks solely on silhouette art. Watch Hololive channels and the [Item Shop tracker](/tools/item-shop) for a real drop window.

## What to watch next

- Live shop calendar: **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)** (Ironmouse’s return is already logged there)
- Other seasonal cosmetics landing soon: **[Elf on the Shelf Scout Elf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** on **5 Dec**; Winterfest leaked for **[17 Dec](/leaks/fortnite-winterfest-2026-dates)**

## Quick FAQ

**Is Hololive coming to Fortnite again?**
**Teased.** Fubuki and Pekora posted matching Fortnite PR silhouettes on **2 Dec 2026**. No shop day yet.

**Which Hololive talents are in the teaser?**
**Shirakami Fubuki** and **Usada Pekora**, based on the fox-tail / rabbit-ear logo flourishes and the accounts that posted.

**When do the skins release?**
A **leaked** shop schedule says **6 December 2026** (**00:00 UTC**). **Not** officially confirmed.

**How much will they cost?**
**Not announced.** Prior VTuber rows (for example Ironmouse’s return) have been paid Item Shop sets — that does not lock a price here.

**Filed:** 2 December 2026. **Updated:** 5 December 2026. Status: **Watching**.
`,
  },
  {
    slug: 'santa-peter-griffin-fortnite-skin-family-guy',
    title: 'Santa Peter Griffin Fortnite Skin: Family Guy Christmas Outfit Teased',
    excerpt:
      'Family Guy and Fortnite teased a Santa-themed Family Guy outfit on Instagram (~1–2 Dec 2026). Widely expected to be Santa Peter Griffin and a first Winterfest 2026 skin. Release date and price not announced; Winterfest leaked for 17 Dec.',
    category: 'cosmetics',
    status: 'active',
    date: '2026-12-02',
    readTime: 4,
    featured: true,
    tags: [
      'santa peter griffin fortnite',
      'peter griffin fortnite santa',
      'family guy fortnite christmas',
      'fortnite winterfest 2026 skin',
      'peter griffin fortnite skin',
      'family guy fortnite collab',
      'santa peter fortnite',
    ],
    content: `
## What was teased

Around **1–2 December 2026**, **Family Guy** and **Fortnite** teased a **Santa-themed Family Guy outfit** on Instagram. Community coverage and leakers are widely reading it as a **Santa Peter Griffin** skin — the first cosmetic many are tagging to **Winterfest 2026**.

That reading fits Peter’s existing Fortnite history, but Epic has **not** published an official skin name, shop tile, or Winterfest present list that locks “Santa Peter” in print. Treat the identity as a **strong expectation from the teaser**, and the Winterfest link as **leak / community timing**, not a confirmed Epic shop post.

## Release date

**Not announced.** Winterfest 2026 is leaked to start on **[17 December 2026](/leaks/fortnite-winterfest-2026-dates)** (through **7 January 2027**). If this outfit is a Winterfest skin, that window is the calendar most players are watching — still **unconfirmed** until tiles or an Epic holiday post land.

## Price

**Not announced.** No V-Buck price, bundle SKU, or Crew / free-claim path has been posted for this teaser.

## What’s included (as teased)

Public teaser framing so far:

- A **Santa-themed Family Guy outfit**
- Widely expected to be **Santa Peter Griffin**
- Called out by leakers as a likely **first Winterfest 2026 skin**

Styles, back bling, pickaxe, wrap, or emote companions are **not** listed in the facts we have — do not invent a full set from the Instagram tease alone.

## Peter Griffin in Fortnite (context)

Peter Griffin first arrived in Fortnite as a **Chapter 5 Season 1 Battle Pass outfit** in **December 2023**. That original drop was a Battle Pass reward, not a holiday Item Shop row. A Santa restyle — if that is what ships — would be a **new seasonal presentation** of an already-known collab character, timed to the winter calendar rather than a Battle Pass debut.

## How Winterfest skins have typically sold (general)

Past Winterfest seasons have mixed **free cabin / present cosmetics** with **paid Item Shop** holiday outfits. Which bucket a given skin lands in changes year to year. For this teaser:

- We do **not** know if Santa Peter (if that is the final name) is a **Winterfest present**, a **shop purchase**, or something else
- We do **not** know whether it needs Winterfest to be active to appear
- Leaked Winterfest present counts on the **[dates page](/leaks/fortnite-winterfest-2026-dates)** do **not** name Family Guy or Peter

Until Epic posts tiles or a Winterfest blog, assume **nothing about price or unlock path**.

## Confirmed vs expected

| Claim | Status |
| --- | --- |
| Family Guy × Fortnite Santa-themed outfit tease (Instagram, ~1–2 Dec) | **Teased** |
| Identity = Santa Peter Griffin | **Widely expected** / leaker call — not an Epic skin-name post |
| First Winterfest 2026 skin | **Leaker / community expectation** |
| Winterfest starts **17 Dec 2026** | **Leaked** — [Winterfest dates](/leaks/fortnite-winterfest-2026-dates) |
| Shop price / date / full set | **Not announced** |

## What to watch next

- **[Winterfest 2026 dates](/leaks/fortnite-winterfest-2026-dates)** for the leaked **17 Dec** window
- **[Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)** for any holiday shop tiles
- Other December cosmetics already dated: **[Elf on the Shelf Scout Elf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** on **5 Dec**

## Quick FAQ

**Is there a Santa Peter Griffin Fortnite skin?**
Family Guy and Fortnite teased a **Santa-themed Family Guy outfit** around **1–2 Dec 2026**. It is **widely expected** to be Santa Peter; Epic has not posted a final skin name or shop tile in the materials covered here.

**When does it release?**
**Not announced.** Watch the leaked **[Winterfest](/leaks/fortnite-winterfest-2026-dates)** start on **17 December** as the likely holiday window — still unconfirmed for this outfit.

**How much will it cost?**
**Not announced.**

**Was Peter Griffin already in Fortnite?**
**Yes** — he first arrived as a **Chapter 5 Season 1 Battle Pass** outfit in **December 2023**.

**Filed:** 2 December 2026. Status: **Unconfirmed** (teased; Winterfest timing expected, not locked).
`,
  },
  {
    slug: 'avengers-doomsday-lego-fortnite-odyssey-doctor-doom',
    title:
      'Avengers: Doomsday x Fortnite: Doctor Doom LEGO Odyssey, Thor Mythics & Doomstadt',
    excerpt:
      'Official LEGO trailer (4 Dec): Doctor Doom invades LEGO Fortnite Odyssey on 5 Dec; Doomstadt’s shield drops 18 Dec — Magictech Jammer, fight Doom (“Or is it?”). Doctor Doom skin teased. Avengers: Doomsday promo (Hemsworth & Simu Liu) + gameplay trailer. Leaked MCU Thor + Stormbreaker/hammer Mythics. Web-Shooters teased for LEGO (Spider-Man link = speculation).',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-12-02',
    confirmedDate: '2026-12-04',
    readTime: 6,
    featured: true,
    tags: [
      'fortnite avengers doomsday',
      'lego fortnite doctor doom',
      'lego odyssey doomed',
      'lego fortnite odyssey doomsday',
      'fortnite doctor doom lego',
      'lego fortnite thor cyclops loki',
      'avengers doomsday fortnite',
      'lego odyssey doctor doom',
      'fortnite lego pass soaring skies',
      'fortnite absolute doom',
      'fortnite gambit playing cards',
      'avengers doomsday fortnite thor cyclops',
    ],
    content: `
## Update — 4 December: official LEGO trailer + Avengers promo

Epic’s official **LEGO Fortnite** trailer (**4 December 2026**) locks the Odyssey beat:

- On **5 December**, **Doctor Doom** invades **LEGO Fortnite Odyssey** and his machines start remaking your world in his image
- On **18 December**, **Doomstadt’s shield** comes down — build a **Magictech Jammer** to break through, fight inside, and face **Doctor Doom** himself (with an **“Or is it?”** twist tease)
- A **Doctor Doom** skin was **teased** alongside (name / price / BR path **not announced**)

Also official around the same window: an **Avengers: Doomsday × Fortnite** promo starring **Chris Hemsworth** and **Simu Liu**, plus an official **gameplay trailer**.

**Leaked for Infinite:** first look at an **MCU Thor** outfit in the Infinite lobby, and **Stormbreaker** plus Thor’s **hammer** leaked as **Mythics** for **[Fortnite Infinite](/leaks/fortnite-infinite-season-1)**. **Cyclops** and **Thor** skins were already known from earlier art / teasers. Prices **not announced**.

**LEGO Web-Shooters:** LEGO teased **Web-Shooters** coming to LEGO Fortnite for the collab. Fans link that to **Spider-Man** rumours — that link is **speculation**; nothing Spider-Man-named has been announced. Do **not** treat actor casting chatter as confirmed.

Epic’s community post covers the Odyssey invasion / Doomstadt timeline in more detail: [Doctor Doom wants your world](https://communities.epicgames.com/thread/doctor-doom-wants-your-world-defend-lego-fortnite-odyssey/u2JA).

## Update — 3 December: Cyclops Mythic tease

Cyclops is now **officially teased** as a **Mythic** item for **[Fortnite Infinite](/leaks/fortnite-infinite-season-1)** with the line **“Seeing Red - Careful where you look.”** Exact Mythic **mechanics are not revealed**. Treat this as an Infinite-season Marvel tease, separate from the LEGO Odyssey key-art Cyclops until Epic posts kit details.

## Update — 2 December: BR / Infinite Marvel track

**Avengers: Doomsday × Fortnite** coverage so far spans more than LEGO:

- A **new Doctor Doom** skin path (LEGO Odyssey key art / Doomsday design; BR locker still **unconfirmed** — see below)
- **New Thor** and **Cyclops** skins **leaked / teased** alongside the DOOMED art
- Epic teased **Gambit’s Playing Cards** item for **[Fortnite Infinite](/leaks/fortnite-infinite-season-1)** — a **Gambit outfit** on top of that is **unconfirmed**
- **Doctor Doom & Avengers** presence in **LEGO Fortnite** via **LEGO Odyssey: DOOMED** (this page’s original 30 Nov news drop)

Keep LEGO and Battle Royale tracks separate until Epic posts BR tiles or pass rows.

## What was announced

On the evening of **30 November 2026** (US time), Epic’s in-game news feed revealed a new LEGO Fortnite update titled **LEGO Odyssey: DOOMED**. Epic’s description says Doctor Doom has set his sights on the world of LEGO Odyssey, and that starting **5 December** players can gear up with new tools, vehicles, allies and quests to defend their world.

The reveal sits alongside Epic’s wider Marvel / *Avengers: Doomsday* teasers around **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)**. The film arrives in cinemas on **18 December 2026**. Treat DOOMED as a confirmed news-feed drop — not a Battle Royale shop announcement.

## Release date

**LEGO Odyssey: DOOMED** launches on **Friday 5 December 2026** — the same day as the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** Chapter 7 finale and the start of **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)**. Plan around that stack if you want both the live event and the LEGO drop on day one.

## What’s included (as shown / teased)

Key art shows a **hooded Doctor Doom** over a green-lit fortress — reported as his **Latveria fortress / Doom’s island** — with **Doombots / henchmen**, a giant **Doombot mech / golem**, and **Thor**, **Cyclops** and **Loki** fighting his forces, plus a **LEGO Brite Bomber**. Cyclops is also reported with a **Cyclops-themed LEGO vehicle**.

On **1 December**, Epic released a short **Doctor Doom’s arrival** LEGO teaser. Full quest lists, vehicle names and reward tracks are **not** spelled out yet — stick to the art and description until Epic adds more.

The LEGO minifigure looks do **not** match existing Fortnite outfits: **Thor** has **short hair**; **Cyclops** has a **standalone red visor** (no cowl) in a blue/yellow comic suit; **Loki** wears his **horned Asgardian** look; **Doctor Doom** matches his ***Avengers: Doomsday*** design. That points to **new cosmetics**, but Epic has **not** confirmed a **LEGO Pass**, **Item Shop** or **event** path — nor whether any of them will work in **Battle Royale**.

## Will the skins come to Battle Royale?

**Unconfirmed.** New LEGO looks often stay on the LEGO side first. Nothing in Epic’s DOOMED news post locks BR locker access for Doom, Thor, Cyclops or Loki. Until Epic posts a BR shop tile, pass row or locker note, treat BR availability as **unknown**.

## Past Doctor Doom in Fortnite

Doctor Doom was already central to Fortnite in **Chapter 5 Season 4 — Absolute Doom (2024)**. DOOMED is a **new LEGO Odyssey** beat for the character, timed with *Avengers: Doomsday* — not a re-run of Absolute Doom’s Battle Royale season.

## Soaring Skies LEGO Pass timing

The current LEGO Pass, **Soaring Skies**, started in **April 2026**, was meant to end in **September**, was extended several times, and now ends on **5 December**. It is a **Fortnite Crew** perk. DOOMED landing on the same day the pass ends is notable — whether DOOMED *is* the next LEGO Pass remains **unconfirmed**.

## Quick FAQ

**When does LEGO Odyssey: DOOMED release?**
**5 December 2026**, the same day as Out of Time and Fortnite Infinite Season 1.

**Is this an Avengers: Doomsday collab?**
The update is titled **LEGO Odyssey: DOOMED**, centres on Doctor Doom, and key art shows Thor, Cyclops and Loki. *Avengers: Doomsday* hits cinemas on **18 December 2026**. Exact BR / shop packaging is still open.

**Will Doctor Doom / Thor / Cyclops / Loki be in Battle Royale?**
**Not confirmed.** The minifig designs look new versus existing Fortnite outfits, but Epic has not said they unlock in BR.

**Is DOOMED the next LEGO Pass?**
**Unknown.** Soaring Skies ends **5 December** (Crew perk); DOOMED launches the same day. Treat any “next pass” claim as **unconfirmed**.

**When does Doomstadt’s shield drop?**
**18 December 2026** (official LEGO trailer / community post). Build a **Magictech Jammer**, fight inside, face Doctor Doom — with an **“Or is it?”** tease.

**Is there a Doctor Doom / Thor skin?**
A **Doctor Doom** skin was **teased**. **Cyclops** and **Thor** looks were already in the art / Infinite teasers; MCU **Thor** plus **Stormbreaker** / hammer Mythics are **leaked** for Infinite. Prices **not announced**.

**Filed:** 1 December 2026. **Updated:** 4 December 2026. Status: **Watching**.
`,
  },
  {
    slug: 'fortnite-infinite-season-1',
    title:
      'Fortnite Infinite Season 1 Dec 5: Runs, Stormbreaker, Trailer & Skins',
    excerpt:
      'Official: win a BR match to start a Run — drop mid-match with your winning loadout and hunt powerful gear on a new map; become an Infinite; wield Stormbreaker. Season 1 trailer via Xbox on 5 Dec; Warning Shot loading screen; ~90 days to 4 Mar 2027. Shakira, Thor and Cyclops among season skins. Portal teaser moved to 5 Dec 8 PM UTC.',
    category: 'chapter',
    status: 'watching',
    date: '2026-11-30',
    confirmedDate: '2026-11-30',
    readTime: 9,
    featured: true,
    tags: [
      'fortnite infinite',
      'fortnite infinite season 1',
      'fortnite infinite release date',
      'fortnite infinite map',
      'fortnite chapter 8',
      'fortnite infinite skins',
      'fortnite marvel infinite',
      'fortnite infinite teasers',
      'fortnite infinite codes',
      'fortnite infinite season 1 date',
      'loop island fortnite',
      'fortnite out of time infinite',
      'fortnite infinite first person',
      'barrier bay fortnite',
      '1st-p3r-50n fortnite',
      'fortnite locker carryover infinite',
      'fortnite hope pickaxe free',
      'warden ambush fortnite',
      '4c3-0f5-p4d fortnite',
      'octo-arms fortnite',
      'cyclops mythic fortnite',
      '0pt-cbl-457 fortnite',
      'uefn custom outfits infinite',
      '1st-5tr-1k3 fortnite',
      'continue run fortnite',
      'infinite rarity fortnite',
      'thor stormbreaker fortnite',
      'shakira fortnite infinite',
      'warning shot fortnite',
      'fortnite infinite run',
      'run and gun fortnite',
    ],
    content: `
## Update — 5 December 2026: official season description + trailer

Epic’s Infinite launch framing (trailer / season description circulating **5 December 2026**):

> Victory is only the beginning. Explore a new world, become an Infinite, and bring the thunder with **Stormbreaker**. Win a Battle Royale match and start a **Run**: drop into the middle of a live match with your winning loadout and unlock the most powerful gear in the game for anyone to find on an all-new map.

Key beats from that official description and the same-day trailer wave:

- **Runs** — a Victory Royale lets you continue into another live match with the loadout you just won
- **Become an Infinite** — new progression / identity language tied to continuing Runs (exact UI labels confirm in-client)
- **Stormbreaker** — named in the Infinite trailer caption as a thunder / axe fantasy weapon on the new map
- **Season 1 launch trailer** appeared early via **Xbox** channels on **5 December**, then in wider Infinite coverage the same day
- HD **key art** plus a new loading screen **“Warning Shot”** — *“Mess with the Sprites, you answer to her”* — with portal code **1NF-1N1-T3!**
- **Infinite** and **Winterfest**-styled lobby looks shown in the launch wave
- A **“Run and Gun”** teaser — *“Why walk when you can sprint?”* — pointing at sprint-fire style gunplay
- Season 1 length: about **90 days**, targeting **4 March 2027** (same scheduling ballpark as the older Season 2 leak)
- A portal teaser originally associated with **27 December** was **rescheduled to 5 December at 8:00 PM UTC** (about **one hour after** Out of Time) as a **video** drop — treat timing as reported with the teaser wave
- Trailer / season skin highlights include **Shakira**, **Thor**, and **Cyclops** among others — Shakira write-up: **[Shakira Fortnite skin](/leaks/shakira-fortnite-skin)**; Marvel context: **[Avengers: Doomsday](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)**

Same-day creator tooling: **[Creative Design Mode](/leaks/fortnite-creative-design-mode-update)** and **[UEFN custom outfits](/leaks/uefn-custom-player-outfits-engagement-payouts)**. Pre-event concurrent surge: **[player count record](/leaks/fortnite-player-count-record-december-2026)**.

## Update — 3–4 December 2026

New official teasers across **3–4 December**:

- **“Cry me a river — Or something a little more useful”**
- **“Something’s fishy — And it’s not the fish”**
- **“The Big Guns — you haven’t seen anything yet”**
- Loading screen by artist **Afu Chan** with code **1ST-5TR-1K3** and the line **“Ride of the Wall Warden — Dangers lie beyond that Wall”**
- More **map teasers / close looks** at the Infinite map
- A new **skin & weapons** teaser
- **Battle Royale key art**
- **Leaked Battle Pass skins** glimpsed on the map art (treat as **leaked / unconfirmed** names until Epic posts a roster)
- A new **Infinite lobby**
- A new **“Continue Run”** feature shown in-game — how it works is **not explained**; do not invent mechanics
- **Sprites confirmed to stay** in Infinite
- A new **“Infinite”** item rarity tier with upgraded graphics

**Epic player notes:** Epic says the current season will top **100 million** players, and **November** was Fortnite’s **biggest month of the year**.

**Marvel / Thor (leaked):** first look at an **MCU Thor** skin in the Infinite lobby, plus **Stormbreaker** and Thor’s **hammer** leaked as **Mythics** for Infinite — see **[Avengers: Doomsday / LEGO Doom](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)**. Prices **not announced**.

**27 December portal teaser date:** files still list a teaser slot around **27 December** — possibly a **placeholder** or **Winterfest**-related; that reading is **speculation**. Context: **[Winterfest 2026 dates](/leaks/fortnite-winterfest-2026-dates)**.

## Update — 2–3 December 2026

New teasers across **2–3 December**:

- **Octo-Arms** item teaser — **“The Upper Hand - Make that two”** — shown climbing the map’s walls
- More **close looks** at the **Infinite map** (several new map teasers on **3 December**)
- A **Jonesy statue** spotted on the Infinite map
- Teaser with code **0PT-CBL-457** and the line **“NaNa Fight - Why does this place have a banana man in tactical gear?”** — suggests a tactical **Peely-style** banana character (**teased / speculation**, not a named Battle Pass row)
- Marvel **Cyclops Mythic** teaser — **“Seeing Red - Careful where you look”** — with an HD look (exact mechanics **not revealed**; also noted on the **[Avengers: Doomsday page](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)**)
- An **unreleased login screen** leaked in HD

**Same 5 December / v44.00 stack:** **Creative Design Mode** and **[UEFN custom player outfits + Engagement Payout changes](/leaks/uefn-custom-player-outfits-engagement-payouts)** arrive with Infinite launch day. Custom outfits are creator tooling, not BR shop skins.

## Update — 1–2 December 2026

**Locker carryover (official):** Epic confirmed that **your entire Locker** — **all outfits, emotes, and everything you already own** — **carries over** into **Fortnite Infinite** on **5 December**. Nothing you already unlocked is wiped for the Infinite launch.

**New teasers (1–2 December):**

- More **close / HD looks** at the Infinite map
- Tagline **“Light the way — The Wall has a few secrets”**
- Skins tease with code **4C3-0F5-P4D** and the line **“Warden Ambush — No wall can contain her”**
- A **wall-climbing** item / vehicle teaser
- An **event gameplay** teaser
- A **closer look at Brite Bomber**
- Marvel’s **Gambit (Playing Cards)** item teased for Infinite — see **[Avengers: Doomsday / LEGO page](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)** (a full Gambit skin is **unconfirmed**)
- **HD first-person mode** gameplay (context: **[first-person tease](/leaks/fortnite-first-person-mode-battle-royale-leak)**)

**Free Hope Pickaxe:** everyone who **logs in** receives a free **Hope Pickaxe** until **4 December 2026 at 11:59 PM ET** (**04:59 UK on 5 December**). That login window closes before Out of Time / Infinite day — claim it early.

## What Epic announced (30 November 2026)

On **30 November 2026**, Epic officially announced **Fortnite Infinite: Season 1** — the next era after Chapter 7. What players widely expected as **Chapter 8** is instead branded **Fortnite Infinite**. Epic’s social channels said numbered Chapters are ending. The new logo reads **Fortnite Infinite** with an infinity symbol beside **S1**, which points to seasons continuing without chapter numbers. How updates are numbered beyond Season 1 has not been explained yet.

**Fortnite Infinite: Season 1** launches on **Saturday 5 December 2026**, immediately after the Chapter 7 finale live event **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**. Official teaser taglines include **“The future has a beginning”**, **“Become an Infinite ♾ 12.5.26”**, and **“Battle Royale is evolving! Prepare for Infinite, coming December 5.”**

## When does Fortnite Infinite Season 1 start?

| Beat | Time |
| --- | --- |
| **Out of Time** doors / lobby | **5 Dec · 10:20 AM PT** / **1:20 PM ET** / **6:20 PM UK** |
| **Out of Time** event start | **5 Dec · 11:00 AM PT** / **2:00 PM ET** / **7:00 PM UK** |
| **Fortnite Infinite: Season 1** | **Saturday 5 December 2026**, right after Out of Time |

Out of Time is the Chapter 7 wrap show — and the **Drake concert** (**Captain X** is **Drake**, official). Full event detail: **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**. Identity write-up: **[Drake is Captain X](/leaks/fortnite-drake-captain-x)**.

Same day also stacks **[Fortnite Crew changes](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)** (including **N.E.K.O.** as the final Crew Pack outfit), **[Community Day](/leaks/fortnite-community-day-golden-umbrella)**, and **[LEGO Odyssey: DOOMED / Avengers: Doomsday](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)**.

## Daily teaser codes (30 Nov – 5 Dec)

Epic’s Infinite portal page unlocks a **new teaser code daily at 14:00 UK** (**6:00 AM PT**) from **30 November through 5 December**. Enter each code on the portal site when it goes live.

| Date | Code | What it unlocked (as of filing) |
| --- | --- | --- |
| **30 Nov** | **1NC0M1NG!** | **Brite Landing** loading screen (Brite Bomber + Peely) |
| **1 Dec** | **1ST-P3R-50N** | First-person loading-screen tease — dual SMGs, vehicle-window reflection, tagline **“POV: Walls were made to be broken”** (also shows a new Peely variant and a new Brite Bomber). Full write-up: **[First-person Infinite tease](/leaks/fortnite-first-person-mode-battle-royale-leak)** |

More daily codes are expected through **5 December** — check the portal at **14:00 UK** each day.

## Official Infinite teasers (30 Nov – 1 Dec)

Multiple official **Infinite Season 1** teaser videos and closer looks at the map posted across **30 November–1 December**. The map appears **bordered by a huge wall** on one side. A POI named **Barrier Bay** has been **teased / reported** (treat the label as reported until it is confirmed in-game). On **1 December**, a **walls-and-beam** teaser and a map teaser showing a player **shooting interactive bells** also appeared.

## First teaser video

The first teaser video on Epic’s new Fortnite Infinite / Portals teaser website shows an object streaking through space and crash-landing on a new island. Some coverage speculates that object is the Zero Point / sliver from the Treasure Hunters story — that reading is **unconfirmed**.

## Official map key art

Epic posted map key art with the line **“Something big is on the horizon…”**, followed by a clean map image. Visible features include:

- Turquoise coastline and sea / water, with rivers running through forests
- A red-tree biome, beaches, and snowy mountains
- A huge wall stretching between the mountains; the northern side beyond the wall sits under cloud / mist and is walled off
- A thin pink beam in the distance
- A glowing infinity symbol hanging over the island

Some outlets report the island as **“Loop Island”** and the wall area as **“Barrier Bay”** — treat those as **reported labels**, not confirmed in-game POI names. Earlier leaks had already pointed at **water** returning as a major map feature, and an Epic staffer previously teased a **snow biome** for the next map — context: **[Chapter 8 / Infinite dates](/leaks/fortnite-chapter-8-season-2-release-date)**.

Fan theories — for example that the map might grow over time instead of a full reset, or that the wall hints at an Attack on Titan collab — are **speculation only**.

## Skins in the key art / loading screen

The key art and a new loading screen show a new **superhero-style Brite Bomber** (pink hair and llama emblem, black hood, blue-and-purple armour, glowing blade, superhero landing), an **evil / armoured Peely**, and two more **unrevealed** characters in the background. The Battle Pass lineup and unlock paths have **not** been revealed.

## Treasure Hunters Sprites → Strongbox Back Bling

Senior design director **Ted Timmins** confirmed that **all Treasure Hunters Sprites** can be equipped as **Strongbox Back Bling** in Infinite’s **launch-day** update.

## Marvel / Avengers: Doomsday

**Marvel** is credited in the Fortnite Infinite: Season 1 teasers, and at least one cinematic teaser clip is reported to feature Marvel. Separately, Epic’s in-game news revealed **[LEGO Odyssey: DOOMED](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)** — Doctor Doom, Thor, Cyclops and Loki in LEGO Fortnite from **5 December**, timed with *Avengers: Doomsday* (cinemas **18 December 2026**). Whether those LEGO looks (or other Marvel outfits) unlock in Battle Royale is **still unconfirmed**.

## Teaser campaign and codes (overview)

About **20 teasers** are scheduled across the **five days** before launch — **6 images** and **14 video clips**. Video clips unlock automatically on a timer on the teaser website (**no code required**), roughly **2–3 per day** from **30 November through 4 December**. Some teasers unlock with **codes** entered on the website — including the **daily 14:00 UK** portal codes above. The first code wave, **1NC0M1NG!** / **1NC-0M1-NG!**, unlocked a Brite Bomber and Peely loading screen.

## Real-world “anomaly” teasers

The teaser website posts **GPS coordinates** for IRL anomalies. The first puzzle listed three points:

| Coordinates | Reported location |
| --- | --- |
| **23°34′14.6″S 46°38′38.9″W** | São Paulo, Brazil |
| **51°30′19.2″N 0°05′09.2″W** | Central London, UK |
| **40°42′42.5″N 74°00′52.0″W** | Lower Manhattan, New York |

In London, an infinity-shaped **“Loop Bubble”** hologram / installation appeared, showing a teaser of the new island along with letters forming part of a code. More map teasers followed later on **30 November**.

## Season 2 under the new name

A previously leaked **Season 2** start of **4 March 2027** still appears on the older scheduling write-up — **[dates page](/leaks/fortnite-chapter-8-season-2-release-date)**. Whether that date still applies under **Fortnite Infinite** naming is **unknown**.

## What is confirmed vs not

**Confirmed / official teasers (30 Nov–4 Dec 2026):** brand is **Fortnite Infinite: Season 1**; numbered Chapters are ending; launch **5 December 2026** after Out of Time; **entire Locker carries over**; map key art + newer HD / wall teasers; **Cry me a river / Something’s fishy / The Big Guns**; **1ST-5TR-1K3** Wall Warden loading screen (Afu Chan); **Continue Run** shown (mechanics unexplained); **Sprites stay**; **Infinite** rarity tier; Marvel credited (Gambit Playing Cards + Cyclops Mythic tease); daily portal codes at **14:00 UK**; **1ST-P3R-50N** / HD first-person teasers; **4C3-0F5-P4D** Warden Ambush; Sprites → Strongbox Back Bling on launch day; free **Hope Pickaxe** through **4 Dec 11:59 PM ET**; Epic **100M+** season / November biggest-month notes; teaser cadence (~20 pieces; timed clips + some codes).

**Leaked / unconfirmed:** MCU **Thor** lobby look; **Stormbreaker** / hammer as Mythics; Battle Pass skins glimpsed on map art; meaning of a **27 Dec** portal teaser date in files.

**Not confirmed:** future numbering after Season 1; official POI names (including “Loop Island” / “Barrier Bay”); full Battle Pass roster; Continue Run rules; whether first-person is a BR camera toggle or a separate playlist; whether the leaked **4 Mar 2027** Season 2 date still holds.

## Quick FAQ

**Is there a Fortnite Chapter 8?**
Epic’s reveal brands the next era **Fortnite Infinite: Season 1**. Numbered Chapters are ending. The date players associated with Chapter 8 Season 1 — **5 December 2026** — is now the Infinite Season 1 launch day.

**When does Fortnite Infinite come out?**
**Saturday 5 December 2026**, immediately after the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** finale.

**What time does it start?**
Out of Time starts **11:00 AM PT / 2:00 PM ET / 7:00 PM UK** (doors **40 minutes** earlier). Infinite Season 1 follows that event the same day.

**Is Fortnite ending?**
**No.** Epic is ending **numbered Chapters** and launching **Fortnite Infinite**, with seasons continuing (**S1** on the logo).

**Is Marvel in Fortnite Infinite?**
Marvel is **credited** in the Season 1 teasers. LEGO Fortnite’s **[DOOMED / Avengers: Doomsday](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)** update also lands **5 December**. Specific BR Marvel locker rows are still **unconfirmed**.

**What skins are in Fortnite Infinite Season 1?**
Key art / loading art shows a new superhero-style **Brite Bomber**, an evil / armoured **Peely**, and more characters still being teased (including Wall Warden art via **1ST-5TR-1K3**). Leaked Battle Pass glimpses on map art and an MCU **Thor** lobby look are **unconfirmed**. The Battle Pass lineup is **not** fully out. **Sprites stay** in Infinite; Treasure Hunters Sprites also become **Strongbox Back Bling** on launch day (Ted Timmins).

**How do Fortnite Infinite codes and teasers work?**
Most video clips unlock on a **timer** on the teaser site (no code). Daily portal codes unlock at **14:00 UK** (**6:00 AM PT**) from **30 Nov–5 Dec**. **30 Nov:** **1NC0M1NG!** (Brite Landing). **1 Dec:** **1ST-P3R-50N** (first-person tease). The site also posts GPS coordinates for real-world anomaly teasers.

**Is first-person coming to Infinite?**
**Officially teased** via the **1ST-P3R-50N** portal code and a short Epic gameplay clip on **1 December** — still **not** shipped, and the BR toggle vs separate playlist question is open. Details: **[First-person page](/leaks/fortnite-first-person-mode-battle-royale-leak)**.

**Filed:** 30 November 2026. **Updated:** 5 December 2026. Status: **Watching**.
`,
  },
  {
    slug: 'fortnite-drake-captain-x',
    title:
      'Drake Is Captain X: Fortnite Drake Concert Dec 5 Time (2 PM ET / 7 PM UK) & Skins',
    excerpt:
      'Official: Drake is Captain X; Out of Time concert 5 Dec 2026 at 2:00 PM ET (7:00 PM UK). Reported shop drop the night of 5 Dec: 3 skins in 2 bundles (Bundle 1: 2 skins + 1 emote; Bundle 2: 1 skin + 1 emote), plus 3 back blings, 2 pickaxes and 2 Jam Tracks. Drake posted BTS concert footage. Prices not announced.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-30',
    confirmedDate: '2026-12-04',
    readTime: 8,
    featured: true,
    image: '/images/leaks/fortnite-drake-captain-x.webp',
    tags: [
      'drake fortnite',
      'drake captain x',
      'drake icon series skin',
      'who is captain x',
      'drake fortnite concert',
      'drake fortnite skin',
      'is drake captain x fortnite',
      'captain x fortnite identity',
      'fortnite out of time drake',
      'drake concert december 5',
      'drake toosie slide fortnite',
      'solid gold captain x',
      'hotline bling fortnite',
    ],
    content: `
## Update — 5 December: reported skin bundles + BTS footage

**Reported** Item Shop / locker drop for the night of **5 December 2026** (treat as **leak / report** until tiles are live):

| Piece | Reported contents |
| --- | --- |
| **Bundle 1** | **2** Drake skins + **1** emote |
| **Bundle 2** | **1** Drake skin + **1** emote |
| Also in the set | **3** back blings, **2** pickaxes, **2** Jam Tracks |
| Total outfits | **3** skins across the two bundles |

Outfit **names**, styles, Icon Series tagging, and **V-Buck prices** are still **not announced**. Drake also posted **behind-the-scenes** concert footage ahead of the Out of Time show — useful hype context, not a cosmetics patch note.

Live concert / playlist details remain on this page and **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**.

## Update — 4 December: official — Drake is Captain X

On **4 December 2026**, Fortnite **officially confirmed** that **Drake is Captain X**. Epic’s statement: Captain X arrived in the most recent season guiding players on an in-game adventure and appearing in real-world locations, sparking theories about who was behind the mask — and **“Drake is Captain X.”**

Fortnite also announced a **Drake × Fortnite concert** on **Saturday 5 December 2026 at 2:00 PM ET** (**7:00 PM UK / 19:00 UTC**). That show **is** the Chapter 7 finale **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** musical performance — same date and start time as Epic’s [Out of Time Chapter Finale](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5) post. The announcement landed alongside streamers **Lacy** and **Clix**. An official **Drake × Fortnite teaser trailer** is out. Drake’s Instagram announcement passed **2 million likes** and **33 million views** within hours.

| Beat | Detail |
| --- | --- |
| Identity | **Official** — Drake is Captain X |
| Concert / finale | **5 Dec · 2:00 PM ET** / **7:00 PM UK** (doors **1:20 PM ET** / **6:20 PM UK**) |
| How to join | Discover → **Out of Time** playlist (console, PC, mobile) |
| Drake skins / outfit names / prices | **Not announced** |

Out of Time still leads straight into **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** the same calendar day.

## Update — 2–3 December: Hotline Bling jacket tease (context)

On **2 December 2026**, Captain X appeared on streamer **Lacy’s** stream and gave **Lacy** (and **StableRonaldo**) the **red Moncler puffer jacket** Drake wore in the **“Hotline Bling”** music video. That read as a **Hotline Bling-style skin** tease at the time. Skin names, styles, and prices are still **not announced**. Fans also guess songs such as **Hotline Bling** for the set — that is **speculation only**.

## Lead-up teasers (billboards & sightings)

Before the official name drop, Captain X billboards and sightings stacked up as breadcrumbs:

- **Toronto** Out of Time board (**29/30 Nov**) with a chronograph face and **DEC 05 / 1:20PM EST** (Epic’s **doors-open** clock)
- More city boards tied to Drake timestamp-song titles: **Charlotte**, **Dallas**, **Calabasas**, **New York**
- A **London bus** placement fans linked to **“Nonstop”**
- Appearances around **Houston / Atlanta / Las Vegas**, **Lil Wayne**, **Kai Cenat**, and others

Those remain **real-world teaser history**. The identity question is now **settled**: Drake is Captain X.

## What’s officially known about the 5 Dec show

From Epic’s **[Out of Time Chapter Finale](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5)** post and the Drake confirmation:

- Playlist: **Chapter Finale — Out Of Time**, **Saturday 5 December 2026**
- **Doors 1:20 PM ET** (**6:20 PM UK**); event / concert **2:00 PM ET** (**7:00 PM UK**)
- One-time musical performance — the Chapter 7 wrap; Epic: **the end of Chapter 7 and the beginning of something new**
- **The Foundation** returns; story beats include the **Mega Chest** and **the Seven**
- Attendees get **one random unowned Gold Captain outfit** from this season plus the **Out of Time Loading Screen**. Listed pool: **Solid Gold Miku**, **Solid Gold Kasane Teto**, **Solid Gold A$AP Rocky**, **Solid Gold Lil Uzi Vert**, and **Solid Gold Captain X**

Final **[Treasure Hours](/leaks/pirate-shop-power-hours)** before doors: **11:20 AM–1:20 PM ET** (**4:20–6:20 PM UK**) — **20×** Gold Outfits, **10×** Pirate Shop Access, **10×** Gold Vehicles.

## Drake’s Fortnite history

- **2018:** Drake played Fortnite on stream with **Ninja**
- **May 2020:** **Toosie Slide** Icon Series emote — still the **only** official Drake Icon Series item in the locker today
- **2026:** Captain X season arc → **official** Drake identity + **5 Dec** concert

### Don’t get confused by name-alikes

- **Champion Drake** — FNCS / competitive-themed outfit. **Not** the musician.
- **Sgt. Drake** — a duck/bird outfit. **Not** the musician.

## What is still NOT confirmed

- Exact outfit **names**, styles, and **V-Buck prices** (even with the reported 3-skin / 2-bundle shape)
- Whether both bundles appear the same night or stagger
- **Setlist** — fan guesses (including **Hotline Bling**) are **speculation only**
- Fan / concept 3D “Drake Icon Series” renders — **not** datamines

## What to watch on 5 December

1. The **Out of Time** Drake concert / Captain X show at **2:00 PM ET**
2. **Free attendance reward** — one random unowned Gold Captain + Out of Time Loading Screen — details on the **[event page](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**
3. Same-day stack: **[Community Day](/leaks/fortnite-community-day-golden-umbrella)**, final **[Treasure Hours](/leaks/pirate-shop-power-hours)**, and **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)**

## Quick FAQ

**Is Drake Captain X?**
**Yes (official).** Fortnite confirmed on **4 December 2026** that **Drake is Captain X**.

**What time is the Drake Fortnite concert?**
**Saturday 5 December 2026 at 2:00 PM ET** (**7:00 PM UK / 19:00 UTC**). Doors **1:20 PM ET** (**6:20 PM UK**). Same show as **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**.

**Is there a Drake skin?**
**Reported:** **3** skins in **2** bundles the night of **5 Dec**, plus back blings, pickaxes, and Jam Tracks — **names and prices not announced**. The only long-standing Drake Icon Series item before this drop is the **Toosie Slide** emote.

**How do I watch?**
Open Fortnite → Discover → **Out of Time** playlist. Finish other By Epic matches before **1:20 PM ET**.

**Will I get Solid Gold Captain X for free?**
Attendees get **one random** unowned Gold Captain from Epic’s season pool (which includes Solid Gold Captain X among others). You do **not** pick which one.

## Sources

- Epic Games: [Out of Time Chapter Finale Event](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5)
- Fortnite / Epic confirmation that Drake is Captain X (**4 Dec 2026**)
- Cross-links: [Out of Time event](/leaks/fortnite-out-of-time-live-event-captain-x-reveal) · [Infinite Season 1](/leaks/fortnite-infinite-season-1) · [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)

**Filed:** 30 November 2026. **Confirmed:** 4 December 2026. **Updated:** 5 December 2026. Status: **Watching** (identity official; concert day; skin bundles **reported**, prices **not announced**).
`,
  },
  {
    slug: 'fortnite-out-of-time-live-event-captain-x-reveal',
    title:
      'Fortnite Out of Time Live Event Dec 5: Drake Concert Time, Free Gold Captain & Treasure Hours',
    excerpt:
      'Official: Out of Time = Drake concert on 5 Dec 2026 — doors 1:20 PM ET / show 2:00 PM ET (7:00 PM UK). Drake is Captain X. Final Treasure Hours 11:20 AM–1:20 PM ET: Gold 20×, Access 10×, Vehicles 10×. Free Hope Pickaxe through 4 Dec 11:59 PM ET. Official Spotify countdown playlist live.',
    category: 'season',
    status: 'watching',
    date: '2026-11-28',
    readTime: 10,
    featured: true,
    image: '/images/guides/treasure-hunters.jpg',
    tags: [
      'fortnite live event december 5',
      'fortnite out of time event',
      'who is captain x fortnite',
      'fortnite chapter 7 finale event time',
      'fortnite out of time time uk',
      'captain x reveal fortnite',
      'fortnite special treasure hour december 5',
      'fortnite finale 2 pm et',
      'fortnite chapter 8 live event',
      'fortnite free gold captain outfit',
      'out of time doors open',
      'the foundation fortnite event',
    ],
    content: `

## Update — 5 December: 16M+ concurrent + login issues + sneak peek

Public trackers showed **more than 16 million** concurrent players online about **two hours before** Out of Time, after ~**10 million** during the final Treasure Hours window. Epic acknowledged **login and matchmaking** trouble during the surge and worked a fix (status incident mid-day). Full write-up: **[Fortnite player count record](/leaks/fortnite-player-count-record-december-2026)**.

A **new sneak peek** of the event also circulated the same day ahead of doors. Final Treasure Hours multipliers on this calendar: see **[Power Hours](/leaks/pirate-shop-power-hours)** (**10×** Pirate Token / **30×** Gold Outfits for the finale window).

## Update — 4 December: Drake is Captain X + same-show concert

Fortnite **officially confirmed** that **Drake is Captain X**. The **Drake × Fortnite concert** on **5 December at 2:00 PM ET** (**7:00 PM UK**) **is** this **Out of Time** finale — same playlist, doors, and start time as Epic’s [Out of Time Chapter Finale](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5) post. Full identity / skin write-up: **[Drake is Captain X](/leaks/fortnite-drake-captain-x)**.

Fortnite also published an official **“Countdown to Out of Time”** Spotify playlist ([listen](https://open.spotify.com/playlist/7AscIavKNgU3gJAvjfGddA)) featuring **Eminem**, **Travis Scott**, **Playboi Carti**, **Hatsune Miku**, **Ariana Grande**, and more. Tracks run roughly in chronological order of Fortnite’s past live concerts — from **Marshmello (2019)** up through **Playboi Carti & Hatsune Miku** during Zero Hour. Fans read that as a hint the finale will nod to past concerts — that reading is **speculation**.

Final **[Treasure Hours](/leaks/pirate-shop-power-hours)** on **5 Dec** were **11:20 AM–1:20 PM ET** (**4:20–6:20 PM UK / UTC**): **10×** Pirate Shop Access / Pirate Token and **30×** Gold Outfits (**2 hours only**, will not repeat).

## Update — 2 December: final Treasure Hours multipliers + Hope Pickaxe

Epic has now locked the **final boost** window on **5 December**:

| Region | Final boost window |
| --- | --- |
| **ET** | **11:20 AM** for **2 hours only** |
| **UK** | **16:20** (**4:20 PM UTC**) for **2 hours only** |

Multipliers for that **one-time** window (**will not repeat**):

- **Gold Outfits: 20×**
- **Pirate Shop Access token: 10×**
- **Gold Vehicles: 10×**

Same calendar also carries the free **Hope Pickaxe** login reward through **4 December 11:59 PM ET** (**04:59 UK on 5 Dec**) — claim it before the finale day. Live Power Hours write-up: **[Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)**.

## Update — 1 December: Official “set sail” teaser

Epic’s official Out of Time event teaser (with sound) on **1 December 2026** says **“Get ready to set sail”** with the date **12.5.26**. No extra event script, ship details or identity reveal were attached to that line — treat it as a short official mood teaser ahead of the **5 December** show.

## Update — 30 November: Toronto billboard watch teaser

A Fortnite **Out of Time** digital billboard was spotted in **Toronto** overnight **29/30 November**, promoting **LIVE IN FORTNITE** with a large chronograph watch face and **DEC 05 / 1:20PM EST** (Epic’s **doors-open** clock, not the **2:00 PM ET** start). Community reports are reading the watch as Drake’s Iceman-era custom Daytona — a strong visual hint, **not** a name confirmation. That board was a teaser breadcrumb; Fortnite has since confirmed **Drake is Captain X**. Full write-up: **[Drake is Captain X](/leaks/fortnite-drake-captain-x)**.

## Update — 28 November: Epic reveals event details

Epic’s official **[Out of Time Chapter Finale Event](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5)** post (28 November 2026) locks in the show, the free attendance reward, doors-open time, and story beats. Key points:

- The event playlist is named **Chapter Finale — Out Of Time**, dated **Saturday 5 December 2026**
- Official trailer tagline: **“Who’s Captain X? What’s inside the Mega Chest? What happens to the Seven? Find out on 12.5.26”** — so the **Mega Chest** and **the Seven** are part of the story
- Epic says **The Foundation** returns during the event
- **Free reward:** everyone who attends gets **one random Gold Captain outfit from this season that they do not already own**, plus the **Out of Time Loading Screen**
- Captain X’s identity is revealed in a **one-time-only musical performance**. Epic: **“It’s the end of Chapter 7 and the beginning of something new…”**
- **Doors open 1:20 PM ET** (**18:20 UK**); the event **starts 2:00 PM ET** (**19:00 UK**)
- **Final Treasure Hours** before the show carry the season’s highest boosts — now specified as **Gold Outfits 20×**, **Pirate Shop Access 10×**, **Gold Vehicles 10×** for **2 hours only** from **11:20 AM ET** / **16:20 UK** on **5 Dec** (**will not repeat**)
- Epic newsfeed line: **“The epic conclusion of all Fortnite Chapters begins December 5”** — that wording has fuelled talk that the finale wraps the whole chapter era before Chapter 8; do **not** overclaim beyond the quote
- An Epic staffer publicly teased that Chapter 8’s new map has a **snow biome** (“Every good new map has a snow biome”) — a **tease**, not a full map reveal. More event teasers were flagged to drop on **30 November**

Earlier same-day promo still stands: **“We’re Almost Out of Time. Don’t be late!”** and the end of an era **“never sounded so good.”**

## Free Gold Captain outfit (official attendance reward)

Per Epic’s finale post, **everyone who attends** the **5 December** end event receives:

1. **One random Gold Captain outfit from this season that you do not already own**
2. The **Out of Time Loading Screen**

In plain words: the grant is **random**, pulled only from **this season’s Gold Captain outfits you have not unlocked yet** — you do not pick which one. Epic’s listed pool: **Solid Gold Miku**, **Solid Gold Kasane Teto**, **Solid Gold A$AP Rocky**, **Solid Gold Lil Uzi Vert**, and **Solid Gold Captain X**. For how those gold skins sit in the live Treasure Hunters chest economy (Golden Week unvault, Treasure Hours multipliers), see **[Golden Week](/leaks/fortnite-golden-week-november-2026)** and **[Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)**.

This attendance grant is **separate** from Community Day login cosmetics and Twitch Drops on the same calendar day — those tracks are on the **[Community Day](/leaks/fortnite-community-day-golden-umbrella)** page.

## When is the Fortnite Out of Time event?

| Region | Doors open | Event starts |
| --- | --- | --- |
| **US Eastern (ET, UTC−5)** | **5 Dec · 1:20 PM** | **5 Dec · 2:00 PM** |
| **US Pacific (PT, UTC−8)** | **5 Dec · 10:20 AM** | **5 Dec · 11:00 AM** |
| **UK (GMT, UTC+0)** | **5 Dec · 6:20 PM** | **5 Dec · 7:00 PM** |
| **Central Europe (CET, UTC+1)** | **5 Dec · 7:20 PM** | **5 Dec · 8:00 PM** |
| **Mexico City (UTC−6)** | **5 Dec · 12:20 PM** | **5 Dec · 1:00 PM** |
| **Manila (PHT, UTC+8)** | **6 Dec · 2:20 AM** | **6 Dec · 3:00 AM** |

Join via Discover → the **Out of Time** / **Chapter Finale — Out Of Time** playlist on console, PC, and mobile. Epic advises getting there early: while waiting you can **explore the map**, **duel squadmates**, and **find hidden secrets on unexplored islands**. Once the pre-show begins, **other By Epic playlists are unavailable** until the event wraps — finish BR matches before **1:20 PM ET**.

Same-day special Treasure Hour (before doors):

| Region | Special Treasure Hour |
| --- | --- |
| **ET** | **11:20 AM** for **2 hours only** |
| **UK (GMT)** | **16:20** for **2 hours only** |

Epic’s **final** window is now locked: **11:20 AM ET** / **16:20 UK** on **5 December** for **2 hours only** (**will not repeat**) with **Gold Outfits 20×**, **Pirate Shop Access 10×**, and **Gold Vehicles 10×**. Live schedule notes: [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours).

## What’s confirmed vs rumoured

**Confirmed (Epic):**
- Playlist **Chapter Finale — Out Of Time** on **5 December 2026**
- **Doors 1:20 PM ET** · event **2:00 PM ET**
- **Captain X** unmasks in a **one-time-only musical performance** — **Drake is Captain X** (official **4 Dec**); the musical show **is** the Drake concert at **2:00 PM ET**
- Story beats include the **Mega Chest**, **the Seven**, and **The Foundation** returning
- **Free** random unowned **Gold Captain** outfit + **Out of Time Loading Screen** for attendees ([Epic post](https://www.fortnite.com/news/out-of-time-chapter-finale-event-or-december-5))
- Final Treasure Hours: **11:20 AM ET** / **16:20 UK**, **2 hours only**, **Gold 20×** / **Access 10×** / **Gold Vehicles 10×** (**will not repeat**)
- Free **Hope Pickaxe** login reward through **4 Dec 11:59 PM ET**
- Same crowded day: **[Community Day](/leaks/fortnite-community-day-golden-umbrella)** login window from **9 AM ET**, Golden Jonesy Twitch Drops, **[Crew changes + N.E.K.O.](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)**
- **[Chapter 8 Season 1](/leaks/fortnite-chapter-8-season-2-release-date)** still dated **5 December 2026** (scheduling leak) — treat Out of Time as ending Treasure Hunters / Chapter 7 **ahead of** Chapter 8; downtime minutes **not announced**

**Tease / rumour (labelled):**
- Epic newsfeed **“The epic conclusion of all Fortnite Chapters begins December 5”** — community talk that this wraps the whole chapter era; stick to the quote
- Epic staffer **snow biome** hint for the Chapter 8 map — **tease only**
- **4 Dec:** Drake confirmed as Captain X; concert = this show — **[Drake page](/leaks/fortnite-drake-captain-x)**
- Official Spotify **Countdown to Out of Time** playlist — past-concert nod is **fan speculation**
- **30 Nov** Toronto Out of Time billboard — now historical teaser context
- Exact show length, full script, and post-event maintenance start — **not announced**

## Captain X teasers (reported 27–28 Nov)

Captain X teasers have been showing up on big streamer broadcasts. On **28 November**, Captain X appeared on **Kai Cenat’s** stream with the message **“December 5th — Don’t Be Late.”** Earlier, Captain X had been seen alongside **Lil Wayne**. Treat those as public teaser appearances, not as a name reveal — the mask stays on until the **5 Dec** musical performance.

## Identity lead-up (now confirmed)

The **Lil Wayne** pairing, Jam Track chatter around **“I Follow Rivers”**, and the **Toronto** billboard watch were the breadcrumbs fans followed before Fortnite’s **4 December** confirmation. That trail is archived on **[Drake is Captain X](/leaks/fortnite-drake-captain-x)**. What remains open: **Drake outfit names / prices** and the live show itself on **5 December**.

## How to watch / tips

1. Be **logged in early** on **5 December** — Community Day login rewards start at **9 AM ET** ([details](/leaks/fortnite-community-day-golden-umbrella)); the special Treasure Hour opens at **11 AM ET**.
2. Finish any last BR matches **before 1:20 PM ET** — other By Epic playlists lock once the pre-show starts.
3. Queue the **Out of Time** playlist when **doors open at 1:20 PM ET** (**6:20 PM UK**). Epic says get there early; explore, duel, and hunt island secrets while you wait for **2:00 PM ET**.
4. Attend if you want the **free random Gold Captain outfit** — you must be in the event; login-only Community Day rewards are a separate track.
5. Finish Treasure Hunters goals you care about before the wrap — Golden Week chest notes: [Golden Week](/leaks/fortnite-golden-week-november-2026).
6. Watch in-client MOTD / [News](/news) and [Status](/status) on the day for last-minute playlist or downtime wording.

## Same-day stack (5 December)

| Beat | What we know | Page |
| --- | --- | --- |
| Special / final Treasure Hours | **11:20 AM ET** / **16:20 UK** · **2 hours only** · Gold **20×** · Access **10×** · Gold Vehicles **10×** (no repeat) | [Power Hours](/leaks/pirate-shop-power-hours) |
| Out of Time live event | Doors **1:20 PM ET** · starts **2:00 PM ET** · Captain X musical reveal · free Gold Captain outfit | This page |
| Community Day | Login from **9 AM ET**; Golden Jonesy Twitch Drops through **7 Dec 9 AM ET** | [Community Day](/leaks/fortnite-community-day-golden-umbrella) |
| Crew overhaul | Official **5 Dec** start; **N.E.K.O.** final Crew Pack | [Crew / N.E.K.O.](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin) |
| Chapter 8 Season 1 | Still dated **5 Dec** (scheduling leak); snow-biome **tease** only | [Chapter 8 dates](/leaks/fortnite-chapter-8-season-2-release-date) |

## Quick FAQ

**When is the Fortnite live event?**
**Saturday 5 December 2026 at 2:00 PM ET** (**7:00 PM UK / 11:00 AM PT**). The playlist is **Chapter Finale — Out Of Time**.

**What time do doors open?**
**1:20 PM ET** on **5 December** (**6:20 PM UK / 10:20 AM PT**). Epic advises arriving early to explore, duel, and find secrets before the **2:00 PM ET** start.

**What time is it in the UK?**
Doors **6:20 PM GMT**; event **7:00 PM GMT**. The final Treasure Hours before it are **16:20–18:20 UK**.

**Do you get a free skin for watching the Fortnite live event?**
**Yes (official).** Attend and you get **one random Gold Captain outfit from this season that you do not already own**, plus the **Out of Time Loading Screen**. It is random among unowned season Gold Captains — you do not choose. Context: [Golden Week](/leaks/fortnite-golden-week-november-2026) · [Power Hours](/leaks/pirate-shop-power-hours).

**Is The Foundation in the event?**
**Yes** — Epic says **The Foundation** returns during Out of Time.

**Who is Captain X?**
**Drake (official as of 4 Dec 2026).** The **5 December** show is the live Drake concert / unmask inside **Out of Time**. Skin names and prices are still **not announced** — see **[Drake is Captain X](/leaks/fortnite-drake-captain-x)**.

**Is there a special Treasure Hour?**
**Yes** — **11:20 AM ET** (**16:20 UK**) on **5 December** for **2 hours only** (**will not repeat**): **Gold Outfits 20×**, **Pirate Shop Access 10×**, **Gold Vehicles 10×**.

**Is this the end of Chapter 7?**
Epic calls it **the end of Chapter 7 and the beginning of something new**, ahead of **[Chapter 8 Season 1](/leaks/fortnite-chapter-8-season-2-release-date)** on the **same calendar day**. The newsfeed line about the **“epic conclusion of all Fortnite Chapters”** is quoted as-is — do not treat it as a full lore manifesto beyond Epic’s words. Exact downtime for the chapter flip is **not announced**.

**Filed:** 28 November 2026. **Updated:** 5 December 2026. Status: **Watching**.
`,
  },
  {
    slug: 'fortnite-first-person-mode-battle-royale-leak',
    title:
      'Fortnite First-Person Officially Teased for Infinite Season 1 (Dec 5)',
    excerpt:
      'Official Infinite portal code 1ST-P3R-50N (1 Dec, 14:00 UK) unlocks a first-person loading screen — dual SMGs, vehicle-window reflection, “POV: Walls were made to be broken,” plus new Peely and Brite Bomber looks. Epic later circulated a short FP gameplay clip. Still watching: BR camera toggle vs separate playlist.',
    category: 'gameplay',
    status: 'watching',
    date: '2026-11-27',
    readTime: 7,
    featured: true,
    image: '/images/guides/secret-weapon.webp',
    tags: [
      'fortnite first person battle royale',
      'fortnite first person mode leak',
      'brotherbouquet fortnite',
      'fortnite first person br playlists',
      'fortnite zero build first person',
      'fortnite ballistic vs first person br',
      'fortnite first person leak november 2026',
      'fortnite esrb pegi first person',
      '1st-p3r-50n fortnite',
      'fortnite infinite first person',
      'fortnite first person teaser',
    ],
    content: `
## Update — 1 December 2026: Official Infinite tease

Epic’s Fortnite Infinite portal code **1ST-P3R-50N** (daily unlock **1 December · 14:00 UK** / **6:00 AM PT**) opens a **loading screen** showing a player holding **dual SMGs in first person**, with a reflection in a **vehicle window**, and the tagline **“POV: Walls were made to be broken.”** The same screen also shows a **new Peely** variant and a **new Brite Bomber**.

Later on **1 December**, a short **first-person gameplay teaser clip** circulated from Epic. That is an **official tease** for the **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** window (**5 December**) — it is **not** a shipped mode yet.

Still **unconfirmed**: whether first-person is a **camera toggle** inside normal Battle Royale / Zero Build, or a **separate playlist**. Earlier file leaks pointed at work for a **separate mode** (see BrotherBouquet below). Keep status **Watching** until Epic names the product shape.

## What leaked (27 November 2026)

Around **3 PM UK on 27 November 2026**, dataminer reports described Epic working on a **first-person** mode that is **possibly for Battle Royale**, under the internal codename **BrotherBouquet**.

That dump was a **file / dataminer leak** — not a fortnite.com post. Playlist names, the BR framing, and the codename can still change, or the project can be **cut** or reshaped before launch. Standard Battle Royale today remains **third-person**.

Some follow-up posts framed the work as arriving **“very soon”** and speculated **Chapter 8** / Infinite timing. The **1 December** portal tease now ties first-person messaging to **Infinite Season 1**, but still does **not** confirm playlist vs toggle.

## Playlist table (as reported in the Nov dump)

| Perspective | Build rules | Queues named in the dump |
| --- | --- | --- |
| First-person (BrotherBouquet) | **Zero Build** | **Solo**, **Duo**, **Squad** |
| First-person (BrotherBouquet) | **Build** | **Solo**, **Squad** |
| Standard BR today | Zero Build / Build | Third-person matchmaking (unchanged) |

Zero Build shows three party sizes; Build only shows Solo and Squad in the same dump (no Duo Build row was named). Incomplete leak grids are common — do **not** treat a missing row as a cancelled playlist.

Still unknown from the same dump (and still open after the official tease):

- Ranked / Arena support
- Map / POI set (current island vs a dedicated FP map)
- Whether FP queues **replace** any third-person tabs or sit **beside** them — or whether FP is instead a **camera option** in existing queues
- Cross-play, input modes, or platform limits
- Separate loot / FOV / ADS tuning for first-person

## How this would differ from Ballistic and Creative first-person

Fortnite already has first-person play — just **not** as standard Battle Royale.

| Product | Camera | Format | Status |
| --- | --- | --- | --- |
| **Battle Royale (live)** | Third-person | 100-player island drop, Build / Zero Build | Live |
| **[Ballistic](https://www.fortnite.com/news/fortnite-goes-first-person-with-ballistic-a-tactical-5v5-shooter-launching-in-early-access-dec-11)** | First-person | **5v5** round-based tactical (plant / defend Rift Point Device), **no builds** | Live (early access since **11 Dec 2024**) |
| **[UEFN / Creative FP](https://www.fortnite.com/news/fortnite-first-person-now-available-as-an-experimental-feature-in-uefn-and-creative)** | First-person | Creator islands using the First Person Camera Mode device | Live for published islands |
| **Infinite FP tease + BrotherBouquet (leak)** | First-person | Official Infinite loading-screen / clip tease; earlier dump reported **BR** Build / Zero Build playlists | **Teased / watching** |

If the separate-playlist reading is right, it would be Epic’s first **core Battle Royale matchmaking** first-person product — a different bucket from Ballistic’s short rounds or Creative’s island picker. If the toggle reading is right, third-person queues stay and FP is a camera option. Epic has **not** picked one in public copy yet.

## What first-person BR would change for players (context only)

Nothing below is confirmed tuning — only why the tease matters if it ships:

- **Awareness** — no over-the-shoulder peek the same way; corner fights and builds read differently
- **Aim / tracking** — closer to traditional FPS feel; controller aim-assist behaviour would need its own pass (see recent [aim assist notes](/leaks/fortnite-aim-assist-update-november-2026) for how Epic already tweaks pad assist in third-person)
- **Builds** — piece placement and cone peeks are built around third-person visibility today; a Build FP playlist (or FP camera in Build) implies Epic is willing to retune that feel, not just flip a camera flag
- **Discovery** — a parallel FP tab keeps third-person mains intact; a replacement tab would be a much bigger product bet (neither confirmed)

## Age-rating listing note (reported, not proof)

Fortnite’s age-rating listings were **reportedly updated on 18 November 2026** to **ESRB Teen** / **PEGI 12**. That report circulated **alongside** the original leak. A rating refresh can happen for many reasons (other modes, store copy, regional paperwork) and is **not** proof of a specific first-person Battle Royale ship shape.

## Confidence

| Claim | Status |
| --- | --- |
| Official Infinite portal code **1ST-P3R-50N** first-person loading screen + tagline | **Official tease (1 Dec)** |
| Short first-person gameplay clip from Epic (1 Dec) | **Official tease** |
| Internal work on a first-person mode (codename **BrotherBouquet**) | Earlier leak |
| Mode is **possibly** Battle Royale / separate playlists | Earlier leak; still open |
| Zero Build Solo / Duo / Squad + Build Solo / Squad rows | Earlier leak |
| Camera toggle in normal BR / Zero Build | **Unconfirmed** |
| Ships with Infinite Season 1 (**5 Dec**) | **Teased timing**, not a ship confirmation |
| Replaces third-person BR | **Unknown** |

## Quick FAQ

**Is Fortnite getting first-person for Infinite Season 1?**
**Officially teased.** The Infinite portal code **1ST-P3R-50N** (**1 Dec**) and a short Epic gameplay clip show first-person framing tied to Infinite. It is **not** live in matchmaking yet.

**Is it a camera toggle or a separate playlist?**
**Unknown.** Earlier **BrotherBouquet** leaks listed separate Build / Zero Build playlist rows. The official tease does **not** settle the product shape.

**When does it release?**
No ship day is confirmed. The tease sits in the **[Infinite Season 1](/leaks/fortnite-infinite-season-1)** campaign ahead of **5 December 2026**.

**Will it have Build and Zero Build?**
Leaked rows listed **Zero Build** Solo / Duo / Squad and **Build** Solo / Squad. That can still change.

**Is this just Ballistic again?**
**No.** Ballistic is a **5v5 tactical** mode. The Infinite tease and earlier dump point at **Battle Royale**-scale first-person — exact queues TBD.

**Can I play first-person Fortnite now?**
**Yes, elsewhere:** [Ballistic](https://www.fortnite.com/news/fortnite-goes-first-person-with-ballistic-a-tactical-5v5-shooter-launching-in-early-access-dec-11) (first-person 5v5) and **Creative / UEFN** islands using the [First Person Camera Mode](https://www.fortnite.com/news/fortnite-first-person-now-available-as-an-experimental-feature-in-uefn-and-creative). Standard Battle Royale remains **third-person** until Epic ships whatever **1ST-P3R-50N** is teasing.

## What to watch next

1. Any **Epic** blog, MOTD, or Infinite patch notes naming a first-person Battle Royale playlist **or** a camera toggle
2. Whether BrotherBouquet-style rows appear in the Infinite launch build
3. **[Infinite Season 1](/leaks/fortnite-infinite-season-1)** on **5 December** — watch day-one mode tabs
4. [News](/news) · [Modes](/modes) once Epic publishes something real

**Filed:** 27 November 2026. **Updated:** 1 December 2026. Status: **Watching** (officially teased; not shipped).
`,
  },
  {
    slug: 'fortnite-pirate-shop-access-cheaters-banned-items-removed',
    title:
      'Fortnite Pirate Shop Access Cheaters Banned: Access and Items Removed',
    excerpt:
      'Official Fortnite Status (25 Nov 2026): anyone who cheated for Pirate Shop Access — or partied with someone who did — lost Access and items bought with it; cheaters are being banned. Squad Fill-only matches with a cheater are not affected.',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-11-25',
    confirmedDate: '2026-11-25',
    readTime: 6,
    featured: true,
    image: '/images/guides/pirate-shop-access.jpg',
    tags: [
      'pirate shop access cheaters banned',
      'fortnite pirate shop access removed',
      'pirate shop token cheat ban',
      'fortnite cheaters banned pirate shop',
      'pirate shop access items removed',
      'fortnite status pirate shop',
      'squad fill pirate shop access',
    ],
    content: `
## What Epic said (25 November)

On **25 November 2026** around **6:46 PM UK**, the **Fortnite Status** account posted an **official** statement on Pirate Shop Access abuse.

The rules are clear: **using cheats of any kind is against the rules**. Anyone who **cheated to get Pirate Shop Access**, or **partied up with someone who did**, has **lost that access** and **any items bought with it**. Players who were **simply matched with a cheater through Squad Fill** are **not affected**. Players who cheated are also **being banned from Fortnite**.

This is a **shipped** enforcement action from Epic — not a leak.

## What Pirate Shop Access is

**Pirate Shop Access** (also called the Pirate Shop Token) is the rare **Treasure Hunt** prize that unlocks the Pirate Shop for the season. In a normal Battle Royale match it rolls at **1 in 137,500** per chest — full table on the [Pirate Shop odds](/leaks/pirate-shop-odds) page. Scheduled [Treasure Hours / Power Hours](/leaks/pirate-shop-power-hours) temporarily boost Access and other chest prizes.

Squads are widely reported to **share** the prize when one teammate finds it, which is why party-based abuse mattered for this crackdown. Epic had already warned that going AFK in squad fills so randoms farm the token for you can earn a [matchmaking ban](/leaks/pirate-shop-afk-squad-fill-ban). Legitimate steps stay the same: open BR chests yourself — [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

## How the cheat worked (widely reported)

In the days before the Status post, reports described cheaters attaching themselves to a **cannon** and **teleporting** around the map to every chest. The cannon’s weight **instantly broke chests open**, so they could farm Pirate Shop Access tokens extremely fast. Some players **paid cheaters** to join their games or parties to benefit from that farm.

That pattern is active cheating — outside normal play and outside the earlier AFK-fill warning — and Fortnite Status has answered it with removals and bans.

## Who is affected / who is safe

| Situation | Outcome (per Fortnite Status) |
| --- | --- |
| You **cheated** to get Pirate Shop Access | Access removed · items bought with it removed · **banned from Fortnite** |
| You **partied** with someone who cheated to get Access | Access removed · items bought with it removed |
| You only matched a cheater via **Squad Fill** | **Not affected** |

## What we do not know yet

Fortnite Status did **not** spell out an appeals process, a ban-length schedule, or whether removed items can ever return through a later legitimate roll. Those details are **unknown** until Epic says more.

## Related pages

- [Pirate Shop odds](/leaks/pirate-shop-odds)
- [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)
- [AFK Squad Fill matchmaking ban](/leaks/pirate-shop-afk-squad-fill-ban)
- How-to: [Pirate Shop Access guide](/guides/how-to/how-to-get-pirate-shop-access-fortnite)

## Quick FAQ

**Will I lose items if a cheater was in my Squad Fill?**
**No** — Fortnite Status says players who were simply matched with a cheater through Squad Fill are **not** affected.

**Can I get Pirate Shop Access back?**
If Access was removed because you cheated or partied with a cheater, Epic has **not** said you can get it back that way. A later **legitimate** chest roll is still how Access works for everyone else — see [odds](/leaks/pirate-shop-odds). Whether a stripped account can roll Access again is **unknown**.

**Are cheaters banned?**
**Yes** — Fortnite Status says players who cheated are being **banned from Fortnite**. Ban length and appeals are **unknown**.

**Shipped:** 25 November 2026 (Fortnite Status, ~6:46 PM UK).
`,
  },
  {
    slug: 'fortnite-crew-changes-december-2026-neko-final-crew-skin',
    title:
      'N.E.K.O. Out Now — Final Fortnite Crew Pack Skin (Crew Changes Still 5 Dec)',
    excerpt:
      'N.E.K.O., the final Fortnite Crew Pack outfit, is out now — granted with the 1 Dec 2026 00:00 UK reset for Crew subscribers. Epic’s broader Crew overhaul (tiered V-Bucks, OG Pass ending, XP boosts, Legacy Styles) still lands 5 December.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-25',
    confirmedDate: '2026-12-01',
    readTime: 7,
    featured: true,
    image: '/images/guides/select-character.webp',
    tags: [
      'fortnite crew changes december 5',
      'last fortnite crew skin',
      'neko crew skin fortnite',
      'fortnite og pass ending',
      'december 2026 crew pack',
      'n.e.k.o. fortnite',
      'fortnite crew vbucks tiers',
      'fortnite crew legacy styles',
      'neko fortnite out now',
    ],
    content: `
## What’s happening

**N.E.K.O.** — the **final Fortnite Crew Pack** outfit — is **out now**. It released with the **1 December 2026 · 00:00 UK** reset for Crew subscribers. It remains the **last Crew Pack outfit** Fortnite will ship, per Epic’s official announcement.

Earlier, on **25 November 2026** around **6 PM UK**, the outfit had become **viewable in-game** ahead of grant day.

Epic also published **[Big Changes to Fortnite Crew Launching December 5](https://www.fortnite.com/news/big-changes-to-fortnite-crew-launching-december-5)**. The broader overhaul (V-Bucks tiers, OG Pass ending, XP boosts, Legacy Styles) still starts **5 December 2026**. That date also lines up with **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** and **[Community Day](/leaks/fortnite-community-day-golden-umbrella)**.

## N.E.K.O. — December 2026 Crew Pack (final outfit) — out now

**N.E.K.O.** is a **Crew Series** outfit in the **N.E.K.O.** set. In-game selectable styles include **N.E.K.O.**, **T.Y.G.R.**, **G.O.L.D.I.E.**, **P.E.A.R.L.**, **I.C.Y.**, and **O.R.I.O.N.**, plus a **Hood** on/off option. Epic’s post is clear: **Crew Pack outfits are ending**, and **December’s pack is the final one**.

Epic’s FAQ adds that the **final December Crew Pack will be granted for subscribers throughout all of December** — so you do not need to be subscribed only on day one of the month to receive it if you stay (or join) as a Crew member during December.

Fortnite Crew remains **$11.99 USD**. That price is **not** changing with the 5 December update.

## What changes on 5 December (official)

Epic lists four headline changes:

1. **Monthly V-Bucks** start at **1,000** and rise the longer you stay subscribed, topping out at **1,600** at **12 months**.
2. **OG Pass ends on 5 December** with a dramatic conclusion at the end of **Chapter 1: OG Season X**. The **next era of Fortnite OG** drops in **late 2027**.
3. **+20% XP** for the Crew subscriber, and **+10% XP** for squad members playing with you.
4. **Crew Pack outfits end** with December’s pack; **all Legacy Styles** for Crew Pack outfits you already own **will be granted**.

### What is not changing

Epic is explicit about the keepers:

- **Price** stays **$11.99 USD**
- The **Fortnite Battle Pass**, **Music Pass**, **LEGO Pass**, and **Rocket Pass Premium** are **still included** with Crew

Pass calendar Epic called out through year-end: **Music Mini-Pass** (12 Nov), then **LEGO Mini-Pass** and the **Fortnite Battle Pass** both on **5 December**.

## V-Bucks tiers (official)

| Tier | Tenure | Monthly V-Bucks |
| --- | --- | --- |
| **Core** | 1–2 months | **1,000** |
| **Bronze** | 3–5 months | **1,200** |
| **Silver** | 6–11 months | **1,400** |
| **Gold** | 12+ months | **1,600** |

If you previously subscribed and want credit for past tenure, Epic says: **resubscribe between 6 December and 31 December 2026 at 11:59 PM ET**, and your starting tier will reflect your **most recent continuous subscription period over the past 12 months**. Check the **in-game Crew tab on 5 December** for your starting tier.

Already subscribed? Epic says you **do not need to do anything** to keep the subscription when the changes roll out.

## XP boosts

Crew members earn **+20% Fortnite XP**. Party up, and members **without** Crew get a **+10%** boost while playing with you. Epic’s FAQ: Crew XP boosts **do not stack** with each other, and neither do party boosts — players without Crew get **one** 10% boost no matter how many Crew members are in the party.

## Legacy Styles for outfits you already own

Epic’s wording: **All Legacy Styles will be granted in December** for Crew Packs (**Outfits, Pickaxes, and Back Blings**) you own, **whether or not you’re currently subscribed**. You keep the Crew cosmetics you already unlocked; the December grant fills in remaining Legacy Styles for packs you own.

## Same day: Infinite Season 1 & Community Day

**5 December 2026** is crowded:

- **Crew changes** go live (official) — N.E.K.O. itself is already **out now** (1 Dec)
- **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** launches after Out of Time
- **[Community Day](/leaks/fortnite-community-day-golden-umbrella)** — Golden Community ’Brella login reward, Golden Jonesy Twitch Drops, and the chapter wrap window
- **Reported** follow-up Crew reward: **[Blue Team Leader / Blue Team Pack](/leaks/blue-team-leader-fortnite-crew-reward)** (subscribe window and 23 Dec delivery are **unconfirmed**)

Plan V-Bucks, Battle Pass, and login rewards around that single calendar day.

## FAQ

**Is N.E.K.O. out now?**
**Yes.** The final Crew Pack outfit granted with the **1 December 2026 · 00:00 UK** reset for Crew subscribers.

**Is N.E.K.O. the last Crew skin?**
**Yes.** Epic states Crew Pack outfits are ending and **December’s pack is the final one**. N.E.K.O. is that December 2026 Crew Pack outfit.

**When do Crew changes start?**
**5 December 2026**, per Epic’s official post. That is the V-Bucks / OG Pass / XP / Legacy Styles overhaul — separate from the N.E.K.O. grant already live.

**How many V-Bucks will Crew give?**
**1,000** per month at Core (1–2 months), rising to **1,200** (Bronze), **1,400** (Silver), and **1,600** at Gold (**12+ months**).

**Is OG Pass ending?**
**Yes.** Epic says OG Pass ends **5 December** with a conclusion at the end of **Chapter 1: OG Season X**. The next era of Fortnite OG is set for **late 2027**.

**Do I keep my old Crew skins / styles?**
You keep what you own. Epic will **grant all remaining Legacy Styles in December** for Crew Pack Outfits, Pickaxes, and Back Blings you already own — even if you are not currently subscribed.

**Filed:** 25 November 2026. **Updated:** 5 December 2026. Status: **Shipped** (N.E.K.O. out now; Crew overhaul 5 Dec; Blue Team Pack **reported** separately).
`,
  },
  {
    slug: 'fortnite-golden-week-november-2026',
    title:
      'Fortnite Golden Week Starts 28 November — All Gold Outfits Back in Chests',
    excerpt:
      'Epic announced Golden Week for 28 Nov–5 Dec 2026: every Captain week’s golden goods return to chests, 2× Sprite Dust and XP, and 15× Gold Outfit odds during 28 Nov Treasure Hours. Leads into Community Day on 5 December.',
    category: 'gameplay',
    status: 'watching',
    date: '2026-11-24',
    confirmedDate: '2026-11-23',
    readTime: 6,
    featured: true,
    image: '/images/guides/treasure-hunters.jpg',
    tags: [
      'fortnite golden week',
      'gold outfits back in chests fortnite',
      'treasure hours 28 november odds',
      'fortnite golden week 2026',
      'fortnite 15x gold outfits',
      'golden charlotte fortnite',
      'fortnite 2x sprite dust',
    ],
    content: `
## What Epic announced

On **23 November 2026**, Epic officially announced **Golden Week** for Fortnite Treasure Hunters. It starts **Saturday 28 November 2026 at 9 AM ET** (**2 PM UK**) and runs through the **end-of-chapter event on 5 December**. That is the final week of **Chapter 7**, and Epic’s own post points players onward to **Community Day on 5 December** (“hop aboard for Community Day on 12/5”).

Golden Week refreshes the treasure pool and **unvaults** previous Captain weeks’ golden goods back into **chests**. Alongside the loot shuffle, Epic is running **2× Sprite Dust** and **2× Sprite XP** for the whole week (Mastery Monday benefits all week), with more Sprite chests on the map and Sprite variants appearing more often.

## What’s back in chests

According to Epic, **all Gold Outfits**, **Vehicles**, **Back Blings / Pickaxes**, **Jam Tracks**, and **Loading Screens** from earlier Captain weeks return to the chest pool. New treasure such as the **Solid Gold Captain X** outfit is also in the mix (Epic says it arrives a day early relative to the usual Captain cadence).

Because the pool is fuller, Epic says the chance that a chest holds **any** treasure rises from **1 in 62** to **1 in 21** (excluding duplicates you already own). Squadmates can still roll treasure at those rates even if you already own the item. Each **specific** treasure keeps its standard rate unless Epic lists a multiplier for that category.

Gold Outfits also get a **2× base drop-rate boost** for the whole of Golden Week, with **higher** multipliers during Treasure Hours.

## Treasure Hours on 28 November — odds

Epic published the **28 November Treasure Hours** multipliers:

- **Gold Outfits: 15×** (vs the usual Treasure Hours **7.5×**; Epic notes this as 7.5× with the 2× Golden Week boost stacked)
- **Vehicles & Decals: 10×** (unchanged from the usual Treasure Hours vehicle boost)
- **Pirate Shop Access: 1.5×** (same as recent Access boost windows)

**All Gold Outfits** are in the chests during Golden Week — not just the current weekly prize. For context on earlier weekly gold prizes, see [Pirate Chest Prizes Week 3–4](/leaks/fortnite-pirate-chest-prizes-week-3-4) (**Gold Miku** in week 3, **Solid Gold Kasane Teto** in week 4) and the [Gold Lil Uzi Vert sprite](/leaks/gold-lil-uzi-vert-sprite) page. Base odds live on [Pirate Shop odds](/leaks/pirate-shop-odds); prior Treasure Hours windows are on [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours).

Exact Treasure Hours clock times for 28 Nov follow the recent Saturday pattern (**2–4 PM ET / 7–9 PM UK** and **9–11 PM ET / 2–4 AM UK Sunday**) unless Epic posts a different MOTD — confirm in-client when the day opens.

## Golden Series & Golden Charlotte (24 Nov)

On **24 November 2026**, a **Golden Series** was added in-game, and **Golden Charlotte** became **free for Battle Pass owners**. Charlotte’s anime Battle Pass look (Charlotte-Sensei) is part of the Treasure Hunters pass lineup; the gold variant is a separate free grant for owners, not an Item Shop purchase.

## How to take part

1. Play **Battle Royale** from **28 Nov 9 AM ET / 2 PM UK** onward and open **chests** (and Sprite chests) as usual.
2. Prioritise **Treasure Hours** on **28 Nov** if you are hunting Gold Outfits — that is when the **15×** outfit multiplier is live.
3. Keep grinding Sprites for the week-long **2× Dust / 2× XP**.
4. Plan ahead for **[Community Day on 5 December](/leaks/fortnite-community-day-golden-umbrella)** — Golden Week leads straight into that login / Twitch Drops day.

Pirate Shop Access remains a separate chest prize with its own **1.5×** Treasure Hours boost. Guide: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite) · feature page: [Pirate Shop Access](/leaks/pirate-shop-access-feature).

## Quick FAQ

**When does Fortnite Golden Week start?**
**Saturday 28 November 2026 at 9 AM ET** (**2 PM UK**), through the **5 December** end-of-chapter event.

**Are all gold outfits in chests?**
**Yes** — Epic says every Gold Outfit from previous Captain weeks is back in the pool, plus new gold treasure such as Solid Gold Captain X.

**What are the 28 Nov Treasure Hours outfit odds?**
**15×** for Gold Outfits (vs usual **7.5×**). Vehicles & Decals stay **10×**; Pirate Shop Access stays **1.5×**.

**Does Golden Week include 2× XP?**
**Yes** — Epic is applying Mastery Monday benefits all week: **2× Sprite Dust** and **2× Sprite XP**.

**What comes after Golden Week?**
**[Community Day on 5 December](/leaks/fortnite-community-day-golden-umbrella)** — Golden Community ’Brella for logging in, Golden Jonesy via Twitch Drops, and the Chapter wrap.

**Filed:** 24 November 2026. Status: **Watching**.

`,
  },
  {
    slug: 'fortnite-treasure-hunter-hope-gilded-hunter-hope-bonus-skins',
    title:
      'Free Treasure Hunter Hope & Gilded Hunter Hope — V-Bucks Bonus & Pirate Shop Access',
    excerpt:
      'Buy 800 V-Bucks for Treasure Hunter Hope or 2,400 for Gilded Hunter Hope (both thresholds) — purchases from 1 Nov through 5 Dec count. Activating Pirate Shop Access by 5 Dec 3 PM ET / 8 PM UK also grants both skins (up to 72 hours). Gift cards and V-Bucks bundles do not count.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-24',
    readTime: 6,
    featured: true,
    image: '/images/guides/select-character.webp',
    tags: [
      'treasure hunter hope fortnite',
      'gilded hunter hope how to get',
      'fortnite free hope skin v-bucks',
      'treasure hunter hope free',
      'gilded hunter hope fortnite',
      'fortnite hope bonus skins',
      'pirate shop access hope skins',
    ],
    content: `
## What’s on offer

Fortnite is running a **bonus skins** promotion tied to **V-Bucks purchases** and **Pirate Shop Access** during Treasure Hunters. The two outfits are **Treasure Hunter Hope** and **Gilded Hunter Hope** — anime-styled looks for **Hope**, a long-running Fortnite original character who has appeared across recent chapters and seasons.

Neither skin is sold as a normal Item Shop tile. You unlock them by hitting purchase thresholds or by activating Pirate Shop Access before the season ends.

## V-Bucks thresholds

- Buy **800 V-Bucks** → unlock **Treasure Hunter Hope**
- Buy **2,400 V-Bucks** → unlock **Gilded Hunter Hope** (and **Treasure Hunter Hope** as well, because **2,400** covers both thresholds)

Purchases made from **1 November through 5 December 2026** count. Totals are **cumulative** on the same Epic account: if earlier buys since 1 Nov already sum to **2,400+**, you may already own both; if you are part-way there, one more pack that pushes you over the line can unlock the missing skin(s). For example, if you already bought **1,600**, an **800** pack can finish the **2,400** total and grant both.

**V-Bucks purchases stack across all platforms** on the same Epic account — PC, console, and mobile tallies add together.

## What does not count

**Gift cards** and **bundles that include V-Bucks** do **not** count toward the thresholds. Only direct V-Bucks purchases that Epic’s promotion tracks apply. If you are buying specifically for these skins, use a plain V-Bucks pack rather than a gift card or a mixed content bundle.

## Free route: Pirate Shop Access

Activating **Pirate Shop Access** by **5 December 2026 at 3 PM ET** (**8 PM UK**) also grants **both** Hope skins. Delivery can take **up to 72 hours** after you activate Access, so do not expect an instant Locker update the second the token clears.

If you already redeemed Access earlier in the season, you should still receive both outfits under this promotion — wait out the delivery window before buying V-Bucks just for the skins. How Access works: [Pirate Shop Access feature](/leaks/pirate-shop-access-feature) · step-by-step: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

## Dates and times (UK / ET)

| Milestone | ET | UK (GMT) |
| --- | --- | --- |
| Purchases start counting | **1 Nov 2026** | **1 Nov 2026** |
| Access deadline for both skins | **5 Dec 3 PM ET** | **5 Dec 8 PM UK** |
| Season / promo end context | Chapter wrap **5 Dec** | same day |

Item Shop still resets at **00:00 UK**; that reset clock is separate from the Access deadline above.

## How to claim

1. Check your Locker after any qualifying V-Bucks purchase or Access activation — skins may appear automatically once Epic’s grant job runs.
2. If nothing shows, wait up to **72 hours** (especially for the Access path).
3. Confirm you used a **qualifying V-Bucks purchase** (not a gift card / V-Bucks-in-bundle) if you are on the spend path.
4. Make sure every platform purchase is on the **same Epic account**.

## Context

Hope’s bonus skins sit alongside the season’s wider gold push — [Golden Week](/leaks/fortnite-golden-week-november-2026) from **28 Nov**, weekly gold chest prizes, and [Community Day](/leaks/fortnite-community-day-golden-umbrella) on **5 Dec**. Gilded Hunter Hope is a gold-styled variant; it is **not** described as a Pirate Chest drop in the facts we have, so treat chests and this promo as separate tracks.

## Quick FAQ

**How do I get Treasure Hunter Hope for free?**
Either buy **800 V-Bucks** (cumulative from 1 Nov) or activate **Pirate Shop Access** by **5 Dec 3 PM ET / 8 PM UK**. Access grants both skins.

**Does 2,400 V-Bucks give both skins?**
**Yes** — **2,400** covers the **800** and **2,400** thresholds, so you get Treasure Hunter Hope and Gilded Hunter Hope.

**Do gift cards count?**
**No.** Gift cards and bundles that include V-Bucks do not count.

**Do purchases on different platforms add up?**
**Yes**, if they are on the **same Epic account**.

**How long after Pirate Shop Access do the skins arrive?**
Up to **72 hours**.

**Filed:** 24 November 2026. Status: **Watching**.

`,
  },
  {
    slug: 'fortnite-community-day-golden-umbrella',
    title:
      'Fortnite Community Day 5 December — Golden Jonesy, Golden Umbrella & More',
    excerpt:
      'Community Day 5 Dec 2026 — free Golden Jonesy via Twitch Drops live now: link Epic account to Twitch, watch any Drops-enabled Fortnite stream for 2 hours, claim in Twitch Drops inventory. Available until Monday 7 Dec 9 AM ET. Golden Community Umbrella for logging in from 9 AM ET until the chapter event wraps.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-24',
    readTime: 5,
    featured: true,
    image: '/images/guides/stars-of-the-show.webp',
    tags: [
      'fortnite community day',
      'fortnite golden umbrella',
      'fortnite community day rewards',
      'free fortnite umbrella',
      'fortnite community day date',
      'golden jonesy fortnite',
      'fortnite twitch drops golden jonesy',
    ],
    content: `
## Update — 5 December: Golden Jonesy Twitch Drops live

**Golden Jonesy** Twitch Drops are **live now** for Community Day:

1. **Link** your Epic Games account to Twitch
2. **Watch** any **Drops-enabled** Fortnite stream for **2 hours**
3. **Claim** the drop in your **Twitch Drops inventory**, then check Fortnite

Window: **5 December 9:00 AM ET** through **Monday 7 December 9:00 AM ET**. Login rewards (including the **Golden Community ’Brella**) still start from **9:00 AM ET** on **5 December** until the end-of-chapter event wraps.

## Update — 24 November

**Community Day is confirmed for Saturday 5 December 2026.** Epic’s Golden Week / Community Day post lays out the rewards and windows below. Earlier “next week / week of 30 Nov” reporting is superseded by this date.

## What’s confirmed for 5 December

**Golden Community Umbrella (’Brella) and more** — log in on **5 December** any time from **9 AM ET** (**2 PM UK**) until the **end-of-chapter event wraps**. Epic has not published the event’s exact end minute yet, so treat “until it wraps” as the live window.

**Golden Jonesy outfit** — earn it via **Twitch Drops** from **5 December 9 AM ET** (**2 PM UK**) to **7 December 9 AM ET** (**2 PM UK**). Watch eligible Fortnite streams with drops enabled and link your Epic account as usual.

[Chapter 8 Season 1](/leaks/fortnite-chapter-8-season-2-release-date) still starts **5 December 2026**, so Community Day lands on the same calendar day as the chapter wrap / new season transition.

## Golden Week lead-in

**[Golden Week](/leaks/fortnite-golden-week-november-2026)** starts **28 November 2026 at 9 AM ET** (**2 PM UK**) and runs through the end-of-chapter event on **5 December**. All prior Captain-week gold goods return to chests, with **2× Sprite Dust / 2× Sprite XP** and boosted Treasure Hours on **28 Nov**. Epic frames Golden Week as the runway into Community Day.

## The golden umbrella

The new glider is the **Golden Community ’Brella** — a gold take on the Community ’Brella design from the first Community Day. It is earned by **logging in during the 5 Dec window**, not sold as an Item Shop purchase.

## What last Community Day gave (guide only)

The first Fortnite Community Day ran on **Saturday 30 May 2026** during Chapter 7 Season 2. Logging in between **9 AM ET on 30 May** and **9 AM ET on 31 May** unlocked:

- The free **Community 'Brella** — an all‑black common umbrella glider (in‑game description: "Squad up, together.") with a **"Prime (May 30)"** style
- The silver **Reflector** wrap (originally from the 2020 Silver Surfer set files; never released before)

Battle Pass / Crew owners also received an office‑style tie variant of **The Foundation (Reforged)**. Winning a Battle Royale match that day unlocked the **Lemmie Axe** pickaxe, **Space Blaster** wrap, and **Loons** back bling. Twitch drops covered Metal Menace bundle accessories.

Treat the May list as **last time’s rewards** — useful context, not a copy-paste sheet for 5 December beyond what Epic has already named (Golden ’Brella, Golden Jonesy, “and more”).

## How to make sure you get it

1. **Log in** on **5 December** from **9 AM ET / 2 PM UK** until the end-of-chapter event ends for the **Golden Community ’Brella** and more.
2. For **Golden Jonesy**, enable Twitch Drops and watch eligible streams between **5 Dec 9 AM ET** and **7 Dec 9 AM ET**.
3. Watch the [News](/news) hub and in‑game MOTD for any extra surprise rewards Epic adds closer to the day.

## Quick FAQ

**Is the golden umbrella free?**
**Yes** — log in during the **5 December** Community Day window.

**When is Fortnite Community Day?**
**Saturday 5 December 2026**, from **9 AM ET / 2 PM UK** until the end-of-chapter event wraps.

**How do I get Golden Jonesy?**
**Twitch Drops** — link Epic to Twitch, watch a Drops-enabled Fortnite stream for **2 hours**, claim in Twitch Drops inventory. Live **5 Dec 9 AM ET** to **7 Dec 9 AM ET**.

**What is Golden Week?**
The final treasure week starting **28 Nov** — details on the [Golden Week page](/leaks/fortnite-golden-week-november-2026).

**Filed:** 23 November 2026. **Updated:** 5 December 2026. Status: **Watching** (Drops live through 7 Dec 9 AM ET).
`,
  },
  {
    slug: 'fortnite-aim-assist-update-november-2026',
    title:
      'Fortnite Aim Assist Update (Nov 2026): PC Controller Buff & Precision Changes',
    excerpt:
      'Epic’s aim assist changes reported 23 Nov 2026: more consistent close-range assist, a small PC controller buff to match consoles, and less sticky precision tracking on fast-moving targets. How to tweak strength in Settings.',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-11-23',
    confirmedDate: '2026-11-23',
    readTime: 3,
    image: '/images/guides/secret-weapon.webp',
    tags: [
      'fortnite aim assist update',
      'fortnite aim assist nerf',
      'fortnite pc controller aim assist',
      'fortnite precision aim assist',
      'fortnite aim assist settings',
    ],
    content: `
## What changed

Epic’s aim assist changes, reported on **23 November 2026**, adjust how controller assist feels in close fights and how precision tracking sticks to fast targets. No patch number or percentage figures were published with the notes summarised here — just the behaviour changes below.

## More consistent close range

Aim assist is now **more consistent at close range**. In practice that should make shotgun and SMG fights feel steadier when you are already on top of an opponent: less of the old “sometimes sticky, sometimes floaty” variance when both players are in each other’s face.

That does **not** mean every close fight is easier. Consistency cuts both ways — opponents on controller get the same closer‑range stabilisation. Expect fewer wild swings from assist alone and more of the outcome decided by movement, peeks, and shot timing.

## PC controller now matches consoles

**PC controller** aim assist received a **small buff** so its strength **matches consoles**. Previously, PC controller assist was **weaker** than console assist. If you play Fortnite with a pad on PC, this is the change aimed at you: parity with console strength rather than a brand‑new PC‑only system.

Console players should not expect a large console‑side buff from this line item — the headline is bringing PC pad strength up to the console baseline.

## Precision assist is less sticky on fast targets

**Precision** aim assist is less “sticky” on **fast‑moving** targets. The **maximum tracking speed is unchanged**, but you may need **larger right‑stick movements** to stay on quick targets.

Read that as a trade‑off, not a simple nerf or buff: tracking ceiling stays the same, but the stick work to hold a strafing or jump‑peeking opponent is more on you. Slow, predictable peeks should feel closer to before; high‑speed tracking will feel less magnetised.

## How to adjust aim assist strength

From Epic’s help article:

1. Open **Settings**
2. Go to **Controller** options
3. Open **Sensitivity**
4. Set **Use Advanced Options** to **ON**
5. Set **Aim Assist strength**
6. Hit **Apply**

Not all settings appear on every platform. If you do not see Advanced Options or Aim Assist strength, check you are on a controller profile and that your platform exposes those toggles.

After tweaking, run a few Creative or Team Rumble fights before ranked — small strength changes feel bigger once precision stickiness is reduced.

## Quick FAQ

**Was aim assist nerfed or buffed?**
Both, depending on the layer: **close‑range consistency** improved, **PC controller** got a **small buff** toward console parity, and **precision** tracking on **fast** targets feels **less sticky** (same max tracking speed, more stick input needed).

**Does PC controller aim assist now match console?**
According to Epic’s notes as reported, **yes** — PC controller strength was brought in line with consoles.

**How do I change aim assist strength?**
**Settings → Controller → Sensitivity → Use Advanced Options ON → Aim Assist strength → Apply.** Availability varies by platform.

**Shipped / reported:** 23 November 2026.
`,
  },
  {
    slug: 'fortnite-crash-spyro-persona-5-royal-return-dates',
    title:
      'Crash Bandicoot, Spyro & Persona 5 Royal Return to Fortnite: Shop Dates (22–25 Nov)',
    excerpt:
      'Crash Bandicoot & Spyro, Overwatch Wave 1, and Privateer Oscar landed with the 22 Nov reset. Cardamom Sidekick landed 23 Nov. Persona 5 Royal actually returned with the 25 Nov shop (00:00 UK) — a day later than the 24 Nov window first expected from Epic’s reel.',
    category: 'shop',
    status: 'watching',
    date: '2026-11-25',
    readTime: 5,
    featured: true,
    image: '/images/guides/crash-bandicoot-featured.webp',
    tags: [
      'crash bandicoot fortnite return',
      'spyro fortnite return',
      'persona 5 fortnite return',
      'joker fortnite skin return',
      'fortnite item shop november 22',
      'fortnite item shop november 25',
      'privateer oscar fortnite skin',
      'overwatch wave 1 fortnite return',
    ],
    content: `
## 25 Nov update — Persona 5 Royal returned

**Persona 5 Royal** returned with the **25 November 2026** Item Shop reset (**00:00 UK** / **7 PM ET on 24 Nov**) — **one day later** than the **24 Nov** window first expected from Epic’s shop reel. Live shop data lists the **Persona 5 Royal Bundle** at **3,800 V‑Bucks**, with **Joker** and **Panther** at **1,800** each and **Morgana** Sidekick at **1,500**. Full 25 Nov shop rundown: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks). Confirm leave timers on the [Item Shop tracker](/tools/item-shop).

## 22 Nov update — Crash, Spyro, Wave 1 & Oscar landed a day late

According to the leaked **22 November** shop, **Crash Bandicoot & Spyro**, **Overwatch Wave 1**, and **Privateer Oscar** (now as a full bundle) arrived with the **22 Nov** reset — **one day later** than the first **21 Nov** reports. **Gorillaz** and **ICON Lachlan & Rubius** were also in that shop.

Leaks on **18–19 November** had originally put Crash, Spyro, Privateer Oscar, and Wave 1 on the **21 November** reset. After that reset: Crash, Spyro, and Privateer Oscar were **not** in the live shop, and Wave 1 outfits did **not** return as standalone BR rows that day — **D.Va / Mercy / Tracer / Genji** only showed as **Rocket Racing car skins** inside the **Porsche Cayenne Turbo Electric + Overwatch** pack. **Kiriko & Widowmaker** (Wave 2) remain live — [Kiriko & Widowmaker](/leaks/fortnite-overwatch-wave-2-kiriko-widowmaker).

Times below are the daily **Item Shop reset at 00:00 UK (GMT)** = **7:00 PM ET the previous evening**. Confirm tiles on the [Item Shop tracker](/tools/item-shop).

## At a glance — late November

| Date (UK reset) | What’s slated | Status |
| --- | --- | --- |
| Sat **21 Nov** | Overwatch Wave 2 — **Kiriko & Widowmaker** | **Shipped** · [page](/leaks/fortnite-overwatch-wave-2-kiriko-widowmaker) |
| Sat **21 Nov** | **Crash & Spyro** · **Privateer Oscar** · Wave 1 BR return | **Missed 21 Nov** — landed **22 Nov** |
| Sun **22 Nov** | Crash & Spyro · Privateer Oscar bundle · Wave 1 · Gorillaz · Lachlan & Rubius | **Landed** (leaked shop) |
| Mon **23 Nov** | **Cardamom** Sidekick (plus Phineas & Ferb / PotC / Harvest) | **Landed** · [shop page](/leaks/upcoming-item-shop-leaks) |
| Tue **24 Nov** | **Persona 5 Royal** (Epic reel expectation) | **Missed 24 Nov** — landed **25 Nov** |
| Wed **25 Nov** | **Persona 5 Royal** return | **Landed** · [shop page](/leaks/upcoming-item-shop-leaks) |

## Crash Bandicoot & Spyro — 22 Nov return

First drop: **28 Aug 2026** → left **11 Sep 2026**. **Crash** = outfit (+ **Crash Classic** / **LEGO** styles). **Spyro** = **Sidekick**, not an outfit.

Last shop menu (reference only; confirm return prices on the [Item Shop tracker](/tools/item-shop)):
- Crash outfit (with Bandicoot wrap) — **1,500 V‑Bucks**
- Spyro Sidekick — **1,500**
- **Wumpa Mace** pickaxe — **800**
- **Aku Aku** back bling — **600**
- Bandicoot wrap — **500**
- Crash’s Victory emote — **500**
- Full bundle — **3,000**

## Persona 5 Royal — returned 25 Nov

Epic’s **18 Nov** next‑wave reel had pointed at **24 November**; the set actually returned on **25 November** (**00:00 UK**). First sold **25 Sep 2026** (7pm ET); previously last seen around **early October 2026**.

Catalogue: **Joker**, **Ann Takamaki (Panther)**, transformation / Showtime emotes, **Shujin Academy** / **Carmen’s Heart** back blings, **Silver Dagger** / **Carmen’s Heart Flail** pickaxes, Eyes wraps, **Morgana** Sidekick, **Morgana Slippers**, Festival kit pieces, **"Life Will Change"** Jam Track. Current **Persona 5 Royal Bundle** price: **3,800 V‑Bucks**.

## Privateer Oscar + Captain’s Day

Oscar was first leaked for the **21 Nov** shop ahead of **Captain’s Day** on **22 Nov**, then landed as a **full bundle** with the **22 Nov** reset according to the leaked shop. Buying the outfit is **not required** for Captain’s Day. Cadence: [Captain’s Days](/leaks/captain-days-content-stack).

## Quick FAQ

**Did Crash and Spyro return on 21 Nov?**
**No** — they missed that reset and landed with the **22 Nov** shop according to leaks.

**Did Persona 5 Royal return on 24 Nov?**
**No** — it returned with the **25 Nov** shop (**00:00 UK**), a day after the reel expectation.

**Do I need Oscar for Captain’s Day?**
**No.** See [Captain’s Days](/leaks/captain-days-content-stack).

**Is Spyro a skin?**
**Sidekick**, not a wearable outfit. **Crash** is the outfit.

**Updated:** 25 November 2026.
`,
  },
  {
    slug: 'jurassic-park-jeep-wrangler-fortnite',
    title: 'Jurassic Park x Jeep Wrangler Fortnite Collab — Out Now (Car Body)',
    excerpt:
      'Shipped: Jurassic Jeep Wrangler is live as a Rocket Racing / car body with Staff and Tour wheels. Body offer around 2,000 V-Bucks; individual wheels 400. Still in the 21 Nov shop rotation.',
    category: 'shop',
    status: 'shipped',
    date: '2026-11-17',
    confirmedDate: '2026-11-18',
    readTime: 2,
    featured: true,
    image: '/images/guides/jurassic-jeep-wrangler-featured.webp',
    tags: [
      'jurassic park fortnite',
      'jurassic park jeep fortnite',
      'fortnite jeep wrangler',
      'fortnite item shop 18 november',
      'jurassic jeep wrangler fortnite',
    ],
    content: `
## Out now

**Jurassic Jeep® Wrangler** hit the Item Shop with the **18 November 2026** reset (**00:00 UK** / **7:00 PM ET on 17 Nov**). Still listed in the **21 Nov** shop feed.

Live tiles: [Item Shop tracker](/tools/item-shop).

## What’s in it (confirmed)

| Offer | Contents | V‑Bucks (shop feed) |
| --- | --- | --- |
| Jurassic Jeep® Wrangler | Car **body** + wheel | **~2,000** |
| Jurassic Jeep® Wrangler wheel | Default wheel | **400** |
| Staff wheel | Style wheel | **400** |
| Tour wheel | Style wheel | **400** |

This is a **vehicle / Rocket Racing body**, not a BR outfit. No Jurassic Park character skins shipped with this drop.

## Still open

- How long the Jeep stays in rotation
- Whether Epic adds more Jurassic cosmetics later

## Links

- [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)
- [Item Shop tracker](/tools/item-shop)

**Shipped:** 18 November 2026. **Updated:** 21 November 2026.
`,
  },
  {
    slug: 'fortnite-game-awards-2026-nominations',
    title: 'Fortnite at The Game Awards 2026: Best Ongoing Game Nomination',
    excerpt:
      'Fortnite is nominated for Best Ongoing Game at The Game Awards 2026 alongside Arc Raiders, No Man’s Sky, Final Fantasy XIV, and The Witcher 3: Wild Hunt. No Best Community Support nomination.',
    category: 'season',
    status: 'watching',
    date: '2026-11-17',
    readTime: 2,
    image: '/images/guides/stars-of-the-show.webp',
    tags: [
      'fortnite game awards 2026',
      'best ongoing game 2026',
      'the game awards 2026 nominees',
      'fortnite best ongoing game',
    ],
    content: `
## Nomination (official)

Fortnite is nominated for **Best Ongoing Game** at **The Game Awards 2026**.

**Category nominees:**
- Fortnite
- Arc Raiders
- No Man’s Sky
- Final Fantasy XIV
- The Witcher 3: Wild Hunt

Fortnite did **not** receive a **Best Community Support** nomination.

No ceremony predictions here — update if Epic or TGA post new details that matter for players.

**Updated:** 21 November 2026.
`,
  },
  {
    slug: 'hello-neighbor-fortnite-collab',
    title: 'Hello Neighbor x Fortnite — Confirmed Coming Soon (Theodore Teased)',
    excerpt:
      'Official: Hello Neighbor is coming to Fortnite. Epic Games Store and Neighbor Games teased Theodore Peterson on 14 Nov 2026; coverage also points at an EGS gift-with-purchase plus a possible Item Shop route. No release date, prices, or full cosmetic roster yet — still not in the shop as of 26 Nov.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-14',
    confirmedDate: '2026-11-14',
    readTime: 5,
    featured: true,
    tags: [
      'hello neighbor fortnite',
      'hello neighbor fortnite skin',
      'hello neighbor x fortnite collab',
      'fortnite hello neighbor release date',
      'hello neighbor epic games store gift',
      'theodore peterson fortnite',
      'hello neighbor fortnite when',
    ],
    content: `
## Status — 26 November

**Hello Neighbor x Fortnite is confirmed as coming soon** — not a pure datamine guess. As of **26 November 2026** there is still **no** live Item Shop tile, **no** public V‑Buck price, and **no** dated shop day from Epic. Treat every “drops on X date” post as speculation until tiles appear on the [Item Shop tracker](/tools/item-shop).

## What was announced (14 Nov)

On **14 November 2026**, the **Epic Games Store** posted a short teaser framed like a Fortnite loading screen, with **Theodore Peterson** (the Neighbor) climbing through a window. The official **Hello Neighbor / Neighbor Games** account followed up asking where Theodore is dropping and stating **Hello Neighbor is coming to Fortnite**. Publisher **tinyBuild** amplified the same tease.

That moves this out of “encrypted set only” territory: the **IP crossover is official**. What is **not** official yet is the exact cosmetic list, the shop day, or the EGS offer fine print.

## How you might unlock it

Coverage of the same-day tease points at two possible routes (details still incomplete):

1. **Epic Games Store gift‑with‑purchase** — buy / claim a Hello Neighbor title (or related offer) on EGS → Fortnite reward  
2. **Item Shop** — a paid V‑Buck row if Epic also sells the set normally  

Neither path has a published start date, qualifying SKU list, or reward name from Epic’s Fortnite news blog yet. Similar recent GWP-style collabs on this site: **[Ember & Blade / Shadow of Ariella](/leaks/upcoming-item-shop-leaks)** (EGS pre-order bonus; pre-order by **7 Jan 2027**; Item Shop when EA launches **8 Jan 2027**).

## Who is Theodore?

**Theodore Peterson** is the Neighbor — purple sweater, moustache, the antagonist from the Hello Neighbor games. The teaser and key art put him front and centre, so he is the safe headline expectation for whatever ships. Epic has **not** said whether he is:

- a playable **Outfit**
- an **NPC** / limited-time map presence
- only a **promotional** cosmetic via EGS

Do not buy V‑Bucks or an EGS game solely on fan bundle mockups — wait for Epic’s offer text.

## What is still unknown

| Claim | Status |
| --- | --- |
| Hello Neighbor is coming to Fortnite | **Confirmed** (EGS + Neighbor Games, 14 Nov) |
| Theodore is the teaser focus | **Confirmed** in the tease |
| Exact release date | **Unknown** |
| Full cosmetic roster / prices | **Unknown** |
| EGS GWP rules (which purchase, what reward) | **Unconfirmed** |
| Item Shop row in addition to GWP | **Unconfirmed** |
| Tie-in to **5 Dec** chapter wrap | **Speculation only** — same calendar week is crowded ([Community Day](/leaks/fortnite-community-day-golden-umbrella) / [Chapter 8](/leaks/fortnite-chapter-8-season-2-release-date)), but Epic has not linked Hello Neighbor to that day |

## What to ignore

- Viral “Hello Neighbor Fortnite trailers” that are Blender / UEFN fan edits  
- Fake early-access codes or “free unlock” Creative maps  
- Specific shop dates that are not on Epic, EGS, or the live tracker  

## Quick FAQ

**Is Hello Neighbor coming to Fortnite?**
**Yes** — officially teased as **coming soon** on **14 Nov 2026**.

**When does it release?**
**Not announced.** Still absent from the live shop as of **26 Nov**.

**Is Theodore a skin?**
**Expected** to headline the collab, but Epic has not published an outfit card yet.

**Is it free?**
Possibly via an **EGS gift‑with‑purchase** — or paid in the Item Shop — or both. Rules are not published.

**Will it land before Chapter 8?**
Unknown. Do not assume a **5 Dec** drop just because the chapter flips that day.

## What to watch next

1. EGS store page / Fortnite news for the real GWP terms  
2. Live tiles on the [Item Shop tracker](/tools/item-shop)  
3. Rolling calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)

**Filed:** 14 November 2026. **Updated:** 26 November 2026. Status: **Watching** (crossover confirmed; cosmetics / date pending).
`,
  },
  {
    slug: 'pirate-hatsune-miku-fortnite-bundle',
    title: 'Cap’n Hatsune Miku Fortnite Bundle — Out Now (2,200 V-Bucks), Emote 500',
    excerpt:
      'Cap’n Hatsune Miku is live in the Item Shop: outfit + Miku’s Treasure for 1,500 V-Bucks, full Miku Sets Sail! bundle 2,200 (saves 1,900 vs singles). Emote Miku Miku ni Shite Ageru♪ is 500. Shop data lists the section through 14 Dec 2026. Friendship Villa + Solid Gold Miku chests are the BR beat.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-14',
    confirmedDate: '2026-11-15',
    readTime: 6,
    featured: true,
    image: '/images/guides/capn-hatsune-miku-hero.webp',
    tags: [
      'pirate hatsune miku fortnite',
      'capn hatsune miku fortnite',
      'hatsune miku fortnite price',
      'capn hatsune miku price',
      'hatsune miku fortnite bundle',
      'miku miku ni shite ageru fortnite emote',
      'miku sets sail fortnite',
      'hatsune miku fortnite release date',
    ],
    content: `
## Out now

**Cap’n Hatsune Miku** (set: **Miku Sets Sail!**) flipped with the shop reset at **00:00 UK on 15 November 2026** (**7:00 PM ET / 4:00 PM PT on 14 Nov**). Icon Series pirate-captain look — in-game line: “All aboard the friend ship!” — with an **Emissive** style option for the glow.

Confirm live tiles and leave times on the [Item Shop tracker](/tools/item-shop).

## Prices (confirmed)

| Offer | What’s in it | V‑Bucks |
| --- | --- | --- |
| Cap’n Hatsune Miku | Outfit + **Miku’s Treasure** back bling | **1,500** |
| Cap’n Hatsune Miku **bundle** | Outfit, Treasure, **Miku’s Anchor Floatie**, **Miku Miku ni Shite Ageru♪**, **Miku’s Mic**, **CONNECT:COMMUNE** Jam Track | **2,200** (was 4,100) |
| Miku Miku ni Shite Ageru♪ | Emote (also in the big bundle) | **500** |
| Miku’s Anchor Floatie | Pickaxe | **800** |
| Miku’s Mic | Mic / Festival kit pieces | **800** |
| CONNECT:COMMUNE | Jam Track (FLAVOR FOLEY ft. Hatsune Miku) | **500** |
| Miku’s Treasure | Back bling alone | **400** |
| Miku’s Beam Wheels | Car wheels | **700** |
| Hatsune Miku Cyclone Bundle | Car body pack (separate from the outfit bundle) | **1,500** |

**Bundle math:** buying the main extras à la carte lands around **4,100 V‑Bucks**; the **2,200** bundle saves about **1,900**. Outfit-only shoppers can stay on the **1,500** offer. Short on V‑Bucks? [V‑Bucks calculator](/tools/vbucks-calculator).

## How long is she in shop?

Shop feed data currently lists the Hatsune Miku section through **14 December 2026** (leave at that day’s reset — **7:00 PM ET**). Epic can change rotations; treat the date as the plan, not a promise.

## Friendship Villa + Week 3 captains

Same weekend, **Hatsune Miku & Kasane Teto** take over BR: **Friendship Villa** on Crossbones Isle, arrival trailer/key art around **2:00 PM UK on 15 Nov**. Full beat: [Kasane Teto & Friendship Villa](/leaks/kasane-teto-fortnite-music-pass-friendship-villa) · [map](/fortnite-map).

## Solid Gold Miku from chests (not the shop skin)

**Week 3 Treasure Prizes** include **Solid Gold Hatsune Miku** and **Miku’s Takarabako** as **chest** rewards — separate from Cap’n Miku in the Item Shop. Details: [chest prizes week 3–4](/leaks/fortnite-pirate-chest-prizes-week-3-4) · odds: [Pirate Shop odds](/leaks/pirate-shop-odds).

## Not the 2025 Miku outfit

The original **Hatsune Miku** (Jan 2025) is a different cosmetic. Cap’n is a **new** outfit — owning the old one does not unlock this look.

## Pirate Shop Access

If your **Pirate Shop Access** window is active, look for **Claim** on eligible shop rows in-client. Guide: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

## Related

- [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)
- [TWINDRILL DIVA / Kasane Teto Music Pass](/leaks/kasane-teto-fortnite-music-pass-friendship-villa)
- [Captain’s Days stack](/leaks/captain-days-content-stack)

**Shipped:** 15 November 2026.
`,
  },
  {
    slug: 'ishowspeed-pirate-speedy-fortnite-skin',
    title: 'IShowSpeed Pirate Speedy Fortnite Skin — Out Now, Price (1,500 / 1,800 V-Bucks)',
    excerpt:
      'IShowSpeed’s One Piece–themed Pirate Speedy outfit hit the Fortnite Item Shop at midnight UK on 14 Nov 2026 (7pm ET 13 Nov). The skin costs 1,500 V-Bucks and the full bundle 1,800 V-Bucks.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-13',
    confirmedDate: '2026-11-14',
    readTime: 4,
    featured: true,
    image: '/images/guides/pirate-speedy-featured.webp',
    tags: [
      'ishowspeed fortnite skin',
      'pirate speedy fortnite',
      'ishowspeed one piece skin release date',
      'ishowspeed fortnite bundle',
      'ishowspeed item shop time',
      'ishowspeed fortnite price',
    ],
    content: `
## Out now — prices

Released **14 November 2026, 00:00 UK** (**7:00 PM ET** on 13 Nov).

**Prices (confirmed):** **1,500 V‑Bucks** for the outfit; **1,800 V‑Bucks** for the full bundle. Check the [Item Shop tracker](/tools/item-shop) if the row is still up.

## Bundle contents

- **Outfit** — Pirate Speedy / Pirate D. Speedy
- **Back Bling** — Speed’s Coin
- **Pickaxe** — Speed’s Pirate Blade
- **Emote** — IShowFlip

Live tiles: [Item Shop tracker](/tools/item-shop) · rolling list: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks).

## Not the old Icon Series skin

This is a **separate** collab outfit from Speed’s **original Icon Series skin** (December 2025) and is unrelated to **Monkey D. Luffy**.

## Pirate Shop Access

If you have an active **Pirate Shop Access** window, look for the **Claim** button in-game. Guide: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

**Shipped:** 14 November 2026.
`,
  },
  {
    slug: 'fortnite-overwatch-wave-2-kiriko-widowmaker',
    title: 'Kiriko & Widowmaker Fortnite — Out Now (Overwatch Wave 2 Prices)',
    excerpt:
      'Out now: Kiriko and Widowmaker went live with the 21 Nov 00:00 UK reset (7 PM ET on 20 Nov) after an evening trailer on the 20th. Outfit rows 1,600 V-Bucks each; combined Widowmaker & Kiriko bundle 2,400 (was 5,000). Perfect Night (LE SSERAFIM) Jam Track is 500. Still in the 21 Nov shop.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-13',
    confirmedDate: '2026-11-21',
    readTime: 4,
    featured: true,
    image: '/images/guides/kiriko-featured.webp',
    tags: [
      'kiriko fortnite',
      'fortnite overwatch collab wave 2',
      'widowmaker fortnite skin',
      'overwatch wave 2 fortnite',
      'kiriko fortnite release date',
      'widowmaker fortnite',
      'kiriko widowmaker fortnite release date',
      'overwatch fortnite november 20',
      'perfect night fortnite jam track',
      'le sserafim fortnite',
      'kiriko fortnite emote',
      'overwatch wave 1 fortnite return',
    ],
    content: `
## Out now — 21 November

**Kiriko** and **Widowmaker** (Overwatch Wave 2) flipped with the **21 November 2026** Item Shop reset (**00:00 UK** / **7:00 PM ET on 20 Nov**) following a release trailer on the evening of **20 Nov**. Still live in the **21 Nov** shop.

Confirm tiles: [Item Shop tracker](/tools/item-shop).

## Prices (confirmed)

| Offer | What’s in it | V‑Bucks |
| --- | --- | --- |
| Kiriko | Outfit + **Kiriko’s Kitsune** + **Kiriko’s Kunai** | **1,600** |
| Widowmaker | Outfit + **Widowmaker’s Fang** + **Widow’s Kiss** | **1,600** |
| Widowmaker & Kiriko bundle | Both outfits + kits + **Kitsune Slippers** + **Ofuda Whirlwind** + **Widowmaker’s Salute** | **2,400** (was **5,000**) |
| Ofuda Whirlwind | Emote | **300** |
| Kitsune Slippers | Kicks | **1,000** |
| Kiriko’s Kitsune | Back bling | **400** |
| Kiriko’s Kunai | Pickaxe | **500** |
| Widowmaker’s Salute | Wrap | **500** |
| Widowmaker’s Fang + Widow’s Kiss | Pickaxe + back bling | **800** |
| Perfect Night | Jam Track — **LE SSERAFIM** | **500** |
| Porsche Cayenne Turbo Electric + Overwatch | Car pack (includes Wave 1 **car skins**) | **2,400** |

## Wave 1 note (21 Nov)

Standalone **D.Va / Mercy / Tracer / Genji** BR outfits did **not** return on **21 Nov**. Those names appear as **Rocket Racing car skins** inside the Porsche + Overwatch pack. Crash / Spyro / Oscar also missed that reset — [watch page](/leaks/fortnite-crash-spyro-persona-5-royal-return-dates).

## File history (pre-ship)

Wave 2 first showed in **13 Nov** files. Pre-launch dumps listed glowing Kiriko kit, kitsune kicks with footprints, cloth physics / LEGO style, and Widowmaker as the second hero (earlier guesses had floated Juno).

**Shipped:** 21 November 2026. **Updated:** 21 November 2026.
`,
  },
  {
    slug: 'scott-pilgrim-fortnite-collab-leak',
    title:
      'Scott Pilgrim x Fortnite — Out Now: Scott & Ramona Bundle Price (3,200 VB)',
    excerpt:
      'Shipped: Scott Pilgrim and Ramona Flowers hit the Item Shop at 00:00 UK on 29 Nov 2026 (7 PM ET 28 Nov), as Epic’s preview said. Scott Pilgrim & Ramona Flowers bundle is 3,200 V-Bucks. Individual item prices not reported here. Graphic-novel looks; named file cosmetics listed below.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-25',
    confirmedDate: '2026-11-29',
    readTime: 7,
    featured: true,
    image: '/images/guides/block-party.webp',
    tags: [
      'scott pilgrim fortnite',
      'scott pilgrim fortnite out now',
      'scott pilgrim fortnite trailer',
      'ramona flowers fortnite',
      'ramona flowers fortnite skin',
      'scott pilgrim fortnite price',
      'scott pilgrim ramona bundle 3200',
      'fortnite scott pilgrim skins',
      'scott pilgrim cup fortnite',
      'fortnite lego style collab',
      'power of love sword fortnite emote',
    ],
    content: `
## Update — 29 November: shipped

**Scott Pilgrim** and **Ramona Flowers** are **live** in the Item Shop. They arrived at **00:00 UK on 29 November 2026** (**7 PM ET on 28 November**), matching Epic’s weekly Item Shop preview. The **Scott Pilgrim & Ramona Flowers** bundle is **3,200 V-Bucks**. Individual item prices were **not reported** in the sources we track — confirm singles on the [Item Shop tracker](/tools/item-shop).

Shop calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks).

## Path to ship

Epic’s **weekly Item Shop preview** (posted **26 November 2026**) dated the set for **“November 28”** on the **US** shop card — **7 PM ET on 28 Nov** = **00:00 UK on 29 Nov**. That preview dating held. Earlier outlet posts that said **8 PM ET on 29 Nov** were wrong.

On **25 November 2026**, Fortnite Competitive ran a **Scott Pilgrim Cup**. Top finishers could earn the **Scott Pilgrim** outfit, **Scott’s 1-UP** Back Bling, and a **Scott!** emoticon **early**, before the shop drop. Formats reported: Solo / Duos across Reload (Mobile) and Battle Royale / Zero Build. Eligibility notes from outlet coverage of the Compete tab: age **13+**, account level **50+**, and **2FA** enabled.

A **full in-game showcase** of Scott and Ramona circulated on the evening of **24 November**, after Epic’s trailer.

## Creator background (24 Nov)

Creator **Bryan Lee O’Malley** shared how the collab came together: talks between **Epic** and **Universal** started in **2024**, and the actual work came together over the past **~6 months**. Whether there is a **Wave 2** is up to Epic, not him. Context: in **July 2024** he had publicly said he told Universal to pursue a Fortnite collab if they wanted to.

## Update — 24 November: official trailer

Around **2 PM UK on 24 November 2026**, Epic released the **official Scott Pilgrim x Fortnite trailer** and revealed the **Scott Pilgrim** and **Ramona Flowers** outfits with **in-game images**. These are the **graphic novel** looks, not live-action likenesses.

## Earlier teaser — 23 Nov

Around **5:10 PM UK on 23 November 2026**, teaser artwork showed **Scott Pilgrim** and **Ramona Flowers** in their anime‑style look skydiving, with the tagline **"Romanticizing the dive."** That was the first public teaser after the file leak; the **24 Nov** trailer is the official confirmation.

## What was reportedly found (12 Nov files)

- Hidden **male skin** (now confirmed as **Scott Pilgrim**)
  - **Custom lobby pose** and a **LEGO** style
  - **Bass guitar** cosmetic (Scott plays bass)
  - **Comic/anime‑style shading**
  - An **emote** that uses a **sword prop** with **hearts** floating off it (echoing the “Power of Love” sword), with **Love**, **Energy**, and **Hilt** effects
  - A **back bling** with a matching **hilt effect**
- Hidden **female skin** (now confirmed as **Ramona Flowers**)
  - **Custom lobby pose** and **LEGO** style
  - **Goggles Off** style, plus **Blue** and **Teal** styles
  - Comes with **drums**, a **back bling**, and **two pickaxes**; the second pickaxe shows **star** and **speed‑line** effects

## Named cosmetics (in new cosmetics / files)

Outfits and matching gear named in Fortnite’s cosmetics feed (added **24 November 2026**). The **Scott Pilgrim** and **Ramona Flowers** outfits are in the live shop as part of the **3,200** V-Bucks bundle. Whether every row below appeared as its own shop tile in the **29 Nov** rotation is **not fully itemised here** — confirm live offers on the [Item Shop tracker](/tools/item-shop).

| Item | Type |
| --- | --- |
| **Scott Pilgrim** | Outfit |
| **Ramona Flowers** | Outfit |
| **The Power of Love** | Pickaxe |
| **Scott's Bass** | Pickaxe / back bling rows |
| **Large Hammer** | Pickaxe |
| **Titanium Baseball Bat** | Pickaxe |
| **Ramona's Drumsticks** | Pickaxe / back bling rows |
| **Power of Love Portal** | Back bling |
| **Scott's 1-UP!** | Back bling |
| **Subspace Suitcase** | Back bling |
| **Love's Level Up** | Emote |
| **Scott!** | Emoticon |

Trailer / showcase still support **LEGO** styles, Ramona **Goggles Off** / colour styles, and comic-style shading.

## Confidence table

| Claim | Status |
| --- | --- |
| Official Scott Pilgrim & Ramona Flowers outfits | **Shipped** (29 Nov 00:00 UK) |
| Shop timing matched Epic preview | **Confirmed** |
| **Scott Pilgrim & Ramona Flowers** bundle **3,200** V-Bucks | **Live** |
| Named pickaxes / blings / Love's Level Up in cosmetics feed | **In files** (shop tile coverage cautious) |
| Scott Pilgrim Cup early unlocks | **Reported** (25 Nov Compete) |
| Individual item V‑Buck prices | **Not reported** here |

## FAQ

**Is Scott Pilgrim in Fortnite yet?**
**Yes** — live since **00:00 UK on 29 November 2026** (**7 PM ET on 28 Nov**).

**How much does the bundle cost?**
The **Scott Pilgrim & Ramona Flowers** bundle is **3,200 V-Bucks**. Individual prices were not reported in the sources we track — check the [Item Shop tracker](/tools/item-shop).

**Could you unlock Scott early?**
Competitive players may have unlocked **Scott** early via the **25 Nov** Scott Pilgrim Cup (outfit, **Scott’s 1-UP**, **Scott!** emoticon reported).

**Graphic novel or live-action?**
**Graphic novel** looks — confirmed in Epic’s trailer.

## Related

- Live tiles: [Item Shop tracker](/tools/item-shop) · calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)
- Same‑week: [DDLC shipped](/leaks/doki-doki-literature-club-fortnite-leak) · [Puss shipped](/leaks/puss-in-boots-fortnite-collab-leak)

**Filed:** 12 November 2026. **Shipped:** 29 November 2026. Status: **Shipped**.
`,
  },
  {
    slug: 'puss-in-boots-fortnite-collab-leak',
    title:
      'Puss in Boots x Fortnite — Death Outfit & Puss Sidekick Now in the Item Shop',
    excerpt:
      'Shipped: Puss in Boots live since 00:00 UK 27 Nov 2026. Bundle 2,400 V-Bucks; Death+Sickles 1,500; Sidekick 1,500; Slippers 1,000; Sickles 500; Stalking Death 400; Bounty in Boots 300. Listed through 3 Dec 23:59 UTC.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-26',
    confirmedDate: '2026-11-27',
    readTime: 6,
    featured: true,
    image: '/images/guides/treasure-hunters.jpg',
    tags: [
      'puss in boots fortnite',
      'puss in boots fortnite leak',
      'death wolf fortnite',
      'fortnite sidekick',
      'puss in boots fortnite skin',
      'death fortnite outfit',
      'puss in boots fortnite 27 november',
      'puss in boots fortnite price',
      'puss in boots fortnite 2400',
      'death fortnite back bling',
    ],
    content: `
## Update — 27 November: Death fur graphics note

Epic acknowledged that **Death’s fur** looks worse on **low graphics** settings and called it **“a known issue that we are looking into.”** No fix date has been announced yet.

## Update — 27 November: shipped

**Puss in Boots x Fortnite is live.** Epic posted a **release promo on 26 November 2026** saying the collab was available that night, and the set hit the Item Shop at **00:00 UK on 27 November 2026** (**7 PM ET on 26 Nov**). Live shop data lists the set under a **Puss In Boots** tab through **3 December 2026, 23:59 UTC** (**6:59 PM ET**). Confirm leave timers on the [Item Shop tracker](/tools/item-shop).

Shop calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks).

## Path to ship (file history)

**Death (Puss in Boots)** and the **Puss in Boots** Sidekick first appeared in Fortnite’s **new cosmetics** feed on **25 November 2026**. A **teaser trailer** and **in-game showcase** circulated the same day. The set was **not** in the **26 Nov 00:00 UK** rotation; it landed on the next reset (**27 Nov 00:00 UK**). Showcase detail that held: the **Puss Sidekick** has its **own emote** and **voice lines** (happy / angry moods among them), matching earlier file reports of lines in **12 languages**.

## Why Death is the outfit and Puss is the Sidekick

*Puss in Boots: The Last Wish* gives Fortnite two very different body types:

- **Death** — tall hooded wolf → fits a normal **Outfit** skeleton (fur, tail, hood, custom head)
- **Puss** — small bipedal cat → fits Fortnite’s **Sidekick** companion slot (follows you; not a playable skin)

Epic has used the same split before: **Spyro**, **Morgana** (Persona), and other licensed critters as Sidekicks while a humanoid lead takes the outfit row. So “Puss in Boots collab” here does **not** mean Puss is a wearable skin — **Death** is the locker outfit; **Puss** is the companion.

## What’s in the set

**Death outfit**
- The wolf **Death** look from *The Last Wish* (earlier file label: “Wolf Warrior”)
- Matching **back bling** (**Bounty in Boots**) and **pickaxe** (**Death's Sickles**)
- **Custom lobby pose** · **LEGO** style · **Hood** style
- **Glowing** head / body effects · custom non‑human head skeleton
- **Stalking Death** traversal emote (special version when used with Death)

**Puss Sidekick**
- Furry two‑legged companion (feather / beard materials)
- Matching **Puss in Slippers** kicks
- Styles: **Sword**, **Hat Off**
- Its **own emote**
- **Voice lines in 12 languages**, moods such as **happy** and **angry**

## Live prices (27 Nov shop)

From the live Item Shop feed. The **Puss in Boots Bundle** is **2,400 V-Bucks** (shop “regular” sum **4,700** if you bought the separate rows — about **2,300** saved on paper).

| Offer | Contents | V-Bucks |
| --- | --- | --- |
| **Puss in Boots Bundle** | Death + Sickles + Puss Sidekick + Slippers + Stalking Death + Bounty in Boots | **2,400** |
| **Death (Puss in Boots)** | Outfit **+ Death's Sickles** | **1,500** |
| **Puss in Boots** | Sidekick alone | **1,500** |
| **Puss in Slippers** | Kicks | **1,000** |
| **Death's Sickles** | Pickaxe alone | **500** |
| **Stalking Death** | Emote | **400** |
| **Bounty in Boots** | Back bling | **300** |

**Leaving (shop listing):** **3 December 2026, 23:59 UTC** — two days before the **[5 Dec](/leaks/fortnite-community-day-golden-umbrella)** chapter wrap / Community Day cluster. Timers can still change; trust the in-game leave clock.

**Pirate Shop Access note:** Access can cover a Sidekick you do not already own — it does **not** grant the Death outfit for free. Legitimate Access path: [Pirate Shop Access](/leaks/pirate-shop-access-feature) · [how-to](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

## Confidence table

| Claim | Status |
| --- | --- |
| Death / Puss in Item Shop | **Shipped** (27 Nov 00:00 UK) |
| Epic release promo (26 Nov) | **Official** |
| Bundle **2,400** · Death+Sickles **1,500** · Sidekick **1,500** | **Live** |
| Leaves **3 Dec 23:59 UTC** | **Live shop outDate** |
| Furry Sidekick + voice lines + Kicks | **Shipped** |

## Quick FAQ

**Is Puss in Boots a Fortnite skin?**
**Death** is the **outfit**. **Puss** is a **Sidekick** (companion), not a wearable skin.

**Is it in the shop yet?**
**Yes** — live since **00:00 UK on 27 November 2026**.

**How much does the bundle cost?**
**2,400 V-Bucks** for the full **Puss in Boots Bundle**. Death + Sickles is **1,500** alone; Sidekick is **1,500** alone.

**When does it leave?**
Shop listing shows **3 December 2026, 23:59 UTC** — confirm in-client.

**What is a Sidekick?**
A companion cosmetic that follows your character. It is not an outfit and does not replace your skin.

## Related

- Live tiles: [Item Shop tracker](/tools/item-shop) · calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks)
- Same-week collabs: [Scott Pilgrim](/leaks/scott-pilgrim-fortnite-collab-leak) · [Doki Doki Literature Club](/leaks/doki-doki-literature-club-fortnite-leak)

**Filed:** 12 November 2026. **Shipped:** 27 November 2026. Status: **Shipped**.
`,
  },
  {
    slug: 'doki-doki-literature-club-fortnite-leak',
    title:
      'Doki Doki Literature Club x Fortnite — Out Now: Price (1,800 VB) & How to Get Monika',
    excerpt:
      'Shipped: DDLC hit the Item Shop at 00:00 UK on 28 Nov 2026 with an official trailer. Bundle 1,800 V-Bucks; Monika 1,200 separately (also granted by buying Doki Doki Literature Club Plus! on the Epic Games Store or Epic Games Mobile). Sayori, Natsuki, Yuri, Monika.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-24',
    confirmedDate: '2026-11-28',
    readTime: 6,
    featured: true,
    image: '/images/guides/select-character.webp',
    tags: [
      'doki doki literature club fortnite',
      'doki doki fortnite',
      'ddlc fortnite',
      'ddlc fortnite out now',
      'ddlc fortnite price',
      'ddlc fortnite 1800',
      'monika fortnite skin',
      'monika fortnite free epic games store',
      'sayori natsuki yuri monika fortnite',
      'ddlc fortnite 28 november',
    ],
    content: `
## Update — 28 November: shipped

**Doki Doki Literature Club x Fortnite is live.** The set hit the Item Shop at **00:00 UK on 28 November 2026** (**7 PM ET on 27 Nov**), alongside an **official trailer** and shop renders for all four club members.

| Offer | V-Bucks | Notes |
| --- | --- | --- |
| **Doki Doki Literature Club! Bundle** | **1,800** | Epic lists original combined price **3,600** |
| **Monika** (separate) | **1,200** | Also granted by buying **Doki Doki Literature Club Plus!** on the **Epic Games Store** or **Epic Games Mobile** |

Confirm live tiles, leave timers, and exact bundle contents on the [Item Shop tracker](/tools/item-shop) and Epic’s [bundle](https://www.fortnite.com/item-shop/offers/doki-doki-literature-club-bundle-34f958d4) / [Monika](https://www.fortnite.com/item-shop/outfits/monika-388342c8) pages. We are **not** inventing extra tools or emotes beyond the outfit roster Epic showed.

Shop calendar: [Upcoming Item Shop leaks](/leaks/upcoming-item-shop-leaks).

## Characters in the set

Official shop renders cover the full Literature Club:

| Outfit | Role |
| --- | --- |
| **Sayori** | Club member |
| **Natsuki** | Club member |
| **Yuri** | Club member |
| **Monika** | Club president — in-game line: **“A really, really convincing Club President.”** |

## How to get Monika without (or as well as) V-Bucks

Buying **Doki Doki Literature Club Plus!** on the **Epic Games Store** or **Epic Games Mobile** grants the **Monika** outfit in Fortnite. That is why Monika is sold **separately** in the Item Shop at **1,200** V-Bucks rather than only as a bundle-only unlock. Use the **same Epic account** you play Fortnite on, and restart the client if the grant is slow to appear.

Monika’s Fortnite shop page: [fortnite.com/item-shop/outfits/monika](https://www.fortnite.com/item-shop/outfits/monika-388342c8).

## Path to ship (short history)

- **24 Nov** — file / leak chatter first named Sayori, Natsuki, Yuri, and Monika
- **26 Nov** — Epic’s weekly Item Shop preview dated the set **“November 27”** US (= **00:00 UK 28 Nov**)
- **27 Nov** — in-game Monika look + description line; **not** in the **27 Nov 00:00 UK** shop (that reset shipped [Puss in Boots](/leaks/puss-in-boots-fortnite-collab-leak))
- **28 Nov 00:00 UK** — **shipped** with trailer + live prices

## Timing against the chapter calendar

DDLC is live **before** Treasure Hunters wraps on **[5 December](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** (Out of Time finale / Captain X reveal), ahead of [Chapter 8 Season 1](/leaks/fortnite-chapter-8-season-2-release-date), [Crew changes / N.E.K.O.](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin), and [Community Day](/leaks/fortnite-community-day-golden-umbrella).

Same-week collab pages:

- [Scott Pilgrim / Ramona](/leaks/scott-pilgrim-fortnite-collab-leak) — shop dated **00:00 UK 29 Nov**
- [Puss in Boots / Death](/leaks/puss-in-boots-fortnite-collab-leak) — **shipped** **27 Nov 00:00 UK**

## Confidence

| Claim | Status |
| --- | --- |
| Sayori, Natsuki, Yuri, Monika in Item Shop | **Shipped** (28 Nov 00:00 UK) |
| Bundle **1,800** V-Bucks | **Live** |
| Monika **1,200** V-Bucks separately | **Live** |
| Monika grant via DDLC Plus! on EGS / Epic Games Mobile | **Official** promo / store path |
| Official trailer + shop renders | **Shipped** |

## Quick FAQ

**Is Doki Doki Literature Club in Fortnite yet?**
**Yes** — live since **00:00 UK on 28 November 2026**.

**How much does the bundle cost?**
**1,800 V-Bucks** for the **Doki Doki Literature Club! Bundle**.

**How much is Monika?**
**1,200 V-Bucks** in the Item Shop, or granted when you buy **Doki Doki Literature Club Plus!** on the **Epic Games Store** or **Epic Games Mobile**.

**Which characters are available?**
**Sayori, Natsuki, Yuri, and Monika.**

**Are pickaxes or back blings included?**
Do not assume extras — confirm every row on the [Item Shop tracker](/tools/item-shop). This page only commits to the **outfit** roster and the **prices above**.

**Filed:** 12 November 2026. **Shipped:** 28 November 2026. Status: **Shipped**.
`,
  },
  {
    slug: 'fortnite-winterfest-2026-dates',
    title: 'Fortnite Winterfest 2026 Dates Leak (Dec 17–Jan 7) + Seasonal Locker Filter',
    excerpt:
      'According to leaks, Winterfest 2026 runs 17 Dec 2026 to 7 Jan 2027. A present list also leaked: 2 outfits, 2 collab pickaxes + 2 matching back blings, 1 contrail, 1 emoji, 3 sprays. Files reference a “Seasonal Locker Filter” with winterfest/christmas tags. Not announced; rewards could still change.',
    category: 'season',
    status: 'active',
    date: '2026-11-12',
    readTime: 4,
    featured: true,
    image: '/images/guides/cold-welcome.webp',
    tags: [
      'fortnite winterfest 2026 dates',
      'fortnite winterfest 2026 presents',
      'winterfest 2026 rewards',
      'winterfest start date',
      'seasonal locker filter',
      'fortnite christmas event 2026',
      'fortnite winter event dates',
    ],
    content: `
## Dates (leaked)

Reports say **Winterfest 2026** runs **17 December 2026 → 7 January 2027**. This window would fall **inside Chapter 8 Season 1** (which is slated to start **5 December 2026** per the [Chapter 8 dates page](/leaks/fortnite-chapter-8-season-2-release-date)).

## Winterfest 2026 presents (leaked)

According to **leaks on 14 Nov 2026**, the **planned Winterfest 2026 presents** are:
- **2 outfits**
- **2 pickaxes** from a **collaboration**
- **2 back blings** that match those collab pickaxes
- **1 contrail**
- **1 emoji**
- **3 sprays**

More presents are likely (for example an **emote** and **glider**), and rewards could still **change before release** — this is what is currently planned. The **collab partner** and the **item names** are **not known**.

## New feature reference

Files also reference a **“Seasonal Locker Filter”** tagged **winterfest / christmas / winter**. Its exact behavior is **unknown**; our best read is a **locker filter grouping seasonal cosmetics** (guess, not confirmed).

## Update — 5 December: Winterfest tag rolling out

Epic has begun adding a **“Winterfest”** tag to cosmetics ahead of the **Seasonal Locker Filter** feature arriving with this Winterfest. That matches the file tags above and is an early live signal the filter is being prepared — the **17 Dec–7 Jan** event window itself is still **leaked / unannounced**.

## Not confirmed

- Epic has **not** announced these dates
- The traditional **cabin / daily presents** are **not confirmed** for 2026

## Quick facts

| Item | Leaked value |
| --- | --- |
| Winterfest 2026 window | **17 Dec 2026 – 7 Jan 2027** |
| Chapter 8 Season 1 (context) | **5 Dec 2026** (separate leak) |
| Seasonal Locker Filter tags | winterfest / christmas / winter |
| Cabin / daily presents | **Not confirmed** |


## Portal teaser date note (unconfirmed)

Infinite teaser files also list a slot around **27 December** — possibly a **placeholder** or Winterfest-related; that reading is **speculation**. See **[Fortnite Infinite Season 1](/leaks/fortnite-infinite-season-1)**.

## Santa / Family Guy tease (2 Dec)

Family Guy and Fortnite teased a **Santa-themed Family Guy outfit** around **1–2 December 2026** — widely expected to be **Santa Peter Griffin** and tagged by leakers as a likely first Winterfest 2026 skin. Full write-up: **[Santa Peter Griffin](/leaks/santa-peter-griffin-fortnite-skin-family-guy)**. Release date and price for that outfit are **not announced**; this page’s **17 Dec** Winterfest window remains the leaked holiday calendar to watch.

## What to watch next

- [Season hub](/season) · [Chapter 8 calendar leak](/leaks/fortnite-chapter-8-season-2-release-date)
- Live announce path: [News](/news)
- Mid‑season cadence: [Captain’s Days](/leaks/captain-days-content-stack)

**Filed:** 12 November 2026. **Updated:** 5 December 2026. Status: **Unconfirmed**.
`,
  },
  {
    slug: 'fortnite-pirate-chest-prizes-week-3-4',
    title:
      'Pirate Chest Prizes Week 4 Live — Solid Gold Kasane Teto, Gold Blades & Urus SE (Week 3 Gold Miku)',
    excerpt:
      'Week 4 Pirate Chest Prizes went live ~2pm UK (9am ET) Sun 22 Nov: Solid Gold Kasane Teto, Solid Gold High Tide and Wavecut blades, Oscar’s Wraps loading screen, and Lamborghini Urus SE. Week 3 (15 Nov) still covers Solid Gold Hatsune Miku, Takarabako, PPPP, May Fortune Find You, and the Gold Corvette ZR1.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-12',
    confirmedDate: '2026-11-22',
    readTime: 5,
    image: '/images/guides/capn-hatsune-miku-hero.webp',
    tags: [
      'fortnite pirate chest prizes week 3',
      'fortnite pirate chest prizes week 4',
      'fortnite chest prizes week 4',
      'solid gold hatsune miku',
      'solid gold kasane teto',
      'solid gold kasane teto fortnite',
      'gold teto fortnite how to get',
      'solid gold miku fortnite',
      'solid gold high tide and wavecut',
      'oscars wraps loading screen',
      'pppp jam track fortnite',
      'fortnite week 3 treasure prizes',
      'pirate shop token effects',
    ],
    content: `
## Week 4 Treasure Prizes — live 22 Nov

Went live around **2:00 PM UK** (**9:00 AM ET**) on **Sunday 22 November 2026**. Epic also released a **Treasure Hunters Week 4** trailer that afternoon.

Official Week 4 prize art shows four rewards:
- **Solid Gold Kasane Teto** outfit — flavour text: "Your favorite chimera, all in gold!"
- **Solid Gold High Tide and Wavecut** — a pair of gold blades; flavour text: "Treasured blades made even more desirable."
- **Oscar's Wraps** loading screen — a free Oscar loading screen ("Geno's personal privateer", art by Golden Wolf), arriving the same day as Oscar's Captain's Day weekend
- **Lamborghini Urus SE** car

Earlier leaks had also listed **Rogue Wave** and **Tidewalker** back blings and a **"Sea Shanty"** Jam Track for Week 4. Those items are **not** shown in the official Week 4 prize art, so treat them as **unconfirmed / not shown** rather than confirmed prizes.

Odds and how chest rolls work: [Pirate Shop odds](/leaks/pirate-shop-odds). Captain weekend context: [Captain’s Days](/leaks/captain-days-content-stack).

## Week 3 Treasure Prizes — live 15 Nov 2026

Went live around **2:00 PM UK** (**9:00 AM ET**) on **Sunday 15 November 2026**.

Prizes in the Week 3 pool:
- **Solid Gold Hatsune Miku** outfit
- **Miku's Takarabako** back bling
- **PPPP** Jam Track ("TAK - PPPP ft. Hatsune Miku and Kasane Teto") — a brand‑new Jam Track obtainable **free** through Treasure Prizes
- **May Fortune Find You** loading screen
- **Gold Chevrolet Corvette ZR1** car

Also that afternoon:
- **Mini Hatsune Miku** Sprite and the **Leekcapper** item went live around **2pm UK** (Leekcapper was bugged for roughly two hours and became properly available about **4:20pm UK**)
- A new Sprite named **"Zee"** went live around **2:15pm UK**

## Rotation dates

Weekly Treasure / Pirate Chest Prizes rotate at **2:00 PM UK** (**9:00 AM ET**) on Sundays.

| Week | Live from | Status |
| --- | --- | --- |
| **Week 3** | **15 November 2026** | Shipped |
| **Week 4** | **22 November 2026** | Shipped |

## Visual effects update (12 Nov)

In‑game change noted on **12 Nov**: **chest prize drop effects now differ** — a **Pirate Shop Token** prize keeps the **gold** effect, while the **weekly skin prize** now shows a **silver** effect.

## Context and links

- Friendship Villa / Teto‑Miku weekend: [Kasane Teto Music Pass & Friendship Villa](/leaks/kasane-teto-fortnite-music-pass-friendship-villa)
- Previous gold swap: [Gold Lil’ Uzi Vert Jr.](/leaks/gold-lil-uzi-vert-sprite)
- Odds: [Pirate Shop odds](/leaks/pirate-shop-odds)
- Treasure Hours context (Week 3 Gold Miku boost windows): [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)

## Quick FAQ

**How do you get Solid Gold Kasane Teto?**
It is a **chance‑based prize** from Pirate / Treasure Chests during **Week 4**. See the [Pirate Shop odds](/leaks/pirate-shop-odds) page for how chest rolls work.

**Is Solid Gold Kasane Teto free?**
Yes in the sense that it is **earned in‑game** from chests — it is **not** sold as an Item Shop offer.

**When did Week 4 go live?**
Around **2:00 PM UK** (**9:00 AM ET**) on **Sunday 22 November 2026**.

**Are Rogue Wave, Tidewalker, and Sea Shanty confirmed?**
**No.** Earlier leaks listed them for Week 4, but they do **not** appear in the official Week 4 prize art.

**Filed:** 12 November 2026. **Updated:** 22 November 2026. Status: **Shipped** (Week 3 and Week 4 both live).
`,
  },
  {
    slug: 'kasane-teto-fortnite-music-pass-friendship-villa',
    title:
      'Kasane Teto in Fortnite — TWINDRILL DIVA Music Pass Live (Nov 12) & Friendship Villa (Nov 15)',
    excerpt:
      'Kasane Teto’s TWINDRILL DIVA Music Mini‑Pass is live from 12 November 2026 (1,000 V‑Bucks or included with Fortnite Crew) and runs until 20 January 2027. On 15 November, Teto and Cap’n Hatsune Miku arrive at Friendship Villa on Crossbones Isle.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-11',
    confirmedDate: '2026-11-12',
    readTime: 4,
    featured: true,
    image: '/images/guides/kasane-teto-featured.webp',
    tags: [
      'kasane teto fortnite',
      'kasane teto fortnite release date',
      'twindrill diva music pass',
      'fortnite music pass kasane teto',
      'friendship villa fortnite',
      'kasane teto fortnite skin',
      'birdbrain fortnite jam track',
    ],
    content: `
## What was reported

Leaks on **11 November 2026** showed the full **Kasane Teto** set — outfit, **Pearto** Back Bling, and a **music‑reactive edit style**. That style sits as the final tier of the upcoming Music Pass. **Epic has since announced** the pass officially as **TWINDRILL DIVA**.

## 15 Nov takeover went live

On **15 November 2026** the **Hatsune Miku & Kasane Teto** takeover **went live** — Epic released an **arrival trailer** and **artwork** at **2:00 PM UK**. The new **PPPP** Jam Track featuring both is a **free Treasure Prize** — see [chest prizes](/leaks/fortnite-pirate-chest-prizes-week-3-4).

**Now live (12 Nov)** — **TWINDRILL DIVA Music Mini‑Pass**
- Starts **12 November 2026**, ends **20 January 2027**
- Costs **1,000 V‑Bucks** (or is **included with an active Fortnite Crew** subscription)
- **Buying it unlocks the Kasane Teto Outfit immediately**

Pass rewards called out by Epic include:
- **Baguette Bonker** Pickaxe
- **Pearto** Back Bling
- **Hue Futura** Instrument
- **Miku & Teto Slippers** Kicks
- Final‑tier: **Kasane Teto’s music‑reactive style**

Jam Tracks in the pass:
- "**BIRDBRAIN**" (Jamie Paige, OK Glass feat. Kasane Teto)
- "**Shut Up and Dance**" (Walk the Moon)
- "**Chronicles of Destiny**" (The Home of Happy, James Corbin)
- "**Sa‑Sen!**" (MONT, Risa, Musashi)

In **Battle Royale**, on **15 November 2026** Kasane Teto’s crew arrives on **Crossbones Isle**. Players can find **Kasane Teto** and **Cap’n Hatsune Miku** at a new POI named **Friendship Villa** (Treasure Hunters week 3).

## What the 12 Nov update also added

- **Cap’n Hatsune Miku** bundle references: **emote** (likely “Mesmerizer,” with a **special version when used with her**), **back bling**, **pickaxe**, and **mic**
- **Teto/Miku NPC interactions** were added
- **Leekcapper** (Miku’s item) and the **Flapjack Rifle** join the loot pool with this weekend’s enable
- A **third Map Fragment** lands the same weekend
- **Gold Teto** and **Gold Miku** come via chest prizes — see: [Chest prizes week 3–4](/leaks/fortnite-pirate-chest-prizes-week-3-4)

## What this means

- The Music Pass hits right alongside the season’s collab cadence. For the same 12 Nov reset, see the [Lil Uzi Vert Jam Tracks](/leaks/lil-uzi-vert-fortnite-jam-tracks).
- Friendship Villa should show up on Crossbones Isle map pins once it flips — keep an eye on the [interactive map](/fortnite-map) and the [season hub](/season) for the enable. Captain week context lives on [Captain’s Days](/leaks/captain-days-content-stack).

## What is not confirmed

- Exact unlock time in UK timezones
- What Teto or Miku drop at Friendship Villa, or whether there are quests/weapons there
- Whether separate Item Shop Teto cosmetics appear

## Sources

- Epic Games: Kasane Teto headlines the next Fortnite Music Pass — https://www.fortnite.com/news/kasane-teto-headlines-the-next-fortnite-music-pass

**Filed:** 11 November 2026. **Updated / confirmed:** 12 November 2026. **Updated:** 15 November 2026. Status: **Shipped** (Friendship Villa arrived 15 Nov).
`,
  },
  {
    slug: 'fortnite-chapter-8-season-2-release-date',
    title: 'Fortnite Chapter 8 Is Fortnite Infinite: Season 1 Dec 5 & Season 2 Mar 4 Dates',
    excerpt:
      'Update 30 Nov: Chapter 8 is officially Fortnite Infinite: Season 1, launching 5 Dec 2026 after Out of Time — numbered Chapters are ending. Season 2 (4 Mar 2027) remains a scheduling leak only. Same crowded 5 Dec: Crew overhaul, N.E.K.O., Community Day.',
    category: 'chapter',
    status: 'watching',
    date: '2026-11-30',
    confirmedDate: '2026-11-30',
    readTime: 6,
    featured: true,
    image: '/images/guides/hit-by-chaos.webp',
    tags: [
      'fortnite chapter 8 release date',
      'fortnite chapter 8 season 1 release date',
      'fortnite chapter 8 season 2 release date',
      'when does chapter 8 start fortnite',
      'fortnite c8s2',
      'fortnite chapter 8 graphics',
      'fortnite chapter 7 end date',
      'treasure hunters end date',
      'fortnite infinite release date',
    ],
    content: `
## Update — 30 November

**Chapter 8** has been officially revealed as **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)**. Epic announced the new era on **30 November 2026**: numbered Chapters are ending, and **Fortnite Infinite: Season 1** launches on **5 December 2026** immediately after the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** finale. Full map key art, teasers, Marvel credit, and FAQ live on the Infinite page.

The previously leaked **Season 2** date of **4 March 2027** is still only a **scheduling leak** — whether it still applies under the Infinite naming is unknown.

## Date summary

| Milestone | Date | Confidence |
| --- | --- | --- |
| **Fortnite Infinite: Season 1** (was Chapter 8 S1) | **5 December 2026** | **Epic-confirmed** (30 Nov reveal) — after Out of Time |
| **Season 2** | **4 March 2027** | Scheduling leak only (~**89 days**) — naming under Infinite unknown |
| Final Chapter 7 patch (**v43.11**) | **24 November 2026**, **9 AM UTC** / **4 AM ET** | Shipped |
| Treasure Hunters / Community Day wrap day | **5 December 2026** | Epic-confirmed Community Day date |

These season start dates are described as coming from **Epic’s internal scheduling**, not a public fortnite.com blog timestamp. They can still move.

## Update — 29 November: Chapter 8 map snow-biome tease

An Epic staffer publicly teased that Chapter 8’s **new map** has a **snow biome** (“Every good new map has a snow biome”). Treat that as a **tease**, not a full map reveal — no POI list, art dump, or official map trailer is attached to the line. Context for the same **5 Dec** wrap day: **[Out of Time live event](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**.

## Update — 25 November

**5 December 2026** is also when Epic’s official **[Fortnite Crew changes](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)** land — tiered monthly V‑Bucks (1,000–1,600), **OG Pass ends**, XP boosts, and **N.E.K.O.** as the **final Crew Pack outfit**.

If you care about Crew tenure tiers, Epic’s resubscribe credit window for past tenure is **6–31 December 2026** — details on the Crew page.

## Update — 24 November: last Chapter 7 patch

**v43.11**, the **final update of Chapter 7**, rolled out on **24 November 2026 at 9 AM UTC** (**4 AM ET**). It is aimed at the **end event** and **[Community Day](/leaks/fortnite-community-day-golden-umbrella)**, plus **bug fixes**. **No new cosmetics** are expected from this patch itself — shop collabs that week (Scott Pilgrim trailer, Puss / DDLC leak chatter) are separate Item Shop tracks.

**Chapter 8 Season 1** remains slated for **5 December 2026** after that patch.

## What was reported (10 Nov)

According to leaks on **10 November 2026**:

- **Chapter 8 Season 1** → **5 December 2026**
- **Chapter 8 Season 2** → **4 March 2027**

That spacing is roughly **89 days** for Season 1 — a normal-length Fortnite season, not a mini. Treasure Hunters (the late Chapter 7 stretch) is the runway into that launch, not a replacement for it.

## Crowded calendar: 28 Nov → 5 Dec

Plan V-Bucks, logins, and Crew around the same week — these are **different systems** landing on overlapping days:

| When | What | Page |
| --- | --- | --- |
| **28 Nov 9 AM ET** | **[Golden Week](/leaks/fortnite-golden-week-november-2026)** starts — all gold chest goods back, 2× Sprite Dust/XP, 15× Gold Outfits in Treasure Hours | Gameplay |
| **5 Dec** | **[Community Day](/leaks/fortnite-community-day-golden-umbrella)** — Golden Community ’Brella (login) + Golden Jonesy (Twitch Drops) | Cosmetics |
| **5 Dec** | **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** (Epic-confirmed) after Out of Time | Infinite page |
| **5 Dec** | **[Crew overhaul](/leaks/fortnite-crew-changes-december-2026-neko-final-crew-skin)** + Battle Pass / LEGO Mini-Pass cadence Epic called out | Crew |

Exact maintenance / live-event minutes for the chapter flip are **not** in the scheduling leak. Watch in-client timers and [News](/news) / [Status](/status) closer to the day.

## What this means for players

1. **Finish Treasure Hunters goals** (Pirate Shop Access, Hope bonus skins, gold chests) before the **5 Dec** Access / promo deadlines where they apply — see [Hope bonus skins](/leaks/fortnite-treasure-hunter-hope-gilded-hunter-hope-bonus-skins).
2. **Log in on Community Day** even if you are mostly waiting for Infinite cosmetics — the Golden ’Brella is a login reward, not a shop tile.
3. **Do not assume** Infinite Season 1 Battle Pass contents from C7 themes. Pass rows are still unconfirmed — map key art is on the [Infinite page](/leaks/fortnite-infinite-season-1).
4. Season context hub: [/season](/season). Early systems chatter: [finishing moves](/leaks/chapter-8-finishing-moves).

## What will Chapter 8 look like?

According to a report on **23 November 2026**, Chapter 8’s visuals are expected to look **closer to Chapter 4’s art style**, and **more stylised than Chapter 7**. That is a **report**, not an Epic confirmation.

Chapter 4 was the first chapter to launch on **Unreal Engine 5.1** with Nanite/Lumen‑era visuals (December 2022). The comparison here is about overall look and stylisation, not a “Nanite checklist” or a promise that C8 copies C4 POIs.

Epic has **not** shown Chapter 8 concept art or a season trailer yet. Treat the Chapter 4 comparison as unconfirmed until Epic posts visuals.

## What is not confirmed

- Exact launch hour or downtime / queue window on 5 Dec
- Live-event script or end-of-chapter show length
- Full Infinite Season 1 Battle Pass contents, mythics, and official POI names (see [Infinite page](/leaks/fortnite-infinite-season-1) for key art)
- Whether the leaked **4 Mar 2027** Season 2 date still holds under Infinite naming

## Quick FAQ

**When does Fortnite Chapter 8 start?**
Epic’s **30 Nov** reveal brands it **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** on **5 December 2026** (after Out of Time). Numbered Chapters are ending.

**When is Season 2?**
**4 March 2027** in the older scheduling leak (~**89 days** after Season 1). That date is **still unconfirmed** under Infinite naming.

**Is v43.11 the Chapter 8 / Infinite update?**
**No** — **v43.11** is the **final Chapter 7** patch (24 Nov) for the end event / Community Day prep. Infinite Season 1 is the **5 Dec** transition.

**Is the 5 December date official?**
**Yes for Infinite Season 1** — Epic confirmed the brand and launch day on **30 November 2026**. Community Day / Crew / Golden Week pieces on the same calendar remain Epic-confirmed as before.

**Will Chapter 8 look like Chapter 4?**
Only a **report** says a more stylised, Chapter 4–like direction. Wait for Epic art.

**Is there a snow biome on the Chapter 8 map?**
An Epic staffer **teased** a snow biome — not a full reveal. See the **29 Nov** note above and the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** page.

**Filed:** 10 November 2026. **Updated:** 30 November 2026. Status: **Watching**.
`,
  },
  {
    slug: 'lil-uzi-vert-fortnite-jam-tracks',
    title: 'Lil Uzi Vert Fortnite Jam Tracks — Poured, Say It Was & What You Sayin’ (Nov 12)',
    excerpt:
      'According to leaks on 10 Nov 2026, three Lil Uzi Vert Jam Tracks — Poured, Say It Was, and What You Saying — are slated for 12 November 2026. On 11 Nov, leaks also showed a new Lil Uzi Vert outfit, and the leaked shop schedule lists Lil Uzi Vert Icon Series outfits for 12 November 2026. Name/price still unannounced.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-10',
    readTime: 3,
    image: '/images/guides/lil-uzi-vert-featured.webp',
    tags: [
      'lil uzi vert jam tracks fortnite',
      'lil uzi vert fortnite festival',
      'poured fortnite jam track',
      'say it was fortnite',
      'what you saying fortnite',
      'new lil uzi vert fortnite skin',
    ],
    content: `
## What was reported

According to leaks on **10 November 2026**, three **Lil Uzi Vert Jam Tracks** are slated to arrive on **12 November 2026**:

- **Poured**
- **Say It Was**
- **What You Saying**

That timing matches Epic’s **Item Shop calendar** slot for the **Lil Uzi Vert** set on **12 November** (**7 PM ET** — midnight UK rolling into **13 November**), already noted on our [Pink Star Lil Uzi Vert outfit](/leaks/pink-star-lil-uzi-vert-outfit) page.

## Jam Tracks 101

Jam Tracks are playable songs in **Fortnite Festival** and can also be equipped as **lobby music** or used in other supported modes. Pricing and bundles vary by track and were not part of the reports referenced here.

## Also noted (11 Nov update)

Leaks on **11 November 2026** showed a **new Lil Uzi Vert outfit** in the works, and the **leaked shop schedule lists Lil Uzi Vert Icon Series outfits for 12 November 2026** (same day as these Jam Tracks). **Name and V‑Bucks price remain unannounced**.

## Also added (12 Nov update)

Update files on **12 November 2026** include a fresh **Lil Uzi Vert set** beyond the tracks:
- **2 outfits** (one **Reactive**)
- **2 emotes** — "**XO Tour Lif3**" and "**What You Sayin’**"
- **2 back blings**
- **Pickaxe**
- **Guitar**
- **Wrap**
- **Loading screen**

## Links

- [Pink Star Lil Uzi Vert outfit](/leaks/pink-star-lil-uzi-vert-outfit)
- [Lil Uzi Vert Stronghold update](/leaks/lil-uzi-vert-stronghold-update)
- Live tracker: [Item Shop](/tools/item-shop)

## What is not confirmed

- V-Bucks prices for the Jam Tracks
- Whether the tracks ship bundled or individually
- The second outfit’s name, look, price, or date

**Filed:** 10 November 2026. Status: **Watching**.
`,
  },
  {
    slug: 'brutal-beachhead-buggy-poi',
    title: 'Brutal Beachhead Returns as Buggy’s POI in Fortnite',
    excerpt:
      'According to leaks, Brutal Beachhead is coming back soon as Buggy’s named POI — a circus-striped ship and tent overhaul matching the One Piece collab. An exact enable date has not been given.',
    category: 'season',
    status: 'watching',
    date: '2026-11-08',
    readTime: 3,
    featured: true,
    image: '/images/guides/treasure-hunters.jpg',
    tags: [
      'brutal beachhead fortnite',
      'buggy fortnite poi',
      'buggy one piece fortnite',
      'fortnite brutal beachhead leak',
      'treasure hunters buggy',
    ],
    content: `
## What was reported

According to leaks on 8 November 2026, **Brutal Beachhead is returning soon as Buggy’s POI**.

The leaked look is a circus-and-ship overhaul of the old beachhead: red-and-white striped tents, carnival bunting, and a huge tilted ship hull painted in matching circus stripes, with Buggy’s clown-skull Jolly Roger flying over the lot. It reads as Buggy the Clown’s Big Top rather than the military landing that used to sit there.

## What this means

Buggy is the next One Piece crossover beat after the Straw Hats. Epic’s Treasure Hunters shop calendar already pointed at a **Buggy** Item Shop night on **13 November** — that shop date is separate from when the named POI itself might flip. A captain POI usually becomes the place to find that week’s boss, loot, or quests, the same pattern as other Treasure Hunters captain spots (for example [Lil Uzi Vert’s Stronghold](/leaks/lil-uzi-vert-stronghold-update)).

Map / season context: [interactive map](/fortnite-map) · [season hub](/season) · [One Piece set](/sets/one-piece)

## What is not confirmed

- An exact in-game enable date or time (the leak only said “soon”)
- Whether Buggy is a boss you can fight there, what he drops, or if the rename is only cosmetic
- Whether the map change lands with the 13 November shop row or on a different day
- Loot tables, vaults, or quests tied to the location

**Filed:** 8 November 2026. Status: **Watching**.
`,
  },
  {
    slug: 'pirate-shop-afk-squad-fill-ban',
    title: 'AFK Squad Fill for Pirate Shop Token = Matchmaking Ban',
    excerpt:
      'Fortnite warns that going AFK in squad fills so randoms find the Pirate Shop Token for you can get you matchmaking banned. Hot from tonight’s dump — don’t AFK farm carries.',
    category: 'shop',
    status: 'watching',
    date: '2026-11-07',
    readTime: 3,
    featured: true,
    image: '/images/guides/pirate-shop-access.jpg',
    tags: [
      'pirate shop token afk ban',
      'fortnite matchmaking ban',
      'pirate shop access squad fill',
      'fortnite afk ban',
    ],
    content: `
## What just dropped

Tonight’s post, straight:

> **Fortnite warns that going AFK in squad fills to let randoms find the Pirate Shop Token for you can get you matchmaking banned**

That’s the AFK-carry meta: queue **squad fill**, stand still, hope a random opens enough chests that the **Pirate Shop Access / Token** rolls and the whole party gets it. Epic is saying that pattern can eat a **matchmaking ban**.

## Why people were doing it

- Squads are widely reported to **share** the Treasure Hunt prize when one teammate finds it
- The token is absurdly rare, so players farm volume any way they can
- AFK tools, paid carries, and “I’ll sit while you chest” fills blew up alongside the black-market account listings

Epic / Fortnite Status already hit the other side of this week: **equal odds**, **no buying accounts**, **no fake tools**. This warning is the matchmaking version of the same crackdown.

## What not to do

| Move | Risk |
| --- | --- |
| AFK in squad fill while randoms open chests | **Matchmaking ban** (tonight’s warning) |
| Buy an account that “already has” Pirate Shop Access | Scam + ToS — prize is not transferable |
| UEFN / Creative “token farm” islands | Already getting banned / scrubbed |
| Paid AFK software / carry services | ToS ban territory |

## What to do instead

Play the matches. Open chests yourself in BR. Steps: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

Still watching later-season odds boosts: [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours).

Related: [Pirate Shop Access cheaters banned — Access and items removed](/leaks/fortnite-pirate-shop-access-cheaters-banned-items-removed) (Fortnite Status, 25 Nov).

**Filed:** 7 November 2026 (same-day post). Status: **Watching** until Epic prints it on Status / MOTD.
`,
  },
  {
    slug: 'pirate-shop-odds',
    title: 'Fortnite Pirate Shop Odds — Official Chest Drop Rates',
    excerpt:
      'Epic published Treasure Hunt chest odds: Pirate Shop Access is 1 in 137,500, Weekly Gold Outfit 1 in 1,562,500. Treasure Hours and a Nov 7–8 night window boost Access and Gold further.',
    category: 'shop',
    status: 'shipped',
    date: '2026-11-07',
    confirmedDate: '2026-11-07',
    readTime: 4,
    featured: true,
    image: '/images/guides/pirate-shop-access.jpg',
    tags: [
      'fortnite pirate shop odds',
      'pirate shop access odds',
      'fortnite gold outfit odds',
      'treasure hours boost',
      'pirate shop token chance',
    ],
    content: `
## Official base odds (Fortnite Status, 7 Nov)

Per-chest Treasure Hunt rates in a normal match — **constant since season launch**, except during Treasure Hours:

| Prize | Odds |
| --- | --- |
| Weekly Gold Outfit | **1 : 1,562,500** |
| **Pirate Shop Access** | **1 : 137,500** |
| Weekly Vehicle & Decal | **1 : 7,813** |
| Weekly Pickaxe or Back Bling | **1 : 568** |
| Weekly Jam Track | **1 : 391** |
| Weekly Loading Screen | **1 : 272** |
| Gizmo (any) | **1 : 127** |

Gold Outfit is rarer than Pirate Shop Access. Other than **Gizmos**, you cannot roll the same treasure twice.

## Treasure Hours multipliers

Earlier 7 Nov window:
- Pirate Shop Access: **1.5×** (~1 : 91,667)
- Weekly Gold Outfit: **7.5×**
- Weekly Vehicle & Decal: **10×**

7 Nov window — **9–11 PM ET** (**02:00–04:00 UK on 8 Nov**):
- Pirate Shop Access: **2.0×** (~1 : 68,750)
- Weekly Gold Outfit: **10.0×**

Status said future Hours may go higher and they will announce it.

Canonical how-to: [Pirate Shop Access guide](/guides/how-to/how-to-get-pirate-shop-access-fortnite).  
Also: [Power Hours — 7 Nov window](/leaks/pirate-shop-power-hours) · [AFK ban](/leaks/pirate-shop-afk-squad-fill-ban)

**Shipped:** 7 November 2026 (Fortnite Status).
`,
  },
  {
    slug: 'lil-uzi-vert-stronghold-update',
    title: 'Lil Uzi Vert Takes the Stronghold — Lil’ SMG + Lil’ Uzi Vert Jr. Sprite',
    excerpt:
      'Nov 8 Stronghold takeover: Lil’ SMG ramps fire rate the longer you hold and adds move speed; Lil’ Uzi Vert Jr. Sprite fires a Chug Splash effect when you restore shields.',
    category: 'gameplay',
    status: 'watching',
    date: '2026-11-07',
    readTime: 5,
    featured: true,
    image: '/images/guides/lil-uzi-vert-featured.webp',
    tags: [
      'lil uzi vert fortnite',
      'lil smg fortnite',
      'lil uzi vert jr sprite',
      'lil uzi stronghold',
      'fortnite treasure hunters leaks',
    ],
    content: `
## The drop (7 Nov posts)

Dataminer write-ups for **tomorrow’s** Lil Uzi Vert window:

> **Lil Uzi Vert takes over the Stronghold, Nov 8**
>
> - **Lil’ Uzi Vert’s Lil’ SMG** — spits **faster the longer you hold** the trigger and gives a **movement speed** boost
> - **Lil’ Uzi Vert Jr. Sprite** — triggers a **Chug Splash** effect when **restoring shields**

That pairs with Epic’s week-two calendar (Lil Uzi + Cuddle Team Leader claiming a fort / **Lil’ Uzi’s Stronghold** on Crossbones Isle) plus “new weapons, strange new Sprites.”

## Kit breakdown

| Piece | Claim | Confidence |
| --- | --- | --- |
| Stronghold takeover **8 Nov** | Calendar + datamine | High |
| Lil’ SMG ramp fire rate | Datamine ability text | Medium–high — verify tooltip in-client |
| Lil’ SMG move-speed while firing | Datamine | Medium–high |
| Lil’ Uzi Vert Jr. Sprite Chug Splash on shield restore | Datamine / Sprite files | Medium–high |
| Exact damage / mag / cooldown numbers | Not in the short post | Wait for live tooltips |
| Boss drop vs floor loot for the SMG | Pattern guess (like Shock Rocket) | Low until it ships |

## Related pages

- Early exotic SMG gameplay clip: [Lil Uzi Vert SMG gameplay leak](/leaks/lil-uzi-vert-smg-gameplay)
- Gold prize swap: [Gold Lil’ Uzi Vert Jr.](/leaks/gold-lil-uzi-vert-sprite)
- After it is live: [loadout builder](/tools/loadout-builder) · [sprites](/sprites) · [season hub](/season)

**Filed:** 7 November 2026. Status: **Watching** (flips to Shipped when tooltips match).
`,
  },
  {
    slug: 'lil-uzi-vert-smg-gameplay',
    title: 'Lil Uzi Vert Exotic SMG Gameplay Leak',
    excerpt:
      'Nov 1 gameplay clip of Lil Uzi Vert’s exotic SMG in a live match — the first look at the gun before the Stronghold week named it Lil’ SMG.',
    category: 'gameplay',
    status: 'watching',
    date: '2026-11-01',
    readTime: 4,
    featured: true,
    image: '/images/guides/lil-uzi-vert-featured.webp',
    tags: [
      'lil uzi vert smg',
      'fortnite exotic smg leak',
      'lil smg fortnite',
      'fortnite weapon leak',
    ],
    content: `
## What shipped in the leak

On **1 November 2026** (Treasure Hunters launch day), a dataminer posted **“LIL UZI VERT’s SMG EXOTIC GAMEPLAY”** — actual in-match footage, not just an icon dump.

Takeaways from that clip + follow-up posts:

- Labeled **exotic** — special perk gun, not a skin wrap on a normal SMG
- Tied to the **Lil Uzi Vert** collab week
- Later posts name it **Lil’ SMG** with **ramping fire rate** + **move speed** ([Stronghold update](/leaks/lil-uzi-vert-stronghold-update))

## Why it mattered on day one

Launch-day Epic marketing already teased Lil Uzi as a later captain, but the **gun feel** was still a file find. The clip is what moved it from “maybe a skin” to “this is a boss / exotic SMG.”

## Current status

| Claim | Status |
| --- | --- |
| Exotic SMG exists in files / was playable in a build | Leaked Nov 1 |
| Named Lil’ SMG with ramp + move speed | Follow-up datamine (7 Nov) |
| Live in BR loot / boss drop | Verify after Stronghold enable |
| Final damage / mag | Check [weapons](/weapons) / [loadout builder](/tools/loadout-builder) once live |

**Filed:** 1 November 2026.
`,
  },
  {
    slug: 'gold-lil-uzi-vert-sprite',
    title: 'Gold Lil’ Uzi Vert Replaces Gold A$AP Rocky — Now Live',
    excerpt:
      'Gold Lil’ Uzi Vert and the Diamond and Gold back bling replaced Gold A$AP Rocky in the Treasure Hunt chest prizes on 8 November 2026. Pirate Shop Access stays in the pool. A So Kawaii loading screen also joined the prize list.',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-07',
    confirmedDate: '2026-11-08',
    readTime: 3,
    featured: true,
    image: '/images/guides/solid-gold-lil-uzi-featured.webp',
    tags: [
      'gold lil uzi vert',
      'gold asap rocky fortnite',
      'fortnite gold chest prize',
      'pirate shop token stays',
    ],
    content: `
## Live swap (8 Nov)

Filed 7 Nov as “one more day” on Gold A$AP Rocky; on **8 November 2026** (around 13:59 UTC / 1:59pm UK) leaks said the replacement was minutes away, then that **Lil Uzi Vert had replaced A$AP Rocky** in the chest prizes.

## What’s live now

- Gold outfit: **Solid Gold Lil Uzi Vert** (diamonds-and-gold flavor)
- Back bling: **Diamond and Gold**
- A **So Kawaii** loading screen (pink / anime-style; flavor text credits artist Golden Wolf) also entered the prize pool around the same time
- **Pirate Shop Access** / Token stays in the weekly Treasure Hunt pool

## Farm notes

- Open **BR chests** — no fixed POI for gold outfits
- Squads are widely reported to share a Treasure Hunt prize
- Guides and odds: [Pirate Shop Access guide](/guides/how-to/how-to-get-pirate-shop-access-fortnite) · [sprites](/sprites) · [Pirate Shop odds](/leaks/pirate-shop-odds)

**Shipped:** 8 November 2026.
`,
  },
  {
    slug: 'upcoming-item-shop-leaks',
    title:
      'Upcoming Fortnite Item Shop Leaks — Dec 4 Alpine Lexa, Chill Vibez Dec 7 & LEGO Pass',
    excerpt:
      '4 Dec shop: Alpine Lexa plus an ICON emotes refresh. Chill Vibez pack returns 7 Dec with price ~$8.99 (was ~$4.49) and 800 V-Bucks (was 600). New LEGO Fortnite mini-pass on 5 Dec with Winterfest S.P.E.E.D. Team Racer skin. Still ahead: 5 Dec Elf, 6 Dec Fubuki & Pekora, 8 Dec Game of Thrones.',
    category: 'shop',
    status: 'watching',
    date: '2026-12-03',
    readTime: 7,
    featured: true,
    image: '/images/guides/kiriko-featured.webp',
    tags: [
      'fortnite item shop leaks',
      'fortnite item shop december 1',
      'ironmouse fortnite',
      'ironmouse fortnite return',
      'ninja fortnite shop',
      'ali-a fortnite shop',
      'fortnite item shop november 30',
      'black clover fortnite return',
      'platinum lady gaga fortnite',
      'trilogy skin fortnite ps plus',
      'yokai kicks pack fortnite',
      'fortnite item shop november 29',
      'fortnite item shop november 28',
      'fortnite item shop november 27',
      'fortnite item shop november 26',
      'fortnite item shop november 25',
      'fortnite item shop november 22',
      'fortnite item shop november 23',
      'scott pilgrim fortnite shop',
      'kitsune cuties fortnite',
      'catrin glitch fortnite',
      'ddlc fortnite shop',
      'daft punk fortnite',
      'clix chica fortnite',
      'solo leveling arise fortnite',
      'puss in boots fortnite shop',
      'chapter 7 highlights fortnite',
      'kizuna ai fortnite',
      'john cena fortnite',
      'nfl fortnite touchdown time',
      'becky lynch fortnite',
      'bianca belair fortnite',
      'pomni fortnite',
      'jax fortnite',
      'amazing digital circus fortnite',
      'persona 5 fortnite',
      'addison rae fortnite',
      'thegrefg fortnite',
      'mrsavage fortnite',
      'she did it again fortnite',
      'tyla zara larsson fortnite',
      'phineas and ferb fortnite return',
      'privateer oscar fortnite bundle',
      'crash bandicoot fortnite',
      'mainframe break pack discount',
      'olivia rodrigo fortnite',
      'pac-man fortnite',
      'messi fortnite',
      'nickeh30 fortnite',
      'ember and blade fortnite',
      'shadow of ariella fortnite',
      'hope pickaxe fortnite',
      'elf on the shelf fortnite',
      'hololive fortnite',
      'santa peter griffin fortnite',
      'game of thrones fortnite',
      'angry birds fortnite',
      'chill vibez pack fortnite',
      'hoshimachi suisei fortnite',
      'cortis red red fortnite',
      'agata fortnite',
    ],
    content: `
## Update — 5 December

### 4 December shop notes

The **4 December 2026** rotation included **Alpine Lexa** and an **ICON emotes** refresh (confirm tiles on the [Item Shop tracker](/tools/item-shop)). Earlier same-day coverage also logged returning **Eminem** / **Star Wars** rows in some regions — always trust the live shop over a static list.

### Chill Vibez Pack — 7 December (price change)

**Chill Vibez Pack** is set to return **7 December 2026**. Reported store changes vs the old pack:

| Detail | Previous | New (reported) |
| --- | --- | --- |
| Price | about **$4.49** | about **$8.99** |
| V-Bucks included | **600** | **800** |

Still includes the Reverie-style outfit set (outfit / back bling / pickaxe / wrap + LEGO style). Treat the new dollar / V-Buck figures as **reported** until the Epic store tile matches.

### LEGO mini-pass — 5 December

A new **LEGO Fortnite** mini-pass lands **5 December 2026** with the Winterfest-themed **S.P.E.E.D. Team Racer** outfit among its rewards (Winter Wishes / LEGO Pass coverage). Same crowded day as Infinite / Out of Time.

### Still ahead (leaked / watching)

| Shop day (00:00 UTC) | What’s listed | Page |
| --- | --- | --- |
| **5 Dec** | **[Elf on the Shelf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** (Sidekicks) | Scout Elf |
| **6 Dec** | **[Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** (bundle + 4 Jam Tracks) | Hololive |
| **7 Dec** | **Chill Vibez Pack** (~$8.99 / 800 V-Bucks reported) | This page |
| **8 Dec** | **[Game of Thrones](/leaks/game-of-thrones-fortnite-skins-return)** | Ice and Fire return |
| **~16 Dec** | **[Angry Birds](/leaks/angry-birds-fortnite-egg-wars)** cosmetics (leaked / teased) | Egg Wars |

## Update — 4 December

### 4 December shop (00:00 UTC)

The **4 December 2026** shop reset (**00:00 UTC**) brought back:

- **Eminem** items
- **Star Wars: The Clone Wars** items
- **The Mandalorian** items

Confirm every tile and leave timer on the [Item Shop tracker](/tools/item-shop).

### Still ahead (leaked / watching) — as of 4 Dec

| Shop day (00:00 UTC) | What’s listed | Page |
| --- | --- | --- |
| **5 Dec** | **[Elf on the Shelf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** (Sidekicks) | Scout Elf |
| **6 Dec** | **[Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** | Hololive |
| **7 Dec** | **Chill Vibez Pack** | This page |
| **8 Dec** | **[Game of Thrones](/leaks/game-of-thrones-fortnite-skins-return)** | Ice and Fire return |
| **~16 Dec** | **[Angry Birds](/leaks/angry-birds-fortnite-egg-wars)** cosmetics (leaked / teased) | Egg Wars |

## Update — 3 December

### 2 December night shop

The **2 December 2026** night shop rotation included:

- **Hoshimachi Suisei** returned
- A **new ICON emote**
- **ICON emotes** refresh
- **Agata** returned

Confirm tiles on the [Item Shop tracker](/tools/item-shop).

### 3 December — CORTIS

The **CORTIS “RED RED”** emote released on **3 December 2026**.

### Leaked weekly schedule (5–8 Dec)

| Shop day (00:00 UTC) | What’s listed | Page |
| --- | --- | --- |
| **5 Dec** | **[Elf on the Shelf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** (Sidekicks) | Scout Elf |
| **6 Dec** | **[Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** | Hololive |
| **7 Dec** | **Chill Vibez Pack** (return after ~**1,000** days; Chapter 5 Season 1 starter with Reverie + 600 V-Bucks; last sold until **19 Mar 2024**; return price **not announced**) | This page |
| **8 Dec** | **[Game of Thrones](/leaks/game-of-thrones-fortnite-skins-return)** | Ice and Fire return |

### Looking further — 16 Dec

**[Angry Birds](/leaks/angry-birds-fortnite-egg-wars)** cosmetics are **leaked / teased** for around **16 December 2026**, alongside the official **Egg Wars** UEFN island launch the same day. Cosmetic prices **not announced**.

## Update — 2 December

### 1 December shop returns (additional)

Beyond the Ironmouse / Ninja / Ali-A notes below, the **1 December 2026** rotation also brought back:

- **Olivia Rodrigo**
- **PAC-MAN**
- **Messi**
- **NickEh30**

Confirm every tile and leave timer on the [Item Shop tracker](/tools/item-shop).

### Free Hope Pickaxe (login)

A free **Hope Pickaxe** is available to everyone who **logs in** until **4 December 2026 at 11:59 PM ET** (**04:59 UK on 5 December**). Claim it before the Out of Time / Infinite day stack.

### Ember & Blade — Shadow of Ariella

**Ember & Blade**’s Fortnite outfit **“Shadow of Ariella”** is a **bonus for pre-ordering Ember and Blade on the Epic Games Store**. Pre-orders opened **2 December 2026**; pre-order by **7 January 2027**. The same outfit will also be **sold in the Item Shop** when the game’s **Early Access** launches on **8 January 2027**. (Any older note that framed Ember & Blade as a **1 December** shop-only drop is outdated — use these EGS / EA dates instead.)

### Watching next (new pages)

- **[Elf on the Shelf — Scout Elf Sidekick](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** — **5 December** (official + leaked Sidekicks shop slot; price not announced)
- **[Hololive — Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** — leaked shop **6 December**; prices not announced
- **[Game of Thrones return](/leaks/game-of-thrones-fortnite-skins-return)** — leaked **8 December**
- **[Angry Birds: Egg Wars](/leaks/angry-birds-fortnite-egg-wars)** — island **16 December** (official); cosmetics leaked ~same day
- **[Santa Peter Griffin / Family Guy](/leaks/santa-peter-griffin-fortnite-skin-family-guy)** — Santa-themed Family Guy outfit teased; Winterfest timing expected

## Update — 1 December shop

### 1 December shop (00:00 UK)

Live Item Shop for the **1 December 2026** reset (**00:00 UK**):

- **Ironmouse** returned for the first time since her **19 September–2 October 2026** debut, listed until the **5 December** reset:
  - **Ironmouse** outfit with **Blade of Love** pickaxe — **1,800** V-Bucks
  - **Decora Ironmouse** — **1,500** V-Bucks
  - Full **Ironmouse Bundle** — **3,400** V-Bucks
- **Ninja** and **Ali-A** (Icon Series) sets are back — confirm individual tile prices on the [Item Shop tracker](/tools/item-shop)
- **ICON Series emotes** refresh

Confirm every tile and price on the [Item Shop tracker](/tools/item-shop).

### Coming next

- **[Out of Time live event / Captain X reveal](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** — **5 December**; doors **1:20 PM ET**, event **2:00 PM ET**; attendees get **one random unowned Gold Captain outfit** this season
- **[Fortnite Infinite: Season 1](/leaks/fortnite-infinite-season-1)** — launches the same day after Out of Time
- **[LEGO Odyssey: DOOMED / Avengers: Doomsday](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)** — also **5 December** (LEGO Fortnite)
- **[Hello Neighbor](/leaks/hello-neighbor-fortnite-collab)** — officially teased **coming soon** (EGS + Theodore); no shop day yet

## Update — 30 November shop

### 30 November shop (00:00 UK)

The Item Shop that reset at **00:00 UK on 30 November 2026** brought back:

- The **Black Clover** collab
- **Oathbound Lexa**
- **Platinum Lady Gaga**

Confirm every tile and price on the [Item Shop tracker](/tools/item-shop).

### PlayStation Plus — Yokai Kicks Pack (Trilogy return)

Separately, the PlayStation Plus exclusive **Trilogy** outfit returned for the first time in about **7 years** as part of the free **Yokai Kicks Pack** for active **PS Plus** members on the PlayStation Store. The pack released **26 November 2026** and also includes **2 kicks**, a **Googly** glider, a contrail, and a pickaxe.

**How to claim:** get **Fortnite – Yokai Kicks Pack** free on the PlayStation Store with an active PS Plus membership, then launch Fortnite on the linked account. The offer is reported to run until **22 February 2027**. It is **not** sold for V-Bucks.

## Update — 29 November

### 29 November shop (00:00 UK)

Live Item Shop for the **29 November 2026** reset (**00:00 UK** / **7 PM ET on 28 Nov**):

- **[Scott Pilgrim](/leaks/scott-pilgrim-fortnite-collab-leak)** & **Ramona Flowers** arrived — **Scott Pilgrim & Ramona Flowers** bundle **3,200** V-Bucks (individual prices not reported here)
- New **Kitsune Cuties** kicks
- More **WWE** skins returned
- **ICON Series emotes** refresh
- **Catrin Glitch** returned

Confirm every tile and price on the [Item Shop tracker](/tools/item-shop).

## 28 November shop

### 28 November shop (00:00 UK)

Live Item Shop for the **28 November 2026** reset (**00:00 UK** / **7 PM ET on 27 Nov**):

- **[Doki Doki Literature Club](/leaks/doki-doki-literature-club-fortnite-leak)** arrived — **bundle 1,800** V-Bucks; **Monika 1,200** separately (also granted by buying **Doki Doki Literature Club Plus!** on the Epic Games Store or Epic Games Mobile); Sayori, Natsuki, Yuri, Monika
- **Daft Punk** items were in the shop
- **Clix & Chica** items were in the shop
- **Solo Leveling: ARISE** items were in the shop

Confirm every tile and price on the [Item Shop tracker](/tools/item-shop).

## 27 November shop

### 27 November shop (00:00 UK)

Live Item Shop for the **27 November 2026** reset (**00:00 UK** / **7 PM ET on 26 Nov**):

- **[Puss in Boots](/leaks/puss-in-boots-fortnite-collab-leak)** collab arrived — **Puss in Boots Bundle 2,400** V-Bucks (Death+Sickles **1,500**, Sidekick **1,500**, Slippers **1,000**, Sickles alone **500**, Stalking Death **400**, Bounty in Boots **300**); listed through **3 Dec 23:59 UTC**
- **10 “Chapter 7 Highlights”** shop tabs were added
- **Winter-themed** outfits returned
- **Original (default-era)** outfits returned

Confirm every tile and price on the [Item Shop tracker](/tools/item-shop).

## 26 November shop

### 26 November shop (00:00 UK)

Live Item Shop for the **26 November 2026** reset (**00:00 UK** / **7 PM ET on 25 Nov**):

- **Kizuna AI** returned — first time in about **126 days**
- **NFL “Touchdown Time”** items returned — gone between roughly **289** and **1,085 days** depending on the item
- **WWE**: **John Cena** returned (about **449 days**); **Becky Lynch** & **Bianca Belair** returned (about **478 days**)
- Carry-overs still up: **Pomni** & **Jax** (Amazing Digital Circus), **Persona 5 Royal**, **Crash Bandicoot & Spyro**, **Addison Rae**
- **[Puss in Boots](/leaks/puss-in-boots-fortnite-collab-leak)** — **not** in this rotation; landed the next reset (**27 Nov 00:00 UK**)

### Store discount text (hotfix)

Epic hotfixed in new store copy: **“Discount for new and select returning players; full price applies to all others.”** It is currently only used on the **Mainframe Break Pack**, which is **50% off ($4.49)** for new and some returning players.

## 25 November shop

Item Shop for the **25 November 2026** reset (**00:00 UK** / **7 PM ET on 24 Nov**):

- **Pomni** & **Jax** from **The Amazing Digital Circus** return
- **ICON Series emotes** refresh
- **Persona 5 Royal** returns — [return dates page](/leaks/fortnite-crash-spyro-persona-5-royal-return-dates)
- **Addison Rae** returns
- **Hoppers** return
- **TheGrefg** & **MrSavage** Icon Series items return
- **Tyla** & **Zara Larsson** — **"She Did It Again"** emote (new Icon Series dance, **500** V‑Bucks)

## 24 November shop

Item Shop for the **24 November 2026** reset (**00:00 UK** / **7 PM ET on 23 Nov**):

- **Lucien West** returns
- **One Punch Man** returns
- **Ferrari** skins and cars return

## 23 November shop

Leaked Item Shop for the **23 November 2026** reset (**00:00 UK** / **7pm ET on 22 Nov**). Confirm every tile and price on the [Item Shop tracker](/tools/item-shop) — prices below are **not** known from the leak grid alone.

- **Phineas and Ferb collab returns** — leaked grid includes **Buff Perry** and **Dr. Doofenshmirtz** outfits, **Perry the Inaction Figure**, and the **Doof's High Kicks** emote
- **Pirates of the Caribbean returns** — Jack Sparrow‑themed items including **Jack's Ship**, **Jack's Compass**, **Jack's Prize**, **Jack Sparrow's Sword**, **Jack's Cutlass and Bane**, and **Skull and Crossed Swords**
- **Harvest Season** (autumn) set — including **Baba Yaga**, **The Autumn Queen**, **Cobb**, **Hayseed**, **Sunflower**, and **Haystacks** outfits, plus **Oakworn Wings**, **Wand of Oak**, **Bark Basher**, **Rootcarver**, and a **Pumpkin Season** wrap
- **Nemia** and **Lexa Hexbringer** returned in the same reset
- **Cardamom** Sidekick — a white ferret/stoat‑like pet — went on sale for the **first time** with this reset

## 22 November shop

Leaked Item Shop for the **22 November 2026** reset (**00:00 UK** / **7pm ET on 21 Nov**). Confirm on the [Item Shop tracker](/tools/item-shop).

- **New Privateer Oscar bundle** — pirate Oscar outfit (white‑tiger captain look) with a matching set. Items in the leaked shop grid around it include **Privateer's Pistols**, **Brawler's Bounty Blades**, and the **Hunter of the Seas** wrap, plus an emote and a banner/icon in the bundle art. Lands alongside Oscar's Captain's Day weekend. Prices not known.
- **Overwatch Wave 1 return** — **D.Va**, **Genji**, **Mercy**, **Tracer**, with items such as Mercy's Valkyrie Wings, Tracer's Pulse Bomb, Tracer's Pulse Knives, Caduceus Pickaxe, Ryū Ichimonji, Tokki's Slicer, Travel Tokki Model, Mark of Mercy wrap, and the Blinkin' Amazing and Mercy's Reach emotes
- **Crash Bandicoot & Spyro return** — Crash Bandicoot outfit, Spyro the Dragon, Aku Aku, Crash's Wumpa Mace, Bandicoot wrap, Crash's Victory emote
- **Gorillaz return** — 2D, Murdoc, Noodle, and Russel outfits, with 2D's Megaphone, 2D's Mic, Noodle's Case, Noodle's Axe, Murdoc's Bass, One‑Eyed Octopus, Gorillaz Camo wrap
- **ICON Series: Lachlan** and **Rubius** outfits

Crash/Spyro, Privateer Oscar, and Overwatch Wave 1 — which earlier reports pointed at **21 Nov** and which missed that reset — landed **one day later** on **22 Nov** according to the leaked shop. Full date context: [Crash, Spyro & Persona 5 return dates](/leaks/fortnite-crash-spyro-persona-5-royal-return-dates).

## 21 November shop

Confirm every tile on the [Item Shop tracker](/tools/item-shop).

- **Kiriko & Widowmaker** debuted with this reset (**21 Nov 00:00 UK** / **7 PM ET on 20 Nov**) — [prices](/leaks/fortnite-overwatch-wave-2-kiriko-widowmaker)
- **Ice Spice** returned — items include **Rap Princess Ice Spice** (**1,500**), **Ice Spice Mini** (**300**), **In Ha Mood** (**500**), **Iced Out Mic** (**800**)
- **ICON emotes refresh** — multiple music emotes rotated in
- **"Shake It"** emote (**500**) — Metro Station
- **Perfect Night** (LE SSERAFIM) Jam Track — **500**
- **The Kid LAROI** still up from the **20 Nov** return
- **Jurassic Jeep® Wrangler** car body still up — [page](/leaks/jurassic-park-jeep-wrangler-fortnite)
- **Crash / Spyro / Privateer Oscar** — **not** in this reset (landed **22 Nov** instead)

Season beat: **Friendship Villa** (Miku + Teto) — [Kasane Teto page](/leaks/kasane-teto-fortnite-music-pass-friendship-villa).

## Watch list

| Date | What was flagged | Status |
| --- | --- | --- |
| **21 Nov (shop)** | Crash & Spyro · Privateer Oscar · Wave 1 BR return | **Missed 21 Nov** — landed **22 Nov** · [context](/leaks/fortnite-crash-spyro-persona-5-royal-return-dates) |
| **22 Nov (shop)** | Privateer Oscar bundle · Wave 1 · Crash & Spyro · Gorillaz · Lachlan & Rubius | **Landed 22 Nov** (leaked shop) |
| **23 Nov (shop)** | Phineas & Ferb · PotC · Harvest Season · Nemia/Lexa · **Cardamom** Sidekick | **Landed 23 Nov** (leaked shop) |
| **24 Nov (shop)** | **Lucien West** · **One Punch Man** · **Ferrari** skins & cars | **Landed 24 Nov** |
| **25 Nov (shop)** | Digital Circus · Persona 5 Royal · Addison Rae · Hoppers · TheGrefg & MrSavage · **She Did It Again** | **Landed 25 Nov** |
| **26 Nov (00:00 UK shop)** | Kizuna AI · NFL Touchdown Time · John Cena · Becky Lynch & Bianca Belair · carry-overs | **Landed** — **Puss not in this shop** |
| **27 Nov (00:00 UK)** | **Puss in Boots** · Chapter 7 Highlights tabs · winter + original outfits | **Landed** · [Puss page](/leaks/puss-in-boots-fortnite-collab-leak) |
| **28 Nov (00:00 UK)** | **DDLC** · Daft Punk · Clix & Chica · Solo Leveling: ARISE | **Landed** · [DDLC page](/leaks/doki-doki-literature-club-fortnite-leak) |
| **29 Nov (00:00 UK)** | **Scott Pilgrim** / Ramona · Kitsune Cuties · more WWE · ICON emotes · Catrin Glitch | **Landed** · [Scott page](/leaks/scott-pilgrim-fortnite-collab-leak) |
| **30 Nov (00:00 UK)** | **Black Clover** return · **Oathbound Lexa** · **Platinum Lady Gaga** | **Landed** |
| **1 Dec (00:00 UK)** | **Ironmouse** return (through **5 Dec** reset) · **Ninja** & **Ali-A** · ICON emotes | **Landed** |
| **2 Dec (night shop)** | **Hoshimachi Suisei** return · new **ICON** emote · ICON refresh · **Agata** | **Landed** (night shop) |
| **3 Dec** | **CORTIS “RED RED”** emote | **Landed** |
| **5 Dec (shop)** | **[Elf on the Shelf](/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick)** Sidekicks | **Leaked** shop slot |
| **5 Dec (events)** | **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** / Captain X · Community Day / **[Infinite S1](/leaks/fortnite-infinite-season-1)** · **[LEGO Odyssey: DOOMED](/leaks/avengers-doomsday-lego-fortnite-odyssey-doctor-doom)** · **[UEFN custom outfits](/leaks/uefn-custom-player-outfits-engagement-payouts)** | Event **2 PM ET** · free Gold Captain for attendees |
| **6 Dec (shop)** | **[Fubuki & Pekora](/leaks/hololive-fubuki-pekora-fortnite-collab)** | **Leaked** |
| **4 Dec (shop)** | **Alpine Lexa** · **ICON emotes** refresh | **Landed** (plus other returns — confirm live shop) |
| **7 Dec (shop)** | **Chill Vibez Pack** | **Leaked**; price ~**$8.99** / **800** V-Bucks (was ~$4.49 / 600) |
| **5 Dec (LEGO)** | Mini-pass with **S.P.E.E.D. Team Racer** | **Winter Wishes** LEGO Pass day |
| **8 Dec (shop)** | **[Game of Thrones](/leaks/game-of-thrones-fortnite-skins-return)** | **Leaked** |
| **16 Dec** | **[Angry Birds](/leaks/angry-birds-fortnite-egg-wars)** Egg Wars island (official) + cosmetics (leaked) | Island confirmed; cosmetics teased |
| **TBD** | **Hello Neighbor** / Theodore | Official tease · [page](/leaks/hello-neighbor-fortnite-collab) |

## Already shipped (recent)

- **1 Dec (00:00 UK):** **Ironmouse** return (outfit + Blade of Love **1,800** · Decora Ironmouse **1,500** · bundle **3,400**; listed through **5 Dec** reset) · **Ninja** & **Ali-A** Icon sets · **ICON Series emotes** refresh
- **30 Nov (00:00 UK):** **Black Clover** return · **Oathbound Lexa** · **Platinum Lady Gaga** · **Yokai Kicks Pack** / **Trilogy** via PS Plus (free claim; reported through **22 Feb 2027**)
- **29 Nov (00:00 UK):** **[Scott Pilgrim](/leaks/scott-pilgrim-fortnite-collab-leak)** & Ramona (**3,200** bundle) · **Kitsune Cuties** kicks · more **WWE** · **ICON Series emotes** refresh · **Catrin Glitch**
- **28 Nov (00:00 UK):** **[DDLC](/leaks/doki-doki-literature-club-fortnite-leak)** (**1,800** bundle · Monika **1,200**) · **Daft Punk** · **Clix & Chica** · **Solo Leveling: ARISE**
- **27 Nov (00:00 UK):** **[Puss in Boots](/leaks/puss-in-boots-fortnite-collab-leak)** (**2,400** V-Bucks bundle) · **10 Chapter 7 Highlights** shop tabs · winter-themed + original (default-era) outfits
- **26 Nov (00:00 UK):** Kizuna AI · NFL Touchdown Time · John Cena · Becky Lynch & Bianca Belair · carry-overs (Digital Circus · Persona · Crash/Spyro · Addison) · Mainframe Break Pack discount text live
- **25 Nov:** Pomni & Jax (Digital Circus) · Persona 5 Royal · Addison Rae · Hoppers · TheGrefg & MrSavage · **She Did It Again** emote · ICON emotes refresh · **Death/Puss added to new cosmetics**
- **24 Nov:** Lucien West · One Punch Man · Ferrari skins & cars
- **23 Nov:** Phineas & Ferb · Pirates of the Caribbean · Harvest Season · Nemia & Lexa Hexbringer · **Cardamom** Sidekick (new)
- **22 Nov:** Privateer Oscar bundle · Overwatch Wave 1 · Crash & Spyro · Gorillaz · ICON Lachlan & Rubius
- **21 Nov:** **Kiriko & Widowmaker** (Overwatch Wave 2) · **Ice Spice** returned · ICON emotes refresh · Metro Station **"Shake It"** emote
- **20 Nov:** **The Kid LAROI** return · Kim Kardashian / Cowboy Bebop / Sidekick Squad / StW packs (same window)
- **19 Nov:** **Regular Show** · ICON emotes · Lazarbeam & CourageJD
- **18 Nov:** **Naruto**, **Bruno Mars**, **Jurassic Jeep Wrangler**
- **17 Nov:** **Kaiju No. 8** / **The Odyssey** / **Madison Beer** · Summer High Stakes
- **15 Nov:** **Cap’n Hatsune Miku**
- **12 Nov:** **Kasane Teto** Music Pass + **Lil Uzi Vert** Icon sets

## How to use this

Watch order only — confirm after reset (**~00:00 UK** / Epic’s **7 PM ET** collab drops). Prices: [Item Shop tracker](/tools/item-shop). Season: [Treasure Hunters guide](/guides/season/fortnite-treasure-hunters) · [Captain’s Days](/leaks/captain-days-content-stack) · [Out of Time finale](/leaks/fortnite-out-of-time-live-event-captain-x-reveal) · [Infinite Season 1](/leaks/fortnite-infinite-season-1).

**Updated:** 5 December 2026.
`,
  },
  {
    slug: 'usopp-slingshot-nerf',
    title: 'Usopp’s Slingshot Nerfed Again — 16 Nov Hotfix Stats (Plus Devil Fruit Buffs)',
    excerpt:
      'Second nerf on 16 Nov: Slingshot body 75–90 → 68–83, headshot ~131–190 → ~129–188, full charge now 1.0s (was 0.7s), charge time 1.05s (was 0.75s). Flame‑Flame and Gum‑Gum were buffed; exotic drop chances increased. Full tables below (7 Nov first nerf retained).',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-11-07',
    confirmedDate: '2026-11-16',
    readTime: 3,
    image: '/images/guides/usopp-slingshot-featured.webp',
    tags: [
      'usopp slingshot nerf',
      'fortnite treasure hunters balance',
      'fortnite weapon nerf',
      'usopp slingshot nerf again',
      'fortnite hotfix 16 november',
      'flame flame fruit buff',
      'gum gum fruit buff',
      'fortnite exotic drop chance',
    ],
    content: `
## Second nerf — 16 Nov 2026 hotfix

### Usopp’s Slingshot

| Stat | Before | After |
| --- | --- | --- |
| Body damage (Uncommon–Mythic) | 75–90 | **68–83** |
| Headshot (approx., Uncommon–Mythic) | ~131–190 | **~129–188** |
| Full charge time | 0.7s | **1.0s** |
| Charge time | 0.75s | **1.05s** |

### Flame‑Flame Fruit (buffs)

| Change | Before | After |
| --- | --- | --- |
| Damage (per hit, tiered) | 9–15 | **12–16** |
| Damage falloff range | 75m | **150m** |
| Fire Fist building damage | 95 | **105** |

### Gum‑Gum Fruit (buffs)

| Change | Before | After |
| --- | --- | --- |
| Uncharged damage | 50 | **60** |
| Uncharged building damage | 50 | **60** |
| Air attack (uncharged) building damage | 100 | **125** |

### Exotic drop chances (increased)

- Any **Exotic** from chests and rare chests: **+100%**
- **Super Flint‑Knock Pistol**: **+150%**
- **A$AP Rocky’s Shock Rocket**: **+150%**
- **Lil Uzi Vert’s Lil’ SMG**: **+2–7%** (see one early gameplay page: [Lil Uzi Vert SMG gameplay](/leaks/lil-uzi-vert-smg-gameplay))

—

## The patch dump

| Stat | Before | After |
| --- | --- | --- |
| Body | 93 / 89 / 85 / 81 / 77 | **90 / 86 / 82 / 78 / 75** (up to −3) |
| Headshot | 198 / 160 / 153 / 146 / 139 | **190 / 150 / 144 / 136 / 131** (up to −10) |
| Long range | 88 / 85 / 81 / 77 / 73 | **86 / 82 / 78 / 74 / 71** (up to −3) |
| Max range | 84 / 80 / 77 / 73 / 69 | **82 / 78 / 74 / 72 / 67** (up to −3) |

Headshots took the biggest cut. If your hotbar still ran Usopp as a poke / snipe hybrid, rebuild in the [loadout builder](/tools/loadout-builder) and check [weapon changes](/weapon-changes).

**Shipped:** 7 November 2026.
`,
  },
  {
    slug: 'vault-chests-require-key',
    title: 'Vault Chests Now Need a Key — No More Breaking Them Open',
    excerpt:
      'You can no longer break or open chests inside vaults without using a key. Short systems change from the mid-week Treasure Hunters dump.',
    category: 'gameplay',
    status: 'shipped',
    date: '2026-11-07',
    confirmedDate: '2026-11-07',
    readTime: 2,
    image: '/images/guides/treasure-hunters-teaser.jpg',
    tags: [
      'fortnite vault chests key',
      'fortnite treasure hunters leak',
      'crossbones isle vaults',
    ],
    content: `
## The change

> You can **no longer break/open chests inside vaults without using a key**

Pre-change, some lobbies smashed vault chests through props / damage. That route is closed — bring a **key** or skip the room.

Map context: [interactive map](/fortnite-map) · season loot notes: [season hub](/season)

**Shipped:** 7 November 2026.
`,
  },
  {
    slug: 'pirate-shop-power-hours',
    title:
      'Fortnite Treasure Hours: 5 Dec Final 10× Token & 30× Gold (Ended)',
    excerpt:
      'Final Treasure Hours 5 Dec 11:20 AM ET / 4:20 PM UTC — 2 hours only, will not repeat: 10× Pirate Token and 30× Gold Outfits (not 20×). Surprise 4 Dec 6–9 PM ET boost: 3× Pirate Shop Access and 30× Gold Outfits. Window ended ahead of Out of Time.',
    category: 'shop',
    status: 'shipped',
    date: '2026-11-28',
    confirmedDate: '2026-12-05',
    readTime: 5,
    featured: true,
    image: '/images/guides/pirate-shop-access.jpg',
    tags: [
      'pirate shop power hours',
      'pirate shop access odds',
      'fortnite power hour',
      'pirate shop 2x boost',
      'treasure hours 2.0x',
      'treasure hours today',
      'treasure hours november 28',
      'treasure hours november 21',
      'fortnite token boost times',
      'solid gold hatsune miku boost',
      'pirate shop token boost',
      'final treasure hours december 5',
      'treasure hours 20x',
      'fortnite gold outfits 20x',
      'hope pickaxe fortnite',
    ],
    content: `
## Update — 5 December: final window multipliers + ended

The **final Treasure Hours** on **5 December 2026** ran **11:20 AM–1:20 PM ET** (**4:20–6:20 PM UTC**) for **2 hours only** and **will not repeat**. Updated multiplier read for that finale window:

| Detail | Value |
| --- | --- |
| **Pirate Shop Access / Pirate Token** | **10×** |
| **Gold Outfits** | **30×** (correcting earlier **20×** listings on this page) |
| **Duration** | **2 hours only** — ended before Out of Time doors |

Mark this page **Shipped / ended** for the Treasure Hunters boost calendar. Same-day concurrent surge during the window: **[player count record](/leaks/fortnite-player-count-record-december-2026)**.

### Surprise boost — 4 December 6–9 PM ET

A **surprise** afternoon/evening boost on **4 December 2026** ran **6:00–9:00 PM ET** (**11:00 PM–2:00 AM UTC**) with:

- **Pirate Shop Access:** **3×**
- **Gold Outfits:** **30×**

That surprise window is also **over**.

## Update — 4 December: final Treasure Hours re-confirmed

Epic’s **4 December** schedule notes re-confirmed the **final Treasure Hours** timing on **5 December 2026** (**11:20 AM–1:20 PM ET**). Earlier copy on this page listed Gold Outfits at **20×**; the **5 Dec** finale read used here is **30×** Gold with **10×** Pirate Token (see update above). Out of Time doors follow at **1:20 PM ET**.

## Update — 2 December: final 5 Dec window locked (multipliers later corrected)

Epic locked the **final** Treasure Hours timing before **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)**:

| Detail | Value |
| --- | --- |
| **When** | **5 December 2026** · **11:20 AM ET** / **16:20 UK** (**4:20 PM UTC**) |
| **Duration** | **2 hours only** — **will not repeat** |
| **Gold Outfits** | Listed here earlier as **20×**; **5 Dec** update above uses **30×** |
| **Pirate Shop Access token** | **10×** |
| **Gold Vehicles** | **10×** (where listed) |

Also live on the calendar: free **Hope Pickaxe** for anyone who logs in through **4 December 11:59 PM ET** (**04:59 UK on 5 Dec**).

## Update — 28 November: live Golden Week windows + finale boost tease

On **28 November 2026**, after a **server outage** that left players in **very long login queues**, a **Treasure Hours** window went live around **19:00 UK** with:

- **All Gold skins: 15×**
- **Vehicles & Decals: 10×**
- **Pirate Shop Access: 1.5×**
- Duration: **2 hours**

A **second window** ran later that night after the **00:00 UK** shop reset.

Those multipliers match Epic’s published Golden Week Treasure Hours odds — full pool context: [Fortnite Golden Week](/leaks/fortnite-golden-week-november-2026).

**Final Treasure Hours before 5 December:** now locked above — **11:20 AM ET** / **16:20 UK**, **2 hours only**, **Gold Outfits 20×**, **Access 10×**, **Gold Vehicles 10×** (**will not repeat**), ahead of doors at **1:20 PM ET**.

## Update — 28 November: special Treasure Hour on 5 December

Epic’s **special / final** Treasure Hour on **Saturday 5 December 2026** is **11:20 AM ET** (**16:20 UK**) for **2 hours only** (**will not repeat**), immediately before the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** live event at **2 PM ET** — multipliers **Gold 20×** / **Access 10×** / **Gold Vehicles 10×**.

## Update — 24 November

**Golden Week Treasure Hours on 28 November** boost **Gold Outfits to 15×** (vs the usual Treasure Hours **7.5×**), with **Vehicles & Decals at 10×** and **Pirate Shop Access at 1.5×**. Full schedule, pool details, and Community Day lead-in: [Fortnite Golden Week](/leaks/fortnite-golden-week-november-2026).

## What are Power Hours?
Short, scheduled windows later in the season that temporarily boost the chance to roll the **Pirate Shop Access** prize from Battle Royale chests.

## 2× Treasure Hours — Saturday 21 Nov 2026
According to leaks (reported **20 Nov 2026**), the next **two Treasure Hours** land on **Saturday 21 November** and will boost both the **Pirate Shop Token (Access)** and the **weekly gold outfit** (this week: **Solid Gold Hatsune Miku** — see [Pirate Chest Prizes Week 3–4](/leaks/fortnite-pirate-chest-prizes-week-3-4)).

**Expected multipliers** (match the **14 Nov** in‑game numbers, to be confirmed live):
- **Pirate Shop Token:** **1.5×**
- **Weekly Gold Outfit:** **7.5×**

| Window | ET | UK (GMT) |
| --- | --- | --- |
| First | Sat 21 Nov **2–4pm ET** | Sat 21 Nov **7–9pm** |
| Second | Sat 21 Nov **9–11pm ET** | Sun 22 Nov **2–4am** |

## 2× Treasure Hours — 14 Nov 2026 (past)
Two boosted windows on **Saturday 14 November 2026**. The **first window was extended by 2 hours on the day**, and the **second** started on schedule at about **2am UK** (**9pm ET** Sat **14 Nov**) for two hours. **In‑game multipliers confirmed:** **Pirate Shop Access token 1.5×** and **Weekly Gold Outfit 7.5×**.

| Window | ET | UK (GMT) |
| --- | --- | --- |
| First | Sat 14 Nov **2–6pm ET** | Sat 14 Nov **7–11pm** |
| Second | Sat 14 Nov **9–11pm ET** | Sun 15 Nov **2–4am** |

## Confirmed Treasure Hours multipliers
Weekend Treasure Hours previously boosted other Treasure Hunt prizes (on top of the base odds):
- **Pirate Shop Access:** 1.5×
- **Weekly Gold Outfit:** 7.5×
- **Weekly Vehicle & Decal:** 10×

## Confirmed 7 Nov window (past)
**7 Nov 2026, 9–11pm ET** (**02:00–04:00 UK on 8 Nov**)
- **Pirate Shop Access:** **2.0×**
- **Weekly Gold Outfit:** **10.0×**

Full base table: [Pirate Shop odds](/leaks/pirate-shop-odds).  
How-to guide: [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

## Quick FAQ

**When are today’s boost windows in UK time?**
Today’s slots are **7–9pm UK** and **2–4am UK (Sun 22 Nov)**.

**What is boosted?**
The **Pirate Shop Token (Access)** and the **weekly gold outfit** (**Solid Gold Hatsune Miku** this week), plus other Treasure prizes per window.

**Are the multipliers confirmed?**
They are **expected** to match **14 Nov** (**1.5× Token**, **7.5× Gold**) and will be **confirmed in‑game** via Status / the MOTD when live.

We’ll keep this page updated — future Power Hours windows and multipliers will be added here when Epic announces them.

**Filed:** 4 November 2026. **Updated:** 5 December 2026. Status: **Shipped** — final **5 Dec** window ended (**10×** Pirate Token / **30×** Gold Outfits); **4 Dec** surprise boost also ended.
`,
  },
  {
    slug: 'chapter-8-finishing-moves',
    title: 'Chapter 8 Finishing Moves — Finish Downed Players',
    excerpt:
      'Synced finishing moves for knocked players, multiple animations, and “Finish Downed Players” quests — framed as Chapter 8 work, not Treasure Hunters.',
    category: 'chapter',
    status: 'active',
    date: '2026-11-03',
    readTime: 4,
    featured: true,
    image: '/images/guides/hit-by-chaos.webp',
    tags: [
      'fortnite finishing moves',
      'fortnite chapter 8 leaks',
      'finish downed players',
    ],
    content: `
## What was posted (3 Nov)

- Finish **knocked / downed** players
- Both players lock into a **synced animation**
- **Multiple** finisher animations can be added
- **“Finish Downed Players”** quests in the same find

Framed as **Chapter 8** work. Not a Treasure Hunters enable.

Shop cosmetics for finishers = community guess only. Wait for a trailer / patch notes.

**Filed:** 3 November 2026.
`,
  },
  {
    slug: 'pink-star-lil-uzi-vert-outfit',
    title: 'Pink Star Lil Uzi Vert Outfit in the Files',
    excerpt:
      'v43.00 files include “Pink Star Lil Uzi Vert” as an Icon Series outfit ahead of the Nov 12 shop drop. Bundle price and full set still unannounced by Epic.',
    category: 'cosmetics',
    status: 'watching',
    date: '2026-11-01',
    readTime: 3,
    image: '/images/guides/pink-star-lil-uzi-featured.webp',
    tags: [
      'pink star lil uzi vert',
      'lil uzi vert fortnite skin',
      'fortnite icon series leak',
    ],
    content: `
## File find

Datamines on Treasure Hunters launch listed an Icon Series outfit string: **Pink Star Lil Uzi Vert**.

Epic’s shop calendar puts the **Lil Uzi Vert** set on **12 November, 7 PM ET**. Epic has not published the final marketing name, styles, or V-Bucks price in the posts we track — the file string is the leak; the date is Epic.

## Timeline

| Date | What |
| --- | --- |
| 1 Nov | Outfit string in v43.00 files |
| 8 Nov | Stronghold / Lil’ SMG / Sprite week ([update post](/leaks/lil-uzi-vert-stronghold-update)) |
| 10 Nov | Leaks said another Lil Uzi Vert outfit is planned (details unknown) |
| 12 Nov | Item Shop set (Epic calendar) |
| 12 Nov | Jam Tracks "Poured", "Say It Was", "What You Saying" — see [Jam Tracks page](/leaks/lil-uzi-vert-fortnite-jam-tracks) |

Track live rows: [Item Shop](/tools/item-shop) · [new cosmetics](/new-cosmetics)

**Filed:** 1 November 2026.
`,
  },
  {
    slug: 'pirate-crews-asap-lil-uzi',
    title: 'Pirate Crews Leak — A$AP Rocky, Lil Uzi Vert, Then Luffy',
    excerpt:
      'Pre-season: hunters / pirate crews with flags for A$AP Rocky and Lil Uzi Vert, Jones & Hope, then Teto/Miku, Luffy’s crew last. Became Treasure Hunters.',
    category: 'season',
    status: 'shipped',
    date: '2026-10-22',
    confirmedDate: '2026-11-01',
    readTime: 3,
    image: '/images/guides/treasure-hunters-teaser.jpg',
    tags: [
      'fortnite pirate crews leak',
      'asap rocky lil uzi fortnite',
      'treasure hunters leak',
    ],
    content: `
## Pre-season post (22 Oct)

> Next season has different **Hunters / Pirate Crews** hunting for the chest and/or something

Named early: **A$AP Rocky** and **Lil Uzi Vert** crews with flags, plus **Jones** and **Hope**. Teto (and maybe Miku) guessed next; **Luffy’s Crew** last.

That arc basically **is** Treasure Hunters — weekly captains, Straw Hats + Rocky first, Lil Uzi / Miku / Teto later, Crossbones Isle chest hunt.

Archive receipt. Live playbook: [Treasure Hunters guide](/guides/season/fortnite-treasure-hunters) · [season hub](/season)

**Shipped as season fantasy:** 1 November 2026.
`,
  },
  {
    slug: 'captain-days-content-stack',
    title: 'Stacked Captain’s Days — Weapons, Sprites & Weekly Captains',
    excerpt:
      'Pre-enable dump of Captain Days, Straw Hat powers, A$AP Shock Rocket on the $.$. Rocky, then Lil Uzi / Miku / Teto weeks plus Mastery Mondays and Treasure Hours.',
    category: 'season',
    status: 'shipped',
    date: '2026-11-01',
    confirmedDate: '2026-11-01',
    readTime: 4,
    image: '/images/guides/privateer-oscar-featured.webp',
    tags: [
      'fortnite captain days',
      'asap rocky shock rocket',
      'luffy gum gum fruit',
      'treasure hunters leaks',
    ],
    content: `
## The stack that circulated at launch

**Captain Days** called out with new weapons, Sprites, and map changes each window.

**Weapons / powers named in the dump**
- Luffy’s Gum-Gum Fruit
- Ace’s Flame-Flame Fruit
- Zoro’s Three Sword Style
- Usopp’s Slingshot
- A$AP Rocky’s **Shock Rocket** (challenge him on the **$.$. Rocky** battleship)

**Captain order**
- Straw Hats + A$AP Rocky at launch
- Then **Lil Uzi Vert**, Cap’n Hatsune Miku, Kasane Teto

**Weekly events**
- Mastery Mondays + Treasure Hours Sundays
- Captain weapons at match start + boosted drops
- Hidden loot including Captain X’s mega chest

Most of this is now **live season structure**. Lil Uzi week details: [Stronghold update](/leaks/lil-uzi-vert-stronghold-update). Usopp got nerfed mid-week: [Slingshot nerf](/leaks/usopp-slingshot-nerf).

**Shipped (as season systems):** November 2026.
`,
  },
  {
    slug: 'pirate-shop-access-feature',
    title: 'Pirate Shop Access — Free Item Shop Leak That Shipped',
    excerpt:
      'Archive of the Pirate Shop Access leak that shipped 1 Nov. Base chest odds are now public: Access is 1 in 137,500 — see the odds page.',
    category: 'shop',
    status: 'shipped',
    date: '2026-10-31',
    confirmedDate: '2026-11-01',
    readTime: 3,
    image: '/images/guides/pirate-shop-found-by-snowslept.jpg',
    tags: [
      'pirate shop access leak',
      'free fortnite item shop',
      'treasure hunt prize',
    ],
    content: `
## Original leak wording

> **FREE FORTNITE ITEM SHOPS FEATURE LEAKED**
>
> - Opening chests in Battle Royale can roll a Treasure Hunt prize
> - The “Pirate Shop” is in the prize pool every week
> - Access base chest odds: **1 in 137,500** — see [Pirate Shop odds](/leaks/pirate-shop-odds)

Epic shipped it **1 Nov** as **Pirate Shop Access** (14-day free V-Bucks claims, two year tokens).

→ [How to get Pirate Shop Access](/guides/how-to/how-to-get-pirate-shop-access-fortnite)  
→ Still watching: [Power Hours](/leaks/pirate-shop-power-hours) · [AFK ban warning](/leaks/pirate-shop-afk-squad-fill-ban)

**Shipped:** 1 November 2026.
`,
  },
  {
    slug: 'cursed-sprites-files',
    title: 'Cursed Sprites in the Files — Shipped on Captain’s Day',
    excerpt:
      'Cursed Sprite variants sat disabled at launch, then enabled with the 7 Nov Captain’s Day wave (including Cursed Lil’ Uzi Vert Jr.).',
    category: 'cosmetics',
    status: 'shipped',
    date: '2026-11-01',
    confirmedDate: '2026-11-07',
    readTime: 3,
    image: '/images/guides/sprites-collect.webp',
    tags: ['cursed sprites fortnite', 'lil uzi vert jr cursed', 'captain day sprites'],
    content: `
## Leak → live

Launch files held **Cursed** finishes disabled. Epic enabled them **7 November** with Captain’s Day. Lists included Cursed Lil’ Uzi Vert Jr. alongside the rest of the Treasure Hunters Cursed set.

Live catalog: [sprites](/sprites)

**Shipped:** 7 November 2026.
`,
  },
  {
    slug: 'treasure-hours-fortune-sprites',
    title: 'Treasure Hours Fortune Sprite Boost',
    excerpt:
      'Live schedule and multipliers now tracked on Pirate Shop Power Hours. 28 Nov Golden Week windows ran at 15× Gold / 10× vehicles / 1.5× Access; final Treasure Hours before the 5 Dec Out of Time event get season-high boosts (details next week).',
    category: 'season',
    status: 'watching',
    date: '2026-11-02',
    confirmedDate: '2026-11-14',
    readTime: 2,
    image: '/images/guides/treasure-hunters.jpg',
    tags: ['fortnite treasure hours', 'fortune sprites', 'power hour'],
    content: `
## What are Treasure Hours?
Epic’s live weekend-style boost windows (Fortune Sprites plus Treasure Hunt prize multipliers). Live clocks, Golden Week **15×** Gold windows, and the **5 Dec** finale boost note all live on **[Pirate Shop Power Hours](/leaks/pirate-shop-power-hours)** — keep that page as the schedule source of truth.

## Update — 28–29 November

**28 Nov** Golden Week Treasure Hours ran (including a window around **19:00 UK** after a login-queue outage, then a second window after the **00:00 UK** shop reset) at **Gold skins 15×**, **vehicles & decals 10×**, **Pirate Shop Access 1.5×**. Epic says the **final Treasure Hours** before the **[Out of Time](/leaks/fortnite-out-of-time-live-event-captain-x-reveal)** event on **5 December** will have the season’s **highest** boosts — exact multipliers **next week**.

## 14 November 2026 (shipped)

The **14 Nov** windows ran. Reports said the first UK evening window was **extended to 7–11pm UK**, with in-game multipliers around **Pirate Shop Access 1.5×** and **Weekly Gold Outfit 7.5×** — always trust Status / MOTD for the live numbers.

## Earlier leaked slots (21–22 Nov)

| Window (UK) | Notes |
| --- | --- |
| Sat **21 Nov**, 7:00–9:00pm | Past |
| Sun **22 Nov**, 2:00–4:00am | Past |

Leaked multipliers for those slots were **Gold Outfit 7.5×**, **Pirate Shop Access 1.5×**, **Vehicle & Decal 10×**.

Links: [Pirate Shop Power Hours](/leaks/pirate-shop-power-hours) · [Pirate Shop odds](/leaks/pirate-shop-odds) · [Pirate Shop Access guide](/guides/how-to/how-to-get-pirate-shop-access-fortnite).

**Updated:** 29 November 2026.
`,
  },
]

export const LEAKS_FAQS = [
  {
    question: 'What is the FortniteTools leaks hub?',
    answer:
      'A guides-style index of individual Fortnite leak write-ups — collab chatter, shop rows, Sprites, gameplay, and Chapter 8 file finds. Each leak has its own page with status (unconfirmed, watching, shipped, or likely cut). It is not Epic patch notes.',
  },
  {
    question: 'Are these leaks guaranteed to ship?',
    answer:
      'No. Files get vaulted, renamed, delayed, or deleted. When something goes live we flip the page to Shipped and point at news, map, sprites, shop, or loadout tools instead.',
  },
  {
    question: 'What do Unconfirmed, Watching, Shipped, and Likely cut mean?',
    answer:
      'Unconfirmed = file find or community report with no Epic announce. Watching = partially live or waiting on a known window. Shipped = confirmed in-game or by Epic. Likely cut = files removed or the beat never landed.',
  },
  {
    question: 'When is Fortnite Winterfest 2026 according to leaks?',
    answer:
      'Leaks point to 17 December 2026 through 7 January 2027, overlapping Chapter 8 Season 1. Epic has not announced those dates, and cabin/presents are not confirmed.',
  },
  {
    question: 'Is Doki Doki Literature Club coming to Fortnite?',
    answer:
      'Unknown. 12 Nov files reportedly hide four cel-shaded anime female skins sold as a 4-pack. Fans mapped them to DDLC, but names and licensing are not confirmed — treat it as speculation until Epic announces.',
  },
  {
    question: 'Where should I go once a leak is real?',
    answer:
      'Lobby news, the season hub, sprites catalog, item shop tracker, and loadout builder. Leak pages stay as receipts; live tools and guides are the playbook.',
  },
  {
    question: 'Is FortniteTools affiliated with Epic or dataminers?',
    answer:
      'No. Independent fan site. We summarize public datamine and press reports in our own words and mark confidence clearly.',
  },
]

export type LeakRelatedLink = { href: string; label: string; note: string }

/** Live tools / hubs to surface beside a leak by category */
export function getLeakRelatedLinks(category: LeakCategory): LeakRelatedLink[] {
  switch (category) {
    case 'shop':
      return [
        { href: '/tools/item-shop', label: 'Item Shop tracker', note: 'Confirm after reset' },
        { href: '/news', label: 'News', note: 'Lobby MOTD / blogs' },
        { href: '/guides', label: 'Guides', note: 'How-tos once live' },
      ]
    case 'cosmetics':
      return [
        { href: '/tools/item-shop', label: 'Item Shop tracker', note: 'Shop rows' },
        { href: '/sprites', label: 'Sprites', note: 'Season collectibles' },
        { href: '/news', label: 'News', note: 'Official confirms' },
      ]
    case 'gameplay':
      return [
        { href: '/weapons', label: 'Weapons', note: 'Live loadouts' },
        { href: '/fortnite-map', label: 'Map', note: 'POI enables' },
        { href: '/news', label: 'News', note: 'Patch notes' },
      ]
    case 'season':
      return [
        { href: '/season', label: 'Season hub', note: 'Calendar & beats' },
        { href: '/fortnite-map', label: 'Map', note: 'Named locations' },
        { href: '/news', label: 'News', note: 'Epic posts' },
      ]
    case 'chapter':
      return [
        { href: '/season', label: 'Season hub', note: 'Current chapter context' },
        { href: '/season-countdown', label: 'Season countdown', note: 'Timing helpers' },
        { href: '/news', label: 'News', note: 'When Epic talks' },
      ]
  }
}

export function getLeakModifiedDate(leak: LeakPost): string {
  return leak.confirmedDate ?? leak.date
}

export function getLeakBySlug(slug: string): LeakPost | undefined {
  return leaks.find((l) => l.slug === slug)
}

export function getLeaksSorted(): LeakPost[] {
  return [...leaks].sort((a, b) => b.date.localeCompare(a.date))
}

export function getLeaksByCategory(category: LeakCategory): LeakPost[] {
  return getLeaksSorted().filter((l) => l.category === category)
}

export function getLeakCategoryLabel(category: LeakCategory): string {
  return leakCategories.find((c) => c.id === category)?.label ?? category
}

export function formatLeakDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
