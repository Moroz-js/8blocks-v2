export interface Crumb {
  href: string
  /** `null`: the page title is not known up front (CMS detail pages); the caller fills it in. */
  label: string | null
}

/** Pages that print their own crumbs in the article header, the home page and internal docs. */
const OWN_CRUMBS = [/^\/$/, /^\/(blog|audits|research|cases)\/[^/]+$/, /^\/staging-docs(\/|$)/]

/** Logical parents where the URL nesting differs from the site structure. */
const PARENTS: Record<string, string> = {
  '/product/tokenization': '/product/digital-assets',
}

const up = (path: string) => {
  const parent = path.slice(0, path.lastIndexOf('/')) || '/'
  return PARENTS[parent] ?? parent
}

/**
 * Trail from the first known ancestor to the page itself, without the home crumb.
 * Unknown URL levels (/product, /learn…) are skipped; `null` when the page gets no crumbs.
 */
export function breadcrumbTrail(pathname: string, labels: Record<string, string>): Crumb[] | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (OWN_CRUMBS.some((re) => re.test(path))) return null

  const trail: Crumb[] = [{ href: path, label: labels[path] ?? null }]
  for (let p = up(path); p !== '/'; p = up(p)) {
    if (labels[p]) trail.unshift({ href: p, label: labels[p] })
  }
  return trail.some((c) => c.label) ? trail : null
}
