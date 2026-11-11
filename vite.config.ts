import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// Sans ce plugin, la préversion répond l'accueil avec le statut 200 à toute adresse inconnue.
function notFoundPage(): Plugin {
  return {
    name: 'not-found-page',
    configurePreviewServer(server) {
      return () => {
        server.middlewares.use((req, res, next) => {
          // Vérifié dans vite 8.3 : la préversion réécrit en /index.html toute adresse sans
          // fichier .html, avant les middlewares ajoutés ici. Seule l'adresse d'origine dit si
          // c'était vraiment l'accueil.
          const { pathname } = new URL(req.originalUrl ?? '/', 'http://localhost')
          if (req.url !== '/index.html' || pathname === '/' || pathname === '/index.html') {
            return next()
          }
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(readFileSync(join(server.config.root, server.config.build.outDir, '404.html')))
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), react(), notFoundPage()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}', 'api/**/*.test.ts'],
    exclude: ['e2e/**', 'node_modules/**'],
  },
})
