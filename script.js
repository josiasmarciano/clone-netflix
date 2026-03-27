const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

const saveTheme = (theme) => localStorage.setItem("netiflix-theme", theme);
const loadTheme = () => localStorage.getItem("netiflix-theme") || "dark";

const setToggleIcon = (theme) => {
  if (theme === "light") {
    themeToggle.setAttribute("aria-label", "Ativar modo escuro");
  } else {
    themeToggle.setAttribute("aria-label", "Ativar modo claro");
  }
};

const applyTheme = (theme) => {
  if (theme === "light") {
    body.classList.add("light-mode");
    body.classList.remove("dark-mode");
  } else {
    body.classList.add("dark-mode");
    body.classList.remove("light-mode");
  }
  setToggleIcon(theme);
  saveTheme(theme);
};

themeToggle.addEventListener("click", () => {
  const current = body.classList.contains("light-mode") ? "light" : "dark";
  applyTheme(current === "light" ? "dark" : "light");
});

applyTheme(loadTheme());
