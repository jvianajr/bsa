import Seo from '../components/Seo'
import Link from 'next/link'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'

// Declaração de acessibilidade. Não aparece no menu: chega-se aqui pelo "Saiba mais." do rodapé.
export default function Acessibilidade() {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={t("Acessibilidade", 'Accessibility')} descricao={t("Estratégias de acessibilidade do site do Banco Sonoro Amazônico para leitores de tela e navegação por teclado.", 'Accessibility features of the Banco Sonoro Amazônico website for screen readers and keyboard navigation.')} caminho="/acessibilidade" />
      <div className='container'>
        <Cabecalho titulo={t("acessibilidade", 'accessibility')} frase={t("(ou como este site procura ser escutado por todas as pessoas)", '(or how this site seeks to be listened to by everyone)')}
          uso={t("leia o que o site oferece e conte para nós se encontrar alguma barreira.", 'read about what the site offers and let us know if you find any barrier.')} />
        <div className='pilha g-4 pb-10'>
          <p>{t(<>Este site conta com estratégias de acessibilidade para leitores de tela e navegação por teclado:</>,
            <>This site offers accessibility features for screen readers and keyboard navigation:</>)}</p>
          <ul className='lista-simples'>
            <li>{t(<>idioma declarado em português do Brasil, com as partes em inglês marcadas, para leitores de tela usarem a pronúncia certa;</>,
            <>language declared on each page, with parts in other languages marked, so that screen readers use the right pronunciation;</>)}</li>
            <li>{t(<>atalho para pular o menu: ao apertar a tecla Tab no começo da página, aparece o botão “Pular para o conteúdo”;</>,
            <>a shortcut to skip the menu: pressing the Tab key at the top of the page shows the “Skip to content” button;</>)}</li>
            <li>{t(<>foco visível: ao navegar pelo teclado, o item selecionado fica contornado;</>,
            <>visible focus: when navigating by keyboard, the selected item is outlined;</>)}</li>
            <li>{t(<>contraste adequado nos textos, inclusive nos menores;</>,
            <>adequate contrast in the texts, including the smallest ones;</>)}</li>
            <li>{t(<>descrição em texto de cada som, junto do player;</>,
            <>a text description of each sound, next to the player;</>)}</li>
            <li>{t(<>a <Link href='/nuvem'><b>nuvem</b></Link> de palavras também pode ser vista como lista: em ordem alfabética, pelas mais frequentes ou em ordem aleatória;</>,
            <>the word <Link href='/nuvem'><b>cloud</b></Link> can also be seen as a list: in alphabetical order, by most frequent or in random order;</>)}</li>
            <li>{t(<>os sons do <Link href='/mapa'><b>mapa</b></Link> também aparecem em lista, agrupados por lugar, logo abaixo dele;</>,
            <>the sounds on the <Link href='/mapa'><b>map</b></Link> also appear as a list, grouped by place, right below it;</>)}</li>
            <li>{t(<>animações reduzidas para quem configura o computador ou o celular para ter menos movimento.</>,
            <>reduced animations for those who set their computer or phone to have less motion.</>)}</li>
          </ul>
          <p>{t(<>Em preparação: vídeo de apresentação do projeto em Libras e legendas nos vídeos da <Link href='/mediacao'><b>mediação</b></Link>.</>,
            <>In preparation: a video presenting the project in Libras (Brazilian Sign Language) and subtitles for the <Link href='/mediacao'><b>mediation</b></Link> videos.</>)}</p>
          <p>{t(<>Encontrou alguma barreira para navegar ou escutar? Escreva pelo <Link href='/contato'><b>contato</b></Link>. Sua mensagem ajuda a melhorar o site.</>,
            <>Did you find any barrier to navigating or listening? Write through the <Link href='/contato'><b>contact</b></Link> page. Your message helps improve the site.</>)}</p>
        </div>
      </div>
    </>
  )
}
