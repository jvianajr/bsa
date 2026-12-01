import Seo from '../components/Seo'
import Image from 'next/image'
import Link from 'next/link'
import Logos from '../components/Logos'
import { useIdioma } from '../lib/idioma'
import Cabecalho from '../components/Cabecalho'
import Janela from '../components/Janela'
import { AGRADECIMENTOS_CARAJAS, AGRADECIMENTOS_CARAJAS_EN } from '../lib/agradecimentos'

// Ficha técnica: créditos gerais e, em janelas que abrem e fecham, os créditos de cada etapa do projeto.

function Etapa({ titulo, children }) {
  return <Janela grupo='etapas' titulo={titulo} alinhada espaco={1}>{children}</Janela>
}

// Um bloco de crédito: título pequeno e o texto logo abaixo
function Credito({ titulo, children }) {
  return (
    <div className='pb-4'>
      <h6 className='titulo titulo-xs pb-1'>{titulo}</h6>
      {children}
    </div>
  )
}

// Agradecimentos da etapa Carajás, por lugar: ficam em lib/agradecimentos.js (usados também na página da etapa)

export default function FichaTecnica() {
  const { t } = useIdioma()
  return (
    <>
      <Seo titulo={t("Ficha técnica", 'Credits')} descricao={t("Créditos, financiamento e agradecimentos de cada etapa do Banco Sonoro Amazônico: Etapa 1 (2022) e Etapa Carajás (2026).", 'Credits, funding and thanks for each stage of the Banco Sonoro Amazônico: Stage 1 (2022) and Carajás stage (2026).')} caminho="/ficha-tecnica" />
      <div className='container'>
        <Cabecalho titulo={t("ficha técnica", 'credits')} frase={t("(créditos, financiamento e agradecimentos de cada etapa do projeto)", '(credits, funding and thanks for each stage of the project)')} uso={t("abra cada etapa para ver os créditos e os agradecimentos.", 'open each stage to see the credits and thanks.')} />
        <div className='pilha g-2'>
          {/* 28/11: sem acordeão, o projeto e a versão abertos no topo */}
          <div className='pb-4'>
            <h2 className='titulo'>Banco Sonoro Amazônico</h2>
            <p className='cor-600'>v 2.0, 2026.</p>
          </div>
          <p>{t(<>O Banco Sonoro Amazônico é um projeto de construção e partilha de sons, registrados a partir de experiências de deslocamento, de convívio e de escuta das múltiplas realidades da Amazônia.</>,
            <>The Banco Sonoro Amazônico is a project for building and sharing sounds, recorded from experiences of displacement, of living together and of listening to the multiple realities of the Amazon.</>)}</p>

          <div className='pt-6'>
            <Credito titulo={t("concepção, escuta e desenvolvimento", 'conception, listening and development')}><p>José Viana (<Link href='/jose-viana'>{t('saiba mais', 'learn more')}</Link>)</p></Credito>
            <Credito titulo={t("desenvolvimento web", 'web development')}><p>Estúdio Curica</p></Credito>
          </div>

          <h2 className='titulo titulo-xs pt-6'>{t('créditos e agradecimentos de cada etapa', 'credits and thanks for each stage')}</h2>
          <div className='acordeao pt-2 pb-10'>
            <Etapa titulo={<><span className='peso-normal'>2022.</span> Banco Sonoro Amazônico - {t('Etapa 1: Imersão, criação e partilha', 'Stage 1: Immersion, creation and sharing')}</>}>
              <p className='pb-5'>{t(<>Projeto financiado pelo <b>Prêmio Preamar de Cultura e Arte 2022</b> (Edital nº 001/2022, Modalidade 2), da Secretaria de Cultura do Governo do Estado do Pará - SECULT/PA.</>,
            <>Project funded by the <b>Prêmio Preamar de Cultura e Arte 2022</b> (Preamar Culture and Art Award, Edital nº 001/2022, Category 2), from the Department of Culture of the Government of the State of Pará - SECULT/PA.</>)}</p>

              <Credito titulo={t("assessoria de som", 'sound consulting')}><p>Yuri Onça (Onça Records)</p></Credito>

              <Credito titulo={t("agradecimentos", 'thanks')}>
                <p>Diná Maria Chermont, Ewa Urfalino, Raquel Cardoso. Raio Verde, Camila Fialho, Felipe Mendonça, Martín Perez, Rodrigo José. Associação Fotoativa, Anne Dias, Irene Almeida, Jorge Ramos. Debora Flor, Veronique Isabelle, Paula Vanessa, Hugo Kloeckner. Kamara Kó Galeria. Claudia Leão, Delen Castro, Paulo Meira. Carol Abreu, Erika Morhy, Felipe Pamplona. Associação Amprunam, Jéssica, Tadeu, IMPA. Arte Fazenda Renascer, Pablo Remigi, Moana Remigi. Jean Christoff, Rosi Elbaum. Yuri Onça, Bernardo Onça, Onça Records. Louiza Lima, Bernardo Sertório. Bruno Lopes, Marlon Thiago, Raony Miccione. Tainah Fagundes, Felipe Cruz, Cassio Tavernard, Pablo Mufarrej. {t('E todas as pessoas que cruzaram de alguma maneira no processo de construção do BSA.', 'And all the people who in some way crossed paths with the making of the BSA.')}</p>
              </Credito>

              <div className='centro pt-4'>
                <Image src="/images/preamar-secult.png" width="400" height="134" alt="Preamar Cultura e Arte 2022" style={{ margin: '0 auto' }} />
                <p className='t-xs pt-2'>{t(<>Projeto realizado com recursos do Prêmio Preamar - Cultura e Arte 2022 - Governo do Estado do Pará</>,
            <>Project carried out with funding from the Prêmio Preamar - Cultura e Arte 2022 - Government of the State of Pará</>)}</p>
              </div>
            </Etapa>

            <Etapa titulo={<><span className='peso-normal'>2026.</span> Banco Sonoro Amazônico - {t('Etapa Carajás', 'Carajás stage')}</>}>
              <p className='pb-5'>{t(<>Projeto financiado pelo <b>Edital nº 002/2025 - Cultura Digital</b>, da Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025, Governo Federal e Governo do Estado do Pará (<Link href='/etapa-carajas'>{t('saiba mais', 'learn more')}</Link>).</>,
            <>Project funded by <b>Edital nº 002/2025 - Cultura Digital</b> (Digital Culture call), of the Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025 (Aldir Blanc National Policy for the Promotion of Culture), Federal Government of Brazil and Government of the State of Pará (<Link href='/etapa-carajas'>learn more</Link>).</>)}</p>

              <Credito titulo={t("produção local", 'local production')}><p>Amanda Gondim</p></Credito>
              <Credito titulo={t("apoio local", 'local support')}><p>{t('Margareth Gondim e Thiago Cruz', 'Margareth Gondim and Thiago Cruz')}</p></Credito>
              <Credito titulo={t("assistência", 'assistance')}><p>Deyvid Roger</p></Credito>

              <Credito titulo={t("vídeo de divulgação", 'promotional video')}><p>Lucas Domires</p></Credito>

              <Credito titulo={t("assistência editorial", 'editorial assistance')}><p>Ewa Urfalino</p></Credito>

              <Credito titulo={t("agradecimentos pessoais", 'personal thanks')}>
                <div className='pilha g-3'>
                  {t(AGRADECIMENTOS_CARAJAS, AGRADECIMENTOS_CARAJAS_EN).map(([lugar, nomes]) => (
                    <div key={lugar}>
                      <h6 className='titulo titulo-xs pb-1'>{lugar}</h6>
                      <p>{nomes}</p>
                    </div>
                  ))}
                </div>
              </Credito>

              <div className='pt-4'><Logos /></div>

              {/* apoio institucional (28/11): logos; o do Instituto Pontal ainda falta */}
              <div className='pilha g-3 pt-6'>
                <h6 className='titulo titulo-xs'>{t('apoio institucional', 'institutional support')}</h6>
                <div className='regua-apoio'>
                  <img className='logo-fotoativa' src='/images/apoio/fotoativa.png' alt='Associação Fotoativa (Belém, PA)' height={160} width={423} />
                  <img src='/images/apoio/comuna-cepasp.png' alt='Comuna CEPASP (Marabá, PA)' height={160} width={221} />
                  <span className='t-sm seminegrito'>Instituto Pontal</span>
                </div>
              </div>
            </Etapa>
          </div>


        </div>
      </div>
    </>
  )
}
