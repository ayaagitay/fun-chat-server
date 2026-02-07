import { initRouter, navigate } from "./router";
import { renderLoginPage } from "./pages/login";
import { renderMainPage } from "./pages/main";
import { renderAboutPage } from "./pages/about";

export function startApp(): void {
  const root = document.createElement("div");
  root.id = "app";
  document.body.append(root);

  initRouter((path) => {
    if (path === "/login") renderLoginPage(root);
    else if (path === "/about") renderAboutPage(root);
    else renderMainPage(root); // default "/"
  });

  // first render
  navigate(location.pathname);
}