import * as React from 'react';

export type AppRoute = '/' | '/patches' | '/tools' | '/community';

export const APP_ROUTES: AppRoute[] = ['/', '/patches', '/tools', '/community'];

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/patches' || clean === '/code' || clean === '/analytics') {
    return '/patches';
  }
  if (clean === '/tools') {
    return '/tools';
  }
  if (clean === '/community') {
    return '/community';
  }
  return '/';
}

interface RouterContextValue {
  path: AppRoute;
  navigate: (to: string, hash?: string) => void;
}

const RouterContext = React.createContext<RouterContextValue | null>(null);

export function RouterProvider({
  initialPath = '/',
  children,
}: {
  initialPath?: string;
  children: React.ReactNode;
}) {
  const [path, setPath] = React.useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? normalizeRoute(window.location.pathname)
      : normalizeRoute(initialPath)
  );

  React.useEffect(() => {
    const onPopState = () => {
      setPath(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = React.useCallback((to: string, hash?: string) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const nextPath = normalizeRoute(url.pathname);
    const targetHash = hash ?? url.hash;
    const nextFull = nextPath + url.search + (targetHash || '');

    if (nextFull !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.pushState({}, '', nextFull);
    }
    setPath(nextPath);

    if (targetHash) {
      const id = targetHash.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = React.useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
}

export function RouteLink({
  href,
  onClick,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
