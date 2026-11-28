import Seo from '../../components/Seo'
import NextLink from 'next/link'
import ListaDeSons from '../../components/ListaDeSons'
import { buscarSonsPorTag, ATUALIZAR_TAGS } from '../../lib/freesound'
import { prepararSom, rotuloDaTag } from '../../lib/sons'
import { useIdioma } from '../../lib/idioma'
import Cabecalho from '../../components/Cabecalho'

// Página de uma palavra-chave (tag): todos os sons do BSA que têm essa tag.
// As páginas são geradas na primeira visita e atualizadas a cada hora.
export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' }
}

export async function getStaticProps({ params, locale }) {
  const en = locale === 'en'
  const tag = String(params.tag || '').toLowerCase()
  if (!/^[a-z0-9-]{1,60}$/.test(tag)) return { notFound: true, revalidate: ATUALIZAR_TAGS }
  const sons = await buscarSonsPorTag(tag)
  if (!sons.length) return { notFound: true, revalidate: ATUALIZAR_TAGS }
  return {
    props: { tag, rotulo: rotuloDaTag(tag, en), sons: sons.map((s) => prepararSom(s, en)) },
    revalidate: ATUALIZAR_TAGS,
  }
}

export default function PaginaDaTag({ tag, rotulo, sons }) {
  const { t } = useIdioma()
  const n = sons.length
  return (
    <>
      <Seo titulo={rotulo} caminho={`/tag/${encodeURIComponent(tag)}`}
        descricao={t(`${sons.length} ${sons.length === 1 ? 'som' : 'sons'} do Banco Sonoro Amazônico com a palavra-chave "${rotulo}".`, `${sons.length} ${sons.length === 1 ? 'sound' : 'sounds'} from the Banco Sonoro Amazônico with the keyword "${rotulo}".`)} />
      <div className='container'>
        <div className='pilha g-6'>
          <Cabecalho titulo={rotulo} subtitulo={t(`${n === 1 ? 'Um elemento sonoro tem' : `${n} elementos sonoros têm`} esta palavra-chave.`, `${n === 1 ? 'One sound has' : `${n} sounds have`} this keyword.`)} pb='2' />
          <p className='t-xs'>
{t(<>            Dos mais baixados aos menos baixados. Clique em outra palavra-chave, embaixo de cada som, para seguir navegando, ou volte à <NextLink href='/nuvem' className='seminegrito link'>Nuvem</NextLink>.
          </>,
            <>From the most to the least downloaded. Click on another keyword, below each sound, to keep navigating, or go back to the <NextLink href='/nuvem' className='seminegrito link'>Cloud</NextLink>.</>)}</p>
          <div className='pb-10'>
            <ListaDeSons sons={sons} mostrarColecao />
          </div>
        </div>
      </div>
    </>
  )
}
