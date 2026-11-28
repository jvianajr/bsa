import Seo from '../components/Seo'
import GradeColecoes from '../components/GradeColecoes'
import { buscarColecoesVisiveis, colecoesDaLista, EM_BUILD, ATUALIZAR_A_CADA } from '../lib/freesound'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'

export async function getStaticProps() {
  try {
    return { props: { colecoes: await buscarColecoesVisiveis() }, revalidate: ATUALIZAR_A_CADA }
  } catch (e) {
    // com o site no ar, o erro mantém a última versão boa; na montagem, a página sai com a lista do site
    if (!EM_BUILD && process.env.NODE_ENV === 'production') throw e // no localhost, abre mesmo sem o Freesound
    return { props: { colecoes: colecoesDaLista() }, revalidate: 60 }
  }
}

export default function Colecoes({ colecoes }) {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={t("Coleções", "Collections")} descricao={t("Os sons do Banco Sonoro Amazônico organizados pelos lugares e situações em que foram escutados: ilha, praia, beira, sítio, cidade, trem, garimpo, feira e outras coleções.", "The sounds of the Banco Sonoro Amazônico, organized by the places and situations in which they were heard: island, beach, water's edge, country house, city, train, garimpo, street market and other collections.")} caminho="/colecoes" />
      <div className='container'>
        <Cabecalho titulo={t("coleções", "collections")} frase={t("(ou como categorizar o mundo atento às armadilhas da categorização).", "(or how to categorize the world while mindful of the traps of categorization).")} uso={t("escolha uma coleção e dê play nos sons para escutar.", "choose a collection and press play to listen.")} />
        <div className='pb-10 grade-larga'><GradeColecoes colecoes={colecoes} solta /></div>
      </div>
    </>
  )
}
