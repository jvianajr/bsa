import Seo from '../components/Seo'
import Link from 'next/link'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'

// Página para onde a pessoa vai depois de confirmar a inscrição no e-mail do Brevo.
export default function InscricaoConfirmada() {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={t("Inscrição confirmada", 'Subscription confirmed')} caminho="/inscricao-confirmada" naoIndexar />
      <div className='container'>
        <Cabecalho titulo={t("Inscrição confirmada!", 'Subscription confirmed!')} subtitulo={t("Obrigado por acompanhar o Banco Sonoro Amazônico. Você vai receber as novidades por e-mail.", 'Thank you for following the Banco Sonoro Amazônico. You will receive news by e-mail.')} />
        <div className='pilha g-5 pb-10'>
          <p>
            {t(<>Enquanto isso, conheça o que já está disponível nas <Link href='/colecoes'><b>coleções</b></Link>, ou por meio do <Link href='/mapa'><b>mapa</b></Link> ou da <Link href='/nuvem'><b>nuvem</b></Link>.
          </>,
            <>Meanwhile, explore what is already available in the <Link href='/colecoes'><b>collections</b></Link>, or through the <Link href='/mapa'><b>map</b></Link> or the <Link href='/nuvem'><b>cloud</b></Link>.</>)}</p>
        </div>
      </div>
    </>
  )
}
