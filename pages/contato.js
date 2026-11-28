import Seo from '../components/Seo'
import React from 'react'
import ReactDOM from 'react-dom/client'
import Form from '../components/Form'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

export default function Contato() {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={t("Contato", "Contact")} descricao={t("Fale com o Banco Sonoro Amazônico: ideias, parcerias, usos comerciais dos sons e outras questões.", 'Get in touch with the Banco Sonoro Amazônico: ideas, partnerships, commercial uses of the sounds and other matters.')} caminho="/contato" />
      <div className='container'>
      <Cabecalho titulo={t("Contato", "Contact")} subtitulo={t("Ideias, questões e assuntos diversos: escreva pelo formulário abaixo.", 'Ideas, questions and other matters: write through the form below.')} />
      <div className='pilha g-5 pb-10'>
        <Form />
        <p className='centro pt-5 t-sm'>{t(<>Ou escreva para <b>joseviana.contato@gmail.com</b>. Responderei o mais breve possível.</>,
            <>Or write to <b>joseviana.contato@gmail.com</b>. I will reply as soon as possible.</>)}</p>
        <p className='centro pt-5 pb-5 t-sm'>{t(<>Até logo!</>,
            <>See you soon!</>)}</p>
        </div>
</div>
    </>
  )
}

