import { useRef, useState } from 'react'

const tempo = (s) => { const r = Math.round(s); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}` }

// Player só de escuta (sem botão de baixar): o espectrograma da gravação é a linha do tempo.
//   src, espectro: endereços do áudio e da imagem; duracao em segundos; titulo: para leitores de tela
export default function PlayerDeEscuta({ src, espectro, duracao = 0, titulo }) {
  const audio = useRef(null)
  const [tocando, setTocando] = useState(false)
  const [t, setT] = useState(0)
  const [total, setTotal] = useState(duracao)
  const [erro, setErro] = useState(false)

  const alternar = () => (audio.current.paused ? audio.current.play().catch(() => setErro(true)) : audio.current.pause())
  const ir = (s) => { const v = Math.min(Math.max(s, 0), total); audio.current.currentTime = v; setT(v) }
  const teclas = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(t + 5) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); ir(t - 5) }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alternar() }
  }
  const clicar = (e) => { const r = e.currentTarget.getBoundingClientRect(); ir(((e.clientX - r.left) / r.width) * total) }
  const pct = total ? (t / total) * 100 : 0

  return (
    <div className='escuta' onContextMenu={(e) => e.preventDefault()}>
      <audio ref={audio} src={src} preload='metadata' controlsList='nodownload'
        onPlay={() => setTocando(true)} onPause={() => setTocando(false)} onEnded={() => setTocando(false)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onError={() => setErro(true)}
        onLoadedMetadata={(e) => { if (Number.isFinite(e.currentTarget.duration)) setTotal(e.currentTarget.duration) }} />
      <div className='escuta-faixa' role='slider' tabIndex={0} aria-label={`Posição em ${titulo}`}
        aria-valuemin={0} aria-valuemax={Math.round(total)} aria-valuenow={Math.round(t)} aria-valuetext={`${tempo(t)} de ${tempo(total)}`}
        onClick={clicar} onKeyDown={teclas} style={{ backgroundImage: `url('${espectro}')` }}>
        <span className='escuta-ouvido' style={{ width: `${pct}%` }} />
        <span className='escuta-agulha' style={{ left: `${pct}%` }} />
      </div>
      <div className='escuta-controles'>
        <button type='button' className='botao botao-xs' onClick={alternar}>{tocando ? 'pausar' : 'escutar'}</button>
        <span className='t-xs cor-600'>{tempo(t)} / {tempo(total)}</span>
      </div>
      {erro && <p className='t-xs' role='alert'>Não foi possível carregar o áudio.</p>}
    </div>
  )
}
