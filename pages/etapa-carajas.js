import Link from 'next/link'
import Seo from '../components/Seo'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'
import GaleriaHorizontal from '../components/GaleriaHorizontal'
import Logos from '../components/Logos'
import FOTOS_EN from '../lib/etapaCarajasEn'
import { AGRADECIMENTOS_CARAJAS, AGRADECIMENTOS_CARAJAS_EN } from '../lib/agradecimentos'

// Página da etapa Carajás (2026). Texto adaptado do release de lançamento do autor
// (eventos/Release de lancamento - Banco Sonoro Amazonico Carajas.pdf), 28/11/2026. As legendas das fotos também são
// provisórias: descrevem o que se vê e o lugar provável; conferir lugares e nomes antes de publicar.
const FOTOS = [
  ['32', 270, 960, 1280, 'Com Dona Socorro, na Vila do Tauiry, Itupiranga, PA.', 'José Viana ajusta os microfones sobre um monte de cocos babaçu, com uma quebradeira trabalhando ao fundo.'],
  ['01', 479, 1800, 1352, 'Pedral do Lourenção, rio Tocantins, com Ronaldo Macena, Itupiranga, PA.', 'Homem na popa de uma canoa a motor aponta para a margem do rio, ao entardecer, com uma praia de areia ao fundo.'],
  ['02', 479, 1800, 1352, 'Estrada no sudeste do Pará, entre linhas de transmissão.', 'Uma moto com duas pessoas numa rodovia vazia, com postes e uma torre de energia à direita.'],
  ['03', 480, 1800, 1350, 'Sala da casa de Jerônio, em Alto Alegre do Pindaré, MA.', 'Par de microfones com protetores de pelúcia em primeiro plano, diante de uma porta de madeira aberta para uma árvore na rua.'],
  ['04', 270, 1125, 1500, 'Microfones suspensos sobre os trilhos da Estrada de Ferro Carajás.', 'Vista de cima de dois trilhos de ferrovia, com um par de microfones pendurado num sarrafo de madeira.'],
  ['05', 270, 1350, 1800, 'Quarto de hotel.', 'Quarto escuro com cama desarrumada, fones de ouvido e um microfone num tripé perto da janela.'],
  ['06', 480, 1500, 1125, 'Vagões de minério à beira da ferrovia.', 'Vagões de carga cor de ferrugem entre o capim alto, com um microfone em primeiro plano.'],
  ['07', 480, 1800, 1350, 'Estação de Alto Alegre do Pindaré, MA.', 'Pessoas sentadas num banco verde de uma estação coberta, com malas e uma caixa térmica.'],
  ['08', 480, 1800, 1350, 'A cidade vista do alto de uma estrada de terra, entre as serras, Parauapebas, PA.', 'Par de microfones num sarrafo, segurado diante de uma estrada de terra que desce para uma cidade cercada de serras.'],
  ['09', 480, 1800, 1350, 'Abrigo de palha à beira da estrada.', 'Um abrigo coberto de palha seca na beira de uma estrada de terra vermelha, sob um céu com nuvens.'],
  ['33', 480, 1800, 1350, 'Com Eric Belém.', 'Selfie noturna de duas pessoas sorrindo diante de um gradil verde e amarelo; uma delas, de touca listrada, faz sinal de positivo.'],
  ['10', 480, 1800, 1350, 'Rodoviária de Parauapebas, PA.', 'Pessoas em silhueta no saguão de uma rodoviária, com o guichê de uma empresa de ônibus e uma lanchonete ao fundo.'],
  ['11', 480, 1800, 1350, 'Com Mano Souza, Thiago Martins, Zequinha e Gabriel Lopes, no Espaço Cultural Comuna CEPASP, Marabá, PA.', 'Selfie de cinco pessoas sorrindo, três delas com camisas vermelhas, diante de uma estante de livros.'],
  ['12', 480, 1800, 1350, 'Com Margareth Gondim, Pyrucaba, Marabá, PA.', 'Selfie de um homem e uma mulher de óculos e trança, sob árvores altas iluminadas pelo sol.'],
  ['13', 270, 1350, 1800, 'Microfones no teto do carro, na Zona Industrial de Marabá, PA.', 'José Viana ao volante, de fones de ouvido e óculos vermelhos, com um par de microfones montado no teto do carro.'],
  ['14', 480, 1800, 1350, 'Com Allan Amazônico e Irmã Maria, na Vila do Tauiry, Itupiranga, PA.', 'Selfie de três pessoas sorrindo diante de uma parede de madeira rosa.'],
  ['15', 480, 1800, 1350, 'A caminho do Pedral do Lourenção, rio Tocantins.', 'Interior de uma canoa de madeira avançando no rio largo, com os protetores dos microfones nos cantos.'],
  ['34', 480, 1800, 1350, 'Zé Cláudio e Maria, na reserva.', 'Retrato do casal desenhado a lápis sobre uma placa de madeira descascada, com castanheiras ao fundo.'],
  ['35', 480, 1800, 1350, 'Com Manoel e Claudecir Santos e Mariana Botelho, na Reserva Zé Cláudio e Maria.', 'Selfie de quatro pessoas sob um telhado de madeira; uma camisa traz a foto de Zé Cláudio e Maria e a frase exemplos de luta e de vida.'],
  ['16', 480, 1800, 1350, 'Balsa e banhistas na beira do rio Tocantins.', 'Praia de pedras com crianças na água, uma balsa e barcos atracados, sob nuvens grandes.'],
  ['36', 480, 1800, 1350, 'Com Clara Santos.', 'Selfie de duas pessoas sorrindo diante de uma parede clara.'],
  ['17', 480, 1800, 1350, 'Curva do S, Eldorado do Carajás, PA: o monumento às vítimas do massacre de 17 de abril de 1996.', 'Vista sob uma mangueira, entre os microfones, para as cruzes de madeira do monumento do outro lado da estrada.'],
  ['18', 480, 1800, 1350, 'Com Deyvid Roger e Jessica Oliveira.', 'Selfie de três pessoas sorrindo ao entardecer, com mata e serra ao fundo.'],
  ['19', 480, 1800, 1350, 'Cavalgada em Parauapebas, PA.', 'Grupo de cavaleiros de chapéu avançando numa estrada de terra, entre palmeiras e capim.'],
  ['20', 480, 1800, 1350, 'Linhões elétricos na Zona Industrial de Marabá, PA.', 'Silhueta de um microfone contra o céu azul, com postes, fios e torres de energia.'],
  ['37', 480, 1800, 1350, 'Na Zona Industrial.', 'Mão segura um sarrafo com um par de microfones diante de uma estrutura de ferro coberta de pó vermelho.'],
  ['21', 480, 1500, 1125, 'Trabalhadores à beira da Estrada de Ferro Carajás, vistos da janela do trem de passageiros.', 'Dois trabalhadores de uniforme laranja e capacete ao lado dos trilhos, com dormentes empilhados na terra vermelha.'],
  ['23', 480, 1800, 1350, 'Com Juan Baez, na Rodoviária de Parauapebas, PA.', 'Selfie de dois homens numa rodoviária cheia, diante dos guichês das empresas de ônibus.'],
  ['24', 480, 1500, 1125, 'Esquina em Itupiranga, PA.', 'Pequena construção branca com a palavra Bar pintada em amarelo, numa esquina de rua de terra.'],
  ['25', 480, 1800, 1350, 'Com Mano Souza e Mestre Zequinha.', 'Selfie noturna de três pessoas sentadas em cadeiras de fio coloridas, junto a um gradil verde.'],
  ['26', 480, 1600, 1200, 'Roda de conversa no Espaço Cultural Comuna CEPASP, em Marabá, PA, durante o Encontro dos Saberes Amazônicos.', 'José Viana numa mesa com notebook e projetor, diante de pessoas sentadas em roda, numa sala com cartazes na parede.'],
  ['27', 270, 1200, 1600, 'Escuta à beira do lago, antiga cratera de Serra Pelada, Curionópolis, PA.', 'José Viana de camisa amarela, de costas, com fones e gravador, na margem de um lago cercado de morros verdes.'],
  ['28', 270, 1125, 1500, 'Irmã Maria, Dona Socorro e Dayane Loura, quebradeiras de coco babaçu da Vila do Tauiry, Itupiranga, PA.', 'Três mulheres quebram coco babaçu num quintal sombreado, enquanto José Viana, de fones, grava sentado no chão.'],
  ['29', 270, 960, 1280, 'Ponta das Gaivotas, com Ronaldo Macena, Pedral do Lourenção, Itupiranga, PA.', 'José Viana, de fones e com os microfones na mão, caminha na areia ao lado de um homem, contra o sol baixo sobre o rio.'],
].map(([n, previaLargura, largura, altura, legenda, alt]) => ({
  arquivo: `/images/carajas/${n}.jpg`, previa: `/images/carajas/${n}-p.jpg`, previaLargura, largura, altura, legenda, alt,
}))
// as mesmas fotos, com legendas em inglês (lib/etapaCarajasEn.js)
const FOTOS_INGLES = FOTOS.map((f) => {
  const [legenda, alt] = FOTOS_EN[f.arquivo.match(/(\d+)\.jpg/)[1]] || [f.legenda, f.alt]
  return { ...f, legenda, alt }
})

export default function EtapaCarajas() {
  const { t } = useIdioma()
  const agradecimentos = t(AGRADECIMENTOS_CARAJAS, AGRADECIMENTOS_CARAJAS_EN)
  return (
    <>
      <Seo titulo={t("Etapa Carajás", "Carajás stage")} caminho="/etapa-carajas" imagem="/images/carajas/01.jpg"
        descricao={t("A etapa Carajás do Banco Sonoro Amazônico: cerca de 250 sons gravados em 40 dias de escuta no cruzamento entre o rio Tocantins e a Estrada de Ferro Carajás, em 2026.", 'The Carajás stage of the Banco Sonoro Amazônico: around 250 sounds recorded in 40 days of listening where the Tocantins River and the Carajás Railway cross, in 2026.')} />
      <div className='container'>
        <Cabecalho titulo={t("etapa carajás", 'carajás stage')} frase={t("(ou 40 dias de escuta, no sul e sudeste do pará, da ferrovia ao pedral do lourenção)", '(or 40 days of listening, in the south and southeast of pará, from the railway to pedral do lourenção)')}
          uso={t("leia sobre o percurso e clique nas imagens para ampliá-las.", 'read about the route and click on the images to enlarge them.')} />
      </div>

      <div className='grade-larga-galeria'>
        <GaleriaHorizontal imagens={t(FOTOS, FOTOS_INGLES)} rotulo={t('Imagens da etapa Carajás', 'Images of the Carajás stage')} />
      </div>

      <div className='container'>
        <div className='pilha g-4 pt-8 pb-10'>
          <p>{t(<>A etapa Carajás é a segunda etapa do <b>Banco Sonoro Amazônico</b>: aproximadamente 250 sons gravados durante 40 dias de caminhadas, pausas e escutas na região de Carajás, no cruzamento entre o rio Tocantins e a Estrada de Ferro Carajás, a partir de uma imersão em oito cidades. Da sinfonia de sapos aos caminhões de beira de estrada, os sons são gratuitos, para uso não comercial em projetos de criação, educação e pesquisa.</>,
            <>The Carajás stage is the second stage of the <b>Banco Sonoro Amazônico</b>: approximately 250 sounds recorded during 40 days of walking, pausing and listening in the Carajás region, where the Tocantins River and the Carajás Railway cross, from an immersion in eight towns. From the symphony of frogs to the roadside trucks, the sounds are free, for non-commercial use in creative, educational and research projects.</>)}</p>

          <h2 className='titulo pt-5'>{t('um percurso da ferrovia ao rio', 'a route from the railway to the river')}</h2>
          <p>{t(<>O trajeto acompanhou os ecos da Estrada de Ferro Carajás, começando em São Luís (MA), onde o minério desembarca, até Parauapebas (PA), porta de entrada para a floresta e suas minas, passando por pequenas cidades como Alto Alegre do Pindaré (MA), onde a passagem do trem de ferro marca o ritmo da cidade. Depois vieram Marabá, Itupiranga, Eldorado do Carajás, Serra Pelada, em Curionópolis, e Nova Ipixuna, porta de entrada para o lago de Tucuruí.</>,
            <>The route followed the echoes of the Carajás Railway, starting in São Luís (MA), where the ore is unloaded, to Parauapebas (PA), the gateway to the forest and its mines, passing through small towns such as Alto Alegre do Pindaré (MA), where the passing of the train sets the rhythm of the town. Then came Marabá, Itupiranga, Eldorado do Carajás, Serra Pelada, in Curionópolis, and Nova Ipixuna, the gateway to the Tucuruí lake.</>)}</p>
          <p>{t(<>“É preciso tempo para se deixar ouvir um lugar”, comenta José Viana. O projeto percorreu diferentes lugares com o intuito de registrar os sons mais significativos da região, tanto aqueles de caráter simbólico quanto os mais corriqueiros, que fazem parte da paisagem cotidiana. “Havia sons que eu já imaginava, e queria buscá-los; outros foram sugeridos pelas pessoas a partir dos encontros que o projeto possibilitou. Além disso, também houve os sons completamente surpreendentes”, comenta.</>,
            <>“It takes time to let a place be heard”, says José Viana. The project traveled through different places to record the most significant sounds of the region, both those of a symbolic nature and the most ordinary ones, part of the everyday landscape. “There were sounds I had already imagined and wanted to look for; others were suggested by people, from the encounters the project made possible. And there were also the completely surprising sounds”, the artist adds.</>)}</p>
          <p>{t(<>Entre os registros, destacam-se uma caminhada a um monte em Parauapebas, com a escuta de louvores cantados por quem lá se encontra quase cotidianamente; os relinchos de uma cavalgada em procissão pela zona rural; e o ruído dos caminhões fora de estrada numa mina de minério. Há sons que surgiram do encontro com as quebradeiras de coco babaçu na Vila do Tauiry, e outros que lhe foram apresentados, como o grito das gaivotas no anoitecer do Pedral do Lourenção, no rio Tocantins.</>,
            <>Among the recordings are a walk to a hill in Parauapebas, listening to the praise songs of those who gather there almost daily; the neighing of a horseback procession through the countryside; and the noise of off-highway haul trucks in an ore mine. There are sounds that came from the encounter with the babassu coconut breakers of Vila do Tauiry, and others that were introduced to the artist, such as the cry of the gulls at nightfall at Pedral do Lourenção, on the Tocantins River.</>)}</p>
          <p>{t(<>Entre os mais surpreendentes estão o som do trabalho num garimpo artesanal em operação em Serra Pelada e o canto da cigarra, com início e fim muito precisos, dentro de uma longa gravação na Majestade, castanheira centenária numa clareira, manejada como lugar sagrado pelo casal Zé Cláudio e Maria, mortos em 2011, na zona rural de Nova Ipixuna. A viagem terminou em Marabá, às margens do rio Tocantins, com uma inesperada sinfonia de sapos que pareciam imitar o som dos barcos que passavam no rio em frente. “Os pássaros estão sempre presentes, talvez menos que as motos”, observa o artista.</>,
            <>Among the most surprising are the sound of work at an artisanal garimpo (gold mining site) operating in Serra Pelada and the song of the cicada, with a very precise beginning and end, within a long recording at Majestade, a century-old Brazil nut tree in a clearing, tended as a sacred place by the couple Zé Cláudio and Maria, killed in 2011, in the countryside of Nova Ipixuna. The journey ended in Marabá, on the banks of the Tocantins River, with an unexpected symphony of frogs that seemed to imitate the sound of the boats passing on the river in front of them. “The birds are always present, perhaps less than the motorbikes”, the artist observes.</>)}</p>

          <h2 className='titulo pt-5'>{t('um lugar de memória, livre para outras criações', 'a place of memory, free for other creations')}</h2>
          <p>{t(<>O Banco Sonoro Amazônico é um projeto artístico que reúne sons coletados em caminhadas, deslocamentos e vivências em diferentes realidades da Amazônia. Os arquivos são organizados, descritos em português e inglês e oferecidos gratuitamente a quem se interessa por experiências de escuta e a artistas e pesquisadores que precisem de material sonoro para filmes, vídeos, músicas, instalações e outras criações. O projeto também se pretende a construção de um lugar de memória, a partir das realidades que dão forma sonora à ideia de Amazônia.</>,
            <>The Banco Sonoro Amazônico is an artistic project that gathers sounds collected on walks, journeys and lived experiences in different realities of the Amazon. The files are organized, described in Portuguese and English and offered free of charge to anyone interested in experiences of listening and to artists and researchers who need sound material for films, videos, music, installations and other creations. The project also aims to build a place of memory, from the realities that give sonic form to the idea of the Amazon.</>)}</p>
          <p>{t(<>A primeira etapa foi lançada em 2022, com recursos do Prêmio Preamar de Cultura e Arte, da Secretaria de Cultura do Pará, reunindo 120 elementos sonoros captados na região de Belém, organizados em 9 coleções. “Era uma tentativa de sistematizar o que eu já havia produzido de forma não consciente e começar um trabalho com mais atenção a partir dos lugares que já me eram familiares em volta de Belém.” Com a etapa Carajás, o projeto ganha um novo contorno, atento aos lugares onde os sons são coletados, e produz também um certo mapa simbólico da região através do som, na tentativa de pensar que memórias e sentidos um som pode evocar.</>,
            <>The first stage was launched in 2022, with funding from the Prêmio Preamar de Cultura e Arte, from the Pará State Department of Culture, gathering 120 sounds captured in the Belém region, organized into 9 collections. “It was an attempt to systematize what I had already produced without being aware of it, and to begin a more attentive work from the places around Belém that were already familiar to me.” With the Carajás stage, the project takes on a new contour, attentive to the places where the sounds are collected, and also produces a certain symbolic map of the region through sound, in an attempt to think about what memories and meanings a sound can evoke.</>)}</p>
          <p>{t(<>O processo contou com um encontro em Marabá, no Espaço Cultural Comuna CEPASP, para ouvir dos participantes os lugares e os sons que lhes interessavam, a serem registrados no decorrer da imersão. Os “recursos sonoros”, como o autor costuma chamá-los, têm licença <i>Creative Commons</i> CC BY-NC 4.0: podem ser usados, transformados e compartilhados em projetos sem fins comerciais, desde que os créditos mencionem o projeto.</>,
            <>The process included a meeting in Marabá, at Espaço Cultural Comuna CEPASP, to hear from the participants which places and sounds interested them, to be recorded during the immersion. The “sound resources”, as the author usually calls them, are under the <i>Creative Commons</i> CC BY-NC 4.0 license: they can be used, transformed and shared in non-commercial projects, as long as the credits mention the project.</>)}</p>
          <p>{t(<>Os sons estão nas <Link href='/colecoes'><b>coleções</b></Link> e no <Link href='/mapa'><b>mapa</b></Link>. Os créditos e agradecimentos estão na <Link href='/ficha-tecnica'><b>ficha técnica</b></Link>.</>,
            <>The sounds are in the <Link href='/colecoes'><b>collections</b></Link> and on the <Link href='/mapa'><b>map</b></Link>. Credits and thanks are on the <Link href='/ficha-tecnica'><b>credits</b></Link> page.</>)}</p>
        </div>

        {/* edital, régua de logos e apoio institucional (28/11) */}
        <div className='pilha g-5 pb-10 bloco-final'>
          <p className='t-sm'>{t(<>Projeto realizado com recursos do <b>Edital nº 002/2025 - Cultura Digital</b> (categoria Projetos de Criação), da Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025, Ministério da Cultura, Governo Federal e Governo do Estado do Pará.</>,
            <>Project carried out with funding from <b>Edital nº 002/2025 - Cultura Digital</b> (Digital Culture call, Creation Projects category), of the Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025 (Aldir Blanc National Policy for the Promotion of Culture), Ministry of Culture, Federal Government of Brazil and Government of the State of Pará.</>)}</p>
          <Logos legenda={false} />
          <div className='pilha g-3 pt-5'>
            <p className='t-xs cor-600'>{t('apoio institucional', 'institutional support')}</p>
            <div className='regua-apoio'>
              <img className='logo-fotoativa' src='/images/apoio/fotoativa.png' alt='Associação Fotoativa' height={160} width={423} />
              <img src='/images/apoio/comuna-cepasp.png' alt='Comuna CEPASP, Marabá' height={160} width={221} />
              <img src='/images/apoio/encontro-saberes.png' alt='Encontro dos Saberes Amazônicos: Rios de Cultura Viva, 2026' height={160} width={357} />
              <img src='/images/apoio/rios-de-saberes.png' alt='Campanha Rios de Saberes: cultura viva e cidadania ambiental' height={160} width={156} />
              {/* Instituto Pontal: falta o arquivo do logo */}
              <span className='t-sm seminegrito'>Instituto Pontal</span>
            </div>
            <p className='t-xs cor-700 pt-3'><b>{t('Agradecimentos:', 'Thanks:')}</b> {agradecimentos.map(([lugar, nomes]) => `${lugar}: ${nomes}`).join('. ')}.</p>
            <p className='t-xs cor-700'>{t(<><b>Apoio e parcerias:</b> Aqua Soul, Associação Fotoativa, Ateliê Acalanto, Comuna CEPASP, Comunidade da Vila do Tauiry, Comunidade de Serra Pelada, Instituto Pontal, Instituto Zé Cláudio e Maria, Fazenda Paloma, Movimento Interestadual das Quebradeiras de Coco Babaçu (MIQCB) – Pará, Onça Pintada GPS Turismo, Selo Aru e Projeto Rios de Encontro.</>,
            <><b>Support and partnerships:</b> Aqua Soul, Associação Fotoativa, Ateliê Acalanto, Comuna CEPASP, Vila do Tauiry Community, Serra Pelada Community, Instituto Pontal, Instituto Zé Cláudio e Maria, Fazenda Paloma, Movimento Interestadual das Quebradeiras de Coco Babaçu (MIQCB) – Pará, Onça Pintada GPS Turismo, Selo Aru and Projeto Rios de Encontro.</>)}</p>
          </div>
        </div>
      </div>
    </>
  )
}
