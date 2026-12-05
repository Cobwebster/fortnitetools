import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { IntlProvider } from '@/components/intl-provider'
import type { PrefixedLocale } from '@/i18n/config'
import {
  getMessages,
  withSharedMessageNamespaces,
} from '@/i18n/get-messages'

/**
 * Prefixed-locale page shell: only the message namespaces this page needs
 * (plus nav/footer/language switcher), so RSC payloads stay small.
 */
export async function LocaleChrome({
  locale,
  namespaces,
  children,
}: {
  locale: PrefixedLocale
  namespaces: readonly string[]
  children: React.ReactNode
}) {
  const messages = await getMessages(
    locale,
    withSharedMessageNamespaces(...namespaces)
  )

  return (
    <IntlProvider locale={locale} messages={messages}>
      <Navbar />
      {children}
      <Footer />
    </IntlProvider>
  )
}
