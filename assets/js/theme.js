try {
  document.documentElement.dataset.theme = localStorage.theme === "light" ? "light" : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}
