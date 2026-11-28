import { useState } from 'react'
import { useIdioma } from '../lib/idioma'
import emailjs from '@emailjs/browser'

// Formulário da página Contato. Envia pelo EmailJS (conta nova de 28/11, ligada a joseviana.contato@gmail.com),
// com o mesmo modelo do formulário de Ecos; o assunto vem do site, no campo subject.
export default function Form() {
  const { t } = useIdioma()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function sendEmail(e) {
    e.preventDefault()
    if (name === '' || email === '' || message === '') {
      alert(t('Favor preencher todos os campos do formulário.', 'Please fill in all the fields of the form.'))
      return
    }
    const templateParams = { name, from_name: name, message, email, subject: `Contato - Banco Sonoro Amazônico: ${name}` }
    emailjs.send('service_bsa', 'template_rmtbumd', templateParams, 'K93ldtJ3pws0tqujJ').then(
      (response) => {
        console.log('Email enviado', response.status, response.text)
        alert(t('Mensagem enviada com sucesso! Responderemos assim que possível.', 'Message sent! We will reply as soon as possible.'))
        setName('')
        setEmail('')
        setMessage('')
      },
      (err) => console.log('Erro: ', err)
    )
  }

  return (
    <div className='container' style={{ maxWidth: '60ch' }}>
      <form onSubmit={sendEmail} className='pilha g-3'>
        <input className='campo campo-transparente' placeholder={t('Nome', 'Name')} onChange={(e) => setName(e.target.value)} value={name} />
        <input className='campo campo-transparente' placeholder='E-mail' onChange={(e) => setEmail(e.target.value)} value={email} />
        <textarea className='campo campo-transparente' placeholder={t('Mensagem', 'Message')} onChange={(e) => setMessage(e.target.value)} value={message} />
        <button type='submit' className='botao botao-sm' style={{ height: '2.5rem' }}>{t('Enviar', 'Send')}</button>
      </form>
    </div>
  )
}
