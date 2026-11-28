import Seo from '../components/Seo'
import Image from 'next/image'
import Link from 'next/link'
import Logos from '../components/Logos'
import Cabecalho from '../components/Cabecalho'
import Janela from '../components/Janela'
import { AGRADECIMENTOS_CARAJAS } from '../lib/agradecimentos'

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
  return (
    <>
      <Seo titulo="Ficha técnica" descricao="Créditos, financiamento e agradecimentos de cada etapa do Banco Sonoro Amazônico: Etapa 1 (2022) e Etapa Carajás (2026)." caminho="/ficha-tecnica" />
      <div className='container'>
        <Cabecalho titulo="ficha técnica" frase="(créditos, financiamento e agradecimentos de cada etapa do projeto)" uso="abra cada etapa para ver os créditos e os agradecimentos." />
        <div className='pilha g-2'>
          {/* 28/11: sem acordeão, o projeto e a versão abertos no topo */}
          <div className='pb-4'>
            <h2 className='titulo'>Banco Sonoro Amazônico</h2>
            <p className='cor-600'>v 2.0, 2026.</p>
          </div>
          <p>O Banco Sonoro Amazônico é um projeto de construção e partilha de sons, registrados a partir de experiências de deslocamento, de convívio e de escuta das múltiplas realidades da Amazônia.</p>

          <div className='pt-6'>
            <Credito titulo="concepção, escuta e desenvolvimento"><p>José Viana (<Link href='/jose-viana'>saiba mais</Link>)</p></Credito>
            <Credito titulo="desenvolvimento web"><p>Estúdio Curica</p></Credito>
          </div>

          <h2 className='titulo titulo-xs pt-6'>créditos e agradecimentos de cada etapa</h2>
          <div className='acordeao pt-2 pb-10'>
            <Etapa titulo={<><span className='peso-normal'>2022.</span> Banco Sonoro Amazônico - Etapa 1: Imersão, criação e partilha</>}>
              <p className='pb-5'>Projeto financiado pelo <b>Prêmio Preamar de Cultura e Arte 2022</b> (Edital nº 001/2022, Modalidade 2), da Secretaria de Cultura do Governo do Estado do Pará - SECULT/PA.</p>

              <Credito titulo="assessoria de som"><p>Yuri Onça (Onça Records)</p></Credito>

              <Credito titulo="agradecimentos">
                <p>Diná Maria Chermont, Ewa Urfalino, Raquel Cardoso. Raio Verde, Camila Fialho, Felipe Mendonça, Martín Perez, Rodrigo José. Associação Fotoativa, Anne Dias, Irene Almeida, Jorge Ramos. Debora Flor, Veronique Isabelle, Paula Vanessa, Hugo Kloeckner. Kamara Kó Galeria. Claudia Leão, Delen Castro, Paulo Meira. Carol Abreu, Erika Morhy, Felipe Pamplona. Associação Amprunam, Jéssica, Tadeu, IMPA. Arte Fazenda Renascer, Pablo Remigi, Moana Remigi. Jean Christoff, Rosi Elbaum. Yuri Onça, Bernardo Onça, Onça Records. Louiza Lima, Bernardo Sertório. Bruno Lopes, Marlon Thiago, Raony Miccione. Tainah Fagundes, Felipe Cruz, Cassio Tavernard, Pablo Mufarrej. E todas as pessoas que cruzaram de alguma maneira no processo de construção do BSA.</p>
              </Credito>

              <div className='centro pt-4'>
                <Image src="/images/preamar-secult.png" width="400" height="134" alt="Preamar Cultura e Arte 2022" style={{ margin: '0 auto' }} />
                <p className='t-xs pt-2'>Projeto realizado com recursos do Prêmio Preamar - Cultura e Arte 2022 - Governo do Estado do Pará</p>
              </div>
            </Etapa>

            <Etapa titulo={<><span className='peso-normal'>2026.</span> Banco Sonoro Amazônico - Etapa Carajás</>}>
              <p className='pb-5'>Projeto financiado pelo <b>Edital nº 002/2025 - Cultura Digital</b>, da Política Nacional Aldir Blanc de Fomento à Cultura - PNAB 2025, Governo Federal e Governo do Estado do Pará (<Link href='/etapa-carajas'>saiba mais</Link>).</p>

              <Credito titulo="produção local"><p>Amanda Gondim</p></Credito>
              <Credito titulo="apoio local"><p>Margareth Gondim e Thiago Cruz</p></Credito>
              <Credito titulo="assistência"><p>Deyvid Roger</p></Credito>

              <Credito titulo="vídeo de divulgação"><p>Lucas Domires</p></Credito>

              <Credito titulo="assessoria de imprensa"><p>Ewa Urfalino</p></Credito>

              <Credito titulo="agradecimentos pessoais">
                <div className='pilha g-3'>
                  {AGRADECIMENTOS_CARAJAS.map(([lugar, nomes]) => (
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
                <h6 className='titulo titulo-xs'>apoio institucional</h6>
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
