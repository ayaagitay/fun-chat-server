import { sendWs, onWsMessage } from "../api/ws";

export function renderLoginPage(root: HTMLElement): void {
  root.innerHTML = `
    <div class="page">
      <form id="login-form" class="card">
        <h1 class="title">Authorization</h1>

        <label class="field">
          <span class="label">Name</span>
          <input
            id="login-input"
            class="input"
            type="text"
            placeholder="Enter name"
          />
          <span id="login-error" class="error"></span>
        </label>

        <label class="field">
          <span class="label">Password</span>
          <input
            id="password-input"
            class="input"
            type="password"
            placeholder="Enter password"
          />
          <span id="password-error" class="error"></span>
        </label>

        <div class="actions">
          <button id="submit-btn" class="btn" type="submit">
            Log In
          </button>
          <a class="btn btn--link" href="/about" data-link>About</a>
        </div>
      </form>
    </div>
  `;

  const form = document.getElementById("login-form") as HTMLFormElement;
  const loginInput = document.getElementById("login-input") as HTMLInputElement;
  const passwordInput = document.getElementById("password-input") as HTMLInputElement;
  const loginError = document.getElementById("login-error") as HTMLSpanElement;
  const passwordError = document.getElementById("password-error") as HTMLSpanElement;

  onWsMessage((data) => {
    console.log("📩 WS IN:", data);

    if (data.type === "ERROR") {
      const payload = data.payload;
      const msg =
      typeof payload === "object" && payload !== null && "error" in payload
      ? String((payload as { error: unknown }).error)
      : "Login error";

      passwordError.textContent = msg;
    }

    if (data.type === "USER_LOGIN_SUCCESS") {
      console.log("🎉 LOGIN SUCCESS");
    }
  });

  const unsubscribe = onWsMessage((data) => {
    console.log("📩 WS IN:", data);
  });

  function validateLogin(value: string): boolean {
    if (value.trim().length < 5) {
      loginError.textContent = "Login must be at least 5 characters";
      return false;
    }
    loginError.textContent = "";
    return true;
  }

  function validatePassword(value: string): boolean {
    if (value.length < 4) {
      passwordError.textContent =
        "Password length must be more than 4 characters";
      return false;
    }

    if (!/[a-z]/.test(value) || !/[A-Z]/.test(value)) {
      passwordError.textContent =
        "Use both lowercase and uppercase letters";
      return false;
    }

    passwordError.textContent = "";
    return true;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("🟡 SUBMIT CLICKED"); // 👈 ADD THIS

    const ok1 = validateLogin(loginInput.value);
    const ok2 = validatePassword(passwordInput.value);
    if (!ok1 || !ok2) return;

    sendWs("USER_LOGIN", {
        user: {
        login: loginInput.value.trim(),
        password: passwordInput.value,
        },
    });
  });
}