import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useIdioma } from '../lib/idioma'
import OBRAS from '../lib/obras'

const LARGURA = 1440, ALTURA = 277 // medida de todas as faixas

// Faixa com o espectrograma de uma obra, na largura do texto, sorteada em lib/obras.js a cada visita
// (sem repetir a da visita anterior). Ao clicar, abre a imagem inteira num popup grande, com a ficha técnica.
// O sorteio acontece no navegador, porque a página fica guardada e é a mesma para todo mundo;
// até lá, o espaço da faixa fica reservado. Sem JavaScript, aparece a primeira da lista.
export default function FaixaObra() {
  const { t } = useIdioma()
  const ref = useRef(null)
  const [obra, setObra] = useState(null)

  useEffect(() => {
    let anterior = null
    try { anterior = sessionStorage.getItem('bsa-obra') } catch {}
    const opcoes = OBRAS.filter((o) => o.arquivo !== anterior)
    const sorteada = opcoes[Math.floor(Math.random() * opcoes.length)]
    try { sessionStorage.setItem('bsa-obra', sorteada.arquivo) } catch {}
    setObra(sorteada)
  }, [])

  if (!obra) {
    const o = OBRAS[0]
    return (
      <figure className='faixa-obra'>
        <div className='faixa-obra-espaco' style={{ aspectRatio: `${LARGURA} / ${ALTURA}` }}>
          <noscript><img src={`/images/${o.arquivo}.jpg`} width={LARGURA} height={ALTURA} alt={t(o.alt, o.altEn)} /></noscript>
        </div>
        <figcaption><noscript><Titulo obra={o} /></noscript>&nbsp;</figcaption>
      </figure>
    )
  }

  return (
    <figure className='faixa-obra'>
      <button type='button' className='faixa-obra-abrir' onClick={() => ref.current.showModal()}
        aria-label={`${t('Ver em tamanho grande', 'View full size')}: ${obra.titulo}`}>
        <Image src={`/images/${obra.arquivo}.jpg`} width={LARGURA} height={ALTURA} alt={t(obra.alt, obra.altEn)} loading='eager' />
      </button>
      <figcaption><Titulo obra={obra} /> <button type='button' className='faixa-obra-link' onClick={() => ref.current.showModal()}>{t('ver em tamanho grande', 'view full size')}</button></figcaption>

      <dialog ref={ref} className='janela-obra' aria-label={obra.titulo}
        onClick={(e) => { if (e.target === e.currentTarget) ref.current.close() }}>
        <button type='button' className='janela-palavra-fechar janela-obra-fechar' onClick={() => ref.current.close()}>{t('fechar', 'close')} ✕</button>
        <Image src={`/images/${obra.arquivo}-inteiro.jpg`} width={obra.largura} height={obra.altura} alt={t(obra.alt, obra.altEn)} sizes='92vw' />
        <div className='janela-obra-texto'><p className='t-xs'><Ficha obra={obra} /></p></div>
      </dialog>
    </figure>
  )
}

// Na página, só o título (29/11); a ficha completa aparece na imagem ampliada.
function Titulo({ obra }) {
  const { en } = useIdioma()
  // em inglês, o título original vem com a tradução entre parênteses
  return <><i>{obra.titulo}</i>{en && obra.tituloEn ? ` (${obra.tituloEn})` : ''}</>
}

function Ficha({ obra }) {
  return <><Titulo obra={obra} />. {obra.serie}. {obra.autoria}, {obra.ano}.</>
}
