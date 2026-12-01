// Áudio e imagens de um retrato, só para quem tem o link (ver lib/retratos.js).
import { pessoaDoEndereco, arquivoLocal } from '../../lib/retratos'

const ARQUIVOS = { audio: ['escuta', 'm4a', 'audio/mp4'], espectro: ['espectro', 'jpg', 'image/jpeg'], retrato: ['retrato', 'webp', 'image/webp'], foto: ['foto', 'webp', 'image/webp'] }
export const config = { api: { responseLimit: false } }

export default async function handler(req, res) {
  const { de, arquivo, n } = req.query
  const pessoa = typeof de === 'string' ? pessoaDoEndereco(de) : null
  const [nome, ext, tipo] = (typeof arquivo === 'string' && Object.hasOwn(ARQUIVOS, arquivo) && ARQUIVOS[arquivo]) || []
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('Cache-Control', 'private, no-store')
  if (!nome || !pessoa) return res.status(404).end()
  const rel = `${pessoa}/${nome}-${/^\d{1,2}$/.test(n || '') ? n : '1'}.${ext}`

  if (process.env.NODE_ENV !== 'production') return servirLocal(req, res, arquivoLocal(rel), tipo)

  const { get, issueSignedToken, presignUrl } = await import('@vercel/blob')
  const pathname = `retratos/${rel}`
  try {
    if (arquivo === 'audio') { // o áudio vai por um endereço assinado, renovado cada vez que a página abre (cada endereço vale 24 horas; o link da página não vence)
      const validUntil = Date.now() + 24 * 60 * 60 * 1000
      const token = await issueSignedToken({ pathname, operations: ['get'], validUntil })
      const { presignedUrl } = await presignUrl(token, { operation: 'get', pathname, access: 'private', validUntil })
      return res.redirect(302, presignedUrl)
    }
    const r = await get(pathname, { access: 'private' }) // as imagens passam por aqui (a máscara do CSS exige o mesmo endereço)
    if (!r?.stream) return res.status(404).end()
    res.setHeader('Content-Type', tipo)
    res.setHeader('Cache-Control', 'private, max-age=600')
    for await (const parte of r.stream) res.write(parte)
    return res.end()
  } catch (e) {
    console.error('retrato', arquivo, e?.name)
    return res.headersSent ? res.end() : res.status(502).end()
  }
}

function servirLocal(req, res, local, tipo) {
  if (!local) return res.status(404).end()
  const { fs, caminho } = local
  const tam = fs.statSync(caminho).size
  res.setHeader('Content-Type', tipo)
  res.setHeader('Accept-Ranges', 'bytes')
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
  if (m && (m[1] || m[2])) { // trechos, para o navegador poder avançar e voltar no áudio
    const ini = m[1] ? Number(m[1]) : Math.max(0, tam - Number(m[2]))
    const fim = m[1] && m[2] ? Math.min(Number(m[2]), tam - 1) : tam - 1
    if (ini > fim) return res.status(416).setHeader('Content-Range', `bytes */${tam}`).end()
    res.status(206).setHeader('Content-Range', `bytes ${ini}-${fim}/${tam}`).setHeader('Content-Length', fim - ini + 1)
    return fs.createReadStream(caminho, { start: ini, end: fim }).pipe(res)
  }
  res.setHeader('Content-Length', tam)
  fs.createReadStream(caminho).pipe(res)
}
