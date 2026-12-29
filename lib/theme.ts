/** The two looks, and the colour each one gives the browser's own bar on phones. */
export const themes = { light: "#ffffff", dark: "#101010" };
export type Theme = keyof typeof themes;

/** Where the visitor's own choice is kept, in their browser. Nothing is kept until they press the button. */
export const themeKey = "theme";

/**
 * Runs before anything is drawn, so a dark page never flashes white. Without a choice it follows the device.
 * It is put into the page as text, so it can use nothing from outside itself.
 */
export const themeScript = `(function(){
  var theme, colours = ${JSON.stringify(themes)};
  try { theme = localStorage.getItem("${themeKey}") } catch (e) {}
  if (!colours[theme]) theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  var bar = document.createElement("meta");
  bar.name = "theme-color";
  bar.content = colours[theme];
  document.head.append(bar);
})()`;
