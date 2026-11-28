// Idiomas do site (experimento de 29/11): português nos endereços de sempre e inglês em /en (ver i18n em next.config.js).
//   const { en, t } = useIdioma()
//   t('texto em português', 'text in English')   ->  o texto do idioma da página
// O nome Banco Sonoro Amazônico e os nomes próprios não se traduzem.
import { useRouter } from 'next/router'

export function useIdioma() {
  const router = useRouter()
  const en = router.locale === 'en'
  return { en, t: (pt, ing) => (en ? ing : pt), numero: (n) => n.toLocaleString(en ? 'en-US' : 'pt-BR'),
    // endereço atual com o /en, para o login do Freesound voltar ao idioma certo
    caminhoAtual: (en ? '/en' : '') + (router.asPath || '/colecoes') }
}

// Páginas que já têm versão em inglês (pelo nome em pages/). As outras, em /en, mostram um aviso e o texto em português.
export const TRADUZIDAS = ['/', '/colecoes', '/[colecao]', '/mapa', '/nuvem', '/tag/[tag]', '/mediacao', '/ecos', '/ficha-tecnica', '/etapa-carajas', '/jose-viana', '/contato', '/acessibilidade', '/inscricao-confirmada']
