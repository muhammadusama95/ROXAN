/**
 * ThemeScript — sets the color theme before first paint to prevent a flash.
 * Honors a stored preference, else the OS `prefers-color-scheme`. Rendered as
 * the first node in <body> so it runs before the page is painted.
 * The design tokens (app/globals.css) key off the `.dark` class.
 */
export function ThemeScript() {
  const js = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
