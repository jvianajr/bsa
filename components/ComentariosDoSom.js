import { useRef, useState } from 'react'
import { useRouter } from 'next/router'

// Linha de ações à direita no acordeão do som: "x comentários · comentar · + info · localização".
// Os comentários vêm do Freesound e abrem numa janela (popup), lidos só quando a pessoa clica.
// Comentar usa o mesmo login do Freesound do download: o comentário sai com a conta da pessoa.
export default function ComentariosDoSom({ som }) {
  const router = useRouter()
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
  const entrar = `/api/freesound/entrar?voltar=${encodeURIComponent(router.asPath || '/colecoes')}`

  async function abrirComentarios() {
    janelaLer.current.showModal()
    if (lista) return
    try {
      const r = await fetch(`/api/freesound/comentarios?id=${som.id}`)
      const j = await r.json()
      if (!r.ok) throw new Error(j.erro)
      setLista(j.comentarios); setNum(j.comentarios.length)
    } catch (e) { setErro('Não foi possível carregar os comentários agora. Tente de novo em alguns minutos.') }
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
      if (!r.ok) { setAviso(j.erro || 'Não foi possível publicar agora.'); return setEstado('erro') }
      setEstado('ok'); setNum((n) => n + 1)
      setLista((l) => (l ? [{ autor: 'você', texto, data: new Date().toISOString() }, ...l] : l))
      setTexto('')
    } catch { setAviso('Não foi possível publicar agora.'); setEstado('erro') }
  }

  const fecharAoClicarFora = (ref) => (e) => { if (e.target === e.currentTarget) ref.current.close() }
  const data = (d) => { try { return new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }) } catch { return '' } }

  return (
    <span className='acoes-direita'>
      <button type='button' className='t-xs cor-600 link' onClick={abrirComentarios}>
        {num} {num === 1 ? 'comentário' : 'comentários'}
      </button>
      <button type='button' className='t-xs cor-600 link' onClick={abrirComentar}>comentar</button>
      <a href={`https://freesound.org/s/${som.id}/`} target='_blank' rel='noreferrer' className='t-xs cor-600 link'>+ info</a>
      {som.temLocal && (som.local ? (
        <button type='button' className='t-xs cor-600 link' onClick={() => { setMapaAberto(true); janelaMapa.current.showModal() }}>localização</button>
      ) : (
        <a href={`https://freesound.org/people/jose.viana/sounds/${som.id}/geotag/`} target='_blank' rel='noreferrer' className='t-xs cor-600 link'>localização</a>
      ))}

      {/* janela: localização do som, no mapa do Freesound centrado no ponto da gravação (28/11) */}
      {som.local && (
        <dialog ref={janelaMapa} className='janela-palavra janela-comentarios janela-mapa' aria-label={`Localização: ${som.name}`} onClick={fecharAoClicarFora(janelaMapa)}>
          <div className='janela-palavra-topo'>
            <h2>localização <span className='peso-normal cor-600'>· {som.name.split(/\s+\[(?:mono|stereo)\]|\s+\|/i)[0]}</span></h2>
            <button type='button' className='janela-palavra-fechar' onClick={() => janelaMapa.current.close()}>fechar ✕</button>
          </div>
          <div className='mapa-janela'>
            {mapaAberto && (
              <iframe title={`Mapa: ${som.name}`} loading='lazy'
                src={`https://freesound.org/embed/geotags_box/iframe/?c_lat=${som.local.lat}&c_lon=${som.local.lon}&z=14&username=jose.viana`} />
            )}
          </div>
          <p className='t-xs cor-600 pt-2'>O ponto no centro do mapa é o lugar da gravação; os outros pontos são sons vizinhos do Banco Sonoro Amazônico.{' '}
            <a href={`https://freesound.org/people/jose.viana/sounds/${som.id}/geotag/`} target='_blank' rel='noreferrer' className='link'>ver no Freesound</a></p>
        </dialog>
      )}

      {/* janela: comentários do som */}
      <dialog ref={janelaLer} className='janela-palavra janela-comentarios' aria-label={`Comentários: ${som.name}`} onClick={fecharAoClicarFora(janelaLer)}>
        <div className='janela-palavra-topo'>
          <h2>comentários <span className='peso-normal cor-600'>· {som.name.split(/\s+\[(?:mono|stereo)\]|\s+\|/i)[0]}</span></h2>
          <button type='button' className='janela-palavra-fechar' onClick={() => janelaLer.current.close()}>fechar ✕</button>
        </div>
        {erro && <p className='t-sm'>{erro}</p>}
        {!erro && !lista && <p className='t-sm cor-600'>carregando…</p>}
        {lista && lista.length === 0 && <p className='t-sm'>Este som ainda não tem comentários. Que tal ser a primeira pessoa a comentar?</p>}
        {lista && lista.length > 0 && (
          <ul className='lista-comentarios'>
            {lista.map((c, i) => (
              <li key={i}><p className='t-xs cor-600'><b>{c.autor}</b> · {data(c.data)}</p><p className='t-sm quebra-linhas'>{c.texto}</p></li>
            ))}
          </ul>
        )}
        <p className='pt-4'><button type='button' className='botao botao-xs' onClick={() => { janelaLer.current.close(); abrirComentar() }}>comentar</button></p>
      </dialog>

      {/* janela: escrever um comentário */}
      <dialog ref={janelaEscrever} className='janela-palavra janela-comentarios' aria-label={`Comentar: ${som.name}`} onClick={fecharAoClicarFora(janelaEscrever)}>
        <div className='janela-palavra-topo'>
          <h2>comentar <span className='peso-normal cor-600'>· {som.name.split(/\s+\[(?:mono|stereo)\]|\s+\|/i)[0]}</span></h2>
          <button type='button' className='janela-palavra-fechar' onClick={() => janelaEscrever.current.close()}>fechar ✕</button>
        </div>
        {estado === 'entrar' ? (
          <div className='pilha g-3'>
            <p className='t-sm'>Os comentários são publicados no Freesound, com a sua conta. Para comentar, entre uma vez com o Freesound (o mesmo acesso usado para baixar os sons) e depois volte a esta página.</p>
            <p><a href={entrar} className='botao botao-xs'>entrar com o Freesound</a></p>
          </div>
        ) : estado === 'ok' ? (
          <div className='pilha g-3'>
            <p className='t-sm'>Comentário publicado no Freesound. Obrigado!</p>
            <p><button type='button' className='botao botao-xs' onClick={() => { janelaEscrever.current.close(); abrirComentarios() }}>ver comentários</button></p>
          </div>
        ) : (
          <form className='pilha g-3' onSubmit={enviar}>
            <textarea className='campo' rows={5} maxLength={2000} required minLength={2} value={texto}
              onChange={(e) => setTexto(e.target.value)} placeholder='Escreva o seu comentário sobre este som' aria-label='Comentário' />
            {estado === 'erro' && <p className='t-xs'>{aviso}</p>}
            <p className='t-xs cor-600'>O comentário aparece publicamente na página do som no Freesound, com o seu nome de usuário.</p>
            <p><button type='submit' className='botao botao-xs' disabled={estado === 'enviando'}>{estado === 'enviando' ? 'publicando…' : 'publicar comentário'}</button></p>
          </form>
        )}
      </dialog>
    </span>
  )
}
