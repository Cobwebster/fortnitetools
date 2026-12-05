import type { AppLocale } from './config'

export const SHARED_MESSAGE_NAMESPACES = [
  'nav',
  'footer',
  'languageSwitcher',
] as const

type MessageTree = Record<string, unknown>

async function loadAllMessages(locale: AppLocale): Promise<MessageTree> {
  switch (locale) {
    case 'es':
      return (await import('../messages/es.json')).default
    case 'de':
      return (await import('../messages/de.json')).default
    case 'fr':
      return (await import('../messages/fr.json')).default
    case 'pl':
      return (await import('../messages/pl.json')).default
    case 'pt-BR':
      return (await import('../messages/pt-BR.json')).default
    case 'en':
    default:
      return (await import('../messages/en.json')).default
  }
}

function getPath(tree: MessageTree, path: string): unknown {
  const parts = path.split('.')
  let cur: unknown = tree
  for (const part of parts) {
    if (!cur || typeof cur !== 'object') return undefined
    cur = (cur as MessageTree)[part]
  }
  return cur
}

function setPath(tree: MessageTree, path: string, value: unknown) {
  const parts = path.split('.')
  let cur: MessageTree = tree
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]
    const next = cur[part]
    if (!next || typeof next !== 'object') {
      cur[part] = {}
    }
    cur = cur[part] as MessageTree
  }
  cur[parts[parts.length - 1]] = value
}

/** Pick top-level or dotted namespaces so locale RSC payloads stay small. */
export function pickMessages(
  all: MessageTree,
  namespaces: readonly string[]
): MessageTree {
  const out: MessageTree = {}
  for (const ns of namespaces) {
    const value = getPath(all, ns)
    if (value !== undefined) setPath(out, ns, value)
  }
  return out
}

export function withSharedMessageNamespaces(
  ...pageNamespaces: string[]
): string[] {
  return [...SHARED_MESSAGE_NAMESPACES, ...pageNamespaces]
}

/**
 * Load locale messages. Pass `namespaces` (supports dotted paths like
 * `tools.sensitivityCalculator`) to avoid shipping the full ~90KB catalog on
 * every prefixed-locale response.
 */
export async function getMessages(
  locale: AppLocale,
  namespaces?: readonly string[]
) {
  const all = await loadAllMessages(locale)
  if (!namespaces?.length) return all
  return pickMessages(all, namespaces)
}
