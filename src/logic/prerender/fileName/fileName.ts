// Un fichier à plat par adresse : écrit en mentions-legales/index.html, la préversion de Vite
// ne le trouve qu'avec la barre finale.
export function pageFileName(path: string): string {
  return path === '/' ? 'index.html' : `${path.slice(1)}.html`
}
