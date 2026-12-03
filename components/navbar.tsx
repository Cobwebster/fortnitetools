'use client'

import Link from '@/components/link'
import { useTranslations, useLocale } from 'next-intl'
import { AuthNavLinks } from '@/components/auth-nav-links'
import { CreatorCodeChip } from '@/components/creator-code-chip'
import { LanguageFlagLinks } from '@/components/language-flag-links'
import {
  defaultLocale,
  isLocaleSurfaceHref,
  localizeHref,
  type AppLocale,
} from '@/i18n/config'

const NAV_BRAND_SPRITE = '/images/sprites/mini-miku-sprite.webp'

type NavLink = {
  href: string
  label: string
  emphasis?: boolean
  badge?: 'new'
}

function NewBadge({ compact }: { compact?: boolean }) {
  return (
    <span
      className={
        compact
          ? 'relative inline-flex items-center rounded-[3px] bg-primary px-1 py-px text-[8px] font-black uppercase leading-none tracking-[0.12em] text-primary-foreground shadow-[0_0_12px_color-mix(in_oklab,var(--primary)_55%,transparent)]'
          : 'relative inline-flex items-center rounded-[4px] bg-primary px-1.5 py-0.5 text-[9px] font-black uppercase leading-none tracking-[0.14em] text-primary-foreground shadow-[0_0_14px_color-mix(in_oklab,var(--primary)_50%,transparent)]'
      }
      aria-hidden="true"
    >
      <span className="absolute inset-0 animate-ping rounded-[inherit] bg-primary/40" />
      <span className="relative">New</span>
    </span>
  )
}

function NavLinkItem({
  link,
  compact,
}: {
  link: NavLink
  compact?: boolean
}) {
  const hasBadge = link.badge === 'new'
  const className = compact
    ? hasBadge
      ? 'inline-flex items-center gap-1.5 rounded-md border border-primary/35 bg-primary/10 px-2.5 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary/15'
      : link.emphasis
        ? 'inline-flex rounded-md px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-muted transition-colors'
        : 'inline-flex rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-colors'
    : hasBadge
      ? 'inline-flex items-center gap-1.5 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary/15 hover:border-primary/60'
      : link.emphasis
        ? 'px-2.5 py-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors rounded-md hover:bg-muted'
        : 'px-2.5 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors rounded-md hover:bg-muted'

  return (
    <Link
      href={link.href}
      className={className}
      aria-label={hasBadge ? `${link.label} (new)` : undefined}
    >
      <span>{link.label}</span>
      {hasBadge ? <NewBadge compact={compact} /> : null}
    </Link>
  )
}

export function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale() as AppLocale
  const toolsHref = localizeHref(locale, '/tools')
  const homeHref = localizeHref(locale, '/')
  const guidesHref = localizeHref(locale, '/guides')
  const isEnglish = locale === defaultLocale

  const englishPrimary: NavLink[] = [
    { href: toolsHref, label: t('tools'), emphasis: true },
    { href: '/upload', label: t('upload') },
    { href: '/tools/fortnite-build-simulator', label: t('buildSim') },
    { href: localizeHref(locale, '/tools/player-stats'), label: t('playerTracker') },
    { href: localizeHref(locale, '/fortnite-map'), label: t('map') },
    { href: localizeHref(locale, '/tools/item-shop'), label: t('itemShop') },
    { href: '/leaks', label: t('leaks') },
    { href: '/lockers', label: t('locker') },
  ]

  const englishSecondary: NavLink[] = [
    { href: '/stats', label: t('stats'), emphasis: true },
    { href: '/season', label: t('season') },
    { href: '/drops', label: t('drops') },
    { href: '/news', label: t('news') },
    { href: '/modes', label: t('modes') },
    { href: '/reload', label: t('reload') },
    { href: '/ranked', label: t('ranked') },
    { href: '/status', label: t('status') },
    { href: '/new-cosmetics', label: t('newCosmetics') },
    { href: '/cosmetic-stats', label: t('cosmeticStats') },
    { href: '/sets', label: t('sets') },
    { href: '/sprites', label: t('sprites') },
    { href: '/daily-jam-tracks', label: t('dailyJamTracks') },
    { href: '/lobby-hacks', label: t('lobbyHacks') },
    { href: '/creator-code', label: t('creatorCode') },
    { href: '/codes', label: t('codes') },
    { href: '/free-cosmetics', label: t('freeCosmetics') },
    { href: '/season-countdown', label: t('countdown') },
    { href: '/weapons', label: t('weapons') },
  ]

  const localePrimary: NavLink[] = [
    { href: toolsHref, label: t('tools'), emphasis: true },
    { href: localizeHref(locale, '/tools/player-stats'), label: t('playerTracker') },
    { href: localizeHref(locale, '/tools/kd-calculator'), label: t('kd') },
    { href: localizeHref(locale, '/tools/sensitivity-calculator'), label: t('sensitivity') },
    { href: localizeHref(locale, '/fortnite-map'), label: t('map') },
  ]

  const localeSecondary: NavLink[] = [
    { href: localizeHref(locale, '/tools/vbucks-calculator'), label: t('vbucks') },
    { href: localizeHref(locale, '/tools/battle-pass-xp-calculator'), label: t('bpXp') },
    { href: localizeHref(locale, '/tools/weapon-damage-calculator'), label: t('damage') },
    { href: localizeHref(locale, '/tools/zone-timer'), label: t('zone') },
    { href: localizeHref(locale, '/tools/fps-settings'), label: t('fps') },
    { href: localizeHref(locale, '/tools/keybinds'), label: t('keybinds') },
  ]

  const primary = (isEnglish ? englishPrimary : localePrimary).filter((link) =>
    isLocaleSurfaceHref(locale, link.href)
  )
  const secondary = (isEnglish ? englishSecondary : localeSecondary).filter(
    (link) => isLocaleSurfaceHref(locale, link.href)
  )

  // Only the primary bar is sticky. Creator strip + secondary links scroll away so
  // AdSense side rails (~600px) keep enough viewport and stop vanishing under a tall sticky header.
  return (
    <>
      <CreatorCodeChip variant="strip" />

      <div
        // Tell AdSense Auto side rails not to draw under this sticky bar.
        {...{ 'google-side-rail-overlap': 'false' }}
        className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex h-14 items-stretch justify-between gap-3 sm:h-16" aria-label={t('mainNav')}>
            <Link href={homeHref} className="flex shrink-0 items-end gap-3">
              {/* Big static Mini Miku — body cropped; bottom edge flush to the divider peek */}
              <span
                className="relative block h-[2.85rem] w-[4.75rem] shrink-0 overflow-hidden sm:h-[3.25rem] sm:w-[5.5rem]"
                aria-hidden="true"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={NAV_BRAND_SPRITE}
                  alt=""
                  width={120}
                  height={120}
                  decoding="async"
                  className="absolute left-1/2 top-0 h-[5.5rem] w-[5.5rem] max-w-none -translate-x-1/2 object-contain object-top drop-shadow-md sm:h-28 sm:w-28"
                />
              </span>
              <span className="sr-only">FortniteTools</span>
              <span
                className="font-display flex items-center self-center text-lg font-bold uppercase tracking-wider text-foreground sm:text-xl"
                aria-hidden="true"
              >
                Fortnite<span className="text-primary">Tools</span>
              </span>
            </Link>

            <ul className="hidden items-center gap-0.5 self-center md:flex lg:gap-1" role="list">
              {primary.map((link) => (
                <li key={link.href}>
                  <NavLinkItem link={link} />
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 items-center gap-2 self-center sm:gap-3">
              <LanguageFlagLinks className="hidden md:flex" />
              <div className="hidden md:block">
                <AuthNavLinks />
              </div>
              <Link
                href={guidesHref}
                className="hidden sm:inline-flex rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity sm:px-4 sm:text-sm"
              >
                {isEnglish ? t('allGuides') : t('guides')}
              </Link>
              <div className="flex items-center gap-2 md:hidden">
                <LanguageFlagLinks />
                <AuthNavLinks />
              </div>
            </div>
          </nav>
        </div>
      </div>

      <div className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1 py-2" aria-label={t('mobileNav')}>
            <ul className="flex flex-wrap gap-1 md:hidden" role="list">
              {[
                ...primary,
                ...secondary,
                {
                  href: guidesHref,
                  label: isEnglish ? t('allGuides') : t('guides'),
                  emphasis: true,
                },
              ].map((link) => (
                <li key={`m-${link.href}`}>
                  <NavLinkItem link={link} compact />
                </li>
              ))}
            </ul>
            <ul className="hidden md:flex flex-wrap gap-1" role="list">
              {secondary.map((link) => (
                <li key={`d-${link.href}`}>
                  <NavLinkItem link={link} compact />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
