import Link from 'next/link'
import Image from 'next/image'
import Head from 'next/head'
import Seo from '../../components/Seo'
import Cabecalho from '../../components/Cabecalho'
import RetratoCor from '../../components/RetratoCor'
import PlayerDeEscuta from '../../components/PlayerDeEscuta'
import { pessoaDoEndereco, lerRetrato } from '../../lib/retratos'

// Página de um retrato: só abre pelo link individual, sem senha. Fora dele, "não encontrado". Ver lib/retratos.js.
export async function getServerSideProps({ params, res }) {
  const pessoa = pessoaDoEndereco(params.pessoa)
  const d = pessoa && (await lerRetrato(pessoa))
  if (!d) return { notFound: true }
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
  res.setHeader('Cache-Control', 'private, no-store')
  return { props: { endereco: params.pessoa, pessoa, d } }
}

function Retrato({ r, meioTom, foto }) {
  return (
    <figure className='retrato'>
      <RetratoCor meioTom={meioTom} foto={foto} l={r.l} a={r.a} alt={r.alt} largura={r.largura} />
      {r.legenda && <figcaption>{r.legenda}</figcaption>}
    </figure>
  )
}

export default function PaginaDoRetrato({ endereco, pessoa, d }) {
  const arquivo = (a, i) => `/api/retrato?de=${endereco}&arquivo=${a}&n=${i + 1}`
  const varias = d.gravacoes.length > 1
  return (
    <>
      <Seo titulo={d.nome} caminho='/retratos' naoIndexar />
      <Head><meta name='referrer' content='no-referrer' /></Head>
      <div className='container'>
        <Cabecalho titulo={d.nome.toLowerCase()} frase={d.frase || `(${d.lugar.toLowerCase()})`} uso={d.uso ? d.uso : varias ? `${d.gravacoes.length} gravações para escutar.` : 'um retrato para escutar.'} />
        <div className='pilha g-6 pb-10'>
          <p className='citacao t-sm'>Esta página ainda não foi publicada. Este link é reservado, para que quem fala ({d.autorizacao}) possa ver, escutar e dizer se autoriza a publicação.</p>
          {d.retrato && <Retrato r={d.retrato} meioTom={arquivo('retrato', d.retrato.n - 1)} foto={arquivo('foto', d.retrato.n - 1)} />}
          {d.gravacoes.map((g, i) => (
            <section key={i} className='pilha g-3 pb-5' aria-label={g.titulo}>
              <h2 className='titulo titulo-xs'>{g.titulo} <span className='peso-normal cor-600'>· {g.data}</span></h2>
              <PlayerDeEscuta src={arquivo('audio', i)} espectro={arquivo('espectro', i)} duracao={g.duracao} titulo={g.titulo} />
              <p>{g.sobre}</p>
              <p className='t-xs cor-700'>{g.ficha}{g.agradecimentos ? ` Agradecimentos: ${g.agradecimentos}.` : ''}</p>
            </section>
          ))}
          <div className='citacao'>
            <p>{d.tipo || 'Este retrato'} é somente para escuta. Não está {d.tipo ? 'liberada' : 'liberado'} para <i>download</i> nem para remixagem. Copiar, editar, publicar ou usar {d.tipo ? 'estas vozes' : 'esta voz'}, inclusive para treinar sistemas de inteligência artificial, depende de autorização de quem fala: {d.autorizacao}. Caso você precise utilizar, entre em <Link href='/contato'><b>contato</b></Link> com o projeto.</p>
          </div>
          {!d.retrato && d.foto && (
            <figure className='retrato'>
              <Image src={d.foto} width={d.fotoLargura} height={d.fotoAltura} sizes='(min-width: 896px) 864px, 100vw' alt={d.fotoAlt} />
              <figcaption>{d.fotoLegenda}</figcaption>
            </figure>
          )}
          {!d.semTranscricao && (
            <div>
              <h2 className='titulo titulo-xs pb-1'>transcrição</h2>
              {d.transcricao ? <p className='quebra-linhas'>{d.transcricao}</p> : <p className='cor-600'>Em preparação.</p>}
            </div>
          )}
          {d.apresentacao && (
            <div>
              <h2 className='titulo titulo-xs pb-1'>apresentação</h2>
              <p className='quebra-linhas'>{d.apresentacao}</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
