import { createCn } from 'cn/config'

// Sans cette déclaration, cn prend les tailles de texte maison (text-h3…) pour des couleurs et
// les efface dès qu'une couleur text-* est passée avec elles.
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display', 'display-sm', 'h2', 'h2-sm', 'h3', 'eyebrow'] }],
    },
  },
})
