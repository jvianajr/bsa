import { buscarComentarios } from '../../../lib/freesound'

// Comentários de um som (GET ?id=123). Guardados na rede da Vercel por 10 min,
// para muitas pessoas abrindo a mesma janela não gastarem pedidos ao Freesound.
export default async function handler(req, res) {
  const id = String(req.query.id || '')
  if (!/^\d+$/.test(id)) return res.status(400).json({ erro: 'som inválido' })
  try {
    const comentarios = await buscarComentarios(id)
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400')
    return res.status(200).json({ comentarios })
  } catch (e) {
    console.error('comentários:', e.message)
    return res.status(502).json({ erro: 'Não foi possível carregar os comentários agora.' })
  }
}
