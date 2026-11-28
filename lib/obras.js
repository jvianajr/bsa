// Espectrogramas da faixa da página inicial: um deles é sorteado a cada visita.
// Para incluir outro: a faixa em public/images (1440 x 277) e a imagem inteira, e uma linha aqui.
// Originais em IMAGENS/espectros inicio e IMAGENS/tambor de crioula.
const FICHA = { serie: 'Waveform', autoria: 'José Viana, Banco Sonoro Amazônico', ano: '2026' }

const OBRAS = [
  { arquivo: 'tambor-de-crioula', largura: 2000, altura: 1013, titulo: 'Tambor de crioula no Centro de São Luis',
    alt: 'Espectrograma do tambor de crioula no Centro de São Luís: faixas verticais claras e escuras, as batidas dos tambores, com desenhos miúdos das vozes entre elas' },
  { arquivo: 'aparicao-da-cigarra-1', largura: 2000, altura: 1053, titulo: 'Aparição da cigarra #1',
    alt: 'Espectrograma: uma faixa clara e contínua atravessa a imagem, com traços ondulados que se repetem acima e abaixo dela e uma sequência de riscos verticais que sobe à esquerda' },
  { arquivo: 'banho-no-hotel', largura: 1996, altura: 1004, titulo: 'Banho no hotel',
    alt: 'Espectrograma: à esquerda, linhas inclinadas e riscos verticais finos; à direita, um grande bloco claro e contínuo, que começa e termina de repente' },
  { arquivo: 'aparicao-da-cigarra-2', largura: 2000, altura: 1056, titulo: 'Aparição da cigarra #2',
    alt: 'Espectrograma: duas faixas claras horizontais feitas de pequenos arcos repetidos, cortadas por colunas verticais, com uma fileira de riscos no alto, à direita' },
  { arquivo: 'quarto-de-hotel', largura: 2000, altura: 1004, titulo: 'Quarto de hotel',
    alt: 'Espectrograma escuro: feixes de linhas horizontais à esquerda e à direita, e riscos verticais finos espalhados no meio' },
  { arquivo: 'recado', largura: 1996, altura: 914, titulo: 'Recado',
    alt: 'Espectrograma: no centro, faixas claras horizontais com começo e fim bem marcados, sobre um fundo cinza; no alto, à direita, uma fileira de riscos verticais' },
].map((o) => ({ ...FICHA, ...o }))

export default OBRAS
