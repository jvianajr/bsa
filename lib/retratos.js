// Retratos: páginas só de escuta, abertas por um link individual (30/11/2026).
// Áudios, imagens e textos NÃO ficam no repositório: no site, num armazenamento privado (Vercel Blob); no localhost, na pasta ao lado.
// Quem pode ver: quem recebeu o link. Não há senha: cada link termina num código curto (…/retratos/nome-k7m3xq9dab), calculado a partir de
// RETRATOS_SEGREDO; é só abrir. Sem o código certo: "não encontrado". Para invalidar os links já enviados, troque RETRATOS_SEGREDO na Vercel.
import { createHmac, timingSafeEqual } from 'crypto'

const LOCAL = process.env.NODE_ENV !== 'production'
const PASTA = 'depoimentos (nao publicar)'
const slugValido = (s) => /^[a-z0-9-]{1,60}$/.test(String(s || ''))

export const noAr = () => LOCAL || Boolean(process.env.RETRATOS_SEGREDO && (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN))

// código do link de uma pessoa, ou de "todos" (a lista); letras e números que não se confundem
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789'
export function codigoDe(slug) {
  const segredo = process.env.RETRATOS_SEGREDO
  return segredo ? [...createHmac('sha256', segredo).update(`retrato:${slug}`).digest().subarray(0, 10)].map((b) => LETRAS[b % LETRAS.length]).join('') : null
}
const igual = (a, b) => { const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || '')); return x.length === y.length && x.length > 0 && timingSafeEqual(x, y) }

// final do endereço de cada página: "nome-codigo" (no localhost, sem segredo, só "nome")
export const enderecoDe = (slug) => { const c = codigoDe(slug); return c ? `${slug}-${c}` : slug }

// do final do endereço para a pessoa; null = não pode ver
export function pessoaDoEndereco(fim) {
  if (!noAr() || !slugValido(fim)) return null
  const m = /^(.+)-([a-z0-9]{10})$/.exec(fim)
  if (m && igual(m[2], codigoDe(m[1]))) return m[1]
  return LOCAL ? fim : null // no localhost, o nome sozinho também abre
}
export const podeVerLista = (codigo) => noAr() && (typeof codigo === 'string' ? igual(codigo, codigoDe('todos')) : LOCAL && !codigo)

// módulo do Node pedido só na hora e só no localhost, para a montagem na Vercel não empacotar a pasta do projeto
const no = (nome) => process.getBuiltinModule(nome)

export function arquivoLocal(rel) {
  if (!LOCAL) return null
  const fs = no('fs'), aqui = process.cwd() // conforme o modo de iniciar, a pasta de trabalho é site-bsa ou a pasta de cima
  const caminho = [[aqui, '..', PASTA, rel], [aqui, PASTA, rel]].map((p) => p.join('/')).find((c) => fs.existsSync(c))
  return caminho ? { caminho, fs } : null
}

async function lerJson(rel) {
  if (LOCAL) { const a = arquivoLocal(rel); return a ? JSON.parse(a.fs.readFileSync(a.caminho, 'utf8')) : null }
  const { get } = await import('@vercel/blob')
  const r = await get(`retratos/${rel}`, { access: 'private' }).catch(() => null)
  return r?.stream ? new Response(r.stream).json() : null
}

export const lerRetrato = (slug) => (slugValido(slug) ? lerJson(`${slug}/dados.json`) : null)

export async function lerLista() {
  const slugs = (await lerJson('lista.json')) || []
  const todos = await Promise.all(slugs.map(async (slug) => { const d = await lerRetrato(slug); return d && { slug, ...d } }))
  return todos.filter(Boolean)
}
