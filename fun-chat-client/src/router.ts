type RouteHandler = (path: string) => void;

let handler: RouteHandler | null = null;

export function initRouter(onRoute: RouteHandler): void {
  handler = onRoute;

  window.addEventListener("popstate", () => {
    handler?.(location.pathname);
  });

  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement | null;
    const link = target?.closest("a[data-link]") as HTMLAnchorElement | null;
    if (!link) return;

    e.preventDefault();
    navigate(link.pathname);
  });
}

export function navigate(path: string): void {
  history.pushState(null, "", path);
  handler?.(path);
}