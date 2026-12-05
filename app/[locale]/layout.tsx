import { notFound } from 'next/navigation'
import { DocumentLang } from '@/components/document-lang'
import { isPrefixedLocale, prefixedLocales, type PrefixedLocale } from '@/i18n/config'

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }))
}

/** Fully static locale tree — no ISR timers / on-demand unknown locales. */
export const dynamic = 'force-static'
export const revalidate = false
export const dynamicParams = false

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale: raw } = await params
  if (!isPrefixedLocale(raw)) notFound()
  const locale = raw as PrefixedLocale

  return (
    <>
      <DocumentLang locale={locale} />
      {children}
    </>
  )
}
