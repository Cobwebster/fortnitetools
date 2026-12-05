import type { Metadata } from 'next'
import { LocaleChrome } from '@/components/locale-chrome'
import { BattlePassXpCalculatorView } from '@/components/battle-pass-xp-calculator-view'
import {
  assertPrefixedLocale,
  generateToolLocaleMetadata,
} from '@/i18n/tool-metadata'

export const dynamic = 'force-static'
export const revalidate = false

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return generateToolLocaleMetadata(locale, 'battle-pass-xp-calculator')
}

export default async function Page({ params }: Props) {
  const { locale: raw } = await params
  const locale = assertPrefixedLocale(raw)

  return (
    <LocaleChrome locale={locale} namespaces={['tools.battlePassXp']}>
      <BattlePassXpCalculatorView />
    </LocaleChrome>
  )
}
