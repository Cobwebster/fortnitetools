import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { LeaksIndex } from '@/components/LeaksIndex'
import { createMetadata } from '@/lib/seo'
import {
  leaksPageHref,
  leaksTotalPages,
  parseLeaksPageParam,
} from '@/lib/leaks-pagination'

export const dynamic = 'force-static'
export const revalidate = false
export const dynamicParams = false

type Props = { params: Promise<{ page: string }> }

export function generateStaticParams() {
  const total = leaksTotalPages()
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({
    page: String(i + 2),
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page: raw } = await params
  const page = parseLeaksPageParam(raw)
  const total = leaksTotalPages()
  if (!page || page < 2 || page > total) {
    return { robots: { index: false, follow: true } }
  }
  return createMetadata({
    title: `Fortnite Leaks – Page ${page}`,
    description: `Page ${page} of ${total} Fortnite leak write-ups on FortniteTools — collabs, shop dates, Pirate Shop, and Chapter file finds with clear status.`,
    path: leaksPageHref(page),
    keywords: [
      'fortnite leaks',
      'fortnite datamine',
      `fortnite leaks page ${page}`,
      'fortnite collab leaks',
    ],
  })
}

export default async function LeaksPagedPage({ params }: Props) {
  const { page: raw } = await params
  const page = parseLeaksPageParam(raw)
  if (!page) notFound()
  if (page === 1) permanentRedirect('/leaks')
  if (page > leaksTotalPages()) permanentRedirect('/leaks')

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <LeaksIndex page={page} />
      </main>
      <Footer />
    </>
  )
}
