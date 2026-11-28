import Navbar from './navbar'
import Footer from './footer'
import { useRouter } from 'next/router'
import { useIdioma, TRADUZIDAS } from '../lib/idioma'
import { FUNDOS, PADRAO } from '../lib/visual'

// Estrutura de todas as páginas: menu no topo, conteúdo no meio, rodapé embaixo.
export default function MainContainer({ children }) {
  const variante = FUNDOS[PADRAO.fundo] || FUNDOS.original
  const { en, t } = useIdioma()
  const { pathname } = useRouter()
  const semTraducao = en && !TRADUZIDAS.includes(pathname)
  return (
    <>
      {/* atalho para teclado e leitor de tela: aparece só ao apertar Tab e pula o menu */}
      <a href='#conteudo' className='pular-para-conteudo'>{t('Pular para o conteúdo', 'Skip to content')}</a>
      <Navbar />
      <div className={`fundo-principal ${variante.fixoNoComputador ? 'fundo-fixo' : ''}`} style={variante.css}>
        {/* largura total: assim todas as páginas começam no mesmo lugar */}
        <main id='conteudo' tabIndex={-1} style={{ width: '100%', outline: 'none' }} lang={semTraducao ? 'pt-BR' : undefined}>
          {semTraducao && <p className='aviso-idioma' lang='en'>This page is not available in English yet. The text below is in Portuguese.</p>}
          {children}
        </main>
      </div>
      <Footer />
    </>
  )
}
