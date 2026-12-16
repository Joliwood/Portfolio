export const themeStorageKey = "portfolio-theme";

export function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.dataset.theme ??
    (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  root.dataset.theme = nextTheme;
  try {
    window.localStorage.setItem(themeStorageKey, nextTheme);
  } catch {
    // The theme can still be changed when browser storage is unavailable.
  }
}
