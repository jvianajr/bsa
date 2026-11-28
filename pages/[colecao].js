import Seo from '../components/Seo'
import GradeColecoes from '../components/GradeColecoes'
import ListaDeSons from '../components/ListaDeSons'
import colecoes, { colecaoPorSlug, DESCRICAO_EN } from '../lib/colecoes'
import { buscarPacotes, buscarSonsDoPacote, buscarColecoesVisiveis, colecoesDaLista, ATUALIZAR_A_CADA } from '../lib/freesound'
import { prepararSom } from '../lib/sons'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'

// Uma página para cada coleção da lista em lib/colecoes.js.
// Os endereços antigos (ex.: /sonsdacasa) continuam iguais.
export async function getStaticPaths() {
  // 28/11: as páginas das coleções não são mais montadas na publicação (eram 24 páginas pedindo
  // sons ao Freesound ao mesmo tempo, e a montagem esbarrava no limite de pedidos). Cada uma é
  // montada na primeira visita e depois fica guardada como as outras (revalidate).
  return { paths: [], fallback: 'blocking' }
}

export async function getStaticProps({ params, locale }) {
  const en = locale === 'en'
  const colecao = colecaoPorSlug(params.colecao)
  if (!colecao) return { notFound: true }
  let pacote, sons, visiveis
  try {
    const pacotes = await buscarPacotes()
    pacote = pacotes[colecao.pacote] || {}
    // Só pede a lista de sons se o pacote já tiver sons publicados.
    sons = pacote.num_sounds > 0 ? await buscarSonsDoPacote(colecao.pacote) : []
    visiveis = await buscarColecoesVisiveis()
  } catch (e) {
    // Freesound fora do ar ou no limite: a página abre com um aviso e a grade das outras coleções
    // (tirada da lista do site) e tenta de novo em 1 minuto. Antes, aparecia uma página de erro.
    console.error('coleção', colecao.slug, e.message)
    return {
      props: { colecao, infopack: { name: en ? colecao.nomeEn : colecao.nome, description: '', num_sounds: 0 }, sons: [], colecoes: colecoesDaLista(), falhou: true },
      revalidate: 60,
    }
  }
  return {
    props: {
      colecao,
      infopack: {
        name: en ? colecao.nomeEn : colecao.nome, // o nome é o do site (lib/colecoes.js), mesmo que o pacote no Freesound tenha outro (28/11)
        description: (en ? DESCRICAO_EN[colecao.slug] : pacote.description) || '',
        num_sounds: sons.length,
      },
      sons: sons.map((s) => prepararSom(s, en)),
      colecoes: visiveis,
    },
    revalidate: ATUALIZAR_A_CADA,
  }
}

export default function Colecao({ colecao, sons, infopack, colecoes, falhou }) {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={infopack.name} caminho={`/${colecao.slug}`}
        descricao={`${infopack.name}: ${sons.length > 0 ? `${sons.length} ` : ''}${t('sons do Banco Sonoro Amazônico', 'sounds from the Banco Sonoro Amazônico')}${infopack.description ? `. ${infopack.description}` : t(', gravados na Amazônia, para escutar e baixar.', ', recorded in the Amazon, to listen to and download.')}`.slice(0, 200)} />
      <div className='container'>
        <div className='pilha g-6'>
          <Cabecalho titulo={infopack.name} subtitulo={infopack.description || null} pb='2' />
          {sons.length > 0 ? (
            <p className='t-xs'>{t(<>Esta coleção possui atualmente <i>{infopack.num_sounds}</i> elementos sonoros. Para escutar, clique no nome de um som e depois no botão <i>play</i>, no canto inferior da faixa sonora. Para baixar, use o botão <i>Download</i>: na primeira vez, você autoriza o acesso com a sua conta gratuita do <i>freesound.org</i>.</>,
              <>This collection currently has <i>{infopack.num_sounds}</i> sounds. To listen, click on the name of a sound and then on the <i>play</i> button, in the lower corner of the track. To download, use the <i>Download</i> button: the first time, you authorize access with your free <i>freesound.org</i> account.</>)}</p>
          ) : (
            <p className='t-sm'>{falhou ? t('Não foi possível carregar os sons desta coleção agora. Tente de novo em alguns minutos.', 'The sounds in this collection could not be loaded right now. Please try again in a few minutes.') : t('Os sons desta coleção estão em preparação e serão publicados em breve.', 'The sounds in this collection are being prepared and will be published soon.')}</p>
          )}
          <div className='pb-5'>
            <ListaDeSons sons={sons} />
          </div>
          <h2 className='titulo pb-5'>
            {t('Outras Coleções:', 'Other collections:')}
          </h2>
          <div className='grade-larga'><GradeColecoes colecoes={colecoes} atual={colecao.slug} solta aleatoria /></div>
        </div>
      </div>
    </>
  )
}
