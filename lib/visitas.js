// Contagem de visitas com o GoatCounter (gratuito, sem cookies).
// Painel: https://bancosonoroamazonico.goatcounter.com
//
// Para a frase "Este site recebeu X visitas" funcionar, no painel do GoatCounter:
// Settings → marque "Allow adding visitor counts on your website".

export const GOATCOUNTER_CODIGO = 'bancosonoroamazonico'
export const GOATCOUNTER_URL = `https://${GOATCOUNTER_CODIGO}.goatcounter.com`
export const VISITAS_DESDE = '25 de novembro de 2026'
export const VISITAS_DESDE_EN = 'November 25, 2026'

// Total de visitas do site inteiro. Usado no servidor, ao gerar a página, e também no navegador
// (pages/index.js): se a consulta falhar ao gerar a página, o número aparece assim mesmo quando ela abre.
export async function buscarTotalVisitas(tentativas = 2) {
  try {
    const res = await fetch(`${GOATCOUNTER_URL}/counter/TOTAL.json`, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`GoatCounter respondeu ${res.status}`)
    const dados = await res.json()
    const numero = Number(String(dados.count || '').replace(/\D/g, ''))
    return numero > 0 ? numero : null
  } catch (e) {
    if (tentativas > 1) return buscarTotalVisitas(tentativas - 1)
    throw e
  }
}
