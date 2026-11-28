// Lista das coleções do Banco Sonoro Amazônico.
// Cada coleção é um pacote ("pack") da conta jose.viana no Freesound.
//
// Para incluir uma coleção nova, acrescente uma linha com:
//   slug:   o endereço da página (bancosonoroamazonico.com.br/<slug>)
//   pacote: o número do pacote no Freesound (aparece no link freesound.org/people/jose.viana/packs/<número>/)
//   nome:   o nome mostrado no site
//   nomeEn: o nome na versão em inglês
//   imagem: o ícone em public/images (se não houver, usa o ícone geral)
//
// Uma coleção só aparece na grade quando o pacote já tem sons publicados
// (os sons em moderação no Freesound ainda não contam).

const ICONE_PADRAO = '/images/sons_200px.png'

const colecoes = [
  // Ordem de deslocamento (27/11/2026): sai de casa; trocas pedidas em 28/11.
  // Em 4 colunas, cada bloco abaixo é uma linha da grade.

  { slug: 'sonsdacasa', pacote: 36926, nome: 'Sons da Casa', nomeEn: 'Sounds of the House', imagem: '/images/casa_200px.png' },
  { slug: 'sonsdobairro', pacote: 36924, nome: 'Sons do Bairro', nomeEn: 'Sounds of the Neighborhood', imagem: '/images/bairro_200px.png' },
  { slug: 'sonsdaestacao', pacote: 46831, nome: 'Sons da Estação', nomeEn: 'Sounds of the Station', imagem: '/images/estacao_200px.png' },
  { slug: 'sonsdapraca', pacote: 46833, nome: 'Sons da Praça', nomeEn: 'Sounds of the Square', imagem: '/images/praca_200px.png' },

  { slug: 'sonsdobar', pacote: 46829, nome: 'Sons do Bar', nomeEn: 'Sounds of the Bar', imagem: '/images/bar_200px.png' },
  { slug: 'sonsdafeira', pacote: 46839, nome: 'Sons da Feira', nomeEn: 'Sounds of the Street Market', imagem: '/images/feira_200px.png' },
  { slug: 'sonsdocaminho', pacote: 37159, nome: 'Sons do Caminho', nomeEn: 'Sounds of the Way', imagem: '/images/caminho_200px.png' },
  { slug: 'sonsdacidade', pacote: 36937, nome: 'Sons da Cidade', nomeEn: 'Sounds of the City', imagem: '/images/cidade_200px.png' },

  { slug: 'sonsdocentro', pacote: 36946, nome: 'Sons do Centro', nomeEn: 'Sounds of Downtown', imagem: '/images/centro_200px.png' },
  { slug: 'sonsdapraia', pacote: 37158, nome: 'Sons da Praia', nomeEn: 'Sounds of the Beach', imagem: '/images/praia_200px.png' },
  { slug: 'sonsdoradio', pacote: 46842, nome: 'Sons do Rádio', nomeEn: 'Sounds of the Radio', imagem: '/images/radio_200px.png' },
  { slug: 'sonsdaestradadeterra', pacote: 46837, nome: 'Sons da Estrada de Terra', nomeEn: 'Sounds of the Dirt Road', imagem: '/images/estradadeterra_200px.png' },

  { slug: 'sonsdositio', pacote: 36911, nome: 'Sons do Sítio', nomeEn: 'Sounds of the Country House', imagem: '/images/sitio_200px.png' },
  { slug: 'sonsdorio', pacote: 46836, nome: 'Sons do Rio', nomeEn: 'Sounds of the River', imagem: '/images/rio_200px.png' },
  { slug: 'sonsdafazenda', pacote: 46843, nome: 'Sons da Fazenda', nomeEn: 'Sounds of the Ranch', imagem: '/images/fazenda_200px.png' },
  { slug: 'sonsdohotel', pacote: 46834, nome: 'Sons do Hotel', nomeEn: 'Sounds of the Hotel', imagem: '/images/hotel_200px.png' },

  { slug: 'sonsdafloresta', pacote: 46840, nome: 'Sons da Floresta', nomeEn: 'Sounds of the Forest', imagem: '/images/floresta_200px.png' },
  { slug: 'sonsdogarimpo', pacote: 46838, nome: 'Sons do Garimpo', nomeEn: 'Sounds of the Garimpo', imagem: '/images/garimpo_200px.png' },
  { slug: 'sonsdailha', pacote: 37157, nome: 'Sons da Ilha', nomeEn: 'Sounds of the Island', imagem: '/images/ilha_200px.png' },
  { slug: 'sonsdazonaindustrial', pacote: 46828, nome: 'Sons da Zona Industrial', nomeEn: 'Sounds of the Industrial Zone', imagem: '/images/zonaindustrial_200px.png' },

  { slug: 'sonsdotrem', pacote: 46830, nome: 'Sons do Trem', nomeEn: 'Sounds of the Train', imagem: '/images/trem_200px.png' },
  { slug: 'sonsdefora', pacote: 46832, nome: 'Sons de Fora', nomeEn: 'Sounds of Outside', imagem: '/images/fora_200px.png' },
  { slug: 'sonsdabeira', pacote: 36925, nome: 'Sons da Beira', nomeEn: "Sounds of the Water's Edge", imagem: '/images/beira_200px.png' },
  { slug: 'sonsdemanifestacoes', pacote: 46841, nome: 'Manifestações', nomeEn: 'Manifestations', imagem: '/images/manifestacoes_200px.png' },
].map((c) => ({ ...c, imagem: c.imagem || ICONE_PADRAO }))

// Textos de abertura das coleções em inglês (os em português vêm da descrição do pacote no Freesound).
export const DESCRICAO_EN = {
  sonsdositio: 'The country house is the desire for silence, between the city and nature, a piece of the rural world. A place of work and retreat, for meeting oneself and the other.',
  sonsdobairro: 'The neighborhood is the public space between the house and the city. A smaller scale of movement, where people pass by and churches and bars dwell.',
  sonsdabeira: "The water's edge lies at the limits between land and water, city and river. The sounds in this collection shelter an amphibious place, between the port, the shipyard and the house.",
  sonsdacasa: 'The house is the intimate space of trivial events. Among small gestures that fill the void, the house is the point of departure and the point of arrival.',
  sonsdacidade: 'The city is where people gather. Beyond a wide and diffuse place, the city manifests a dense noise of its own, a conglomerate of machines, desires and intentions.',
  sonsdocentro: 'Downtown is the place where interests meet and goods are traded. A universe toward which people move, some with something to offer and others with something to ask for.',
  sonsdailha: 'The island may or may not be inhabited. Between fresh and salt waters, the island manifests itself as a place beyond the mainland.',
  sonsdapraia: 'The beach holds a stretch between sand and water. A place where continuous movement is heard in the sound of the waves, of the locals and of the outsiders.',
  sonsdocaminho: 'The way is continuous displacement, movement of the body in the environment, a crossing mediated or not by a machine.',
}

export default colecoes

export function colecaoPorSlug(slug) {
  return colecoes.find((c) => c.slug === slug) || null
}
