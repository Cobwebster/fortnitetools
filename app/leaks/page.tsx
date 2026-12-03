import Link from '@/components/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { AdSenseUnit } from '@/components/adsense-unit'
import { LeakCard } from '@/components/leak-card'
import { CURRENT_SEASON } from '@/lib/season'
import {
  LEAKS_FAQS,
  getLeaksSorted,
  leakCategories,
  type LeakStatus,
} from '@/lib/leaks'
import { breadcrumbJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

const STATUS_ORDER: LeakStatus[] = ['active', 'watching', 'shipped', 'dead']

export default function LeaksPage() {
  const all = getLeaksSorted()
  const featured = all.filter((l) => l.featured)
  const rest = all.filter((l) => !l.featured)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Leaks', path: '/leaks' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Fortnite Leaks',
            url: `${siteConfig.url}/leaks`,
            description:
              'Fortnite leak write-ups for collabs, Winterfest, Pirate Shop, and Chapter 8 — individual pages with clear unconfirmed / shipped status.',
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: all.length,
              itemListElement: all.map((leak, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${siteConfig.url}/leaks/${leak.slug}`,
                name: leak.title,
              })),
            },
          }),
        }}
      />
      <Navbar />
      <main className="min-h-screen bg-background">
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <nav className="mb-5 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span>/</span>
              <span className="text-foreground">Leaks</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {CURRENT_SEASON.shortLabel} · File finds · Not patch notes
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl text-balance">
              Fortnite Leaks
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Individual Fortnite leak write-ups with clear status — Unconfirmed, Watching, Shipped, or Likely cut.
              Fresh:{' '}
              <Link
                href="/leaks/angry-birds-fortnite-egg-wars"
                className="font-semibold text-primary hover:underline"
              >
                Angry Birds: Egg Wars
              </Link>
              {' '}(UEFN island Dec 16; cosmetics teased),{' '}
              <Link
                href="/leaks/game-of-thrones-fortnite-skins-return"
                className="font-semibold text-primary hover:underline"
              >
                Game of Thrones return
              </Link>
              {' '}(leaked Dec 8 shop),{' '}
              <Link
                href="/leaks/uefn-custom-player-outfits-engagement-payouts"
                className="font-semibold text-primary hover:underline"
              >
                UEFN custom skins
              </Link>
              {' '}(official Dec 5 / v44.00),{' '}
              <Link
                href="/leaks/fortnite-infinite-season-1"
                className="font-semibold text-primary hover:underline"
              >
                Fortnite Infinite: Season 1
              </Link>
              {' '}(locker carries over; free Hope Pickaxe through 4 Dec 11:59 PM ET),{' '}
              <Link
                href="/leaks/hololive-fubuki-pekora-fortnite-collab"
                className="font-semibold text-primary hover:underline"
              >
                Hololive Fubuki & Pekora
              </Link>
              {' '}(leaked Dec 6 shop),{' '}
              <Link
                href="/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick"
                className="font-semibold text-primary hover:underline"
              >
                Elf on the Shelf Scout Elf
              </Link>
              {' '}Sidekick on 5 Dec. Crew overhaul + Community Day still 5 Dec.
              Each page links out to live tools once something ships.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              <Link
                href="/leaks/fortnite-community-day-golden-umbrella"
                className="font-semibold text-primary hover:underline"
              >
                Community Day
              </Link>
              {' · '}
              <Link href="/leaks/upcoming-item-shop-leaks" className="text-primary hover:underline">
                23 Nov shop
              </Link>
              {' · '}
              <Link href="/leaks/fortnite-pirate-chest-prizes-week-3-4" className="text-primary hover:underline">
                Week 4 Gold Teto
              </Link>
              {' · '}
              <Link href="/leaks/scott-pilgrim-fortnite-collab-leak" className="text-primary hover:underline">
                Scott Pilgrim
              </Link>
              {' · '}
              <Link href="/news" className="text-primary hover:underline">
                News
              </Link>
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <AdSenseUnit variant="inTool" className="mb-8" />

          <nav aria-label="Filter by category" className="mb-8">
            <ul className="flex flex-wrap gap-2" role="list">
              {leakCategories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="rounded-full border border-border px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {featured.length > 0 ? (
            <section className="mb-12">
              <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-foreground">
                Fresh file finds
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {featured.map((leak) => (
                  <LeakCard key={leak.slug} leak={leak} featured />
                ))}
              </div>
            </section>
          ) : null}

          {STATUS_ORDER.map((status) => {
            const group = rest.filter((l) => l.status === status)
            if (group.length === 0) return null
            const heading =
              status === 'shipped'
                ? 'Shipped (archive)'
                : status === 'dead'
                  ? 'Likely cut'
                  : status === 'watching'
                    ? 'More watching'
                    : 'More unconfirmed'
            return (
              <section key={status} className="mb-12">
                <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  {heading}
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.map((leak) => (
                    <LeakCard key={leak.slug} leak={leak} />
                  ))}
                </div>
              </section>
            )
          })}

          <section className="mb-12 space-y-8">
            {leakCategories.map((cat) => {
              const items = all.filter((l) => l.category === cat.id)
              if (items.length === 0) return null
              return (
                <div key={cat.id} id={cat.id}>
                  <h2 className="font-display text-lg font-bold uppercase text-foreground">
                    {cat.label}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
                  <ul className="mt-3 space-y-2">
                    {items.map((leak) => (
                      <li key={leak.slug}>
                        <Link
                          href={`/leaks/${leak.slug}`}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          {leak.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </section>

          <section>
            <h2 className="mb-6 font-display text-2xl font-bold uppercase tracking-wide text-foreground">
              Frequently asked questions
            </h2>
            <div className="max-w-3xl space-y-5">
              {LEAKS_FAQS.map((faq) => (
                <div key={faq.question}>
                  <h3 className="mb-1.5 text-sm font-bold text-foreground">{faq.question}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
