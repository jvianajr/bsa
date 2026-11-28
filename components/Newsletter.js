import { useState } from 'react'
import { useIdioma } from '../lib/idioma'

// Caixa de inscrição na newsletter (página inicial).
export default function Newsletter() {
  const { en, t } = useIdioma()
  const FALHA = t('Não foi possível concluir a inscrição agora. Tente mais tarde.', 'The subscription could not be completed right now. Please try again later.')
  const [estado, setEstado] = useState('livre') // livre | enviando | ok | erro
  const [mensagem, setMensagem] = useState('')

  async function enviar(e) {
    e.preventDefault()
    const dados = Object.fromEntries(new FormData(e.currentTarget))
    setEstado('enviando')
    try {
      const r = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(dados),
      })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.ok) {
        setEstado('ok')
      } else {
        setEstado('erro')
        setMensagem((!en && j.mensagem) || FALHA)
      }
    } catch {
      setEstado('erro')
      setMensagem(FALHA)
    }
  }

  return (
    <div className='caixa'>
      <h2 className='titulo titulo-md pb-2'>{t('Receba as novidades do BSA', 'Get news from the BSA')}</h2>
      <p className='t-sm pb-4'>
        {t('Inscreva-se gratuitamente para saber de cada nova coleção, lançamento e atividade do Banco Sonoro Amazônico.', 'Subscribe for free to hear about each new collection, release and activity of the Banco Sonoro Amazônico (messages in Portuguese).')}
      </p>
      {estado === 'ok' ? (
        <div className='aviso aviso-ok' role='status'>
          {t('Quase lá! Enviamos um e-mail para você confirmar a inscrição. Se não encontrar, confira a caixa de spam.', 'Almost there! We sent you an e-mail to confirm your subscription. If you cannot find it, check your spam folder.')}
        </div>
      ) : (
        <form onSubmit={enviar}>
          <div className='campos-em-linha'>
            <input className='campo' name='nome' placeholder={t('Seu nome (opcional)', 'Your name (optional)')} maxLength={100} />
            <input className='campo' name='email' type='email' placeholder={t('Seu e-mail', 'Your e-mail')} required maxLength={200} />
            {/* campo escondido contra robôs */}
            <div aria-hidden='true' className='armadilha'>
              <input name='bsa_verificacao' tabIndex={-1} autoComplete='new-password' defaultValue='' />
            </div>
            <button type='submit' className='botao botao-largo' disabled={estado === 'enviando'}>
              {estado === 'enviando' ? t('Enviando…', 'Sending…') : t('Inscrever', 'Subscribe')}
            </button>
          </div>
          {estado === 'erro' && (
            <div className='aviso aviso-erro mt-3' role='alert'>{mensagem}</div>
          )}
          <p className='t-xs cor-600 pt-3'>
            {t('Usamos seu e-mail só para enviar as novidades do BSA. Você pode cancelar quando quiser pelo link no fim de cada mensagem.', 'We use your e-mail only to send news from the BSA. You can unsubscribe at any time through the link at the end of each message.')}
          </p>
        </form>
      )}
    </div>
  )
}
