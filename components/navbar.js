import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/Navbar.module.css'
import { PADRAO } from '../lib/visual'
import { useIdioma } from '../lib/idioma'
import { INGLES_LIGADO } from '../lib/ingles'

// Faixa do topo com espectrograma: 'claro' (bem suave, logo e menu escuros) ou 'escuro' (logo e menu em branco).
// A escolha fica em lib/visual.js (PADRAO).
const ESTILOS_TOPO = {
  claro: {
    classe: styles.claro,
    fundo: { backgroundColor: '#f4f4f4', backgroundImage: "url('/images/espectro-topo-claro.jpg')" },
    filtroLogo: 'none',
  },
  escuro: {
    classe: styles.escuro,
    fundo: { backgroundColor: '#4a4a4a', backgroundImage: "linear-gradient(rgba(0,0,0,0.05), rgba(0,0,0,0.38)), url('/images/espectro-topo.jpg')" },
    filtroLogo: 'invert(1) drop-shadow(0 1px 2px rgba(0,0,0,0.35))',
  },
}

// Itens do menu principal (computador).
export const MENU = [
  { href: '/', nome: 'Início', mao: ['inicio', 217, 79], en: 'Home', maoEn: ['en-home', 224, 68] },
  { href: '/colecoes', nome: 'Coleções', mao: ['colecoes', 331, 88], en: 'Collections', maoEn: ['en-collections', 465, 73] },
  { href: '/mapa', nome: 'Mapa', mao: ['mapa', 207, 60], en: 'Map', maoEn: ['en-map', 154, 55] },
  { href: '/nuvem', nome: 'Nuvem', mao: ['nuvem', 266, 66], en: 'Cloud', maoEn: ['en-cloud', 203, 70] },
  { href: '/mediacao', nome: 'Mediação', mao: ['mediacao', 339, 91, 1.07], en: 'Mediation', maoEn: ['en-mediation', 407, 73] },
  { href: '/ecos', nome: 'Ecos', mao: ['ecos', 159, 50, 1.15], en: 'Echoes', maoEn: ['en-echoes', 286, 68] },
  { href: '/ficha-tecnica', nome: 'Ficha técnica', mao: ['fichatecnica', 495, 72, 1.05], en: 'Credits', maoEn: ['en-credits', 282, 72] },
]

// Experimento (28/11): menu do computador com as palavras escritas à mão pelo autor
// (imagens em public/images/menu, tiradas das fotos IMG_1701 a 1707). Para voltar ao texto, false.
const MENU_A_MAO = true
// Experimento 2 (28/11): "um certo" antes do logo, com letras copiadas das palavras do menu
// (public/images/um-certo.png; o "r" saiu do "n" de "nuvem"). Para tirar, false.
const UM_CERTO = true
const ALTURA_LETRA = 1.15 // em em: altura de uma palavra de altura média (72 px no PNG)
// parte de cada imagem que fica abaixo da linha de base (o rabo do ç, do p...), medida nos PNGs:
// as palavras se alinham pela linha de base, como "mediação" (28/11)
const ABAIXO_DA_BASE = { inicio: 0.051, colecoes: 0.148, mapa: 0.117, nuvem: 0.121, mediacao: 0.099, ecos: 0.06, fichatecnica: 0.097, 'en-eng': 0.29 }

function PalavraAMao({ mao, nome }) {
  const [arquivo, largura, altura, escala = 1] = mao // escala: ajuste fino do tamanho de cada palavra (28/11)
  const h = (altura / 72) * ALTURA_LETRA * escala
  return (
    <>
      <span className='pular-leitor'>{nome}</span>
      <span aria-hidden='true' className={styles.palavra_mao}
        style={{ '--palavra': `url(/images/menu/menu-${arquivo}.png)`, height: `${h}em`, width: `${h * largura / altura}em`, marginBottom: `-${(h * (ABAIXO_DA_BASE[arquivo] || 0)).toFixed(3)}em` }} />
    </>
  )
}

// As palavras em inglês (menu-en-*.png e a-certain.png) foram montadas com as letras das palavras em português (29/11).

// Também ficam no rodapé (como ícones); no celular aparecem por extenso no menu.
export const MENU_RODAPE = [
  { href: '/ficha-tecnica', nome: 'Ficha técnica', en: 'Credits' },
  { href: '/contato', nome: 'Contato', en: 'Contact' },
  { href: 'https://instagram.com/bancosonoroamazonico', nome: 'Instagram' },
]

const IconeMenu = () => (
  <svg viewBox='0 0 24 24' aria-hidden='true'><path fill='currentColor' d='M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z' /></svg>
)
const IconeFechar = () => (
  <svg viewBox='0 0 24 24' aria-hidden='true'><path fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' d='M6 6l12 12M18 6L6 18' /></svg>
)

// Troca de idioma (29/11): a mesma página no outro idioma. Fica à direita, na linha do menu.
function Idiomas() {
  const router = useRouter()
  const { en } = useIdioma()
  if (!INGLES_LIGADO) return null
  const PT = <PalavraAMao mao={['en-pt', 85, 64]} nome='Português' />
  const EN = <PalavraAMao mao={['en-eng', 159, 68]} nome='English' />
  return (
    <p className={styles.idiomas}>
      {en ? <Link href={router.asPath} locale='pt-BR' lang='pt-BR' hrefLang='pt-BR' prefetch={false}>{PT}</Link> : <span className={styles.idioma_atual} aria-current='true'>{PT}</span>}
      {en ? <span className={styles.idioma_atual} aria-current='true' lang='en'>{EN}</span> : <Link href={router.asPath} locale='en' lang='en' hrefLang='en' prefetch={false}>{EN}</Link>}
    </p>
  )
}

export default function Navbar() {
  const [aberto, setAberto] = useState(false)
  const router = useRouter()
  const { en, t } = useIdioma()
  const topo = ESTILOS_TOPO[PADRAO.topo] || ESTILOS_TOPO.escuro

  // fecha o menu do celular ao trocar de página
  useEffect(() => {
    const fechar = () => setAberto(false)
    router.events.on('routeChangeStart', fechar)
    return () => router.events.off('routeChangeStart', fechar)
  }, [router.events])

  // item do menu da página aberta (coleções e tags contam como Coleções e Nuvem)
  const caminho = router.pathname
  const ativo = (href) => href === '/' ? caminho === '/'
    : caminho.startsWith(href) || (href === '/colecoes' && caminho === '/[colecao]') || (href === '/nuvem' && caminho.startsWith('/tag'))

  return (
    <header className={`${styles.topo} ${topo.classe}`} style={topo.fundo}>
      <div className={styles.logo}>
        <Link href="/" aria-label={`${UM_CERTO ? t('um certo ', 'a certain ') : ''}Banco Sonoro Amazônico, ${t('página inicial', 'home page')}`}>
          {topo.classe === styles.escuro ? (
            // topo escuro: as letras do logo são preenchidas com o degradê do fundo das páginas, flutuando devagar
            <span className={styles.logo_sombra}>
              <span className={`${styles.logo_degrade} ${UM_CERTO ? styles.com_um_certo : ''}`}
                style={en ? { '--antes': "url('/images/a-certain.png')", '--antes-largura': '105px' } : undefined}>
                <Image src="/images/bsa_400px.png" width="400" height="39" alt="Banco Sonoro Amazonico" priority
                  style={{ maxWidth: '100%', height: 'auto' }} />
              </span>
            </span>
          ) : (
            <Image src="/images/bsa_400px.png" width="400" height="39" alt="Banco Sonoro Amazonico" priority
              style={{ filter: topo.filtroLogo, maxWidth: '100%', height: 'auto' }} />
          )}
        </Link>
      </div>

      {/* computador: lista horizontal */}
      <nav className={styles.computador} aria-label={t('Menu principal', 'Main menu')}>
        <ul className={styles.link_items}>
          {MENU.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={ativo(item.href) ? styles.ativo : undefined}
                aria-current={ativo(item.href) ? 'page' : undefined}>
                {MENU_A_MAO ? <PalavraAMao mao={t(item.mao, item.maoEn)} nome={t(item.nome, item.en)} /> : t(item.nome, item.en)}
              </Link>
            </li>
          ))}
        </ul>
        <Idiomas />
      </nav>

      {/* celular: botão que abre e fecha o menu */}
      <div className={styles.celular}>
        <Idiomas />
        <button type='button' className={styles.botao_menu} onClick={() => setAberto(!aberto)}
          aria-expanded={aberto} aria-controls='menu-celular'>
          {aberto ? <IconeFechar /> : <IconeMenu />} Menu
        </button>
        <div className={`${styles.gaveta} ${aberto ? styles.gaveta_aberta : ''}`}>
          <div>
            <nav id='menu-celular' className={styles.menu_celular} aria-label='Menu'>
              {[...MENU, ...MENU_RODAPE.filter((r) => !MENU.some((m) => m.href === r.href))].map((item) => (
                <Link key={item.href} href={item.href} tabIndex={aberto ? 0 : -1}
                  {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{t(item.nome, item.en || item.nome)}</Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
