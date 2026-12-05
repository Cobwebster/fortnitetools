import type { Metadata } from 'next'
import { LocaleChrome } from '@/components/locale-chrome'
import { FortniteMapView } from '@/components/fortnite-map-view'
import { assertPrefixedLocale } from '@/i18n/tool-metadata'
import { getMessages } from '@/i18n/get-messages'
import { absoluteLocaleUrl, hreflangAlternates } from '@/i18n/pathnames'
import { isPrefixedLocale, type PrefixedLocale } from '@/i18n/config'

export const dynamic = 'force-static'
export const revalidate = false

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isPrefixedLocale(raw)) return {}
  const locale = raw as PrefixedLocale
  const messages = await getMessages(locale, ['fortniteMap'])
  const map = messages.fortniteMap as
    | { metaTitle?: string; metaDescription?: string }
    | undefined
  const title = map?.metaTitle || 'Fortnite Interactive Map'
  const description = map?.metaDescription || ''
  return {
    title,
    description,
    alternates: {
      canonical: absoluteLocaleUrl(locale, '/fortnite-map'),
      languages: hreflangAlternates('/fortnite-map'),
    },
    openGraph: {
      title,
      description,
      url: absoluteLocaleUrl(locale, '/fortnite-map'),
      locale,
    },
  }
}

export default async function LocaleFortniteMapPage({ params }: Props) {
  const { locale: raw } = await params
  const locale = assertPrefixedLocale(raw)

  return (
    <LocaleChrome locale={locale} namespaces={['fortniteMap']}>
      <FortniteMapView />
    </LocaleChrome>
  )
}
