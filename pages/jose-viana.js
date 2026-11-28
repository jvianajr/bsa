import Image from 'next/image'
import Seo from '../components/Seo'
import Cabecalho from '../components/Cabecalho'
import Janela from '../components/Janela'

// Página sobre José Viana, que concebe e realiza o Banco Sonoro Amazônico.
// Resumo feito a partir de joseviana.com (página "sobre"), em 28/11/2026. Para atualizar, edite os textos abaixo.
const EXPOSICOES_INDIVIDUAIS = [
  ['2020', 'Matérias. Curadoria de Camila Fialho. Galeria Theodoro Braga, Belém, PA.'],
  ['2019', 'Exílio do Tempo. Curadoria de Pablo Mufarrej. Programa FCP Continuum, Casa das Artes, Belém, PA.'],
  ['2018', 'Breu das Horas. Curadoria de Camila Fialho. X Colóquio de Fotografia e Imagem, Belém, PA.'],
  ['2016', '330 (ou sobre uma única viagem). Com Camila Fialho (RaioVerde). Paço das Artes/MIS-SP, São Paulo, SP.'],
  ['2015', 'Registro do presente: a doação das pedras ao museu. Com Camila Fialho (RaioVerde). Casa das Onze Janelas, Belém, PA.'],
]

const PREMIOS = [
  ['2022', 'Prêmio Preamar de Arte e Cultura, Secretaria de Cultura do Pará (primeira etapa do Banco Sonoro Amazônico).'],
  ['2022', 'Prêmio Imagens Cotidianas, Sesc Pará.'],
  ['2020', 'Prêmio Branco de Mello, Fundação Cultural do Pará.'],
  ['2018', 'Bolsa de Pesquisa e Experimentação SEIVA, Fundação Cultural do Pará.'],
  ['2016', 'Prêmio Arte Monumento Brasil, Funarte.'],
  ['2015', 'Temporada de Projetos, Paço das Artes, São Paulo.'],
]

const RESIDENCIAS = [
  ['2019', 'Territórios. Ponte Cultura Brasil–Alemanha e Casa do Artista, Icoaraci, PA.'],
  ['2018', 'Fordlândia. A convite do coletivo Suspended Spaces e da Associação Fotoativa, Fordlândia, PA.'],
]

const Lista = ({ itens }) => (
  <ul className='lista-simples'>
    {itens.map(([ano, texto]) => <li key={ano + texto}><b>{ano}.</b> {texto}</li>)}
  </ul>
)

export default function JoseViana() {
  return (
    <>
      <Seo titulo="José Viana" caminho="/jose-viana"
        descricao="José Viana, artista nascido em Belém, concebe e realiza o Banco Sonoro Amazônico: uma prática atenta à paisagem como campo de relações, a partir de um olhar amazônico." />
      <div className='container'>
        <Cabecalho titulo="josé viana" frase="(ou quem escuta e partilha estes sons)"
          uso="conheça quem concebe e realiza o Banco Sonoro Amazônico." />
        <div className='pilha g-5 pb-10'>
          <figure className='retrato'>
            <Image src='/images/jose-viana-retrato.jpg' width={1400} height={1050} sizes='(min-width: 896px) 864px, 100vw'
              alt='José Viana se fotografa no espelho de uma barbearia de paredes de madeira azul, com o barbeiro atrás dele segurando um espelho de mão.' />
          </figure>

          <p>José Viana desenvolve sua prática artística a partir de um modo de atenção à paisagem: não como vista ou tema, mas como campo de relações que se cruzam na experiência do corpo. Cada processo de criação pede uma abordagem própria, e por isso os trabalhos têm naturezas diversas. Neles se juntam o cotidiano e a memória, as materialidades e suas dimensões éticas e políticas, a partir de um olhar amazônico para as questões do mundo.</p>
          <p>Nasceu em Belém, Pará, em 1988, e vive em São Paulo. É mestre em Artes pela UFPA, com orientação de Cláudia Leão, e doutorando em Poéticas Visuais na ECA/USP, com orientação de Branca de Oliveira. Foi professor substituto do curso de Cinema e Audiovisual da UFPA (2017–2019) e, entre 2012 e 2022, produtor e articulador da Associação Fotoativa. Desde 2014 partilha processos criativos com Camila Fialho na RaioVerde. Hoje realiza cursos e oficinas sobre prática e teoria das artes visuais e do cinema e conduz processos de criação em laboratórios coletivos e acompanhamentos individuais.</p>
          <p>O <b>Banco Sonoro Amazônico</b> nasce dessa prática de escuta: um acervo de sons gravados em deslocamento e em convívio, aberto para outras criações.</p>

          <div className='acordeao'>
            <Janela grupo='jose-viana' titulo="exposições individuais"><Lista itens={EXPOSICOES_INDIVIDUAIS} /></Janela>
            <Janela grupo='jose-viana' titulo="prêmios"><Lista itens={PREMIOS} /></Janela>
            <Janela grupo='jose-viana' titulo="residências"><Lista itens={RESIDENCIAS} /></Janela>
          </div>

          <p>Outros trabalhos, exposições coletivas e textos estão em <a href='https://joseviana.com' target='_blank' rel='noreferrer'>joseviana.com</a>. Para falar com ele: <b>joseviana.contato@gmail.com</b>.</p>
        </div>
      </div>
    </>
  )
}
