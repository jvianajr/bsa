import { useEffect, useState } from 'react'
import { useIdioma } from '../lib/idioma'

// Um som das coleções, sorteado a cada visita, para a pessoa experimentar o player.
// O sorteio acontece no navegador, depois que a página carrega.
export default function SomDeExemplo({ ids = [] }) {
  const { t } = useIdioma()
  const [id, setId] = useState(null)

  function sortear() {
    if (ids.length) setId(ids[Math.floor(Math.random() * ids.length)])
  }

  useEffect(sortear, [ids])

  if (!ids.length) return null

  return (
    <div>
      <p className='t-sm pb-2'>{t('Experimente com este som, sorteado entre as coleções:', 'Try it with this sound, drawn at random from the collections:')}</p>
      <div className='proporcao-10-3'>
        {id ? (
          <iframe
            key={id}
            src={`https://freesound.org/embed/sound/iframe/${id}/simple/full_size/`}
            title={t('Som de exemplo do Banco Sonoro Amazônico', 'Sample sound from the Banco Sonoro Amazônico')}
            loading='lazy'
            scrolling='no'
          />
        ) : (
          <div className='fundo-vazio' />
        )}
      </div>
      <button type='button' onClick={sortear} className='botao botao-xs botao-fantasma mt-2'>
        {t('Sortear outro som', 'Draw another sound')}
      </button>
    </div>
  )
}
