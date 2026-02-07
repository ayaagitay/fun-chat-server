export function renderAboutPage(root: HTMLElement): void {
  root.innerHTML = `
    <div class="about">
      <div class="about__card">
        <h1 class="about__title">Fun Chat</h1>

        <p class="about__text">
          The application is designed to demonstrate the Fun Chat assignment
          in the RSSchool JS/FE 2026Q3 course
        </p>

        <p class="about__text">
          Users and messages are deleted once per day
        </p>

        <a
          class="about__author"
          href="https://github.com/ayaagitay"
          target="_blank"
          rel="noopener noreferrer"
        >
          Author ayaagitay
        </a>

        <div class="about__actions">
          <button id="go-back-btn" type="button" class="about__button">
            Go back
          </button>
        </div>
      </div>
    </div>
  `;

  const backBtn = document.getElementById("go-back-btn") as HTMLButtonElement;

  backBtn.addEventListener("click", () => {
    history.back();
  });
}