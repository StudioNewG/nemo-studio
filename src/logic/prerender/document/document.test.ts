import { describe, expect, test } from 'vitest'

import { buildDocument } from '@/logic/prerender/document/document'

const template =
  '<html><head><meta charset="UTF-8" /><!--app-head--></head><body><div id="root"><!--app-html--></div></body></html>'

describe('buildDocument', () => {
  test('range les balises hissées en tête du rendu dans le head, et le reste dans la racine', () => {
    const renderedHome =
      '<title>Nemo Studio</title><meta name="description" content="Sites &amp; automatisation"/><link rel="canonical" href="https://exemple.fr/"/><main><h1>Bonjour</h1></main>'

    const homeDocument = buildDocument(template, renderedHome, { isHydrated: true })

    expect(homeDocument).toBe(
      '<html><head><meta charset="UTF-8" /><title>Nemo Studio</title><meta name="description" content="Sites &amp; automatisation"/><link rel="canonical" href="https://exemple.fr/"/></head><body><div id="root"><main><h1>Bonjour</h1></main></div></body></html>',
    )
  })

  test('laisse dans la racine une balise title rendue après le contenu', () => {
    const renderedWithLateTitle = '<main><h1>Bonjour</h1><title>Plus loin</title></main>'

    const documentWithLateTitle = buildDocument(template, renderedWithLateTitle, {
      isHydrated: true,
    })

    expect(documentWithLateTitle).toBe(
      '<html><head><meta charset="UTF-8" /></head><body><div id="root"><main><h1>Bonjour</h1><title>Plus loin</title></main></div></body></html>',
    )
  })

  test("marque les balises du head d'une page qui ne sera pas hydratée", () => {
    const renderedNotFound =
      '<title>Page introuvable</title><meta name="robots" content="noindex"/><main><h1>Page introuvable</h1></main>'

    const notFoundDocument = buildDocument(template, renderedNotFound, { isHydrated: false })

    expect(notFoundDocument).toBe(
      '<html><head><meta charset="UTF-8" /><title data-prerendered-head="">Page introuvable</title><meta data-prerendered-head="" name="robots" content="noindex"/></head><body><div id="root"><main><h1>Page introuvable</h1></main></div></body></html>',
    )
  })

  test("échoue quand le gabarit n'a pas ses repères", () => {
    const templateWithoutMarkers = '<html><head></head><body><div id="root"></div></body></html>'

    expect(() =>
      buildDocument(templateWithoutMarkers, '<main></main>', { isHydrated: true }),
    ).toThrow()
  })
})
