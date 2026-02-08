import { sendWs, onWsMessage } from "../api/ws";
import { navigate } from "../router";

type Json = Record<string, unknown>;

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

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
      passwordError.textContent = "Password length must be more than 4 characters";
      return false;
    }

    if (!/[a-z]/.test(value) || !/[A-Z]/.test(value)) {
      passwordError.textContent = "Use both lowercase and uppercase letters";
      return false;
    }

    passwordError.textContent = "";
    return true;
  }


  const off = onWsMessage((data: Json) => {

    console.log("WS IN:", data);


    if (data.type === "ERROR") {
      const payload = data.payload;
      const msg =
        isObject(payload) && "error" in payload ? String(payload.error) :
        isObject(payload) && "message" in payload ? String(payload.message) :
        "Login error";

      passwordError.textContent = msg;
      return;
    }


    if (data.type === "USER_LOGIN") {
      const payload = data.payload;

      if (isObject(payload) && "user" in payload && isObject(payload.user) && "login" in payload.user) {
        
        localStorage.setItem("me", JSON.stringify(payload.user));

        off();
        navigate("/");
      }
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const ok1 = validateLogin(loginInput.value);
    const ok2 = validatePassword(passwordInput.value);
    if (!ok1 || !ok2) return;

    passwordError.textContent = "";

    sendWs("USER_LOGIN", {
      user: {
        login: loginInput.value.trim(),
        password: passwordInput.value,
      },
    });
  });
}