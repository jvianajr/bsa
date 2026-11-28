import { useEffect, useState } from 'react'
import { useIdioma } from '../lib/idioma'

// Botão de download de um som.
// Com o login do Freesound feito neste site, baixa o arquivo original direto daqui.
// Sem login, leva à autorização do Freesound (uma vez) e depois volta para a mesma página.
export default function BotaoDownload({ id }) {
  const { t, caminhoAtual } = useIdioma()
  const [logado, setLogado] = useState(false)

  useEffect(() => {
    setLogado(/(?:^|;\s*)fs_logado=1/.test(document.cookie))
  }, [])

  const voltar = encodeURIComponent(caminhoAtual)
  const href = logado
    ? `/api/freesound/baixar?id=${id}&voltar=${voltar}`
    : `/api/freesound/entrar?voltar=${voltar}&som=${id}`

  return (
    // já com login: abre em outra aba, para a pessoa não sair do BSA (se o arquivo baixar, o navegador fecha a aba sozinho)
    <a href={href} className='botao botao-xs' style={{ marginBlock: '.75rem' }}
      {...(logado ? { target: '_blank', rel: 'noreferrer' } : {})}
      title={logado ? t('Baixar o arquivo original', 'Download the original file') : t('Entrar com sua conta do Freesound para baixar', 'Log in with your Freesound account to download')}>
      {logado ? 'Download' : t('Download (entrar com Freesound)', 'Download (log in with Freesound)')}
    </a>
  )
}
