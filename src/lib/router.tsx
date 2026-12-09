import { createContext, useContext, type MouseEvent, type ReactNode } from "react";

export const NAVIGATE_EVENT = "agora:navigate";

export function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

export function Link({
  href,
  children,
  onClick,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || props.target === "_blank" || href.startsWith("#") ||
      href.startsWith("mailto:") || href.startsWith("https:")
    ) return;
    event.preventDefault();
    navigate(href);
  };

  return <a href={href} {...props} onClick={handleClick}>{children}</a>;
}

const LocationContext = createContext("/");
export function LocationProvider({ pathname, children }: { pathname: string; children: ReactNode }) {
  return <LocationContext.Provider value={pathname}>{children}</LocationContext.Provider>;
}
export function usePathname() {
  return useContext(LocationContext);
}
