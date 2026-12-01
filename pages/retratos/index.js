import Link from 'next/link'
import Seo from '../../components/Seo'
import RetratoCor from '../../components/RetratoCor'
import Cabecalho from '../../components/Cabecalho'
import { podeVerLista, enderecoDe, lerLista } from '../../lib/retratos'

// Lista dos retratos: só abre com o código geral, de quem cuida do site (ver lib/retratos.js).
export async function getServerSideProps({ query, res }) {
  if (!podeVerLista(query.codigo)) return { notFound: true }
  const lista = await lerLista()
  if (!lista.length) return { notFound: true }
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('Cache-Control', 'private, no-store')
  return { props: { lista: lista.map((d) => ({ slug: d.slug, endereco: enderecoDe(d.slug), nome: d.nome, lugar: d.lugar, retrato: d.retrato || null, gravacoes: d.gravacoes.map(({ titulo, duracao }) => ({ titulo, duracao })) })) } }
}

const tempo = (s) => { const r = Math.round(s); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}` }

export default function Retratos({ lista }) {
  return (
    <>
      <Seo titulo='Retratos' caminho='/retratos' naoIndexar />
      <div className='container'>
        <Cabecalho titulo='retratos' frase='(ou pessoas para escutar com calma)' uso='escolha uma pessoa para escutar. estes sons são só para escuta: não têm download nem licença de reutilização.' />
        <div className='pilha g-6 pb-10'>
          <p className='citacao t-sm'>Esta página ainda não foi publicada. Link reservado.</p>
          <div className='depoimentos-lista'>
            {lista.map((d) => (
              <Link key={d.slug} href={`/retratos/${d.endereco}`} prefetch={false} className='depoimento-item'>
                <span className='depoimento-moldura'>
                  <RetratoCor emLink meioTom={`/api/retrato?de=${d.endereco}&arquivo=retrato&n=1`} foto={`/api/retrato?de=${d.endereco}&arquivo=foto&n=1`} alt={d.retrato?.alt || d.nome} largura='100%' />
                </span>
                <span className='seminegrito'>{d.nome}</span>
                <span className='t-xs cor-600'>{d.lugar}</span>
                {d.gravacoes.map((g, i) => <span key={i} className='t-xs cor-700'>{g.titulo} ({tempo(g.duracao)})</span>)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
