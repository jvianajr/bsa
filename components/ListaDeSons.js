import { useEffect, useRef, useState } from 'react'
import { mostrarTituloAoAbrir } from '../lib/acordeao'
import Link from 'next/link'
import { useIdioma } from '../lib/idioma'
import BotaoDownload from './BotaoDownload'
import ComentariosDoSom from './ComentariosDoSom'

// Seta que gira quando a janela abre
export const Seta = () => (
  <svg viewBox='0 0 24 24' className='seta' aria-hidden='true'>
    <path fill='currentColor' d='M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z' />
  </svg>
)

// Lista de sons que abre e fecha, usada nas páginas de coleção e de palavra-chave.
// mostrarColecao: mostra de qual coleção o som é (útil nas páginas de palavra-chave).
// Título do som: só a parte em português fica em negrito; do canal ([mono]/[stereo]) ou do " | " em diante,
// a parte em inglês fica no peso normal. É só uma divisão do texto, sem custo para quem visita.
function TituloDoSom({ nome }) {
  const { en } = useIdioma()
  const m = /^(.*?)(\s+(?:\[(?:mono|stereo)\]|\|).*)$/i.exec(nome || '')
  if (!m) return <span className='titulo-som'><b>{nome}</b></span>
  // em inglês, a ordem se inverte: o título em inglês em negrito e o original em português depois
  const ing = m[2].replace(/^\s*(\[(?:mono|stereo)\]|\|)\s*/i, '')
  if (en && ing) return <span className='titulo-som'><b>{ing}</b>{/\[mono\]|\[stereo\]/i.exec(m[2]) ? ` ${/\[(?:mono|stereo)\]/i.exec(m[2])[0]} ` : ' | '}<span lang='pt-BR'>{m[1]}</span></span>
  return <span className='titulo-som'><b>{m[1]}</b><span lang='en'>{m[2]}</span></span>
}

// aoClicarTag (opcional): em vez de abrir a página da tag, chama esta função (usado na janela da Nuvem)
export default function ListaDeSons({ sons, mostrarColecao = false, aoClicarTag }) {
  const { t, numero } = useIdioma()
  // O player do Freesound só é carregado quando o som é aberto pela primeira vez.
  // Depois disso ele continua carregado, então o som segue tocando mesmo se a janela for fechada.
  const [abertos, setAbertos] = useState(() => new Set())

  // se a pessoa abriu algum som antes de a página terminar de carregar, carrega o player dele agora
  const lista = useRef(null)
  useEffect(() => {
    const ja = [...(lista.current?.querySelectorAll('details[open]') || [])].map((d) => Number(d.dataset.id))
    if (ja.length) setAbertos((anterior) => new Set([...anterior, ...ja]))
  }, [])

  function aoAbrir(id, aberto) {
    if (!aberto) return
    setAbertos((anterior) => (anterior.has(id) ? anterior : new Set(anterior).add(id)))
  }

  return (
    <div className='acordeao' ref={lista}>
      {sons.map((som) => (
        <details key={som.id} data-id={som.id} className='janela janela-som' onToggle={(e) => { aoAbrir(som.id, e.currentTarget.open); mostrarTituloAoAbrir(e.currentTarget) }}>
          <summary>
            <span className='rotulo'>
              <TituloDoSom nome={som.name} />
              {mostrarColecao && som.colecao && <span className='t-xs cor-500'>{som.colecao.nome}</span>}
            </span>
            <Seta />
          </summary>
          <div className='conteudo'>
            <div className='player'>
              {abertos.has(som.id) && (
                <iframe
                  src={`https://freesound.org/embed/sound/iframe/${som.id}/simple/full_size/`}
                  title={som.name}
                  scrolling='no'
                />
              )}
            </div>
            <div className='acoes-som'>
              <BotaoDownload id={som.id} />
              <a href={som.licenca.link} target='_blank' rel='noreferrer' className='t-xs cor-600 link'>
                {t('Licença', 'License')} {som.licenca.nome}
              </a>
              <span className='t-xs cor-600' style={{ marginLeft: '-.5rem' }}>
                ({numero(som.num_downloads)} {som.num_downloads === 1 ? 'download' : 'downloads'})
              </span>
              <span className='espaco' />
              <ComentariosDoSom som={som} />
            </div>
            {som.agradecimentos && (
              <p className='t-xs cor-700 pb-2'>{t('Agradecimentos', 'Thanks')}: {som.agradecimentos}</p>
            )}
            {som.ficha && <p className='t-xs cor-600 pb-1 ficha-som'>{som.ficha}</p>}
            <div className='tags'>
              {som.tags.map(({ tag, rotulo }) => (
                <Link key={tag} href={`/tag/${encodeURIComponent(tag)}`} prefetch={false} rel='nofollow' className='tag'
                  onClick={aoClicarTag ? (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); aoClicarTag({ tag, rotulo }) } : undefined}>{rotulo}</Link>
              ))}
            </div>
            {som.descricao && <p className='t-xs cor-600 pt-4 quebra-linhas'>{som.descricao}</p>}
            {mostrarColecao && som.colecao && (
              <p className='t-xs pt-3'>
                {t('Da coleção', 'From the collection')} <Link href={`/${som.colecao.slug}/`} className='seminegrito link'>{som.colecao.nome}</Link>
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
