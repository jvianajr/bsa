import { INGLES_LIGADO } from '../lib/ingles'
import { Html, Head, Main, NextScript } from 'next/document'

// Documento base de todas as páginas: o idioma (pt-BR ou en) é declarado pelo Next, conforme
// o endereço, para leitores de tela lerem com a pronúncia certa. Partes em outro idioma são marcadas com lang onde aparecem.
export default function Document() {
  return (
    <Html lang={INGLES_LIGADO ? undefined : 'pt-BR'}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
