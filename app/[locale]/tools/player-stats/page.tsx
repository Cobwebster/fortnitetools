import type { Metadata } from 'next'
import { LocaleChrome } from '@/components/locale-chrome'
import { PlayerStatsView } from '@/components/player-stats-view'
import { getFortniteApiKey } from '@/lib/fortnite-stats'
import {
  assertPrefixedLocale,
  generateToolLocaleMetadata,
} from '@/i18n/tool-metadata'

export const dynamic = 'force-static'
export const revalidate = false

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return generateToolLocaleMetadata(locale, 'player-stats')
}

export default async function Page({ params }: Props) {
  const { locale: raw } = await params
  const locale = assertPrefixedLocale(raw)
  const configured = Boolean(getFortniteApiKey())

  return (
    <LocaleChrome locale={locale} namespaces={['tools.playerStats']}>
      <PlayerStatsView configured={configured} />
    </LocaleChrome>
  )
}
