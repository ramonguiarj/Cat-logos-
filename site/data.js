/* Tabela única de preços e passeios — Ramon Guia RJ.
   Para mudar um preço, altere só aqui: a landing e o catálogo usam estes valores. */
window.RG_DATA = {
  whatsapp: "5521966626398",
  // Linhas de preço: [faixa, adulto, criança/idoso]. null = sem valor / a consultar.
  cats: {
    camera:  { pt: "Tour com câmera profissional", en: "Tours with professional camera", es: "Tours con cámara profesional" },
    celular: { pt: "Tour com fotos de celular", en: "Tours with phone photos", es: "Tours con fotos de celular" },
    trilhas: { pt: "Trilhas com fotos de celular", en: "Hikes with phone photos", es: "Senderos con fotos de celular" }
  },
  tours: [
    // ---------- CÂMERA ----------
    { id: "premium", cat: "camera", gal: "premium", name: "Rio Completo", img: "t-premium",
      sub: { pt: "Monte seu tour com 3 pontos pelo Rio", en: "Build your tour with 3 spots in Rio", es: "Arma tu tour con 3 puntos en Río" },
      inc: ["transfer", "breakfast", "briefing", "cristoVan", "planning", "guide", "camPhotos", "iphoneVideo", "edited"],
      spots: true,
      rows: [["1", 599.90, null], ["2-3", 539.90, 399.90], ["4-6", 489.90, 349.90]] },
    { id: "umdia", cat: "camera", gal: "umdia", name: "Um dia no Rio", img: "t-umdia2",
      sub: { pt: "Monte seu tour com 2 pontos pelo Rio", en: "Build your tour with 2 spots in Rio", es: "Arma tu tour con 2 puntos en Río" },
      inc: ["transfer", "breakfast", "briefing", "cristoVan", "planning", "guide", "camPhotos", "iphoneVideo", "edited"],
      spots: true,
      rows: [["1", 499.90, null], ["2-3", 479.90, 349.90], ["4-6", 449.90, 299.90]] },
    { id: "dmarta", cat: "camera", gal: "dmarta", name: "Mirante Dona Marta", img: "dmarta",
      sub: { pt: "Nascer do sol", en: "Sunrise", es: "Amanecer" },
      inc: ["guide", "proMedia", "transfer"],
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "lage", cat: "camera", gal: "jb", name: "Parque Lage", img: "t-jb",
      inc: ["guide", "proMedia", "transfer"],
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "pao", cat: "camera", gal: "pao", name: "Pão de Açúcar", img: "t-pao",
      inc: ["guide", "proMedia", "transfer"], note: "bondinho",
      rows: [["1", 399.90, null], ["2-3", 349.90, 249.90], ["4-6", 299.90, 199.90]] },
    { id: "cristo", cat: "camera", gal: "cristo", name: "Cristo Redentor", img: "t-cristo",
      inc: ["guide", "proMedia", "cristoVan", "transfer"],
      rows: [["1", 399.90, null], ["2-3", 349.90, 249.90], ["4-6", 299.90, 199.90]] },
    { id: "jb", cat: "camera", gal: "jb", name: "Jardim Botânico", img: "t-jb",
      inc: ["guide", "proMedia", "transfer"], note: "ticketApart",
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "aqua", cat: "camera", gal: "aquario", name: "AquaRio", img: "t-aquario",
      inc: ["guide", "proMedia", "transfer"], note: "ticketApart",
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "selaron", cat: "camera", gal: "selaron", name: "Escadaria Selarón e Arcos da Lapa", img: "t-selaron",
      inc: ["guide", "proMedia", "transfer"],
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "vidigal", cat: "camera", gal: "vidigal", name: "Favela Tour Vidigal", img: "t-vidigal",
      inc: ["guide", "proMedia"],
      rows: [["1", 249.90, null], ["2-3", 229.90, 179.90], ["4-6", 199.90, 129.90]] },
    { id: "rocinha", cat: "camera", gal: "rocinha", name: "Favela Tour Rocinha", img: "t-rocinha",
      inc: ["guide", "proMedia"],
      rows: [["1", 249.90, null], ["2-3", 249.90, 179.90], ["4", 249.90, 129.90]] },
    { id: "arraial", cat: "camera", gal: "arraial", name: "Arraial do Cabo", img: "t-arraial",
      inc: ["guidePhoto", "hotelTransfer", "schooner", "photosVideos"], note: "weather",
      rows: [["1", null, null], ["2", 899.90, null], ["3", 729.90, null], ["4+", 599.90, null]] },
    { id: "angra", cat: "camera", gal: "angra", name: "Angra dos Reis", img: "t-angra",
      inc: ["guidePhoto", "hotelTransfer", "photosVideos"], note: "weather",
      variants: [
        { label: { pt: "Lancha exclusiva", en: "Private boat", es: "Lancha exclusiva" },
          rows: [["1", null, null], ["2", 1449.90, null], ["3", 1049.90, null], ["4+", 775.90, null]] },
        { label: { pt: "Lancha compartilhada", en: "Shared boat", es: "Lancha compartida" },
          rows: [["1", null, null], ["2", 949.90, null], ["3", 799.90, null], ["4+", 629.90, null]] }
      ] },

    // ---------- CELULAR ----------
    { id: "descubra", cat: "celular", gal: "descubra", name: "Descubra o Rio", img: "t-descubra",
      sub: { pt: "Dona Marta, Cristo, Mirante dos Prazeres e Selarón em um só dia", en: "Dona Marta, Christ, Prazeres lookout and Selarón in one day", es: "Dona Marta, Cristo, Mirador dos Prazeres y Selarón en un solo día" },
      inc: ["transfer", "guide", "iphonePhotos", "iphoneVideo"], note: "cristoNotIncluded",
      rows: [["min2", 349.80, 199.80]] },
    { id: "essencial", cat: "celular", gal: "essencial-cel", name: "Rio Completo", img: "t-premium",
      sub: { pt: "Monte seu tour com 3 pontos pelo Rio", en: "Build your tour with 3 spots in Rio", es: "Arma tu tour con 3 puntos en Río" },
      inc: ["transfer", "cristoVan", "guide", "iphonePhotos", "iphoneVideo"], spots: true,
      rows: [["1", 499.90, null], ["2-3", 449.90, 249.90], ["4-6", 399.90, 199.90]] },
    { id: "umdia-cel", cat: "celular", gal: "umdia-cel", name: "Um dia no Rio", img: "t-umdia2",
      sub: { pt: "Monte seu tour com 2 pontos pelo Rio", en: "Build your tour with 2 spots in Rio", es: "Arma tu tour con 2 puntos en Río" },
      inc: ["transfer", "breakfast", "cristoVan", "guide", "iphonePhotos", "iphoneVideo"], spots: true,
      rows: [["1", 399.80, null], ["2-3", 349.80, 149.90], ["4-6", 299.80, 119.90]] },
    { id: "dmarta-cel", cat: "celular", gal: "dmarta-cel", name: "Mirante Dona Marta", img: "t-dmarta2",
      sub: { pt: "Nascer do sol", en: "Sunrise", es: "Amanecer" },
      inc: ["guide", "photosVideos", "transfer"],
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 129.90]] },
    { id: "lage-cel", cat: "celular", gal: "lage-cel", name: "Parque Lage", img: "t-jb",
      inc: ["guide", "photosVideos", "transfer"],
      rows: [["1", 349.90, null], ["2-3", 279.90, 179.90], ["4-6", 229.90, 129.90]] },
    { id: "pao-cel", cat: "celular", gal: "pao-cel", name: "Pão de Açúcar", img: "t-pao",
      inc: ["guide", "photosVideos", "transfer"], note: "bondinho",
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 99.90]] },
    { id: "cristo-cel", cat: "celular", gal: "cristo-cel", name: "Cristo Redentor", img: "t-cristo",
      inc: ["guide", "photosVideos", "cristoVan", "transfer"],
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 99.90]] },
    { id: "jb-cel", cat: "celular", gal: "jb", name: "Jardim Botânico", img: "t-jb",
      inc: ["guide", "photosVideos", "transfer"], note: "ticketApart",
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 99.90]] },
    { id: "aqua-cel", cat: "celular", gal: "aqua-cel", name: "AquaRio", img: "t-aquario",
      inc: ["guide", "photosVideos", "transfer"], note: "ticketApart",
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 99.90]] },
    { id: "selaron-cel", cat: "celular", gal: "selaron-cel", name: "Escadaria Selarón e Arcos da Lapa", img: "t-selaron",
      inc: ["guide", "photosVideos", "transfer"],
      rows: [["1", 299.90, null], ["2-3", 249.90, 129.90], ["4-6", 199.90, 99.90]] },
    { id: "vidigal-cel", cat: "celular", gal: "vidigal-cel", name: "Favela Tour Vidigal", img: "t-vidigal",
      inc: ["guide", "photosVideos"],
      rows: [["1", 249.90, null], ["2-3", 229.90, 179.90], ["4-6", 199.90, 129.90]] },
    { id: "rocinha-cel", cat: "celular", gal: "rocinha-cel", name: "Favela Tour Rocinha", img: "t-rocinha",
      inc: ["guide", "photosVideos"],
      rows: [["1", 249.90, null], ["2-3", 249.90, 179.90], ["4", 249.90, 129.90]] },

    // ---------- TRILHAS ----------
    { id: "doisirmaos", cat: "trilhas", gal: "doisirmaos", name: "Morro Dois Irmãos", img: "doisirmaos",
      info: { pt: "Encontro na Praça do Vidigal · 1,5 km (ida) · ~60 min de trilha · nível leve superior · passeio de ~5 h · nascer do sol (a combinar) ou 07:30",
              en: "Meet at Praça do Vidigal · 1.5 km (one way) · ~60 min hike · easy-plus · ~5 h tour · sunrise (to arrange) or 7:30 am",
              es: "Encuentro en Praça do Vidigal · 1,5 km (ida) · ~60 min de sendero · nivel fácil+ · paseo de ~5 h · amanecer (a coordinar) o 07:30" },
      inc: ["guide", "insurance", "firstAid", "safetyGear", "photoCoverage"], extra: "rappel",
      rows: [["1", 249.90, null], ["2-3", 249.90, null], ["4-6", 249.90, null]] },
    { id: "gavea", cat: "trilhas", gal: "gavea", name: "Pedra da Gávea", img: "t-gavea",
      info: { pt: "Encontro no Point da Meire (Estrada Sorimã 936, Barra) · 07:30 · 7,5 km (ida e volta) · ~6 h de trilha · moderada superior, com escalada · passeio de ~8 h. Não recomendada para quem não pratica atividade física.",
              en: "Meet at Point da Meire (Estrada Sorimã 936, Barra) · 7:30 am · 7.5 km round trip · ~6 h hike · moderate-plus with scrambling · ~8 h tour. Not recommended for people who don't exercise.",
              es: "Encuentro en Point da Meire (Estrada Sorimã 936, Barra) · 07:30 · 7,5 km ida y vuelta · ~6 h de sendero · moderado+ con escalada · paseo de ~8 h. No recomendado para quien no hace actividad física." },
      inc: ["guide", "insurance", "firstAid", "photoCoverage"],
      rows: [["1", 249.90, null], ["2-3", 229.90, null], ["4-6", 199.90, null]] },
    { id: "telegrafo", cat: "trilhas", gal: "telegrafo", name: "Pedra do Telégrafo", img: "t-telegrafo",
      info: { pt: "Guaratiba (em frente à Escola Municipal Ana Nery) · nascer do sol (a combinar) ou 07:30 · 1,5 km (ida) · ~60 min de trilha · leve superior · passeio de ~3 h",
              en: "Guaratiba (in front of Ana Nery school) · sunrise (to arrange) or 7:30 am · 1.5 km one way · ~60 min hike · easy-plus · ~3 h tour",
              es: "Guaratiba (frente a la Escuela Ana Nery) · amanecer (a coordinar) o 07:30 · 1,5 km (ida) · ~60 min · fácil+ · paseo de ~3 h" },
      inc: ["guide", "insurance", "firstAid", "safetyGear", "photoCoverage"], extra: "transport100",
      rows: [["1", 249.90, null], ["2-3", 229.90, null], ["4-6", 199.90, null]] },
    { id: "bonita", cat: "trilhas", gal: "bonita", name: "Pedra Bonita", img: "t-bonita",
      info: { pt: "Estrada da Pedra Bonita, 755 – São Conrado · 07:30 · 2,5 km (ida e volta) · ~90 min de trilha · leve superior · passeio de ~3 h",
              en: "Estrada da Pedra Bonita, 755 – São Conrado · 7:30 am · 2.5 km round trip · ~90 min hike · easy-plus · ~3 h tour",
              es: "Estrada da Pedra Bonita, 755 – São Conrado · 07:30 · 2,5 km ida y vuelta · ~90 min · fácil+ · paseo de ~3 h" },
      inc: ["guide", "insurance", "firstAid", "safetyGear", "photoCoverage"], extra: "rappel",
      rows: [["1", 249.90, null], ["2-3", 189.90, null], ["4-6", 149.90, null]] }
  ],

  // ===== Seções que aparecem sozinhas quando tiverem conteúdo =====
  // Depoimentos reais (copie das avaliações do Google). stars = 1 a 5.
  reviews: [
    { name: "Lorena Veloso", stars: 5, text: "Sem palavras para agradecer ao Ramon pelo passeio. Ele atendeu exatamente como precisávamos, e nos proporcionou uma ótima experiência. As fotos são um show à parte, ficaram lindíssimas. Indico de olhos fechados." },
    { name: "Ana Fragata", stars: 5, text: "Ramon é um profissional excepcional! Extremamente educado, gentil, atencioso e solícito, fez muito mais do que apresentar as belezas do Rio: registrou momentos que vou guardar para sempre. Ele tirou as melhores fotos que já tive na vida! E não estou exagerando: nunca me senti tão bonita diante de uma câmera. ❤️ As fotos ficaram simplesmente belíssimas, e a experiência foi incrível do início ao fim. Por isso, deixo aqui minha indicação de coração: a todos que vierem conhecer o Rio de Janeiro, não deixem de contratar o trabalho do Ramon. É aquele tipo de profissional que faz toda a diferença na viagem e transforma bons momentos em lembranças ainda mais especiais. Muito obrigada, Ramon, por tanto carinho, profissionalismo e por eternizar essa viagem de uma forma tão linda! Você fez parte de uma semana que ficará para sempre na minha memória! ❤️" },
    { name: "Wendilly Leandra", stars: 5, text: "Excelente profissional! Muito atencioso em cada detalhe do ângulo. Além de proporcionar uma experiência incrível, fez registros maravilhosos que levarei como recordação da minha viagem ao Rio. Recomendo de olhos fechados! 😍😍❤️" },
    { name: "Davi Santos", stars: 5, text: "Experiência excelente, uma das coisas que acertei pra viagem pro Rio, foi contratar o Ramon como guia, nós buscou e deixou no app, comprou os ingressos, deu dicas de poses paras as fotos, que aliás, ficaram muito boas, recomendo demais, com certeza, quando voltar ao Rio, contratarei novamente." }
  ],
  // Fotos suas na seção "Me chamo Ramon Viana" (arquivos em img/, sem .jpg)
  aboutPhotos: ["ramon-cristo", "ramon-studio", "ramon-por-do-sol", "ramon"],
  // Vídeo do topo (arquivo .mp4 no GitHub, pasta img). Deixe "" para usar as fotos.
  heroVideo: "hero.mp4",
  // Números reais para a faixa de confiança, ex.: { pt: "+500 clientes", en: "500+ guests", es: "+500 clientes" }
  stats: [],
  // Antes e depois da edição: pares de arquivos em img/, ex.: { before: "ba-1-antes", after: "ba-1-depois" }
  beforeAfter: [],
  // Pacotes combinados: { name: {pt,en,es}, ids: ["dmarta","cristo"], price: 0, img: "g-cristo-1" }
  combos: [],
  // Passeios que existem nas duas versões, para a comparação câmera x celular
  compare: [["umdia", "umdia-cel"], ["dmarta", "dmarta-cel"], ["cristo", "cristo-cel"], ["pao", "pao-cel"], ["jb", "jb-cel"], ["aqua", "aqua-cel"], ["selaron", "selaron-cel"], ["premium", "essencial"]],
  // Fotos de cada galeria (arquivos img/g-NOME-1.jpg, -2, -3)
  galleries: { premium: 3, umdia: 2, dmarta: 2, pao: 2, cristo: 3, jb: 2, aquario: 2, selaron: 2, vidigal: 2, rocinha: 2, arraial: 2, angra: 2, doisirmaos: 3, gavea: 3, telegrafo: 3, bonita: 3, descubra: 3,
    // fotos de iPhone dos passeios de celular
    "essencial-cel": 3, "umdia-cel": 4, "pao-cel": 4, "aqua-cel": 3, "lage-cel": 1, "dmarta-cel": 2, "cristo-cel": 4, "selaron-cel": 3, "vidigal-cel": 1, "rocinha-cel": 4 },
  // Fotos que passam no topo da página
  heroSlides: ["hero", "ramon-cristo", "g-dmarta-2", "g-cristo-1", "g-telegrafo-1", "g-selaron-1", "g-arraial-1"],
  // Destaques da landing: o "a partir de" é calculado sozinho a partir dos passeios listados.
  featured: [
    { ids: ["umdia", "umdia-cel", "premium", "essencial"], gal: "umdia", name: "Um dia no Rio", img: "umdia",
      sub: { pt: "Monte seu tour: escolha 2 ou 3 pontos para curtir o seu dia!", en: "Build your tour: pick 2 or 3 spots for your day!", es: "Arma tu tour: elige 2 o 3 puntos para tu día!" },
      inc: ["breakfast", "proMedia", "transfer", "cristoVan"], open: "umdia" },
    { ids: ["dmarta", "dmarta-cel"], gal: "dmarta", name: "Mirante Dona Marta", img: "dmarta",
      sub: { pt: "Nascer do sol", en: "Sunrise", es: "Amanecer" },
      inc: ["proMedia", "transfer"], open: "dmarta" },
    { ids: ["doisirmaos"], gal: "doisirmaos", name: "Morro Dois Irmãos", img: "doisirmaos",
      sub: { pt: "Trilha", en: "Hike", es: "Sendero" },
      inc: ["guide", "insurance", "photoCoverage", "firstAid"], open: "doisirmaos" }
  ]
};
