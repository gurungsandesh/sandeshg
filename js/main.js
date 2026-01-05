const { recentPosts = [], recentNotes = [] } = window.SITE_DATA || {};

function renderList(elId, items) {
  const el = document.getElementById(elId);
  if (!el) return;

  el.innerHTML = items
    .map(
      (item) => `
    <li class="item">
      <a href="${item.url}">${item.title}</a>
      <span class="item__date">${item.date}</span>
    </li>
  `
    )
    .join("");
}

renderList("recentPosts", recentPosts);
renderList("recentNotes", recentNotes);

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- THEME TOGGLE (dark/light) ---------------- */

const STORAGE_KEY = "theme";
const toggle = document.getElementById("themeToggle");

function getPreferredTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  // put theme on <html> so CSS can target: html[data-theme="light"]
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);

  // update button icon/text (optional)
  if (toggle) toggle.textContent = theme === "light" ? "☀" : "☾";
}

// set initial theme on load
applyTheme(getPreferredTheme());

// click to toggle
toggle?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});
