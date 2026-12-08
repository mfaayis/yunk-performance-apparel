import React, { useEffect, useState } from 'react';

export interface RouteState {
  pathname: string;
  search: string;
}

const normalizePath = (path: string) => {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
};

export function getRouteState(): RouteState {
  return {
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  };
}

export function navigateTo(to: string) {
  const url = new URL(to, window.location.origin);
  const next = `${normalizePath(url.pathname)}${url.search}`;
  const current = `${normalizePath(window.location.pathname)}${window.location.search}`;

  if (next !== current) {
    window.history.pushState({}, '', next);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useRouter(): RouteState {
  const [route, setRoute] = useState<RouteState>(getRouteState);

  useEffect(() => {
    const onPopState = () => setRoute(getRouteState());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return route;
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigateTo(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
