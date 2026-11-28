import Image from 'next/image'
import Seo from '../components/Seo'
import Cabecalho from '../components/Cabecalho'

// Página sobre José Viana, que concebe e realiza o Banco Sonoro Amazônico.
// Resumo feito a partir de joseviana.com (página "sobre"), em 28/11/2026. Para atualizar, edite os textos abaixo.
export default function JoseViana() {
  return (
    <>
      <Seo titulo="José Viana" caminho="/jose-viana"
        descricao="José Viana, artista nascido em Belém, concebe e realiza o Banco Sonoro Amazônico: uma prática atenta à paisagem como campo de relações, a partir de um olhar amazônico." />
      <div className='container'>
        <Cabecalho titulo="josé viana" frase="(belém, pa, 1988)"
          uso="conheça quem concebe e realiza o Banco Sonoro Amazônico." />
        <div className='pilha g-5 pb-10'>
          <figure className='retrato pb-5'>
            <Image src='/images/jose-viana-retrato.jpg' width={1400} height={1050} sizes='(min-width: 896px) 864px, 100vw'
              alt='José Viana se fotografa no espelho de uma barbearia de paredes de madeira azul, com o barbeiro atrás dele segurando um espelho de mão.' />
            <figcaption>Autorretrato com cabeleireiro na Barbearia Martins, em Parauapebas, PA, Brasil, 2026.</figcaption>
          </figure>

          <p>José Viana desenvolve sua prática artística a partir de um modo de atenção à paisagem: não como vista ou tema, mas como campo de relações que se cruzam na experiência do corpo. Cada processo de criação pede uma abordagem própria, e por isso os trabalhos têm naturezas diversas. Neles se juntam o cotidiano e a memória, as materialidades e suas dimensões éticas e políticas, a partir de um olhar amazônico para as questões do mundo.</p>
          <p>Nasceu em Belém, Pará, em 1988, e vive em São Paulo. É mestre em Artes pela UFPA, com orientação de Cláudia Leão, e doutorando em Poéticas Visuais na ECA/USP, com orientação de Branca de Oliveira. Foi professor substituto do curso de Cinema e Audiovisual da UFPA (2017–2019) e, entre 2012 e 2022, produtor e articulador da Associação Fotoativa. Desde 2014 partilha processos criativos com Camila Fialho na RaioVerde.</p>
          <p>O <b>Banco Sonoro Amazônico</b> nasce dessa prática de escuta: um acervo de sons gravados em deslocamento e em convívio, aberto para outras criações.</p>


          <p>Para mais informações, acesse o site <a href='https://joseviana.com' target='_blank' rel='noreferrer'>joseviana.com</a>.</p>
        </div>
      </div>
    </>
  )
}
