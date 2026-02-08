import { navigate } from "../router";

type User = { login: string; isLogined: boolean };

let selectedLogin: string | null = null;

export function renderMainPage(root: HTMLElement): void {
  root.innerHTML = `
  <div class="chat-wrap">
    <div class="chat-top">
      <div>User: <b id="me-name">...</b></div>
      <div class="chat-title">Fun Chat</div>
      <div class="chat-actions">
        <a class="btn" href="/about" data-link>About</a>
        <button class="btn" id="logout-btn" type="button">LogOut</button>
        <button class="btn" type="button">EN</button>
      </div>
    </div>

    <div class="chat-body">
      <div class="chat-users">
        <input class="input chat-search" id="user-search" placeholder="Search..." />
        <ul class="chat-userlist" id="users-list"></ul>
      </div>

      <div class="chat-panel">
        <div class="chat-messages" id="chat-messages">
          <div class="chat-empty">Select a user to send the message...</div>
        </div>

        <form class="chat-send" id="chat-form">
          <input class="input chat-input" id="chat-input" placeholder="Your message..." disabled />
          <button class="btn" id="send-btn" type="submit" disabled>Send it</button>
        </form>
      </div>
    </div>
  </div>
  <div class="chat-footer">
    <span>RSSchool</span>
    <a href="https://github.com/ayaagitay" target="_blank" rel="noreferrer">ayaagitay</a>
    <span>2026</span>
  </div>
`;


  const meNameEl = root.querySelector<HTMLElement>("#me-name")!;
  const me = readMe();
  meNameEl.textContent = me?.login ?? "unknown";


  root.querySelector<HTMLButtonElement>("#logout-btn")!.addEventListener("click", () => {
    localStorage.removeItem("me");
    navigate("/login");
  });

  const usersListEl = root.querySelector<HTMLUListElement>("#users-list")!;
  const chatInput = root.querySelector<HTMLInputElement>("#chat-input")!;
  const sendBtn = root.querySelector<HTMLButtonElement>("#send-btn")!;
  const chatMessages = root.querySelector<HTMLDivElement>("#chat-messages")!;
  const chatForm = root.querySelector<HTMLFormElement>("#chat-form")!;


  renderUsers(usersListEl, [
    { login: "Alexi", isLogined: true },
    { login: "qwerty", isLogined: true },
    { login: "offlineUser", isLogined: false },
  ]);

  function setSelected(login: string) {
    selectedLogin = login;
    chatInput.disabled = false;
    sendBtn.disabled = false;
    chatMessages.innerHTML = `<div class="chat__empty">Chat with <b>${escapeHtml(login)}</b></div>`;
  }

  usersListEl.addEventListener("click", (e) => {
    const li = (e.target as HTMLElement).closest("li[data-login]") as HTMLLIElement | null;
    if (!li) return;
    setSelected(li.dataset.login!);
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text || !selectedLogin) return;

    appendMsg(chatMessages, "me", text);
    chatInput.value = "";
  });
}

function renderUsers(ul: HTMLUListElement, users: User[]) {
  ul.innerHTML = users.map(u => `
  <li class="chat-user" data-login="${escapeHtml(u.login)}">
    <span class="chat-dot ${u.isLogined ? "chat-online" : "chat-offline"}"></span>
    ${escapeHtml(u.login)}
  </li>
`).join("");
}

function appendMsg(box: HTMLElement, who: "me" | "them", text: string) {
  const cls = who === "me" ? "chat-msg chat-me" : "chat-msg chat-them";
  const div = document.createElement("div");
  div.className = cls;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function readMe(): { login: string } | null {
  try {
    const raw = localStorage.getItem("me");
    return raw ? (JSON.parse(raw) as { login: string }) : null;
  } catch {
    return null;
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}