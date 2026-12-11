import { useEffect, useState } from "react";

/** Every page in the site, keyed by its URL path segment. */
export type RouteKey =
  | "home"
  | "menu"
  | "promises"
  | "weekend"
  | "festivals"
  | "meet-dabbu"
  | "kitchen"
  | "contact"
  | "owner"
  | "not-found";

export interface RouteDef {
  key: RouteKey;
  /** Path segment after the leading slash, e.g. "meet-dabbu". Empty for home. */
  path: string;
  /** Full hash href used by anchors, e.g. "#/meet-dabbu". */
  href: string;
  /** Short label used in navigation. */
  label: string;
  /** Document title suffix. */
  title: string;
}

export const ROUTES: RouteDef[] = [
  { key: "home", path: "", href: "#/", label: "Home", title: "Home" },
  {
    key: "menu",
    path: "menu",
    href: "#/menu",
    label: "Our Menu",
    title: "Our Menu",
  },
  {
    key: "promises",
    path: "promises",
    href: "#/promises",
    label: "Our Promises",
    title: "Our Promises",
  },
  {
    key: "weekend",
    path: "weekend",
    href: "#/weekend",
    label: "Weekend",
    title: "Weekend",
  },
  {
    key: "festivals",
    path: "festivals",
    href: "#/festivals",
    label: "Festivals",
    title: "Festivals",
  },
  {
    key: "meet-dabbu",
    path: "meet-dabbu",
    href: "#/meet-dabbu",
    label: "Meet Dabbu",
    title: "Meet Dabbu",
  },
  {
    key: "kitchen",
    path: "kitchen",
    href: "#/kitchen",
    label: "Kitchen",
    title: "Kitchen",
  },
  {
    key: "contact",
    path: "contact",
    href: "#/contact",
    label: "Contact",
    title: "Contact",
  },
  {
    key: "owner",
    path: "owner",
    href: "#/owner",
    label: "Owner",
    title: "Owner",
  },
];

/** Primary header navigation — excludes Owner, which lives in the utility area. */
export const PRIMARY_NAV = ROUTES.filter(
  (r) => r.key !== "owner" && r.key !== "home",
);

const BY_PATH = new Map<string, RouteDef>(
  ROUTES.map((route) => [route.path, route]),
);

/** Normalise a raw hash (e.g. "#/menu?x=1") to a bare path segment. */
function hashToPath(hash: string): string {
  const withoutHash = hash.replace(/^#/, "");
  const withoutQuery = withoutHash.split("?")[0] ?? "";
  return withoutQuery.replace(/^\/+/, "").replace(/\/+$/, "");
}

export function resolveRoute(hash: string): RouteDef {
  const path = hashToPath(hash);
  return (
    BY_PATH.get(path) ?? {
      key: "not-found",
      path,
      href: "#/",
      label: "Not found",
      title: "Page not found",
    }
  );
}

/** Subscribe to the current hash route and re-render on navigation. */
export function useRoute(): RouteDef {
  const [route, setRoute] = useState<RouteDef>(() =>
    resolveRoute(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(resolveRoute(window.location.hash));
      if (typeof window.scrollTo === "function") {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return route;
}
