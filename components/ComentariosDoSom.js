import { useRef, useState } from 'react'
import { useIdioma } from '../lib/idioma'

// Linha de ações à direita no acordeão do som: "x comentários · comentar · + info · localização".
// Os comentários vêm do Freesound e abrem numa janela (popup), lidos só quando a pessoa clica.
// Comentar usa o mesmo login do Freesound do download: o comentário sai com a conta da pessoa.
export default function ComentariosDoSom({ som }) {
  const { en, t, caminhoAtual } = useIdioma()
  const janelaLer = useRef(null)
  const janelaEscrever = useRef(null)
  const janelaMapa = useRef(null)
  const [mapaAberto, setMapaAberto] = useState(false) // o mapa só carrega quando a janela abre
  const [lista, setLista] = useState(null) // null = ainda não carregou
  const [erro, setErro] = useState('')
  const [num, setNum] = useState(som.num_comments || 0)
  const [texto, setTexto] = useState('')
  const [estado, setEstado] = useState('') // '', 'enviando', 'ok', 'erro', 'entrar'
  const [aviso, setAviso] = useState('')
  const entrar = `/api/freesound/entrar?voltar=${encodeURIComponent(caminhoAtual)}`

  const [tituloPt, ...resto] = som.name.split(/\s+\[(?:mono|stereo)\]\s*|\s+\|\s*/i)
  const tituloCurto = (en && resto[0]) || tituloPt

  async function abrirComentarios() {
    janelaLer.current.showModal()
    if (lista) return
    try {
      const r = await fetch(`/api/freesound/comentarios?id=${som.id}`)
      const j = await r.json()
      if (!r.ok) throw new Error(j.erro)
      setLista(j.comentarios); setNum(j.comentarios.length)
    } catch (e) { setErro(t('Não foi possível carregar os comentários agora. Tente de novo em alguns minutos.', 'The comments could not be loaded right now. Please try again in a few minutes.')) }
  }

  function abrirComentar() {
    setEstado(/(?:^|;\s*)fs_logado=1/.test(document.cookie) ? '' : 'entrar')
    janelaEscrever.current.showModal()
  }

  async function enviar(e) {
    e.preventDefault()
    setEstado('enviando')
    try {
      const r = await fetch('/api/freesound/comentar', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: som.id, texto }),
      })
      const j = await r.json().catch(() => ({}))
      if (r.status === 401) return setEstado('entrar')
      if (!r.ok) { setAviso(en ? 'It could not be published right now.' : j.erro || 'Não foi possível publicar agora.'); return setEstado('erro') }
      setEstado('ok'); setNum((n) => n + 1)
      setLista((l) => (l ? [{ autor: t('você', 'you'), texto, data: new Date().toISOString() }, ...l] : l))
      setTexto('')
    } catch { setAviso(t('Não foi possível publicar agora.', 'It could not be published right now.')); setEstado('erro') }
  }

  const fecharAoClicarFora = (ref) => (e) => { if (e.target === e.currentTarget) ref.current.close() }
  const data = (d) => { try { return new Date(d).toLocaleDateString(en ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }) } catch { return '' } }

  return (
    <span className='acoes-direita'>
      <button type='button' className='t-xs cor-600 link' onClick={abrirComentarios}>
        {num} {num === 1 ? t('comentário', 'comment') : t('comentários', 'comments')}
      </button>
      <button type='button' className='t-xs cor-600 link' onClick={abrirComentar}>{t('comentar', 'comment')}</button>
      <a href={`https://freesound.org/s/${som.id}/`} target='_blank' rel='noreferrer' className='t-xs cor-600 link'>+ info</a>
      {som.temLocal && (som.local ? (
        <button type='button' className='t-xs cor-600 link' onClick={() => { setMapaAberto(true); janelaMapa.current.showModal() }}>{t('localização', 'location')}</button>
      ) : (
        <a href={`https://freesound.org/people/jose.viana/sounds/${som.id}/geotag/`} target='_blank' rel='noreferrer' className='t-xs cor-600 link'>{t('localização', 'location')}</a>
      ))}

      {/* janela: localização do som, no mapa do Freesound centrado no ponto da gravação (28/11) */}
      {som.local && (
        <dialog ref={janelaMapa} className='janela-palavra janela-comentarios janela-mapa' aria-label={`${t('Localização', 'Location')}: ${som.name}`} onClick={fecharAoClicarFora(janelaMapa)}>
          <div className='janela-palavra-topo'>
            <h2>{t('localização', 'location')} <span className='peso-normal cor-600'>· {tituloCurto}</span></h2>
            <button type='button' className='janela-palavra-fechar' onClick={() => janelaMapa.current.close()}>{t('fechar', 'close')} ✕</button>
          </div>
          <div className='mapa-janela'>
            {mapaAberto && (
              <iframe title={`${t('Mapa', 'Map')}: ${som.name}`} loading='lazy'
                src={`https://freesound.org/embed/geotags_box/iframe/?c_lat=${som.local.lat}&c_lon=${som.local.lon}&z=14&username=jose.viana`} />
            )}
          </div>
          <p className='t-xs cor-600 pt-2'>{t('O ponto no centro do mapa é o lugar da gravação; os outros pontos são sons vizinhos do Banco Sonoro Amazônico.', 'The point at the center of the map is where the sound was recorded; the other points are nearby sounds from the Banco Sonoro Amazônico.')}{' '}
            <a href={`https://freesound.org/people/jose.viana/sounds/${som.id}/geotag/`} target='_blank' rel='noreferrer' className='link'>{t('ver no Freesound', 'view on Freesound')}</a></p>
        </dialog>
      )}

      {/* janela: comentários do som */}
      <dialog ref={janelaLer} className='janela-palavra janela-comentarios' aria-label={`${t('Comentários', 'Comments')}: ${som.name}`} onClick={fecharAoClicarFora(janelaLer)}>
        <div className='janela-palavra-topo'>
          <h2>{t('comentários', 'comments')} <span className='peso-normal cor-600'>· {tituloCurto}</span></h2>
          <button type='button' className='janela-palavra-fechar' onClick={() => janelaLer.current.close()}>{t('fechar', 'close')} ✕</button>
        </div>
        {erro && <p className='t-sm'>{erro}</p>}
        {!erro && !lista && <p className='t-sm cor-600'>{t('carregando…', 'loading…')}</p>}
        {lista && lista.length === 0 && <p className='t-sm'>{t('Este som ainda não tem comentários. Que tal ser a primeira pessoa a comentar?', 'This sound has no comments yet. How about being the first person to comment?')}</p>}
        {lista && lista.length > 0 && (
          <ul className='lista-comentarios'>
            {lista.map((c, i) => (
              <li key={i}><p className='t-xs cor-600'><b>{c.autor}</b> · {data(c.data)}</p><p className='t-sm quebra-linhas'>{c.texto}</p></li>
            ))}
          </ul>
        )}
        <p className='pt-4'><button type='button' className='botao botao-xs' onClick={() => { janelaLer.current.close(); abrirComentar() }}>{t('comentar', 'comment')}</button></p>
      </dialog>

      {/* janela: escrever um comentário */}
      <dialog ref={janelaEscrever} className='janela-palavra janela-comentarios' aria-label={`${t('Comentar', 'Comment')}: ${som.name}`} onClick={fecharAoClicarFora(janelaEscrever)}>
        <div className='janela-palavra-topo'>
          <h2>{t('comentar', 'comment')} <span className='peso-normal cor-600'>· {tituloCurto}</span></h2>
          <button type='button' className='janela-palavra-fechar' onClick={() => janelaEscrever.current.close()}>{t('fechar', 'close')} ✕</button>
        </div>
        {estado === 'entrar' ? (
          <div className='pilha g-3'>
            <p className='t-sm'>{t('Os comentários são publicados no Freesound, com a sua conta. Para comentar, entre uma vez com o Freesound (o mesmo acesso usado para baixar os sons) e depois volte a esta página.', 'Comments are published on Freesound, with your account. To comment, log in once with Freesound (the same access used to download the sounds) and then come back to this page.')}</p>
            <p><a href={entrar} className='botao botao-xs'>{t('entrar com o Freesound', 'log in with Freesound')}</a></p>
          </div>
        ) : estado === 'ok' ? (
          <div className='pilha g-3'>
            <p className='t-sm'>{t('Comentário publicado no Freesound. Obrigado!', 'Comment published on Freesound. Thank you!')}</p>
            <p><button type='button' className='botao botao-xs' onClick={() => { janelaEscrever.current.close(); abrirComentarios() }}>{t('ver comentários', 'see comments')}</button></p>
          </div>
        ) : (
          <form className='pilha g-3' onSubmit={enviar}>
            <textarea className='campo' rows={5} maxLength={2000} required minLength={2} value={texto}
              onChange={(e) => setTexto(e.target.value)} placeholder={t('Escreva o seu comentário sobre este som', 'Write your comment about this sound')} aria-label={t('Comentário', 'Comment')} />
            {estado === 'erro' && <p className='t-xs'>{aviso}</p>}
            <p className='t-xs cor-600'>{t('O comentário aparece publicamente na página do som no Freesound, com o seu nome de usuário.', 'The comment appears publicly on the sound’s page on Freesound, with your username.')}</p>
            <p><button type='submit' className='botao botao-xs' disabled={estado === 'enviando'}>{estado === 'enviando' ? t('publicando…', 'publishing…') : t('publicar comentário', 'publish comment')}</button></p>
          </form>
        )}
      </dialog>
    </span>
  )
}
