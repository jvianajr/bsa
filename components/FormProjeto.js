import { useState } from 'react'
import { useIdioma } from '../lib/idioma'
import emailjs from '@emailjs/browser'

// Formulário para enviar um projeto que usou sons do BSA.
// Usa o mesmo serviço de e-mail (EmailJS) do formulário de Contato. O endereço que recebe é definido
// no painel do EmailJS (conta nova de 28/11, ligada a joseviana.contato@gmail.com). O assunto vem do site,
// no campo subject; o modelo usa {{subject}}, {{name}}, {{email}} e {{message}}.
const SERVICO = 'service_bsa'
const MODELO = 'template_rmtbumd'
const CHAVE_PUBLICA = 'K93ldtJ3pws0tqujJ'

export default function FormProjeto() {
  const { t } = useIdioma()
  const [estado, setEstado] = useState('livre') // livre | enviando | ok | erro

  async function enviar(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    if (d.bsa_verificacao) return setEstado('ok') // campo anti-robô
    setEstado('enviando')
    // links aceitos sem "https://" (ex.: joseviana.com); o endereço completo vai na mensagem (28/11)
    const comoLink = (v) => { const s = String(v || '').trim(); return !s ? '' : /^[a-z]+:\/\//i.test(s) ? s : `https://${s}` }
    d.link = comoLink(d.link); d.imagens = comoLink(d.imagens)
    const mensagem = [
      '[PROJETO COM SONS DO BSA]',
      '',
      `Projeto: ${d.titulo}`,
      `Link: ${d.link || '-'}`,
      `Imagens: ${d.imagens || '-'}`,
      `Sons ou coleções usados: ${d.sons || '-'}`,
      '',
      'Sobre o projeto:',
      d.descricao || '-',
      '',
      `Autoriza a exibição no site do BSA: ${d.autoriza ? 'sim' : 'não'}`,
    ].join('\n')
    try {
      await emailjs.send(SERVICO, MODELO, {
        name: d.nome, from_name: d.nome, email: d.email, message: mensagem,
        subject: `Ecos - Banco Sonoro Amazônico: ${d.titulo || 'projeto sem título'}`,
      }, CHAVE_PUBLICA)
      setEstado('ok')
    } catch (err) {
      console.error('Ecos: erro ao enviar projeto', err)
      setEstado('erro')
    }
  }

  if (estado === 'ok') {
    return (
      <div className='aviso aviso-ok' role='status'>
        {t('Recebemos o seu projeto, muito obrigado! Vamos conhecer com carinho e avisamos por e-mail quando ele estiver no site.', 'We have received your project, thank you very much! We will look at it with care and let you know by e-mail when it is on the site.')}
      </div>
    )
  }

  return (
    <div className='caixa'>
      <h2 className='titulo titulo-md pb-2'>{t('Envie o seu projeto', 'Send your project')}</h2>
      <p className='t-sm pb-5'>
        {t('Usou sons do Banco Sonoro Amazônico em uma música, filme, peça, instalação, podcast, pesquisa ou qualquer outra criação? Conte pra gente: os projetos enviados podem aparecer aqui, como ecos do BSA.', 'Have you used sounds from the Banco Sonoro Amazônico in a song, film, play, installation, podcast, research or any other creation? Tell us about it: the projects sent may appear here, as echoes of the BSA.')}
      </p>
      <form onSubmit={enviar} className='pilha g-3'>
        <input className='campo' name='nome' placeholder={t('Seu nome ou do coletivo', 'Your name or your collective’s name')} required maxLength={120} />
        <input className='campo' name='email' type='email' placeholder={t('Seu e-mail', 'Your e-mail')} required maxLength={200} />
        <input className='campo' name='titulo' placeholder={t('Nome do projeto', 'Project name')} required maxLength={160} />
        <input className='campo' name='link' type='text' inputMode='url' autoCapitalize='off' spellCheck={false} placeholder={t('Link para ver ou ouvir o projeto (opcional)', 'Link to see or hear the project (optional)')} maxLength={400} />
        <input className='campo' name='sons' placeholder={t('Quais sons ou coleções você usou? (opcional)', 'Which sounds or collections did you use? (optional)')} maxLength={400} />
        <textarea className='campo' name='descricao' placeholder={t('Conte-nos sobre o projeto (opcional, até umas 5 linhas)', 'Tell us about the project (optional, up to about 5 lines)')} rows={5} maxLength={600} />
        <input className='campo' name='imagens' type='text' inputMode='url' autoCapitalize='off' spellCheck={false} placeholder={t('Link para uma imagem do projeto: capa, foto ou cartaz (opcional: Google Drive, Instagram, Dropbox...)', 'Link to an image of the project: cover, photo or poster (optional: Google Drive, Instagram, Dropbox...)')} maxLength={400} />
        <div aria-hidden='true' className='armadilha'>
          <input name='bsa_verificacao' tabIndex={-1} autoComplete='new-password' defaultValue='' />
        </div>
        <label className='caixa-marcar'>
          <input type='checkbox' name='autoriza' value='sim' defaultChecked />
          <span className='t-sm'>{t('Autorizo a exibição deste projeto no site do Banco Sonoro Amazônico.', 'I authorize this project to be shown on the Banco Sonoro Amazônico website.')}</span>
        </label>
        {estado === 'erro' && (
          <div className='aviso aviso-erro' role='alert'>
            {t('Não foi possível enviar agora. Tente de novo ou escreva para joseviana.contato@gmail.com.', 'It could not be sent right now. Try again or write to joseviana.contato@gmail.com.')}
          </div>
        )}
        <div>
          <button type='submit' className='botao botao-largo' disabled={estado === 'enviando'}>
            {estado === 'enviando' ? t('Enviando…', 'Sending…') : t('Enviar projeto', 'Send project')}
          </button>
        </div>
      </form>
    </div>
  )
}
