import { useEffect, useRef, useState } from 'react'
import { useIdioma } from '../lib/idioma'

// Sequência horizontal de imagens, todas da mesma altura, com barra de rolagem própria.
// Para andar pela faixa: setas ‹ › nas pontas, arrastar com o mouse, a barra de rolagem,
// a roda do mouse com Shift, o dedo no celular, ou as setas do teclado (com a faixa em foco).
// Ao clicar numa imagem, ela abre grande numa janela (popup), com a legenda e setas para a anterior e a próxima.
//   imagens: [{ arquivo, previa, previaLargura, largura, altura, legenda, alt }]
// cores: as fotos da faixa em meio-tom, com as cores dos links das coleções em sequência ao longo da faixa; ao passar o mouse, a foto volta às cores normais
export default function GaleriaHorizontal({ imagens = [], rotulo = 'Imagens', cores = false }) {
  const { t } = useIdioma()
  const janela = useRef(null)
  const faixa = useRef(null)
  const [atual, setAtual] = useState(0)
  const [pontas, setPontas] = useState({ inicio: true, fim: false })
  const arrasto = useRef(null) // { x, rolagem, moveu }
  const img = imagens[atual]
  const idFaixa = 'galeria-faixa'
  const inicio = (i) => imagens.slice(0, i).reduce((x, m) => x + m.previaLargura / 360, 0) // onde a foto começa na faixa (em alturas de foto), para a cor seguir de uma para a outra

  // mostra ou esconde as setas conforme a faixa está no começo ou no fim
  function atualizarPontas() {
    const f = faixa.current
    if (!f) return
    setPontas({ inicio: f.scrollLeft <= 2, fim: f.scrollLeft + f.clientWidth >= f.scrollWidth - 2 })
  }
  useEffect(() => {
    atualizarPontas()
    window.addEventListener('resize', atualizarPontas)
    return () => window.removeEventListener('resize', atualizarPontas)
  }, [])

  const semMovimento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  function rolar(direcao) {
    const f = faixa.current
    f.scrollBy({ left: direcao * f.clientWidth * 0.8, behavior: semMovimento() ? 'auto' : 'smooth' })
  }

  // arrastar com o mouse (no toque e na caneta, a rolagem nativa já funciona)
  function aoApertar(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    arrasto.current = { x: e.clientX, rolagem: faixa.current.scrollLeft, moveu: false }
  }
  function aoMover(e) {
    const a = arrasto.current
    if (!a) return
    const dx = e.clientX - a.x
    if (!a.moveu && Math.abs(dx) > 5) { a.moveu = true; faixa.current.setPointerCapture(e.pointerId); faixa.current.classList.add('arrastando') }
    if (a.moveu) faixa.current.scrollLeft = a.rolagem - dx
  }
  function aoSoltar(e) {
    const a = arrasto.current
    if (a?.moveu) {
      faixa.current.releasePointerCapture?.(e.pointerId)
      faixa.current.classList.remove('arrastando')
      // o clique que vem logo depois do arrasto não abre a imagem
      const bloquear = (ev) => { ev.stopPropagation(); ev.preventDefault() }
      faixa.current.addEventListener('click', bloquear, { capture: true, once: true })
      setTimeout(() => faixa.current?.removeEventListener('click', bloquear, { capture: true }), 0)
    }
    arrasto.current = null
  }

  const abrir = (i) => { setAtual(i); janela.current.showModal() }
  const ir = (passo) => setAtual((i) => (i + passo + imagens.length) % imagens.length)
  const teclasJanela = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1) }
  }
  // ao fechar a janela, a faixa rola até a imagem que estava aberta
  function aoFechar() {
    const botao = faixa.current?.querySelectorAll('.galeria-item')[atual]
    botao?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: semMovimento() ? 'auto' : 'smooth' })
    botao?.focus({ preventScroll: true })
  }

  return (
    <>
      <div className='galeria-moldura'>
        <button type='button' className='galeria-passo galeria-passo-esq' onClick={() => rolar(-1)} disabled={pontas.inicio}
          aria-label={t('Rolar as imagens para a esquerda', 'Scroll images to the left')} aria-controls={idFaixa}>‹</button>
        <div id={idFaixa} ref={faixa} className={`galeria-horizontal${cores ? ' galeria-cores' : ''}`} role='region' aria-label={t(`${rotulo}: ${imagens.length} imagens. Use as setas do teclado para rolar.`, `${rotulo}: ${imagens.length} images. Use the arrow keys to scroll.`)} tabIndex={0}
          onScroll={atualizarPontas} onPointerDown={aoApertar} onPointerMove={aoMover} onPointerUp={aoSoltar} onPointerCancel={aoSoltar}
          onDragStart={(e) => e.preventDefault()}>
          {imagens.map((m, i) => (
            <button key={m.arquivo} type='button' className='galeria-item' onClick={() => abrir(i)} style={cores ? { '--p': inicio(i).toFixed(3), '--i': i } : undefined}
              aria-label={t(`Ampliar imagem ${i + 1} de ${imagens.length}: ${m.legenda}`, `Enlarge image ${i + 1} of ${imagens.length}: ${m.legenda}`)}>
              <img src={m.previa} width={m.previaLargura} height={360} alt='' loading={i < 4 ? 'eager' : 'lazy'} decoding='async' draggable={false} />
            </button>
          ))}
        </div>
        <button type='button' className='galeria-passo galeria-passo-dir' onClick={() => rolar(1)} disabled={pontas.fim}
          aria-label={t('Rolar as imagens para a direita', 'Scroll images to the right')} aria-controls={idFaixa}>›</button>
      </div>

      <dialog ref={janela} className='janela-obra janela-galeria' aria-label={rotulo} aria-describedby='galeria-legenda'
        onKeyDown={teclasJanela} onClose={aoFechar} onClick={(e) => { if (e.target === e.currentTarget) janela.current.close() }}>
        <button type='button' className='janela-palavra-fechar janela-obra-fechar' onClick={() => janela.current.close()}>{t('fechar', 'close')} ✕</button>
        {img && (
          <>
            <div className='galeria-grande'>
              <button type='button' className='galeria-seta' onClick={() => ir(-1)} aria-label={t('Imagem anterior', 'Previous image')}>‹</button>
              <img src={img.arquivo} width={img.largura} height={img.altura} alt={img.alt} />
              <button type='button' className='galeria-seta' onClick={() => ir(1)} aria-label={t('Próxima imagem', 'Next image')}>›</button>
            </div>
            {/* aria-live: ao passar de imagem, o leitor de tela lê a nova legenda */}
            <p id='galeria-legenda' className='galeria-legenda' aria-live='polite'>{img.legenda} <span className='cor-600'>({atual + 1}/{imagens.length})</span></p>
          </>
        )}
      </dialog>
    </>
  )
}
