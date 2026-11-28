// Espectrogramas da faixa da página inicial: um deles é sorteado a cada visita.
// Para incluir outro: a faixa em public/images (1440 x 277) e a imagem inteira, e uma linha aqui.
// Originais em IMAGENS/espectros inicio e IMAGENS/tambor de crioula.
const FICHA = { serie: 'Waveform', autoria: 'José Viana, Banco Sonoro Amazônico', ano: '2026' }

const OBRAS = [
  { arquivo: 'tambor-de-crioula', largura: 2000, altura: 1013, titulo: 'Tambor de crioula no Centro de São Luis', tituloEn: 'Tambor de crioula in downtown São Luís',
    altEn: 'Spectrogram of the tambor de crioula in downtown São Luís: light and dark vertical bands, the beats of the drums, with the small drawings of the voices between them',
    alt: 'Espectrograma do tambor de crioula no Centro de São Luís: faixas verticais claras e escuras, as batidas dos tambores, com desenhos miúdos das vozes entre elas' },
  { arquivo: 'aparicao-da-cigarra-1', largura: 2000, altura: 1053, titulo: 'Aparição da cigarra #1', tituloEn: 'Cicada apparition #1',
    altEn: 'Spectrogram: a continuous light band crosses the image, with wavy strokes repeating above and below it and a sequence of vertical strokes rising on the left',
    alt: 'Espectrograma: uma faixa clara e contínua atravessa a imagem, com traços ondulados que se repetem acima e abaixo dela e uma sequência de riscos verticais que sobe à esquerda' },
  { arquivo: 'banho-no-hotel', largura: 1996, altura: 1004, titulo: 'Banho no hotel', tituloEn: 'Shower at the hotel',
    altEn: 'Spectrogram: on the left, slanted lines and thin vertical strokes; on the right, a large, continuous light block that starts and ends abruptly',
    alt: 'Espectrograma: à esquerda, linhas inclinadas e riscos verticais finos; à direita, um grande bloco claro e contínuo, que começa e termina de repente' },
  { arquivo: 'aparicao-da-cigarra-2', largura: 2000, altura: 1056, titulo: 'Aparição da cigarra #2', tituloEn: 'Cicada apparition #2',
    altEn: 'Spectrogram: two light horizontal bands made of small repeated arcs, cut by vertical columns, with a row of strokes at the top right',
    alt: 'Espectrograma: duas faixas claras horizontais feitas de pequenos arcos repetidos, cortadas por colunas verticais, com uma fileira de riscos no alto, à direita' },
  { arquivo: 'quarto-de-hotel', largura: 2000, altura: 1004, titulo: 'Quarto de hotel', tituloEn: 'Hotel room',
    altEn: 'Dark spectrogram: bundles of horizontal lines on the left and right, and thin vertical strokes scattered in the middle',
    alt: 'Espectrograma escuro: feixes de linhas horizontais à esquerda e à direita, e riscos verticais finos espalhados no meio' },
  { arquivo: 'recado', largura: 1996, altura: 914, titulo: 'Recado', tituloEn: 'Message',
    altEn: 'Spectrogram: in the center, light horizontal bands with a clear beginning and end, over a gray background; at the top right, a row of vertical strokes',
    alt: 'Espectrograma: no centro, faixas claras horizontais com começo e fim bem marcados, sobre um fundo cinza; no alto, à direita, uma fileira de riscos verticais' },
].map((o) => ({ ...FICHA, ...o }))

export default OBRAS
