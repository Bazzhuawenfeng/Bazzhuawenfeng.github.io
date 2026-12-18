const theme = document.querySelector("#theme");
const abstracts = document.querySelector("#abstracts");
const nav = [...document.querySelectorAll(".nav a")];
const sections = nav.map(link => document.querySelector(link.hash));
const header = document.querySelector(".site-header");

function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  theme.title = dark ? "Light mode" : "Dark mode";
}

let dark = false;
try {
  dark = localStorage.getItem("color-mode") === "dark";
} catch {
  // Storage is optional in private browsing.
}
applyTheme(dark);
theme.hidden = false;
theme.addEventListener("click", () => {
  dark = !dark;
  applyTheme(dark);
  try {
    localStorage.setItem("color-mode", document.documentElement.dataset.theme);
  } catch {
    // The theme still applies to this visit.
  }
});

function markSection() {
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atBottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight + 60);
  nav.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function displayAbstracts() {
  document.querySelector("#papers").classList.toggle("compact", !abstracts.checked);
  markSection();
}

abstracts.closest("label").hidden = false;
abstracts.addEventListener("change", displayAbstracts);
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
window.addEventListener("pageshow", displayAbstracts);
displayAbstracts();
