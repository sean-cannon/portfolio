const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base. Always pass a root path: url('/system/'). */
export function url(path: string): string {
  return base + (path.startsWith('/') ? path : `/${path}`);
}

/** True when `path` is the current page or a parent section of it. */
export function isCurrent(pathname: string, path: string): boolean {
  const here = pathname.replace(/\/$/, '');
  const target = url(path).replace(/\/$/, '');
  if (target === base) return here === base;
  return here === target || here.startsWith(`${target}/`);
}
