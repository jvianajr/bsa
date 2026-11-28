import { carregarAcervoDoFreesound } from '../../lib/freesound'

// Acervo do site (pacotes e sons), lido do Freesound e guardado na rede da Vercel por 24 h.
// Se o Freesound não responder, a rede continua entregando a última cópia boa por até 7 dias.
export default async function handler(req, res) {
  try {
    const acervo = await carregarAcervoDoFreesound()
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800')
    return res.status(200).json(acervo)
  } catch (e) {
    console.error('acervo:', e.message)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ erro: 'Freesound indisponível' })
  }
}
