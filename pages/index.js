import { useEffect, useState } from 'react'
import Seo from '../components/Seo'
import Link from 'next/link'
import Image from 'next/image'
import FaixaObra from '../components/FaixaObra'
import Logos from '../components/Logos'
import Newsletter from '../components/Newsletter'
import SomDeExemplo from '../components/SomDeExemplo'

import { buscarColecoesVisiveis, buscarSonsEDownloads, colecoesDaLista, EM_BUILD, ATUALIZAR_A_CADA } from '../lib/freesound'
import { buscarTotalVisitas, VISITAS_DESDE, VISITAS_DESDE_EN } from '../lib/visitas'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'
import Janela from '../components/Janela'

export async function getStaticProps() {
  let colecoes, semFreesound = false
  try {
    colecoes = await buscarColecoesVisiveis()
  } catch (e) {
    // com o site no ar, o erro mantém a última versão boa; na montagem, a página sai sem os números
    if (!EM_BUILD && process.env.NODE_ENV === 'production') throw e // no localhost, abre mesmo sem o Freesound
    colecoes = colecoesDaLista(); semFreesound = true
  }
  // Se a contagem de downloads ou de visitas falhar, a página abre sem essas informações.
  const sons = await buscarSonsEDownloads().catch(() => ({ total: null, ids: [] }))
  const visitas = await buscarTotalVisitas().catch(() => null)
  return {
    props: {
      downloads: sons.total,
      idsDosSons: sons.ids,
      visitas,
      quant: semFreesound ? null : colecoes.reduce((total, c) => total + c.numSons, 0),
      numColecoes: colecoes.length,
    },
    revalidate: semFreesound ? 60 : visitas === null ? 600 : ATUALIZAR_A_CADA // os números vêm do acervo, renovado uma vez por dia
  }
}

// Dados estruturados para os buscadores: o site e o acervo (schema.org)
const DADOS_ESTRUTURADOS = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.bancosonoroamazonico.com.br/#site",
      "name": "Banco Sonoro Amazônico",
      "url": "https://www.bancosonoroamazonico.com.br/",
      "inLanguage": "pt-BR"
    },
    {
      "@type": "Collection",
      "@id": "https://www.bancosonoroamazonico.com.br/#acervo",
      "name": "Banco Sonoro Amazônico",
      "url": "https://www.bancosonoroamazonico.com.br/",
      "description": "Acervo de sons gravados na Amazônia, para escutar, baixar e recriar.",
      "inLanguage": "pt-BR",
      "creator": {
        "@type": "Person",
        "name": "José Viana"
      },
      "license": "https://creativecommons.org/licenses/by-nc/4.0/",
      "sameAs": [
        "https://freesound.org/people/jose.viana/",
        "https://instagram.com/bancosonoroamazonico"
      ]
    }
  ]
}

export default function Home({ quant, numColecoes, downloads, visitas: visitasDaPagina, idsDosSons }) {
  // o número de visitas vem com a página e é conferido de novo no navegador (01/12: a consulta falhou ao gerar a página e a frase sumiu)
  const [visitas, setVisitas] = useState(visitasDaPagina)
  useEffect(() => { buscarTotalVisitas(1).then((n) => n && setVisitas(n)).catch(() => {}) }, [])
  const { en, t, numero } = useIdioma()
  const licenca = `https://creativecommons.org/licenses/by-nc/4.0/deed.${en ? 'en' : 'pt_BR'}`
  return (
    <>
      <Seo descricao={t("Acervo de sons gravados na Amazônia, entre rios, ilhas, cidades, estradas, florestas e garimpos, para escutar, baixar e recriar sob licença Creative Commons CC BY-NC 4.0.", "A collection of sounds recorded in the Amazon, among rivers, islands, cities, roads, forests and garimpos, to listen to, download and recreate under the Creative Commons CC BY-NC 4.0 license.")} caminho="/">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_ESTRUTURADOS) }} />
        </Seo>
      <div className='container'>
        <div className='pilha g-4 pb-5'>
          <Cabecalho titulo={t("Uma coleção de sons", "A collection of sounds")} subtitulo={t(<>para escutar (<i>com fones de ouvido</i>).</>, <>to listen to (<i>with headphones</i>).</>)} pb="12" />
          {/* faixa com um espectrograma, sorteado a cada visita entre os de lib/obras.js (29/11) */}
          <FaixaObra />
          <p className='pt-10'>{t(<>O <b>Banco Sonoro Amazônico</b> é um projeto de construção e partilha de sons, registrados a partir de experiências de deslocamento, de convívio e de escuta das múltiplas realidades da Amazônia.</>,
              <>The <b>Banco Sonoro Amazônico</b> (Amazonian Sound Bank) is a project for building and sharing sounds, recorded from experiences of displacement, of living together and of listening to the multiple realities of the Amazon.</>)}</p>
          <p>{t(<>Os sons são disponibilizados gratuitamente para usos não comerciais pela plataforma <i>freesound.org</i>, sob licença <i>Creative Commons</i> CC BY-NC 4.0.</>,
              <>The sounds are freely available for non-commercial use through the <i>freesound.org</i> platform, under the <i>Creative Commons</i> CC BY-NC 4.0 license.</>)}</p>
          <p>{t(<>Atualmente o BSA está na versão 2.0 (com a <Link href="/etapa-carajas"><b>etapa Carajás</b></Link>) e conta com {quant ? <b>{quant} elementos sonoros</b> : 'elementos sonoros'}, organizados em <i>{numColecoes} coleções</i>.</>,
              <>The BSA is currently in version 2.0 (with the <Link href="/etapa-carajas"><b>Carajás stage</b></Link>) and holds {quant ? <b>{quant} sounds</b> : 'sounds'}, organized into <i>{numColecoes} collections</i>.</>)}</p>
        </div>
        <div className='acordeao pt-10 pb-10'>
          <Janela grupo='inicio' titulo={t("Quais as intenções do projeto?", "What are the project's intentions?")}>
            <p>{t(<>O BSA foi inicialmente pensado como fonte de recursos sonoros para outras criações — montagens, remixagens e experimentações em diversas linguagens. Para além disso, vem se constituindo, pouco a pouco, como um dispositivo de escuta e de memória, contribuindo para conceber, de forma fragmentária e não editada, possíveis ideias sobre a Amazônia.</>,
              <>The BSA was first conceived as a source of sound resources for other creations — montages, remixes and experiments in different languages. Beyond that, it has been taking shape, little by little, as a device for listening and for memory, helping to conceive, in a fragmentary and unedited way, possible ideas of the Amazon.</>)}</p>
          </Janela>
          <Janela grupo='inicio' titulo={t("Como navegar no site?", "How do I navigate the site?")}>
            <p>{t(<>O site foi projetado para funcionar no computador e no celular, sendo uma obra acessível em qualquer lugar e tempo. Sugerimos o uso de fones de ouvido.</>,
              <>The site was designed for both computers and phones, as a work accessible anywhere and at any time. We suggest using headphones.</>)}</p>
            <p>{t(<>Para navegar, basta acessar as <Link href="/colecoes"><b>coleções</b></Link> no menu acima. Clique no nome de um som para abrir o player e, depois, no botão ►, no canto inferior esquerdo.</>,
              <>To navigate, go to the <Link href="/colecoes"><b>collections</b></Link> in the menu above. Click on the name of a sound to open the player and then on the ► button, in the lower left corner.</>)}</p>
            <SomDeExemplo ids={idsDosSons} />
          </Janela>
          <Janela grupo='inicio' titulo={t("Como baixar os sons?", "How do I download the sounds?")}>
            <p>{t(<>Você pode baixar e utilizar os sons em sua própria criação desde que respeite a licença de uso e o faça com responsabilidade.</>,
              <>You can download and use the sounds in your own creation as long as you respect the license and do so responsibly.</>)}</p>
            <p>{t(<>Os sons ficam hospedados na plataforma <i>freesound.org</i>, e para baixá-los é necessário ter uma conta gratuita lá. É simples e rápido: basta preencher o <a href="https://freesound.org/home/register/" target="_blank" rel="noreferrer"><b>formulário de cadastro</b></a> e confirmar pelo e-mail.</>,
              <>The sounds are hosted on the <i>freesound.org</i> platform, and to download them you need a free account there. It is quick and simple: just fill in the <a href="https://freesound.org/home/register/" target="_blank" rel="noreferrer"><b>registration form</b></a> and confirm by e-mail.</>)}</p>
            <p>{t(<>Com a conta criada, clique no botão <b>Download</b> abaixo do player. Na primeira vez, o Freesound pede que você autorize o Banco Sonoro Amazônico a baixar os sons com a sua conta; depois disso, os downloads acontecem direto aqui no site, sem precisar sair dele.</>,
              <>Once you have an account, click the <b>Download</b> button below the player. The first time, Freesound asks you to authorize the Banco Sonoro Amazônico to download sounds with your account; after that, downloads happen right here on the site, without leaving it.</>)}</p>
          </Janela>
          <Janela grupo='inicio' titulo={t("Como funciona o licenciamento para uso em meu projeto?", "How does licensing work for use in my project?")}>
            <p>{t(<>Os sons têm o amparo legal da licença <a href={licenca} target="_blank" rel="noreferrer"><b>Creative Commons CC BY-NC 4.0</b></a>, que permite copiar, remixar e transformar os sons desde que a autoria seja citada e <b>sem fins comerciais</b>. A licença também aparece junto de cada som, ao lado do botão de <i>download</i>.</>,
              <>The sounds are covered by the <a href={licenca} target="_blank" rel="noreferrer"><b>Creative Commons CC BY-NC 4.0</b></a> license, which allows you to copy, remix and transform them as long as authorship is credited and the use is <b>non-commercial</b>. The license also appears with each sound, next to the <i>download</i> button.</>)}</p>
            <p>{t(<>Ao usar os sons no seu projeto, cite nos créditos:</>,
              <>When using the sounds in your project, include in the credits:</>)}</p>
            <div className='citacao'>
              <i>{t('Banco Sonoro Amazônico / José Viana, licença CC BY-NC 4.0, agradecimentos (quando o som tiver)', 'Banco Sonoro Amazônico / José Viana, CC BY-NC 4.0 license, thanks (when the sound has them)')}</i>
            </div>
            <p>{t(<>Alguns sons trazem agradecimentos a pessoas e comunidades que tornaram a gravação possível. Eles aparecem junto do som, abaixo do player; nesses casos, inclua-os também nos créditos.</>,
              <>Some sounds carry thanks to people and communities who made the recording possible. They appear with the sound, below the player; in those cases, include them in the credits as well.</>)}</p>
            <p>{t(<>Para uso comercial, entre em contato pela aba <Link href="/contato"><b>contato</b></Link>.</>,
              <>For commercial use, please get in touch through the <Link href="/contato"><b>contact</b></Link> page.</>)}</p>
            <p>{t(<>Ficaremos contentes em conhecer o seu projeto: se possível, envie pela aba <Link href="/ecos"><b>ecos</b></Link>.</>,
              <>We would be happy to get to know your project: if possible, send it through the <Link href="/ecos"><b>echoes</b></Link> page.</>)}</p>
          </Janela>
          <Janela grupo='inicio' titulo={t("Como se dá a realização deste projeto?", "How is this project carried out?")}>
            <p>{t(<>O projeto é concebido e realizado por <Link href="/jose-viana"><b>José Viana</b></Link>, com diversos apoios, parcerias e financiamentos públicos. Na <Link href="/ficha-tecnica"><b>ficha técnica</b></Link> estão os nomes das pessoas, comunidades e instituições que tornaram possível a realização de cada etapa.</>,
              <>The project is conceived and carried out by <Link href="/jose-viana"><b>José Viana</b></Link>, with a range of support, partnerships and public funding. The <Link href="/ficha-tecnica"><b>credits</b></Link> list the people, communities and institutions that made each stage possible.</>)}</p>
            <p>{t(<>A primeira etapa (2022), <i>Imersão, criação e partilha</i>, foi realizada com o <b>Prêmio Preamar de Cultura e Arte 2022</b> (Edital nº 001/2022), da Secretaria de Cultura do Governo do Estado do Pará.</>,
              <>The first stage (2022), <i>Imersão, criação e partilha</i> (Immersion, creation and sharing), was carried out with the <b>Prêmio Preamar de Cultura e Arte 2022</b> (Preamar Culture and Art Award, call no. 001/2022), from the Pará State Department of Culture.</>)}</p>
            <div className='pb-4'>
              <Image src="/images/preamar-secult.png" width="300" height="100" alt="Preamar Cultura e Arte 2022" />
            </div>
            <p>{t(<>A segunda etapa (2026), <i>Etapa Carajás</i>, foi realizada com o <b>Edital nº 002/2025 - Cultura Digital</b>, da Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025, Governo Federal e Governo do Estado do Pará.</>,
              <>The second stage (2026), <i>Etapa Carajás</i> (Carajás stage), was carried out with the <b>Edital nº 002/2025 - Cultura Digital</b> (Digital Culture call), of the Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025 (Aldir Blanc National Policy for the Promotion of Culture), Federal Government of Brazil and Government of the State of Pará.</>)}</p>
            <div className='pb-4'><Logos alinhamento="left" legenda={false} /></div>
          </Janela>
          <Janela grupo='inicio' titulo={t("Utilizei alguns sons. Posso contribuir financeiramente?", "I used some sounds. Can I contribute financially?")}>
            <p>{t(<>Sim. Você pode fazer contribuições livres pela chave PIX <b>bancosonoroamazonico@gmail.com</b> ou pelo QR Code abaixo:</>,
              <>Yes. You can make a contribution of any amount through the PIX key (Brazilian instant payment) <b>bancosonoroamazonico@gmail.com</b> or the QR code below:</>)}</p>
            <div className='pt-5 pb-5 centro'>
              <Image src="/images/pix_bsa.jpg" width="170" height="170" alt={t("QR Code do PIX do Banco Sonoro Amazônico", "PIX QR code of the Banco Sonoro Amazônico")} style={{ margin: '0 auto' }} />
              <p className='t-sm' style={{ padding: '1.25rem' }}>{t(<>Ou copie e cole as informações do PIX:</>,
              <>Or copy and paste the PIX information:</>)}</p>
              <div className='seminegrito t-xs quebra-palavras' style={{ width: 300, margin: '0 auto' }}>
                00020101021126520014br.gov.bcb.pix0130bancosonoroamazonico@gmail.com5204000053039865802BR5918JOSE DE A V JUNIOR6005BELEM62070503***63044544
              </div>
            </div>
          </Janela>
        </div>
        <Newsletter />
        <div className='pilha g-4 pb-5 pt-10'>
          {(visitas > 0 || downloads > 0) && (
            <p className='centro t-sm'>
              {visitas > 0 && <>{t(<>Este site está online desde 2022 e recebeu <b>{visitas.toLocaleString('pt-BR')} visitas</b> desde {VISITAS_DESDE}. </>, <>This site has been online since 2022 and has received <b>{numero(visitas)} visits</b> since {VISITAS_DESDE_EN}. </>)}</>}
              {downloads > 0 && <>{t(<>Ao todo, <b>{downloads.toLocaleString('pt-BR')} downloads</b> foram feitos de elementos do Banco Sonoro Amazônico.</>, <>In all, sounds from the Banco Sonoro Amazônico have been downloaded <b>{numero(downloads)} times</b>.</>)}</>}
              {' '}{t('Os números se atualizam diariamente.', 'These figures are updated daily.')}
            </p>
          )}
          <p className='centro pt-7'>{t(<>Agradecemos a visita!</>,
              <>Thank you for visiting!</>)}</p>
        </div>
      </div>
    </>
  )
}

