// Fotografia em meio-tom, com as cores dos links das coleções. Ao passar o mouse (ou tocar, no celular, ou chegar pelo teclado),
// a foto volta às cores normais. O meio-tom é uma máscara (só o canal alfa da imagem); ver .retrato-cor em styles/bsa.css.
//   meioTom: imagem do meio-tom   foto: a fotografia colorida, no mesmo enquadramento   l, a: largura e altura
export default function RetratoCor({ meioTom, foto, l, a, alt, largura, emLink = false }) {
  return (
    <span className='retrato-quadro' role='img' aria-label={alt} tabIndex={foto && !emLink ? 0 : undefined}
      style={{ '--largura': largura, ...(l && a ? { aspectRatio: `${l} / ${a}` } : {}) }}>
      <span className='retrato-cor' style={{ '--retrato': `url("${meioTom}")` }} />
      {foto && <img className='retrato-foto' src={foto} alt='' loading='lazy' decoding='async' draggable={false} />}
    </span>
  )
}
