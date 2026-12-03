import { getLeaksSorted, type LeakPost } from '@/lib/leaks'

/** Cards per page — crawlable path pages, not query-string infinite scroll. */
export const LEAKS_PAGE_SIZE = 25

export function leaksPageHref(page: number) {
  return page <= 1 ? '/leaks' : `/leaks/pages/${page}`
}

export function leaksTotalPages(total = getLeaksSorted().length) {
  return Math.max(1, Math.ceil(total / LEAKS_PAGE_SIZE))
}

export function paginateLeaks(all: LeakPost[], page: number) {
  const total = all.length
  const totalPages = leaksTotalPages(total)
  const start = (page - 1) * LEAKS_PAGE_SIZE
  return {
    items: all.slice(start, start + LEAKS_PAGE_SIZE),
    page,
    total,
    totalPages,
    prevPage: page > 1 ? page - 1 : null,
    nextPage: page < totalPages ? page + 1 : null,
  }
}

export function parseLeaksPageParam(raw: string) {
  if (!/^[1-9]\d{0,3}$/.test(raw)) return null
  return Number(raw)
}
