import type { SiteNav, SiteNavLink } from '@/shared/content/siteNav'

/** Crumb labels by path: every navigation link (the fuller footer label where there is one) plus extra pages. */
export function breadcrumbLabels(nav: SiteNav, extra: Record<string, string>): Record<string, string> {
  const links: SiteNavLink[] = [...nav.groups.flatMap((g) => g.columns.flatMap((c) => c.links)), ...nav.footer.legal]
  return { ...Object.fromEntries(links.map((l) => [l.href, l.footerLabel ?? l.label])), ...extra }
}
