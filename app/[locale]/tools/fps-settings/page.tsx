import type { Metadata } from 'next'
import { LocaleChrome } from '@/components/locale-chrome'
import { FpsSettingsView } from '@/components/fps-settings-view'
import {
  assertPrefixedLocale,
  generateToolLocaleMetadata,
} from '@/i18n/tool-metadata'

export const dynamic = 'force-static'
export const revalidate = false

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return generateToolLocaleMetadata(locale, 'fps-settings')
}

export default async function Page({ params }: Props) {
  const { locale: raw } = await params
  const locale = assertPrefixedLocale(raw)

  return (
    <LocaleChrome locale={locale} namespaces={['tools.fpsSettings']}>
      <FpsSettingsView />
    </LocaleChrome>
  )
}
