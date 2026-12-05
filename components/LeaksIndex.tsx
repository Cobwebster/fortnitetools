import Link from '@/components/link'
import { AdSenseUnit } from '@/components/adsense-unit'
import { LeakCard } from '@/components/leak-card'
import { LeaksPagination } from '@/components/LeaksPagination'
import { CURRENT_SEASON } from '@/lib/season'
import {
  LEAKS_FAQS,
  getLeaksSorted,
  leakCategories,
} from '@/lib/leaks'
import {
  LEAKS_PAGE_SIZE,
  leaksPageHref,
  paginateLeaks,
} from '@/lib/leaks-pagination'
import { breadcrumbJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export function LeaksIndex({ page }: { page: number }) {
  const all = getLeaksSorted()
  const paged = paginateLeaks(all, page)
  const path = leaksPageHref(page)
  const from = paged.total ? (page - 1) * LEAKS_PAGE_SIZE + 1 : 0
  const to = paged.total ? (page - 1) * LEAKS_PAGE_SIZE + paged.items.length : 0

  // Keep pagination order = getLeaksSorted() (newest date first). Do not
  // regroup by featured/status — that would bury same-day updates under older featured cards.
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
                Shipped, or Likely cut.                 Fresh:{' '}
                <Link
                  href="/leaks/fortnite-player-count-record-december-2026"
                  className="font-semibold text-primary hover:underline"
                >
                  16M+ player record
                </Link>
                ,{' '}
                <Link
                  href="/leaks/fortnite-creative-design-mode-update"
                  className="font-semibold text-primary hover:underline"
                >
                  Creative Design Mode
                </Link>
                ,{' '}
                <Link
                  href="/leaks/shakira-fortnite-skin"
                  className="font-semibold text-primary hover:underline"
                >
                  Shakira skin
                </Link>
                ,{' '}
                <Link
                  href="/leaks/blue-team-leader-fortnite-crew-reward"
                  className="font-semibold text-primary hover:underline"
                >
                  Blue Team Leader Crew reward
                </Link>
                ,{' '}
                <Link
                  href="/leaks/fortnite-out-of-time-live-event-captain-x-reveal"
                  className="font-semibold text-primary hover:underline"
                >
                  Out of Time
                </Link>{' '}
                (2 PM ET / 7 PM UK),{' '}
                <Link
                  href="/leaks/fortnite-infinite-season-1"
                  className="font-semibold text-primary hover:underline"
                >
                  Infinite Season 1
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

        <section className="mb-12">
          <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-foreground">
            {page === 1 ? 'Latest write-ups' : `Page ${page} write-ups`}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {paged.items.map((leak) => (
              <LeakCard
                key={leak.slug}
                leak={leak}
                featured={Boolean(leak.featured)}
              />
            ))}
          </div>
        </section>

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
