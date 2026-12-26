// Textos das páginas próprias (passeios, ensaio, transfer) em português, inglês e espanhol.
module.exports = {
  ui: {
    pt: { home: "Início", tours: "Passeios", allTours: "← Passeios", seeTours: "Ver passeios", from: "A partir de", pp: "por pessoa", book: "Reservar", bookWa: "Reservar pelo WhatsApp", reviews: "Avaliações no Google", photo: "foto do passeio com Ramon Guia RJ", faq: "Perguntas frequentes", hi: "Olá Ramon! Quero saber mais sobre os passeios.",
      tourTitle: "{n} com guia e fotos", trailTitle: "Trilha {n} com guia e fotos", tourDesc: "Passeio {n} no Rio de Janeiro com guia credenciado e fotos. A partir de {p} por pessoa. Reserve pelo WhatsApp.", trailDesc: "Trilha {n} no Rio de Janeiro com guia credenciado, seguro e fotos. A partir de {p} por pessoa. Reserve pelo WhatsApp.",
      bookMsg: "Olá Ramon! Quero reservar: {n}.\nData: \nPessoas: \nHotel/bairro: " },
    en: { home: "Home", tours: "Tours", allTours: "← Tours", seeTours: "See tours", from: "From", pp: "per person", book: "Book", bookWa: "Book on WhatsApp", reviews: "Google reviews", photo: "photo from a Ramon Guia RJ tour", faq: "FAQ", hi: "Hi Ramon! I'd like to know more about your tours.",
      tourTitle: "{n} tour with guide & photos", trailTitle: "{n} hike with guide & photos", tourDesc: "{n} in Rio de Janeiro with a licensed guide and professional photos. From {p} per person. Book on WhatsApp.", trailDesc: "{n} hike in Rio de Janeiro with a licensed guide, insurance and photos. From {p} per person. Book on WhatsApp.",
      bookMsg: "Hi Ramon! I'd like to book: {n}.\nDate: \nPeople: \nHotel/neighborhood: " },
    es: { home: "Inicio", tours: "Paseos", allTours: "← Paseos", seeTours: "Ver paseos", from: "Desde", pp: "por persona", book: "Reservar", bookWa: "Reservar por WhatsApp", reviews: "Reseñas en Google", photo: "foto de un paseo con Ramon Guia RJ", faq: "Preguntas frecuentes", hi: "¡Hola Ramon! Quiero saber más sobre los paseos.",
      tourTitle: "{n} con guía y fotos", trailTitle: "Sendero {n} con guía y fotos", tourDesc: "{n} en Río de Janeiro con guía acreditado y fotos profesionales. Desde {p} por persona. Reserva por WhatsApp.", trailDesc: "Sendero {n} en Río de Janeiro con guía acreditado, seguro y fotos. Desde {p} por persona. Reserva por WhatsApp.",
      bookMsg: "¡Hola Ramon! Quiero reservar: {n}.\nFecha: \nPersonas: \nHotel/barrio: " }
  },
  home: {
    pt: { title: "Ramon Guia RJ | Tours com fotos e trilhas no Rio de Janeiro", desc: "Tours privativos com guia credenciado e fotos profissionais no Rio: Cristo, Pão de Açúcar, nascer do sol no Dona Marta e trilhas. Busca no hotel." },
    en: { title: "Ramon Guia RJ | Private photo tours & hikes in Rio de Janeiro", desc: "Private tours with a licensed guide and professional photos in Rio: Christ the Redeemer, Sugarloaf, Dona Marta sunrise and hikes. Hotel pick-up." },
    es: { title: "Ramon Guia RJ | Tours con fotos y senderos en Río de Janeiro", desc: "Tours privados con guía acreditado y fotos profesionales en Río: Cristo, Pan de Azúcar, amanecer en Dona Marta y senderos. Te busco en el hotel." }
  },
  // Nomes dos passeios em inglês e espanhol (o português vem do data.js)
  names: {
    "um-dia-no-rio": { en: "A Day in Rio", es: "Un día en Río" },
    "rio-completo": { en: "Complete Rio", es: "Río Completo" },
    "mirante-dona-marta": { en: "Dona Marta Lookout", es: "Mirador Dona Marta" },
    "pao-de-acucar": { en: "Sugarloaf Mountain", es: "Pan de Azúcar" },
    "cristo-redentor": { en: "Christ the Redeemer", es: "Cristo Redentor" },
    "jardim-botanico": { en: "Botanical Garden", es: "Jardín Botánico" },
    "escadaria-selaron-e-arcos-da-lapa": { en: "Selarón Steps & Lapa Arches", es: "Escalera Selarón y Arcos de Lapa" },
    "favela-tour-vidigal": { en: "Vidigal Favela Tour" },
    "favela-tour-rocinha": { en: "Rocinha Favela Tour" },
    "descubra-o-rio": { en: "Discover Rio", es: "Descubre Río" },
    "morro-dois-irmaos": { en: "Dois Irmãos Hill" }
  },
  intro: {
    "rio-completo": { pt: "Um dia inteiro no Rio do seu jeito: você escolhe 3 pontos, eu busco no hotel e cuido do roteiro. Escolha fotos de câmera profissional ou de iPhone.", en: "A full day in Rio your way: pick 3 spots, I pick you up at the hotel and plan the route. Choose professional camera or iPhone photos.", es: "Un día entero en Río a tu manera: eliges 3 puntos, te busco en el hotel y organizo el recorrido. Elige fotos con cámara profesional o con iPhone." },
    "um-dia-no-rio": { pt: "Monte o seu dia no Rio escolhendo 2 pontos. Busca no hotel, roteiro planejado e fotos do começo ao fim.", en: "Build your day in Rio by picking 2 spots. Hotel pick-up, a planned route and photos from start to finish.", es: "Arma tu día en Río eligiendo 2 puntos. Te busco en el hotel, recorrido planificado y fotos de principio a fin." },
    "mirante-dona-marta": { pt: "O Mirante Dona Marta, no alto de Botafogo, tem uma das vistas mais completas do Rio: Pão de Açúcar, Baía de Guanabara e o Cristo logo acima. No nascer do sol, a luz fica perfeita para fotos.", en: "Dona Marta Lookout, high above Botafogo, has one of the most complete views of Rio: Sugarloaf, Guanabara Bay and Christ the Redeemer right above. At sunrise the light is perfect for photos.", es: "El Mirador Dona Marta, en lo alto de Botafogo, tiene una de las vistas más completas de Río: Pan de Azúcar, la Bahía de Guanabara y el Cristo justo arriba. Al amanecer, la luz es perfecta para fotos." },
    "parque-lage": { pt: "O Parque Lage, aos pés do Corcovado, é famoso pelo palacete com piscina no pátio cercado pela mata — um dos cenários mais fotografados do Rio.", en: "Parque Lage, at the foot of Corcovado, is famous for its mansion with a courtyard pool surrounded by rainforest — one of the most photographed spots in Rio.", es: "El Parque Lage, al pie del Corcovado, es famoso por su palacete con piscina en el patio rodeado de selva: uno de los escenarios más fotografiados de Río." },
    "pao-de-acucar": { pt: "O Bondinho do Pão de Açúcar sobe pelo Morro da Urca até o topo, com vista para Copacabana, Botafogo, a Baía de Guanabara e o Cristo Redentor.", en: "The Sugarloaf cable car goes up via Urca Hill to the top, with views of Copacabana, Botafogo, Guanabara Bay and Christ the Redeemer.", es: "El teleférico del Pan de Azúcar sube por el Morro da Urca hasta la cima, con vista a Copacabana, Botafogo, la Bahía de Guanabara y el Cristo Redentor." },
    "cristo-redentor": { pt: "O Cristo Redentor, no alto do Corcovado, é uma das Sete Maravilhas do Mundo Moderno. A subida é de van, com o ingresso incluso.", en: "Christ the Redeemer, on top of Corcovado, is one of the New Seven Wonders of the World. We go up by van, ticket included.", es: "El Cristo Redentor, en lo alto del Corcovado, es una de las Siete Maravillas del Mundo Moderno. Subimos en van, con la entrada incluida." },
    "jardim-botanico": { pt: "O Jardim Botânico do Rio, criado em 1808, tem a famosa aleia de palmeiras imperiais, orquidário e lagos com vitórias-régias.", en: "Rio's Botanical Garden, founded in 1808, has the famous avenue of imperial palms, an orchid house and ponds with giant water lilies.", es: "El Jardín Botánico de Río, creado en 1808, tiene la famosa avenida de palmeras imperiales, orquideario y lagos con victorias regias." },
    "aquario": { pt: "O AquaRio, na região portuária, é o maior aquário marinho da América do Sul, com o túnel de tubarões como destaque.", en: "AquaRio, in the port area, is the largest marine aquarium in South America — the shark tunnel is the highlight.", es: "El AquaRio, en la zona portuaria, es el mayor acuario marino de Sudamérica, con el túnel de tiburones como destaque." },
    "escadaria-selaron-e-arcos-da-lapa": { pt: "A Escadaria Selarón liga a Lapa a Santa Teresa e é coberta por azulejos do mundo inteiro, obra do artista Jorge Selarón. Os Arcos da Lapa ficam a poucos passos.", en: "The Selarón Steps connect Lapa to Santa Teresa and are covered in tiles from all over the world, the work of artist Jorge Selarón. The Lapa Arches are a few steps away.", es: "La Escalera Selarón une Lapa con Santa Teresa y está cubierta de azulejos de todo el mundo, obra del artista Jorge Selarón. Los Arcos de Lapa están a pocos pasos." },
    "favela-tour-vidigal": { pt: "O Vidigal, entre o Leblon e São Conrado, tem vistas incríveis do mar e do Morro Dois Irmãos. Um passeio pela comunidade para conhecer a história e os mirantes.", en: "Vidigal, between Leblon and São Conrado, has amazing views of the ocean and Dois Irmãos Hill. A walk through the community to learn its history and see its lookouts.", es: "Vidigal, entre Leblon y São Conrado, tiene vistas increíbles del mar y del Morro Dois Irmãos. Un paseo por la comunidad para conocer su historia y sus miradores." },
    "favela-tour-rocinha": { pt: "A Rocinha, entre a Gávea e São Conrado, é uma das maiores favelas do Brasil. O passeio mostra o dia a dia, a história e os mirantes da comunidade.", en: "Rocinha, between Gávea and São Conrado, is one of the largest favelas in Brazil. The tour shows daily life, history and the community's lookouts.", es: "La Rocinha, entre Gávea y São Conrado, es una de las mayores favelas de Brasil. El paseo muestra el día a día, la historia y los miradores de la comunidad." },
    "arraial-do-cabo": { pt: "Arraial do Cabo, na Região dos Lagos, é conhecido pelas águas cristalinas. Saída do seu hotel, passeio de escuna e fotos do dia inteiro.", en: "Arraial do Cabo, in the Lakes Region, is known for its crystal-clear water. Pick-up at your hotel, a schooner trip and photos all day.", es: "Arraial do Cabo, en la Región de los Lagos, es conocido por sus aguas cristalinas. Salida desde tu hotel, paseo en goleta y fotos todo el día." },
    "angra-dos-reis": { pt: "Angra dos Reis, na Costa Verde, tem centenas de ilhas e praias de água calma. Passeio de lancha, exclusiva ou compartilhada, com fotos e vídeos.", en: "Angra dos Reis, on the Green Coast, has hundreds of islands and calm-water beaches. Private or shared boat trip, with photos and videos.", es: "Angra dos Reis, en la Costa Verde, tiene cientos de islas y playas de aguas tranquilas. Paseo en lancha, exclusiva o compartida, con fotos y videos." },
    "descubra-o-rio": { pt: "Dona Marta, Cristo, Mirante dos Prazeres e Escadaria Selarón em um só dia, com busca no hotel e fotos e vídeos de iPhone.", en: "Dona Marta, Christ the Redeemer, Prazeres Lookout and the Selarón Steps in one day, with hotel pick-up and iPhone photos and videos.", es: "Dona Marta, Cristo, Mirador dos Prazeres y Escalera Selarón en un solo día, con traslado desde el hotel y fotos y videos de iPhone." },
    "morro-dois-irmaos": { pt: "Trilha que começa no Vidigal e termina no topo do Morro Dois Irmãos, com vista para Leblon, Ipanema, a Lagoa e a Pedra da Gávea.", en: "A hike that starts in Vidigal and ends on top of Dois Irmãos Hill, with views of Leblon, Ipanema, the Lagoon and Pedra da Gávea.", es: "Sendero que empieza en Vidigal y termina en la cima del Morro Dois Irmãos, con vista a Leblon, Ipanema, la Laguna y la Pedra da Gávea." },
    "pedra-da-gavea": { pt: "A Pedra da Gávea, com 844 m, é um dos maiores monólitos à beira-mar do mundo. Trilha desafiadora, com trecho de escalada e vista de tirar o fôlego.", en: "Pedra da Gávea, at 844 m, is one of the largest seaside monoliths in the world. A challenging hike with a scrambling section and a breathtaking view.", es: "La Pedra da Gávea, con 844 m, es uno de los mayores monolitos junto al mar del mundo. Sendero exigente, con un tramo de escalada y una vista impresionante." },
    "pedra-do-telegrafo": { pt: "A Pedra do Telégrafo, em Guaratiba, é famosa pela foto em que você parece pendurado no penhasco sobre o mar.", en: "Pedra do Telégrafo, in Guaratiba, is famous for the photo where you seem to hang off a cliff above the sea.", es: "La Pedra do Telégrafo, en Guaratiba, es famosa por la foto en la que pareces colgado del acantilado sobre el mar." },
    "pedra-bonita": { pt: "A Pedra Bonita, em São Conrado, é uma trilha curta com vista para a Pedra da Gávea e as praias de São Conrado e da Barra.", en: "Pedra Bonita, in São Conrado, is a short hike with views of Pedra da Gávea and the beaches of São Conrado and Barra.", es: "La Pedra Bonita, en São Conrado, es un sendero corto con vista a la Pedra da Gávea y a las playas de São Conrado y Barra." }
  },
  shoot: {
    images: ["g-ensaio-1", "g-ensaio-2", "g-ensaio-3", "ensaio", "g-ensaio-4", "g-ensaio-5"],
    price: 599.90,
    pt: { short: "Ensaio fotográfico", h1: "Ensaio fotográfico no Rio de Janeiro", title: "Ensaio fotográfico de casal no Rio de Janeiro | Ramon Guia RJ", desc: "Ensaio externo de 1 hora na Praia Vermelha ou em Ipanema, com planejamento, orientação de figurino e 20 fotos com edição premium. R$ 599,90.",
      intro: "Um ensaio externo de 1 hora em cenários como a Praia Vermelha e Ipanema. Antes da sessão a gente conversa pelo WhatsApp para planejar o ensaio e escolher o figurino.",
      price: "<b>R$ 599,90</b> por ensaio (casal)", cta: "Agendar pelo WhatsApp",
      items: ["1 hora de ensaio", "Planejamento da sessão e orientação de figurino", "20 fotos com edição e tratamento premium", "50 a 100 fotos entregues em formato digital", "Locações: Praia Vermelha e Ipanema (outros lugares a combinar)"],
      note: "Pagamento: Pix ou cartão de crédito.", msg: "Olá Ramon! Quero agendar um ensaio fotográfico.\nData: \nPessoas: \nLocal preferido: " },
    en: { short: "Photo shoot", h1: "Photo shoot in Rio de Janeiro", title: "Couple photo shoot in Rio de Janeiro | Ramon Guia RJ", desc: "1-hour outdoor photo shoot at Praia Vermelha or Ipanema, with planning, outfit guidance and 20 premium-edited photos. R$ 599.90.",
      intro: "A 1-hour outdoor photo shoot in places like Praia Vermelha and Ipanema. Before the session we chat on WhatsApp to plan the shoot and choose your outfits.",
      price: "<b>R$ 599,90</b> per shoot (couple)", cta: "Book on WhatsApp",
      items: ["1-hour photo shoot", "Session planning and outfit guidance", "20 photos with premium editing", "50 to 100 photos delivered digitally", "Locations: Praia Vermelha and Ipanema (other places on request)"],
      note: "Payment: Pix or credit card.", msg: "Hi Ramon! I'd like to book a photo shoot.\nDate: \nPeople: \nPreferred location: " },
    es: { short: "Sesión de fotos", h1: "Sesión de fotos en Río de Janeiro", title: "Sesión de fotos de pareja en Río de Janeiro | Ramon Guia RJ", desc: "Sesión de fotos de 1 hora en Praia Vermelha o Ipanema, con planificación, orientación de vestuario y 20 fotos con edición premium. R$ 599,90.",
      intro: "Una sesión de fotos al aire libre de 1 hora en lugares como Praia Vermelha e Ipanema. Antes, hablamos por WhatsApp para planificar la sesión y elegir el vestuario.",
      price: "<b>R$ 599,90</b> por sesión (pareja)", cta: "Reservar por WhatsApp",
      items: ["1 hora de sesión", "Planificación de la sesión y orientación de vestuario", "20 fotos con edición premium", "De 50 a 100 fotos entregadas en formato digital", "Lugares: Praia Vermelha e Ipanema (otros a coordinar)"],
      note: "Pago: Pix o tarjeta de crédito.", msg: "¡Hola Ramon! Quiero reservar una sesión de fotos.\nFecha: \nPersonas: \nLugar preferido: " }
  },
  transfer: {
    images: [],
    // Valores por carro (tabela do Ramon, dez/2026)
    price: 150,
    rates: [
      { ap: "Galeão (GIG)", rows: [["zs", 200, 225, 250], ["barra", 250, 275, 300], ["recreio", 300, 325, 350]] },
      { ap: "Santos Dumont (SDU)", rows: [["zs", 150, 200, 250], ["barra", 200, 250, 300]] }
    ],
    pt: { short: "Transfer", h1: "Transfer aeroporto ↔ hotel no Rio de Janeiro", title: "Transfer do aeroporto Galeão e Santos Dumont no Rio | Ramon Guia RJ", desc: "Transfer do Galeão (GIG) ou Santos Dumont (SDU) para hotéis no Centro, Zona Sul, Barra e Recreio, com motoristas de confiança. Bate e volta para Angra e Búzios.",
      intro: "Busca no Galeão (GIG) ou no Santos Dumont (SDU) com motoristas de confiança, até o seu hotel no Centro, na Zona Sul, na Barra ou no Recreio. Também fazemos bate e volta para Angra dos Reis, Arraial do Cabo, Cabo Frio e Búzios.",
      cta: "Reservar pelo WhatsApp", price: "A partir de <b>R$ 150</b> por carro",
      tbl: { h: ["Destino", "Até 4 pessoas", "Até 6 pessoas", "7 pessoas"], per: "Valores por carro (total do grupo, não por pessoa)", zs: "Centro e Zona Sul", barra: "Barra da Tijuca", recreio: "Recreio" },
      items: ["Receptivo com plaquinha: te espero no desembarque com o seu nome (+ R$ 100)", "Veículos: SUV ou executivo (até 4 pessoas), Spin (até 7) ou Doblò (até 8)", "Espera inclusa: 1 h em voo doméstico e 1 h 30 em internacional; depois, R$ 50 por hora", "Reserva: sinal de 30% e o restante no embarque", "Com 48 h de antecedência, dá para remarcar a data", "Bate e volta para Angra, Arraial, Cabo Frio e Búzios: valor sob consulta"],
      note: "Informe o número e o tamanho das malas ao reservar.", msg: "Olá Ramon! Quero um transfer.\nTrajeto (ex.: Galeão → hotel): \nData e horário do voo: \nNúmero do voo: \nPessoas: \nMalas (quantidade e tamanho): \nHotel: " },
    en: { short: "Transfer", h1: "Airport ↔ hotel transfer in Rio de Janeiro", title: "Rio airport transfer (Galeão & Santos Dumont) | Ramon Guia RJ", desc: "Private transfer from Galeão (GIG) or Santos Dumont (SDU) to hotels Downtown, in the South Zone, Barra and Recreio. Day trips to Angra and Búzios.",
      intro: "Pick-up at Galeão (GIG) or Santos Dumont (SDU) airport with trusted drivers, to your hotel Downtown, in the South Zone, Barra or Recreio. We also do day trips to Angra dos Reis, Arraial do Cabo, Cabo Frio and Búzios.",
      cta: "Book on WhatsApp", price: "From <b>R$ 150</b> per car",
      tbl: { h: ["Destination", "Up to 4 people", "Up to 6 people", "7 people"], per: "Prices per car (whole group, not per person)", zs: "Downtown & South Zone", barra: "Barra da Tijuca", recreio: "Recreio" },
      items: ["Meet & greet: I wait for you at arrivals with your name sign (+ R$ 100)", "Vehicles: SUV or executive car (up to 4 people), Spin (up to 7) or Doblò (up to 8)", "Waiting time included: 1 h for domestic and 1 h 30 for international flights; after that, R$ 50 per hour", "Booking: 30% deposit, the rest on pick-up", "You can reschedule with 48 h notice", "Day trips to Angra, Arraial, Cabo Frio and Búzios: price on request"],
      note: "Please tell us the number and size of your bags when booking.", msg: "Hi Ramon! I'd like a transfer.\nRoute (e.g. Galeão → hotel): \nFlight date and time: \nFlight number: \nPeople: \nLuggage (number and size): \nHotel: " },
    es: { short: "Traslado", h1: "Traslado aeropuerto ↔ hotel en Río de Janeiro", title: "Traslado desde el aeropuerto Galeão y Santos Dumont en Río | Ramon Guia RJ", desc: "Traslado privado desde Galeão (GIG) o Santos Dumont (SDU) a hoteles en el Centro, Zona Sur, Barra y Recreio. Ida y vuelta a Angra y Búzios.",
      intro: "Te buscamos en el aeropuerto Galeão (GIG) o Santos Dumont (SDU) con choferes de confianza, hasta tu hotel en el Centro, la Zona Sur, Barra o Recreio. También hacemos ida y vuelta a Angra dos Reis, Arraial do Cabo, Cabo Frio y Búzios.",
      cta: "Reservar por WhatsApp", price: "Desde <b>R$ 150</b> por auto",
      tbl: { h: ["Destino", "Hasta 4 personas", "Hasta 6 personas", "7 personas"], per: "Precios por auto (total del grupo, no por persona)", zs: "Centro y Zona Sur", barra: "Barra da Tijuca", recreio: "Recreio" },
      items: ["Recepción con cartel: te espero en la llegada con tu nombre (+ R$ 100)", "Vehículos: SUV o ejecutivo (hasta 4 personas), Spin (hasta 7) o Doblò (hasta 8)", "Espera incluida: 1 h en vuelos nacionales y 1 h 30 en internacionales; después, R$ 50 por hora", "Reserva: seña del 30% y el resto al embarcar", "Con 48 h de anticipación, puedes cambiar la fecha", "Ida y vuelta a Angra, Arraial, Cabo Frio y Búzios: precio a consultar"],
      note: "Indica la cantidad y el tamaño de las maletas al reservar.", msg: "¡Hola Ramon! Quiero un traslado.\nRecorrido (ej.: Galeão → hotel): \nFecha y hora del vuelo: \nNúmero de vuelo: \nPersonas: \nEquipaje (cantidad y tamaño): \nHotel: " }
  }
};

// Página de links do chaveiro NFC (ramonguiarj.com/links)
module.exports.linksPage = String.raw`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ramon Guia RJ · Links</title>
<meta name="claude:search" content="Página de links do Ramon Guia RJ, guia de turismo e fotógrafo no Rio de Janeiro. O visitante toca em botões para abrir o site, o Instagram, deixar uma avaliação no Google, ver a chave Pix e outros atalhos. Visual verde-escuro com destaque verde-limão, foto no Cristo Redentor no topo, como um link na bio ou cartão digital.">
<meta name="theme-color" content="#0a2620">
<meta name="description" content="Site, Instagram, avaliações no Google, Pix e contato do Ramon Guia RJ, guia de turismo e fotógrafo no Rio.">
<link rel="canonical" href="https://ramonguiarj.com/links/">
<meta property="og:title" content="Ramon Guia RJ · Links"><meta property="og:image" content="https://ramonguiarj.com/img/ramon-cristo.jpg"><link rel="apple-touch-icon" href="/img/logo.png">
<link rel="icon" href="/img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{color-scheme:dark;--bg:#0a2620;--bg2:#0f332b;--card:#123a31;--line:#1f5446;--cream:#f2ecd6;--lime:#9bff1f;--muted:#b9c7bd;--ink:#06241c}
*{box-sizing:border-box;min-width:0}
html,body{margin:0}
body{background:var(--bg);color:var(--cream);font:16px/1.5 Montserrat,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-x:clip}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer}
.page{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column}
.preview{background:var(--cream);color:var(--ink);font-size:14px;font-weight:600;padding:12px 16px;line-height:1.4}
.hero{position:relative;height:46vh;min-height:330px;max-height:470px;overflow:hidden}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 62%}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,38,32,0) 35%,rgba(10,38,32,.7) 72%,var(--bg) 100%)}
.lang{position:absolute;top:14px;right:14px;z-index:2;display:flex;gap:2px;background:rgba(6,36,28,.72);backdrop-filter:blur(6px);padding:4px;border-radius:999px}
.lang button{background:none;border:0;font-size:13px;font-weight:700;padding:8px 11px;border-radius:999px;min-height:36px}
.lang button.on{background:var(--cream);color:var(--ink)}
.id{position:relative;z-index:1;margin-top:-118px;padding:0 20px;text-align:center}
.id img{width:132px;margin:0 auto 6px}
h1{font-size:32px;line-height:1.05;margin:0 0 6px;font-weight:800}
.tag{margin:0;color:var(--muted);font-size:15px}
.links{padding:24px 18px 8px;display:grid;gap:12px}
.l{display:flex;align-items:center;gap:14px;width:100%;min-height:60px;padding:10px 18px 10px 12px;border-radius:18px;background:var(--card);border:1px solid var(--line);text-align:left;font-weight:700;font-size:16px;transition:transform .15s,border-color .15s}
.l:active{transform:scale(.98)}
.l:hover,.l:focus-visible{border-color:var(--cream);outline:none}
.l .ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--bg2);color:var(--lime)}
.l .ic svg{width:22px;height:22px}
.l .tx{flex:1}
.l small{display:block;font-weight:500;font-size:13px;color:var(--muted);margin-top:1px}
.l.main{background:var(--cream);color:var(--ink);border-color:var(--cream)}
.l.main .ic{background:var(--ink);color:var(--lime)}
.l.main small{color:#4d5f55}
.opt{font-size:11px;font-weight:700;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:3px 8px;flex:none}
.sec{margin:14px 4px 0;font-size:14px;font-weight:700;color:var(--muted)}
footer{margin-top:auto;padding:28px 20px 34px;text-align:center;color:var(--muted);font-size:13px}
footer b{color:var(--cream)}
.sheet{position:fixed;inset:0;z-index:10;display:none;align-items:flex-end;justify-content:center;background:rgba(3,18,14,.66)}
.sheet.open{display:flex}
.box{width:100%;max-width:480px;max-height:92vh;overflow-y:auto;background:var(--bg2);border-radius:24px 24px 0 0;padding:22px 20px 28px;border-top:3px solid var(--cream)}
.box h2{margin:0 0 4px;font-size:22px}
.box p{margin:0 0 14px;color:var(--muted);font-size:14px}
.key{background:var(--bg);border:1px dashed var(--cream);border-radius:14px;padding:14px;font-weight:700;font-size:17px;overflow-wrap:anywhere;text-align:center}
.who{font-size:14px;color:var(--muted);text-align:center;margin:8px 0 16px}
.qr{width:170px;height:170px;margin:0 auto 12px;border-radius:12px;background:#fff;padding:6px}
.col{display:grid;gap:10px}
.btn{min-height:50px;border-radius:999px;border:0;font-weight:800;background:var(--cream);color:var(--ink)}
.btn.g{background:none;border:2px solid var(--line);color:var(--cream)}
.ok{text-align:center;font-size:14px;color:var(--cream);min-height:21px;margin-top:10px}
@media(prefers-reduced-motion:reduce){.l{transition:none}}
</style>
</head>
<body>
<div class="page">
  <div class="preview" id="preview">Prévia para você escolher. Os 4 botões creme são os que você pediu. Os marcados "opcional" você escolhe se ficam.</div>
  <header class="hero">
    <img src="/img/ramon-cristo.jpg" alt="Ramon com a câmera em frente ao Cristo Redentor">
    <div class="lang" id="lang"><button data-l="pt">PT</button><button data-l="en">EN</button><button data-l="es">ES</button></div>
  </header>
  <div class="id">
    <img src="/img/logo.png" alt="Ramon Guia RJ">
    <h1>Ramon Guia RJ</h1>
    <p class="tag" id="tag"></p>
  </div>
  <nav class="links" id="links"></nav>
  <footer><b>Ramon Viana</b> · <span id="foot"></span></footer>
</div>

<div class="sheet" id="pix" role="dialog" aria-modal="true" aria-labelledby="pixT">
  <div class="box">
    <h2 id="pixT"></h2>
    <p id="pixP"></p>
    <img class="qr" src="data:image/png;base64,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" alt="QR code Pix">
    <div class="key" id="pixK"></div>
    <div class="who" id="pixW"></div>
    <div class="col"><button class="btn" id="pixCode"></button><button class="btn g" id="pixC"></button><button class="btn g" id="pixX"></button></div>
    <div class="ok" id="pixOk" aria-live="polite"></div>
  </div>
</div>

<script>
{
const PREVIEW = false;
const PIX = { key: "fa217e55-f0b8-4890-aa63-09fcdcaa6d4b", name: "Ramon Viana Barbosa Moura", code: "00020126580014BR.GOV.BCB.PIX0136fa217e55-f0b8-4890-aa63-09fcdcaa6d4b5204000053039865802BR5925RAMON VIANA BARBOSA MOURA6014RIO DE JANEIRO62070503***6304D051" };
const WA = "5521966626398";

const T = {
  pt: { tag: "Guia de turismo e fotógrafo no Rio", foot: "Obrigado por passear comigo!", opt: "opcional", more: "Mais atalhos",
    site: ["Site", "Passeios, ensaios e transfer"], ig: ["Instagram", "@ramonguiarj"], rev: ["Avaliar no Google", "Conta como foi o seu passeio"], pix: ["Pix", "Ver e copiar a chave"],
    wa: ["WhatsApp", "Fale comigo"], book: ["Reservar passeio", "Escolha roteiro e data"], tt: ["TikTok", "@ramonguiarj"], tips: ["Dicas do Rio", "Restaurantes, praias e roteiros"], vcf: ["Salvar contato", "Guarde meu número no celular"],
    pixT: "Pagar com Pix", pixP: "Copie o código e cole no app do seu banco, em Pix copia e cola. Ou escaneie o QR de outro celular.", pixW: "Em nome de ", code: "Copiar código Pix", copy: "Copiar chave", close: "Fechar", copied: "Copiado! Agora é só colar no app do banco.", fail: "Não deu para copiar. Toque e segure a chave para copiar.",
    waMsg: "Olá Ramon!" },
  en: { tag: "Tour guide and photographer in Rio", foot: "Thanks for touring with me!", opt: "optional", more: "More",
    site: ["Website", "Tours, photo shoots and transfers"], ig: ["Instagram", "@ramonguiarj"], rev: ["Review on Google", "Tell others about your tour"], pix: ["Pix", "See and copy the key"],
    wa: ["WhatsApp", "Message me"], book: ["Book a tour", "Pick a tour and a date"], tt: ["TikTok", "@ramonguiarj"], tips: ["Rio tips", "Restaurants, beaches and itineraries"], vcf: ["Save contact", "Keep my number on your phone"],
    pixT: "Pay with Pix", pixP: "Copy the code and paste it in your Brazilian bank app under Pix copia e cola. Or scan the QR code from another phone.", pixW: "Account name: ", code: "Copy Pix code", copy: "Copy key", close: "Close", copied: "Copied! Now paste it in your bank app.", fail: "Couldn't copy. Press and hold the key to copy it.",
    waMsg: "Hi Ramon!" },
  es: { tag: "Guía de turismo y fotógrafo en Río", foot: "¡Gracias por pasear conmigo!", opt: "opcional", more: "Más atajos",
    site: ["Sitio web", "Paseos, sesiones de fotos y traslados"], ig: ["Instagram", "@ramonguiarj"], rev: ["Opinar en Google", "Cuenta cómo fue tu paseo"], pix: ["Pix", "Ver y copiar la clave"],
    wa: ["WhatsApp", "Escríbeme"], book: ["Reservar paseo", "Elige paseo y fecha"], tt: ["TikTok", "@ramonguiarj"], tips: ["Tips de Río", "Restaurantes, playas y paseos"], vcf: ["Guardar contacto", "Guarda mi número en el celular"],
    pixT: "Pagar con Pix", pixP: "Copia el código y pégalo en la app de tu banco brasileño, en Pix copia e cola. O escanea el QR desde otro celular.", pixW: "A nombre de ", code: "Copiar código Pix", copy: "Copiar clave", close: "Cerrar", copied: "¡Copiado! Ahora pégalo en la app del banco.", fail: "No se pudo copiar. Mantén presionada la clave para copiarla.",
    waMsg: "¡Hola Ramon!" }
};

const I = {
  site: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  rev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
  pix: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3l4.2 4.2-4.2 4.2-4.2-4.2zM12 12.6l4.2 4.2L12 21l-4.2-4.2zM3 12l4.2-4.2 4.2 4.2-4.2 4.2zM12.6 12l4.2-4.2L21 12l-4.2 4.2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.5-2-1.5-2.4-2.5l.8-1-1-2z" fill="currentColor" stroke="none"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 3h3c.3 2 1.6 3.4 3.6 3.7v3a7 7 0 0 1-3.6-1.1v6.3A5.9 5.9 0 1 1 11 9v3.1a2.9 2.9 0 1 0 3 2.9z"/></svg>',
  tips: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  vcf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="8" r="4"/><path d="M2.5 20a7.5 7.5 0 0 1 13.7-4.2M19 14v6M16 17h6"/></svg>'
};

const VCF = "data:text/vcard;charset=utf-8," + encodeURIComponent("BEGIN:VCARD\nVERSION:3.0\nN:Viana;Ramon;;;\nFN:Ramon Guia RJ\nORG:Ramon Guia RJ\nTEL;TYPE=CELL:+5521966626398\nURL:https://ramonguiarj.com\nEND:VCARD\n");

const L = [
  { id: "site", main: 1, href: { pt: "https://ramonguiarj.com/", en: "https://ramonguiarj.com/en/", es: "https://ramonguiarj.com/es/" } },
  { id: "ig", main: 1, href: "https://www.instagram.com/ramonguiarj/" },
  { id: "rev", main: 1, href: "https://g.co/kgs/GFY3wLH" },
  { id: "pix", main: 1, pix: 1 },
  { id: "wa", href: l => "https://wa.me/" + WA + "?text=" + encodeURIComponent(T[l].waMsg) },
  { id: "book", href: "https://reservasfluida.com.br/g/ramonguiarj" },
  { id: "tt", href: "https://www.tiktok.com/@ramonguiarj" },
  { id: "tips", href: "https://dicas.ramonguiarj.com/" },
  { id: "vcf", href: VCF }
];

const $ = i => document.getElementById(i);
let lang = "pt";
try { lang = localStorage.getItem("rg-lang") || ""; } catch (e) {}
if (!T[lang]) { const n = (navigator.language || "pt").slice(0, 2); lang = T[n] ? n : "en"; }
if (!PREVIEW) $("preview").remove();

const item = (x, t) => {
  const h = typeof x.href === "function" ? x.href(lang) : (x.href && x.href[lang]) || x.href;
  const inner = '<span class="ic">' + I[x.id] + '</span><span class="tx">' + t[x.id][0] + "<small>" + t[x.id][1] + "</small></span>" + (PREVIEW && !x.main ? '<span class="opt">' + t.opt + "</span>" : "");
  const cls = "l" + (x.main ? " main" : "");
  return x.pix ? '<button class="' + cls + '" id="pixB">' + inner + "</button>"
    : '<a class="' + cls + '" href="' + h + '"' + (x.id === "vcf" ? ' download="ramon-guia-rj.vcf"' : ' target="_blank" rel="noopener"') + ">" + inner + "</a>";
};

function render() {
  const t = T[lang];
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  $("tag").textContent = t.tag; $("foot").textContent = t.foot;
  const main = L.filter(x => x.main), rest = L.filter(x => !x.main);
  $("links").innerHTML = main.map(x => item(x, t)).join("") + (rest.length ? '<div class="sec">' + t.more + "</div>" + rest.map(x => item(x, t)).join("") : "");
  document.querySelectorAll("#lang button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
  $("pixT").textContent = t.pixT; $("pixP").textContent = t.pixP; $("pixK").textContent = PIX.key;
  $("pixW").textContent = t.pixW + PIX.name; $("pixC").textContent = t.copy; $("pixCode").textContent = t.code; $("pixX").textContent = t.close;
  $("pixB").onclick = () => { $("pixOk").textContent = ""; $("pix").classList.add("open"); $("pixCode").focus(); };
}

$("lang").onclick = e => { const l = e.target.dataset && e.target.dataset.l; if (!l) return; lang = l; try { localStorage.setItem("rg-lang", l); } catch (er) {} render(); };
const close = () => $("pix").classList.remove("open");
$("pixX").onclick = close;
$("pix").onclick = e => { if (e.target === $("pix")) close(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
const copy = async txt => {
  try { await navigator.clipboard.writeText(txt); $("pixOk").textContent = T[lang].copied; }
  catch (e) { $("pixOk").textContent = T[lang].fail; const r = document.createRange(); r.selectNodeContents($("pixK")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
};
$("pixC").onclick = () => copy(PIX.key);
$("pixCode").onclick = () => copy(PIX.code);
render();
}
</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
