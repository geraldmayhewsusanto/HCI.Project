const screens = [...document.querySelectorAll(".screen")];
const app = document.querySelector("#app");

const navItems = [
  { id: "home", icon: '<img src="assets/nav-home.png" alt="">', label: "Home" },
  { id: "challenge", icon: '<img src="assets/nav-challenge.png" alt="">', label: "Progress" },
  { id: "workout", icon: '<img src="assets/nav-workout.png" alt="">', label: "Workout" },
  { id: "store", icon: '<img src="assets/nav-store.png" alt="">', label: "Calendar" },
  { id: "profile", icon: '<img src="assets/nav-profile.png" alt="">', label: "Profile" }
];

const notices = [
  ["fire", "On Fire!!", "Can't stop and won't stop! That's a 8 day streak."],
  ["bell", "Challenge Complete", "Hooray! You receive 30 XP for completing today's challenge."],
  ["level", "Level Up!", "Power up! You just hit level 6. Keep going."],
  ["bell", "Reminder!", "Don't forget to do your today's challenge."],
  ["bell", "Reminder!", "Don't forget to do your today's challenge."],
  ["bell", "Challenge Complete", "Hooray! You receive 30 XP for completing today's challenge."],
  ["bell", "Reminder!", "Don't forget to do your today's challenge."]
];

function updateWeightPicker(value) {
  const current = Number(value);
  document.querySelectorAll("[data-weight-offset]").forEach((item) => {
    item.textContent = current + Number(item.dataset.weightOffset);
  });
}

function updateHeightPicker(value) {
  const current = Number(value);
  document.querySelectorAll("[data-height-offset]").forEach((item) => {
    item.textContent = current + Number(item.dataset.heightOffset);
  });
}

function showScreen(target) {
  const next = document.querySelector(`[data-screen="${target}"]`);
  if (!next) return;

  screens.forEach((screen) => screen.classList.remove("active"));
  next.classList.add("active");
  app.scrollTop = 0;
  renderNav(target);
}

function renderNav(activeId) {
  document.querySelectorAll(".bottom-nav").forEach((nav) => {
    nav.innerHTML = navItems.map((item) => `
      <button class="nav-item ${item.id === activeId ? "active" : ""}" data-go="${item.id}" type="button">
        <strong>${item.icon}</strong>
        <span>${item.label}</span>
      </button>
    `).join("");
  });
}

function renderNotices() {
  const list = document.querySelector(".notice-list");
  if (!list) return;

  list.innerHTML = notices.map(([icon, title, text]) => `
    <article class="notice notice-${icon}">
      <span aria-hidden="true"></span>
      <div>
        <b>${title}</b>
        <p>${text}</p>
      </div>
    </article>
  `).join("");
}

document.addEventListener("click", (event) => {
  const challengeTab = event.target.closest("[data-challenge-tab]");
  if (challengeTab) {
    const challengeScreen = challengeTab.closest(".challenge-screen");
    const tabName = challengeTab.dataset.challengeTab;
    challengeScreen.querySelectorAll("[data-challenge-tab]").forEach((tab) => {
      tab.classList.toggle("active", tab === challengeTab);
    });
    challengeScreen.querySelectorAll("[data-challenge-pane]").forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.challengePane === tabName);
    });
    event.preventDefault();
    return;
  }

  const markRead = event.target.closest("[data-mark-read]");
  if (markRead) {
    document.querySelectorAll(".notification-screen .notice").forEach((notice) => {
      notice.classList.add("is-read");
    });
    event.preventDefault();
    return;
  }

  const passwordToggle = event.target.closest(".password-field button, .change-password-field button, .change-email-field.password button");
  if (passwordToggle) {
    const input = passwordToggle.closest(".password-field, .change-password-field, .change-email-field").querySelector("input");
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    passwordToggle.textContent = "";
    passwordToggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    event.preventDefault();
    return;
  }

  const button = event.target.closest("[data-go]");
  if (!button) return;
  event.preventDefault();
  showScreen(button.dataset.go);
});

renderNotices();
renderNav("landing");
updateWeightPicker(document.querySelector(".weight-range")?.value || 67);
updateHeightPicker(document.querySelector(".height-range")?.value || 174);

document.querySelector(".weight-range")?.addEventListener("input", (event) => {
  updateWeightPicker(event.target.value);
});

document.querySelector(".height-range")?.addEventListener("input", (event) => {
  updateHeightPicker(event.target.value);
});
