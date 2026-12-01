import Seo from '../components/Seo'
import { useIdioma } from '../lib/idioma'
import RetratoCor from '../components/RetratoCor'
import Cabecalho from '../components/Cabecalho'

// Página sobre José Viana, que concebe e realiza o Banco Sonoro Amazônico.
// Resumo feito a partir de joseviana.com (página "sobre"), em 28/11/2026. Para atualizar, edite os textos abaixo.
export default function JoseViana() {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo="José Viana" caminho="/jose-viana"
        descricao={t("José Viana, artista nascido em Belém, concebe e realiza o Banco Sonoro Amazônico: uma prática atenta à paisagem como campo de relações, a partir de um olhar amazônico.", 'José Viana, an artist born in Belém, conceives and carries out the Banco Sonoro Amazônico: a practice attentive to landscape as a field of relations, from an Amazonian point of view.')} />
      <div className='container'>
        <Cabecalho titulo="josé viana" frase="(belém, pa, 1988)"
          uso={t("conheça quem concebe e realiza o Banco Sonoro Amazônico.", 'meet the person who conceives and carries out the Banco Sonoro Amazônico.')} />
        <div className='pilha g-5 pb-10'>
          <figure className='retrato pb-5'>
            {/* 30/11: a foto inteira em meio-tom, com as cores dos links das coleções (a imagem é uma máscara; ver components/RetratoCor.js) */}
            <RetratoCor meioTom='/images/jose-viana-retrato-cor.webp' foto='/images/jose-viana-retrato.jpg' l={1400} a={1050} largura='54rem'
              alt={t("José Viana se fotografa no espelho de uma barbearia de paredes de madeira azul, com o barbeiro atrás dele segurando um espelho de mão.", 'José Viana photographs himself in the mirror of a barbershop with blue wooden walls, with the barber behind him holding a hand mirror.')} />
            <figcaption>{t(<>Autorretrato com cabeleireiro na Barbearia Martins, em Parauapebas, PA, Brasil, 2026.</>,
            <>Self-portrait with hairdresser at Barbearia Martins, in Parauapebas, PA, Brazil, 2026.</>)}</figcaption>
          </figure>

          <p>{t(<>José Viana desenvolve sua prática artística a partir de um modo de atenção à paisagem: não como vista ou tema, mas como campo de relações que se cruzam na experiência do corpo. Cada processo de criação pede uma abordagem própria, e por isso os trabalhos têm naturezas diversas. Neles se juntam o cotidiano e a memória, as materialidades e suas dimensões éticas e políticas, a partir de um olhar amazônico para as questões do mundo.</>,
            <>José Viana develops an artistic practice based on a way of attending to the landscape: not as a view or a theme, but as a field of relations that cross in the experience of the body. Each creative process calls for its own approach, and so the works are diverse in nature. They bring together the everyday and memory, materialities and their ethical and political dimensions, from an Amazonian point of view on the questions of the world.</>)}</p>
          <p>{t(<>Nasceu em Belém, Pará, em 1988, e vive em São Paulo. É mestre em Artes pela UFPA, com orientação de Cláudia Leão, e doutorando em Poéticas Visuais na ECA/USP, com orientação de Branca de Oliveira. Foi professor substituto do curso de Cinema e Audiovisual da UFPA (2017–2019) e, entre 2012 e 2022, produtor e articulador da Associação Fotoativa. Desde 2014 partilha processos criativos com Camila Fialho na RaioVerde.</>,
            <>Born in Belém, Pará, in 1988, José Viana lives in São Paulo. The artist holds a master’s degree in Arts from UFPA, supervised by Cláudia Leão, and is a doctoral candidate in Visual Poetics at ECA/USP, supervised by Branca de Oliveira. Viana was a substitute professor in the Film and Audiovisual program at UFPA (2017–2019) and, between 2012 and 2022, a producer and organizer at Associação Fotoativa. Since 2014, Viana has shared creative processes with Camila Fialho at RaioVerde.</>)}</p>
          <p>{t(<>O <b>Banco Sonoro Amazônico</b> nasce dessa prática de escuta: um acervo de sons gravados em deslocamento e em convívio, aberto para outras criações.</>,
            <>The <b>Banco Sonoro Amazônico</b> comes from this practice of listening: a collection of sounds recorded in movement and in living together, open to other creations.</>)}</p>


          <p>{t(<>Para mais informações, acesse o site <a href='https://joseviana.com' target='_blank' rel='noreferrer'>joseviana.com</a>.</>,
            <>For more information, visit <a href='https://joseviana.com' target='_blank' rel='noreferrer'>joseviana.com</a>.</>)}</p>
        </div>
      </div>
    </>
  )
}
