const { INGLES_LIGADO } = require('./lib/ingles') // chave da versão em inglês

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 29/11 (experimento): versão em inglês em /en. Sem detecção: ninguém é mandado para outro idioma sem clicar.
  ...(INGLES_LIGADO ? { i18n: { locales: ['pt-BR', 'en'], defaultLocale: 'pt-BR', localeDetection: false } } : {}),
  // 28/11: as páginas que buscam todos os sons (início, mapa) podem passar de 60 s na montagem,
  // quando o Freesound pede para esperar (limite por minuto). Damos até 5 minutos por página.
  staticPageGenerationTimeout: 300,
  // endereços antigos que mudaram de nome
  async redirects() {
    return [
      // versão em inglês desligada: os endereços /en levam à página em português (provisório, para poder religar)
      ...(INGLES_LIGADO ? [] : [
        { source: '/en', destination: '/', permanent: false },
        { source: '/en/:caminho*', destination: '/:caminho*', permanent: false },
      ]),
      { source: '/projetos', destination: '/ecos', permanent: true },
      { source: '/sobre', destination: '/ficha-tecnica', permanent: true },
      // 27/11/2026: Manifestação virou Manifestações e absorveu a Comunidade
      { source: '/sonsdamanifestacao', destination: '/sonsdemanifestacoes', permanent: true },
      { source: '/sonsdacomunidade', destination: '/sonsdemanifestacoes', permanent: true },
    ]
  },
}

module.exports = nextConfig
