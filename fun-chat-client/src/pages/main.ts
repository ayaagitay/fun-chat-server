export function renderMainPage(root: HTMLElement): void {
  root.innerHTML = `
    <h1>Main</h1>
    <p>Main page (later: user list + dialog).</p>
    <nav>
      <a href="/login" data-link>Login</a>
      |
      <a href="/about" data-link>About</a>
    </nav>
  `;
}