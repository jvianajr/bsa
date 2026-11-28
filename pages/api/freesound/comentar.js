import { lerCookies, definirCookies, renovarAcesso, cookiesDeAcesso, cookiesDeSaida } from '../../../lib/freesoundLogin'

// Publica um comentário num som do Freesound com a conta da própria pessoa (POST { id, texto }).
// Usa o mesmo login do download; sem login, responde 401 e a página oferece "entrar com o Freesound".
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'use POST' })
  const id = String(req.body?.id || '')
  const texto = String(req.body?.texto || '').trim()
  if (!/^\d+$/.test(id)) return res.status(400).json({ erro: 'som inválido' })
  if (texto.length < 2 || texto.length > 2000) return res.status(400).json({ erro: 'O comentário precisa ter entre 2 e 2000 caracteres.' })

  const { fs_token, fs_renovar } = lerCookies(req)
  let token = fs_token
  let novosCookies = null
  async function renovar() {
    if (!fs_renovar) return false
    const t = await renovarAcesso(fs_renovar)
    if (!t?.access_token) return false
    token = t.access_token
    novosCookies = cookiesDeAcesso(t)
    return true
  }
  if (!token && !(await renovar())) return res.status(401).json({ erro: 'entrar' })

  const publicar = () => fetch(`https://freesound.org/apiv2/sounds/${id}/comment/`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ comment: texto }),
    signal: AbortSignal.timeout(15000),
  })
  let r = await publicar()
  if (r.status === 401 && !novosCookies && (await renovar())) r = await publicar()
  if (r.status === 401) {
    definirCookies(res, cookiesDeSaida())
    return res.status(401).json({ erro: 'entrar' })
  }
  if (novosCookies) definirCookies(res, novosCookies)
  if (!r.ok) {
    console.error('comentar:', r.status, (await r.text().catch(() => '')).slice(0, 300))
    return res.status(502).json({ erro: r.status === 429 ? 'Muitos comentários agora; tente de novo em alguns minutos.' : 'Não foi possível publicar o comentário agora.' })
  }
  return res.status(200).json({ ok: true })
}
