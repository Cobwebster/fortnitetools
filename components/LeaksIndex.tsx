import Link from '@/components/link'
import { AdSenseUnit } from '@/components/adsense-unit'
import { LeakCard } from '@/components/leak-card'
import { LeaksPagination } from '@/components/LeaksPagination'
import { CURRENT_SEASON } from '@/lib/season'
import {
  LEAKS_FAQS,
  getLeaksSorted,
  leakCategories,
  type LeakStatus,
} from '@/lib/leaks'
import {
  LEAKS_PAGE_SIZE,
  leaksPageHref,
  paginateLeaks,
} from '@/lib/leaks-pagination'
import { breadcrumbJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

const STATUS_ORDER: LeakStatus[] = ['active', 'watching', 'shipped', 'dead']

export function LeaksIndex({ page }: { page: number }) {
  const all = getLeaksSorted()
  const paged = paginateLeaks(all, page)
  const path = leaksPageHref(page)
  const from = paged.total ? (page - 1) * LEAKS_PAGE_SIZE + 1 : 0
  const to = paged.total ? (page - 1) * LEAKS_PAGE_SIZE + paged.items.length : 0

  const featuredOnPage = paged.items.filter((l) => l.featured)
  const restOnPage = paged.items.filter((l) => !l.featured)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Leaks', path: '/leaks' },
              ...(page > 1 ? [{ name: `Page ${page}`, path }] : []),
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
            name: page > 1 ? `Fortnite Leaks – Page ${page}` : 'Fortnite Leaks',
            url: `${siteConfig.url}${path}`,
            description:
              'Fortnite leak write-ups for collabs, Winterfest, Pirate Shop, and Chapter 8 — individual pages with clear unconfirmed / shipped status.',
            isPartOf: {
              '@type': 'CollectionPage',
              name: 'Fortnite Leaks',
              url: `${siteConfig.url}/leaks`,
            },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: paged.total,
              itemListElement: paged.items.map((leak, index) => ({
                '@type': 'ListItem',
                position: (page - 1) * LEAKS_PAGE_SIZE + index + 1,
                url: `${siteConfig.url}/leaks/${leak.slug}`,
                name: leak.title,
              })),
            },
          }),
        }}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="mb-5 flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span>/</span>
            {page > 1 ? (
              <>
                <Link href="/leaks" className="transition-colors hover:text-primary">
                  Leaks
                </Link>
                <span>/</span>
                <span className="text-foreground">Page {page}</span>
              </>
            ) : (
              <span className="text-foreground">Leaks</span>
            )}
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {CURRENT_SEASON.shortLabel} · File finds · Not patch notes
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl text-balance">
            Fortnite Leaks
            {page > 1 ? <span className="text-primary"> · Page {page}</span> : null}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {page > 1 ? (
              `Page ${page} of ${paged.totalPages} — more Fortnite leak write-ups. Showing ${from}–${to} of ${paged.total}.`
            ) : (
              <>
                Individual Fortnite leak write-ups with clear status — Unconfirmed, Watching,
                Shipped, or Likely cut. Fresh:{' '}
                <Link
                  href="/leaks/angry-birds-fortnite-egg-wars"
                  className="font-semibold text-primary hover:underline"
                >
                  Angry Birds: Egg Wars
                </Link>{' '}
                (UEFN island Dec 16; cosmetics teased),{' '}
                <Link
                  href="/leaks/game-of-thrones-fortnite-skins-return"
                  className="font-semibold text-primary hover:underline"
                >
                  Game of Thrones return
                </Link>{' '}
                (leaked Dec 8 shop),{' '}
                <Link
                  href="/leaks/uefn-custom-player-outfits-engagement-payouts"
                  className="font-semibold text-primary hover:underline"
                >
                  UEFN custom skins
                </Link>{' '}
                (official Dec 5 / v44.00),{' '}
                <Link
                  href="/leaks/fortnite-infinite-season-1"
                  className="font-semibold text-primary hover:underline"
                >
                  Fortnite Infinite: Season 1
                </Link>
                ,{' '}
                <Link
                  href="/leaks/hololive-fubuki-pekora-fortnite-collab"
                  className="font-semibold text-primary hover:underline"
                >
                  Hololive Fubuki & Pekora
                </Link>
                ,{' '}
                <Link
                  href="/leaks/elf-on-the-shelf-fortnite-scout-elf-sidekick"
                  className="font-semibold text-primary hover:underline"
                >
                  Elf on the Shelf Scout Elf
                </Link>
                . Each page links out to live tools once something ships.
              </>
            )}
          </p>
          {page > 1 ? (
            <p className="mt-3 text-sm text-muted-foreground">
              <Link href="/leaks" className="font-semibold text-primary hover:underline">
                Back to page 1
              </Link>
              {paged.nextPage ? (
                <>
                  {' · '}
                  <Link
                    href={leaksPageHref(paged.nextPage)}
                    className="text-primary hover:underline"
                  >
                    Next page
                  </Link>
                </>
              ) : null}
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">
              {paged.total} write-ups · {paged.totalPages} pages ·{' '}
              <Link
                href="/leaks/fortnite-community-day-golden-umbrella"
                className="font-semibold text-primary hover:underline"
              >
                Community Day
              </Link>
              {' · '}
              <Link href="/news" className="text-primary hover:underline">
                News
              </Link>
              {' · '}
              <Link href="/tools/item-shop" className="text-primary hover:underline">
                Item Shop
              </Link>
            </p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdSenseUnit variant="inTool" className="mb-8" />

        {page === 1 ? (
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
        ) : null}

        {featuredOnPage.length > 0 ? (
          <section className="mb-12">
            <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-foreground">
              {page === 1 ? 'Fresh file finds' : 'Featured on this page'}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredOnPage.map((leak) => (
                <LeakCard key={leak.slug} leak={leak} featured />
              ))}
            </div>
          </section>
        ) : null}

        {STATUS_ORDER.map((status) => {
          const group = restOnPage.filter((l) => l.status === status)
          if (group.length === 0) return null
          const heading =
            status === 'shipped'
              ? 'Shipped (archive)'
              : status === 'dead'
                ? 'Likely cut'
                : status === 'watching'
                  ? 'Watching'
                  : 'Unconfirmed'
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

        {page === 1 ? (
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
        ) : null}

        {page === 1 ? (
          <section className="mb-12">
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
        ) : null}

        <LeaksPagination page={paged.page} totalPages={paged.totalPages} />
      </div>
    </>
  )
}
