// Leitura dos dados do Freesound (só roda no servidor, durante a geração das páginas).
import colecoes from './colecoes'

const API = 'https://freesound.org/apiv2'
const USUARIO = 'jose.viana'
const POR_PAGINA = 150 // máximo aceito pelo Freesound

function comToken(url) {
  const u = new URL(url)
  u.searchParams.set('token', process.env.CLIENT_SECRET || '')
  return u.toString()
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms))

// O Freesound limita o número de pedidos por minuto (erro 429).
// Durante a construção do site (build), espera e tenta de novo algumas vezes.
// Com o site no ar, desiste rápido: a página continua mostrando a última versão boa
// e é refeita na próxima vez, sem deixar quem visita esperando.
export const EM_BUILD = process.env.NEXT_PHASE === 'phase-production-build'
const TENTATIVAS = EM_BUILD ? 4 : 1
const ESPERA_MAXIMA = EM_BUILD ? 65 : 3 // segundos
const TEMPO_LIMITE = 15000 // milissegundos por pedido

// Na montagem, as páginas são geradas ao mesmo tempo e disparavam dezenas de pedidos juntos,
// passando do limite do Freesound (60 por minuto). Por isso, durante a montagem, os pedidos
// entram numa fila e saem um de cada vez, com pelo menos 1,1 s entre eles (28/11).
const INTERVALO_NA_MONTAGEM = 1100 // milissegundos
let fila = Promise.resolve()
function naFila(fazer) {
  if (!EM_BUILD) return fazer()
  const vez = fila.then(() => esperar(INTERVALO_NA_MONTAGEM)).then(fazer)
  fila = vez.catch(() => {})
  return vez
}

async function buscar(url) {
  for (let i = 0; ; i++) {
    const res = await naFila(() => fetch(comToken(url), { signal: AbortSignal.timeout(TEMPO_LIMITE) }))
    if (res.ok) return res.json()
    if (res.status === 429 && i < TENTATIVAS) {
      const segundos = Math.min(Number(res.headers.get('retry-after')) || (EM_BUILD ? 65 : 15 * (i + 1)), ESPERA_MAXIMA) // na montagem, espera o minuto virar
      await esperar(segundos * 1000)
      continue
    }
    const detalhe = (await res.text().catch(() => '')).slice(0, 160)
    throw new Error(`Freesound respondeu ${res.status} para ${url.split('?')[0]} ${detalhe}`)
  }
}

// ---------- acervo: tudo o que o site precisa, num só pacote guardado por um dia (28/11) ----------
// Antes, cada página, cada palavra-chave e cada combinação da Nuvem fazia os seus próprios pedidos
// ao Freesound, e o limite de 2000 por dia acabava. Agora o site lê do Freesound, de uma vez,
// os pacotes e todos os sons (uns 4 pedidos) e guarda esse "acervo":
//   - com o site no ar, ele fica guardado na rede da Vercel por 24 h (rota /api/acervo); se o
//     Freesound cair, continua valendo a última cópia boa por até 7 dias;
//   - na montagem do site, é lido uma vez só e serve a todas as páginas.
// Páginas, palavras-chave, Nuvem e mapa saem todas desse acervo, sem novos pedidos ao Freesound.
const ENDERECO_DO_SITE = 'https://www.bancosonoroamazonico.com.br'
const CAMPOS_SOM = 'id,name,tags,license,description,type,duration,filesize,samplerate,bitdepth,channels,geotag,num_downloads,num_comments,pack'

export async function carregarAcervoDoFreesound() {
  const pacotes = {}
  let url = `${API}/users/${USUARIO}/packs/?page_size=${POR_PAGINA}`
  while (url) {
    const pagina = await buscar(url)
    for (const p of pagina.results || []) pacotes[p.id] = { id: p.id, name: p.name, description: p.description, num_sounds: p.num_sounds }
    url = pagina.next
  }
  const pacotesBSA = new Set(colecoes.map((c) => String(c.pacote)))
  const sons = []
  url = `${API}/search/text/?filter=${encodeURIComponent(`username:${USUARIO}`)}&fields=${CAMPOS_SOM}&page_size=${POR_PAGINA}&sort=created_desc`
  while (url) {
    const pagina = await buscar(url)
    for (const s of pagina.results || []) {
      const id = (s.pack || '').match(/packs\/(\d+)/)?.[1]
      if (id && pacotesBSA.has(id)) sons.push({ ...s, pacote: Number(id) })
    }
    url = pagina.next
  }
  return { quando: new Date().toISOString(), pacotes, sons }
}

let acervoEmCache = null
export function buscarAcervo() {
  if (!acervoEmCache || Date.now() - acervoEmCache.quando > 10 * 60 * 1000) {
    const promessa = (async () => {
      // no ar: lê a cópia guardada na rede da Vercel; se não der, vai direto ao Freesound
      if (!EM_BUILD && process.env.NODE_ENV === 'production') {
        try {
          const r = await fetch(`${ENDERECO_DO_SITE}/api/acervo`, { signal: AbortSignal.timeout(20000) })
          if (r.ok) return await r.json()
        } catch (e) { /* segue para o Freesound */ }
      }
      return carregarAcervoDoFreesound()
    })()
    promessa.catch(() => { acervoEmCache = null })
    acervoEmCache = { quando: Date.now(), promessa }
  }
  return acervoEmCache.promessa
}

// Comentários de um som no Freesound (lidos só quando alguém abre a janela de comentários).
export async function buscarComentarios(id) {
  const lista = []
  let url = `${API}/sounds/${Number(id)}/comments/?page_size=100`
  while (url && lista.length < 300) {
    const pagina = await buscar(url)
    for (const c of pagina.results || []) lista.push({ autor: c.username, texto: c.comment, data: c.created })
    url = pagina.next
  }
  return lista
}

// Pacotes da conta (nome, descrição, número de sons).
export async function buscarPacotes() {
  return (await buscarAcervo()).pacotes
}

// Todos os sons de um pacote, em ordem crescente (29/11; antes vinham do mais novo ao mais antigo, como o Freesound devolve).
// A etapa Carajás (2026) vem primeiro e a de 2022 depois; dentro de cada uma, a ordem em que os sons foram enviados.
// Os sons numerados (#1, #2… ou 1de2, 2de2) ficam juntos, na sequência, no lugar do primeiro deles.
const PRIMEIRO_ID_DE_2026 = 800000
function serieDoSom(s) {
  const titulo = String(s.name || '').split(/\s+\[(?:mono|stereo)\]|\s+\|/i)[0].replace(/\s*\((?:mono|stereo)\)/gi, '')
  const numero = /#\s*(\d+)/.exec(titulo), parte = /\((\d+)\s*de\s*\d+\)/i.exec(titulo)
  if (!numero && !parte) return { chave: `id ${s.id}`, n: 0, p: 0 }
  const chave = titulo.replace(/#\s*\d+/, '#').replace(/\(\d+\s*de\s*\d+\)/i, '').replace(/\s+/g, ' ').trim().toLowerCase()
  return { chave, n: numero ? Number(numero[1]) : 0, p: parte ? Number(parte[1]) : 0 }
}
function emOrdemCrescente(sons) {
  const itens = sons.map((s) => ({ s, id: Number(s.id), antiga: Number(s.id) < PRIMEIRO_ID_DE_2026 ? 1 : 0, ...serieDoSom(s) }))
  const inicio = {}
  for (const i of itens) { const k = i.antiga + i.chave; inicio[k] = Math.min(inicio[k] ?? Infinity, i.id) }
  return itens
    .sort((a, b) => a.antiga - b.antiga || inicio[a.antiga + a.chave] - inicio[b.antiga + b.chave] || a.n - b.n || a.p - b.p || a.id - b.id)
    .map((i) => i.s)
}

export async function buscarSonsDoPacote(id) {
  return emOrdemCrescente((await buscarAcervo()).sons.filter((s) => s.pacote === Number(id)))
}

// Todas as coleções da lista, sem consultar o Freesound (usada quando ele não responde).
export function colecoesDaLista() {
  return colecoes.map((c) => ({ ...c, numSons: 0 }))
}

// Coleções da lista que já têm sons publicados, com o número de sons de cada uma.
export async function buscarColecoesVisiveis() {
  const pacotes = await buscarPacotes()
  return colecoes
    .map((c) => ({ ...c, numSons: pacotes[c.pacote]?.num_sounds || 0 }))
    .filter((c) => c.numSons > 0)
}

// Nome curto da licença a partir do link que o Freesound devolve.
export function licencaCurta(url = '', en = false) {
  const lingua = en ? 'en' : 'pt_BR'
  const m = url.match(/licenses\/([a-z-]+)\/([\d.]+)/)
  if (m) return { nome: `CC ${m[1].toUpperCase()} ${m[2]}`, link: `https://creativecommons.org/licenses/${m[1]}/${m[2]}/deed.${lingua}` }
  if (url.includes('publicdomain/zero')) return { nome: 'CC0', link: `https://creativecommons.org/publicdomain/zero/1.0/deed.${lingua}` }
  return { nome: 'Creative Commons', link: url }
}

// Soma dos downloads de todos os sons das coleções do BSA, a lista de números desses sons
// (para sortear o som de exemplo) e quantos sons usam cada palavra-chave (para a Nuvem).
export async function buscarSonsEDownloads() {
  const { sons } = await buscarAcervo()
  let total = 0
  const ids = []
  const tags = {}
  for (const s of sons) {
    total += s.num_downloads || 0
    ids.push(s.id)
    for (const t of s.tags || []) tags[t] = (tags[t] || 0) + 1
  }
  return { total, ids, tags }
}

// Informações técnicas de um som, em texto curto (ex.: "WAV · 5:09 · 42,6 MB · 48 kHz · 24 bit · mono").
export function fichaTecnica(s, en = false) {
  const idioma = en ? 'en-US' : 'pt-BR'
  const partes = []
  const tipos = { wav: 'WAV', flac: 'FLAC', aiff: 'AIFF', aif: 'AIFF', mp3: 'MP3', ogg: 'OGG', m4a: 'M4A' }
  if (s.type) partes.push(tipos[s.type] || String(s.type).toUpperCase())
  if (s.duration) {
    const t = Math.round(s.duration)
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), seg = String(t % 60).padStart(2, '0')
    partes.push(h ? `${h}:${String(m).padStart(2, '0')}:${seg}` : `${m}:${seg}`)
  }
  if (s.filesize) partes.push(`${(s.filesize / 1e6).toLocaleString(idioma, { maximumFractionDigits: 1 })} MB`)
  if (s.samplerate) partes.push(`${(s.samplerate / 1000).toLocaleString(idioma, { maximumFractionDigits: 1 })} kHz`)
  if (s.bitdepth) partes.push(`${s.bitdepth} bit`)
  if (s.channels) partes.push(s.channels === 1 ? 'mono' : s.channels === 2 ? (en ? 'stereo' : 'estéreo') : `${s.channels} ${en ? 'channels' : 'canais'}`)
  const { microfone, gravador } = equipamento(s.description)
  if (microfone) partes.push(en ? microfone.replace(/par est[ée]reo/i, 'stereo pair') : microfone)
  if (gravador) partes.push(gravador)
  return partes.join(' · ')
}

// Microfone e gravador, lidos da frase da descrição em português, por exemplo:
//   "Em mono com Zoom H6 + Senheiser MKE600."                         (2022)
//   "Foi gravado em estéreo com Clippy EM272 (par estéreo) e Zoom F3 em 32 bits."  (Carajás)
const GRAVADORES = /\b(zoom|tascam|sound ?devices|mixpre|sony|roland|edirol|olympus|marantz|nagra)\b/i

function padronizarEquipamento(nome) {
  let n = nome.trim().replace(/^(e|\+)\s+/i, '')
    .replace(/senheiser/i, 'Sennheiser')
    .replace(/\bmke\s?600\b/i, 'MKE 600')
    .replace(/\s+/g, ' ')
  if (/^MKE 600$/.test(n)) n = 'Sennheiser MKE 600'
  return n
}

export function equipamento(descricao) {
  const pt = String(descricao || '').replace(/\r/g, '').split(/\n\s*--+\s*\n/)[0]
  const m = pt.match(/em\s+(?:mono|est[ée]reo)\s+com\s+([^.\n]+)/i)
  if (!m) return { microfone: null, gravador: null }
  const itens = m[1]
    .replace(/\s+em\s+\d+\s*bits?\s*$/i, '')
    .split(/\s+\+\s+|\s+e\s+/)
    .map(padronizarEquipamento)
    .filter(Boolean)
  const gravador = itens.find((i) => GRAVADORES.test(i)) || null
  const microfone = itens.filter((i) => i !== gravador).join(' + ') || null
  return { microfone, gravador }
}

// Todos os sons das coleções do BSA que têm uma tag (palavra-chave), ou todas as tags de uma lista (até 3).
export async function buscarSonsPorTag(tag) {
  const lista = (Array.isArray(tag) ? tag : [tag]).slice(0, 3).map((t) => String(t).toLowerCase())
  const { sons } = await buscarAcervo()
  return sons
    .filter((s) => lista.every((t) => (s.tags || []).includes(t)))
    .sort((a, b) => (b.num_downloads || 0) - (a.num_downloads || 0))
}

// Todos os sons publicados das coleções do BSA (usado na lista de sons por lugar, embaixo do mapa).
export async function buscarTodosOsSons() {
  return (await buscarAcervo()).sons
}

// De quanto em quanto tempo as páginas são refeitas com dados novos do Freesound (em segundos).
// Os sons mudam raramente; 1 hora protege o limite diário de consultas da API.
// 28/11: de 1 h para 6 h (o limite diário do Freesound acabava com as páginas sendo refeitas o tempo todo)
export const ATUALIZAR_A_CADA = 6 * 3600
// páginas de palavras-chave: refeitas no máximo uma vez por semana
export const ATUALIZAR_TAGS = 7 * 24 * 3600
