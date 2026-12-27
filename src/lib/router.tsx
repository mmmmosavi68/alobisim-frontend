import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  navigate: () => {},
});

function normalizePath(raw: string): string {
  if (!raw) return "/";
  const clean = raw.split("?")[0].split("#")[0];
  if (clean.length > 1 && clean.endsWith("/")) {
    return clean.slice(0, -1);
  }
  return clean || "/";
}

function getInitialPath(): string {
  if (typeof window === "undefined") return "/";
  if (window.location.protocol === "file:") {
    return normalizePath(window.location.hash.replace(/^#/, "") || "/");
  }
  return normalizePath(window.location.pathname || "/");
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(getInitialPath);

  useEffect(() => {
    const onPop = () => {
      setPathname(getInitialPath());
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    if (!to) return;
    if (/^https?:\/\//i.test(to) || to.startsWith("mailto:") || to.startsWith("tel:")) {
      window.open(to, "_blank", "noopener,noreferrer");
      return;
    }

    const nextPath = normalizePath(to);
    if (window.location.protocol === "file:") {
      window.location.hash = nextPath;
      setPathname(nextPath);
      return;
    }

    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, "", to);
    } else {
      window.history.replaceState({}, "", to);
    }
    setPathname(nextPath);
  }, []);

  const value = useMemo(() => ({ pathname, navigate }), [pathname, navigate]);

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function usePathname(): string {
  return useContext(RouterContext).pathname;
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  prefetch?: boolean;
}

export default function Link({
  href,
  onClick,
  target,
  ...rest
}: LinkProps) {
  const navigate = useNavigate();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;
    if (
      target === "_blank" ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    if (/^https?:\/\//i.test(href) || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return <a href={href} target={target} onClick={handleClick} {...rest} />;
}
