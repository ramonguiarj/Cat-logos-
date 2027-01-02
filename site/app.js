(function () {
  var D = window.RG_DATA;
  var WA = D.whatsapp;
  var IMG = "/img/";
  // vídeo direto do CDN (o iPhone precisa receber o vídeo em partes)
  var VCDN = "https://cdn.jsdelivr.net/gh/ramonguiarj/cat-logos-@8494079158d8608d5aa0946e39ae0d21d84b0629/img/";
  var T = {
    pt: {
      vCam: "📷 Câmera", vCel: "📱 Celular", g_passeios: "Passeios", g_pacotes: "Pacotes", g_trilhas: "Trilhas", optPasS: "Um ponto turístico, com câmera profissional", optPacS: "2 ou 3 pontos em um dia", ptsN: "{n} pontos", ptsHow: "Quantos pontos?", ptsPick: "Escolha {n} pontos", ptsCount: "{k} de {n} escolhidos", waSpots: "Pontos", spotList: ["Cristo Redentor", "Escadaria Selarón", "Museu do Amanhã", "Mirante Dona Marta", "Jardim Botânico", "Bondinho Pão de Açúcar (ingresso não incluso)", "AquaRio", "Maracanã"], how: "Como funciona", howS: ["Escolha o passeio", "Envie o pedido pelo WhatsApp", "Garanta com 40% de sinal no Pix", "Receba o voucher e curta o Rio"],
      howD: ["Compare roteiros, fotos e valores no catálogo.", "Data, pessoas e hotel já vão prontos na mensagem.", "O restante você paga no dia do passeio.", "Busco você no hotel e cuido das fotos."],
      moments: "Momentos reais dos nossos passeios", badges: { breakfast: "☕ Café da manhã", cristoVan: "🎟️ Ingresso do Cristo", camPhotos: "📷 Câmera profissional", sunrise: "🌅 Nascer do sol", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Busca no hotel (Centro e Zona Sul)" },
      fromShort: "a partir de", seeTours: "Ver passeios", ctaWa: "Reservar pelo WhatsApp", featT: "Os mais procurados", seePrices: "Ver valores", perShoot: "por ensaio (casal)", shootSee: "Ver o ensaio",
      tagline: "Tours privativos com guia credenciado e fotos profissionais no Rio de Janeiro",
      trust: ["✅ Guia credenciado no Ministério do Turismo", "🎓 Formado em guia de turismo pelo Cieth", "📸 Fotografando desde 2008", "🚐 Busca no hotel (Centro e Zona Sul)"],
      cmpT: "Câmera ou celular?", cmpL: "Nos pacotes, mesmo roteiro com dois estilos de foto. Valores por pessoa para grupos de 2 a 3 pessoas.",
      cmpCam: "📷 Câmera profissional", cmpCel: "📱 Celular", cmpCamD: "Fotos de câmera profissional, editadas com cuidado. Ideal para quem quer fotos para guardar e imprimir.", cmpCelD: "Fotos e vídeos com iPhone 17 Pro Max. Prontos para postar e mais em conta.",
      revT: "O que dizem os clientes", combosT: "Pacotes combinados", baT: "Antes e depois da edição", baL: "Arraste para comparar",
      faqT: "Perguntas frequentes",
      faq: [["E se chover?", "Se o clima impedir o passeio com segurança, você escolhe entre remarcar ou receber o reembolso integral, ingresso incluso. Chuva leve ou tempo nublado não impedem o passeio. Com previsão ruim, decidimos juntos até 24h antes."],
        ["Como faço para reservar?", "Envie o pedido pelo WhatsApp e confirme com 40% de sinal no Pix (ou pagamento integral). O restante é pago no dia. Você recebe o voucher por e-mail."],
        ["Qual é a política de cancelamento?", "Mais de 30 dias antes: 90% de reembolso. De 21 a 30 dias: 50%. De 7 a 20 dias: 30%. Menos de 7 dias ou não comparecimento: sem reembolso. O reembolso é calculado sobre o valor total, limitado ao que você já pagou. Uma remarcação por reserva, pedida até 24h antes e sujeita à disponibilidade. Se eu precisar cancelar, você escolhe entre remarcar ou receber tudo de volta."],
        ["Quantas fotos eu recebo?", "Não há um número fixo: depende da luz e das condições do dia (não é um ensaio fotográfico). As fotos são entregues editadas, sem arquivos RAW, em até 7 dias úteis, com link de download disponível por 3 dias."],
        ["Os ingressos estão inclusos?", "Só o do Cristo Redentor (de van), nos passeios em que isso aparece. O do bondinho do Pão de Açúcar não está incluso em nenhum roteiro. Os outros ingressos são comprados à parte, no horário que eu indicar. O ingresso segue as regras de cada atração: compro só depois da sua confirmação e, com aviso de menos de 24h (inclusive atraso ou perda de voo) ou não comparecimento, ele não é devolvido."],
        ["Vocês buscam no hotel?", "Sim, nos passeios com transporte, para hospedagem no Centro ou na Zona Sul. Para bairros mais distantes, consulte o valor."],
        ["Quem conduz o passeio?", "Eu ou outro profissional qualificado da minha equipe, mantendo o mesmo padrão."],
        ["E se eu me atrasar?", "Há 15 minutos de tolerância. Depois disso, o passeio pode ser reduzido ou cancelado sem reembolso."],
        ["Dá para garantir céu azul e lugares vazios?", "Não. É um serviço ao ar livre: não dá para garantir céu azul, nascer do sol perfeito ou pontos turísticos vazios."],
        ["Vocês usam as minhas fotos?", "Posso usar no meu portfólio. Se preferir que não, é só avisar antes do passeio."]],
      pp: "por pessoa", ppShort: "/pessoa", vpp: "Valores por pessoa", total: "Total do grupo",
      h1: '<span class="kw">Guia de turismo e fotógrafo no Rio de Janeiro</span>Já pensou<br><em>aproveitar o máximo</em><br>da sua viagem?', insta: "Instagram", reviews: "Avaliações no Google",
      opts: "Conheça as opções disponíveis", optsLead: "Toque para ver roteiros, valores e reservar.",
      optCam: "Rio Premium Tour", optCamS: "Fotos com câmera profissional",
      optTr: "Tour de Aventura", optTrS: "Trilhas com fotos de celular",
      optCel: "Rio Essencial", optCelS: "Tour com fotos de celular",
      optEn: "Ensaios", optEnS: "Ensaio fotográfico no Rio", optTrfS: "Aeroporto ↔ hotel",
      from: "Preços a partir de", perPerson: "por pessoa", book: "Reservar", more: "Ver valores",
      catalog: "Catálogo de passeios", catalogLead: "Valores por pessoa. Nos pacotes, escolha 📷 câmera profissional ou 📱 celular e toque em Reservar.",
      qty: "Pessoas", adult: "Adulto", child: "Criança 5–11 e idosos", ask: "A consultar",
      q: { "1": "1 pessoa", "2": "2 pessoas", "3": "3 pessoas", "4": "4 pessoas", "4+": "4 ou mais", "2-3": "2 a 3 pessoas", "4-6": "4 a 6 pessoas", "min2": "Mínimo 2 pessoas" },
      pay: "<b>Formas de pagamento:</b> Pix integral · Pix sinal (40% para reservar e 60% no dia do passeio) · cartão de crédito. Nas trilhas: 10% de desconto no Pix integral e cartão em até 6x sem juros.",
      payNote: "Valores para hospedagem no Centro ou Zona Sul; bairros mais distantes, consultar. A quantidade de fotos varia conforme as condições do dia (não é um ensaio fotográfico). Após o pagamento você recebe o voucher por e-mail com o resumo e a política de cancelamento.",
      pdfs: "Prefere em PDF?", aboutT: "Me chamo Ramon Viana",
      about1: "Em julho de 2023, me formei em guia de turismo pelo Cieth. A fotografia, que já era um hobby desde a faculdade de publicidade e propaganda na Unigranrio, se tornou uma paixão. Em 2008, comprei minha primeira câmera e comecei a registrar experiências e momentos únicos.",
      about2: "Após longos anos de CLT, decidi perseguir meus sonhos e trabalhar com o que me traz felicidade. Essa paixão me faz levantar da cama, mesmo às 2 da manhã, com um sorriso no rosto.",
      cad: "N° do cadastro do Ministério do Turismo: 199.042.633-81",
      safeT: "🛡️ Viaje com segurança e tranquilidade!", safeD: "Sou guia de turismo credenciado pelo Ministério do Turismo.", safeN: "Nome", safeV: "Você pode verificar meu registro diretamente no portal oficial do Governo Federal.", safeB: "Verificar no Cadastur",
      quote: "“Sem palavras para agradecer ao Ramon pelo passeio. Ele atendeu exatamente como precisávamos, e nos proporcionou uma ótima experiência. As fotos são um show à parte, ficaram lindíssimas. Indico de olhos fechados.”",
      moreRev: "Ver mais avaliações no Google",
      fName: "Seu nome", fDate: "Data do passeio", fAdults: "Adultos", fKids: "Crianças 5–11 / idosos", fOpt: "Opção", fHotel: "Hotel ou bairro", fMsg: "Observações (pontos que quer visitar etc.)",
      est: "Estimativa", estNote: "Valor final confirmado pelo Ramon no WhatsApp.", send: "Enviar pedido no WhatsApp",
      waHi: "Olá Ramon! Quero reservar:", waTour: "Passeio", waDate: "Data", waPeople: "Pessoas", waAd: "adulto(s)", waKid: "criança(s)/idoso(s)", waHotel: "Hospedagem", waEst: "Estimativa vista no site", waObs: "Obs.", waName: "Nome",
      ensaioMsg: "Olá Ramon! Quero saber sobre os ensaios fotográficos.", hiMsg: "Olá Ramon! Quero saber mais sobre os passeios.",
      trfNote: "Transporte incluso só para hotéis no Centro e na Zona Sul. Em bairros mais distantes o valor muda: consulte a disponibilidade.",
      notes: { bondinho: "Ingresso do bondinho não incluso: estrangeiros R$210 · promoção para brasileiros R$165 · meia (estudantes e idosos) R$105.", ticketApart: "Ingresso à parte.", weather: "O roteiro pode mudar por condições do tempo, para a segurança de todos.", cristoNotIncluded: "Não incluso: ingresso do Cristo (van R$87, meia R$60; trem R$134, meia R$107 — confira o site oficial)." },
      extras: { rappel: "Adicional de rapel: + R$50 por pessoa", transport100: "Transporte: + R$100 por pessoa" },
      spots: "Pontos à escolha: Cristo Redentor, Escadaria Selarón, Museu do Amanhã, Mirante Dona Marta, Jardim Botânico, Bondinho Pão de Açúcar (ingresso não incluso), AquaRio e Maracanã."
    },
    en: {
      vCam: "📷 Camera", vCel: "📱 Phone", g_passeios: "Tours", g_pacotes: "Packages", g_trilhas: "Hikes", optPasS: "One attraction, professional camera photos", optPacS: "2 or 3 spots in one day", ptsN: "{n} spots", ptsHow: "How many spots?", ptsPick: "Pick {n} spots", ptsCount: "{k} of {n} picked", waSpots: "Spots", spotList: ["Christ the Redeemer", "Selarón Steps", "Museum of Tomorrow", "Dona Marta lookout", "Botanical Garden", "Sugarloaf cable car (ticket not included)", "AquaRio", "Maracanã"], how: "How it works", howS: ["Pick your tour", "Send your request on WhatsApp", "Secure it with a 40% Pix deposit", "Get your voucher and enjoy Rio"],
      howD: ["Compare itineraries, photos and prices.", "Date, group and hotel go ready in the message.", "Pay the rest on the day of the tour.", "Hotel pick-up and I take care of the photos."],
      moments: "Real moments from our tours", badges: { breakfast: "☕ Breakfast", cristoVan: "🎟️ Christ ticket", camPhotos: "📷 Pro camera", sunrise: "🌅 Sunrise", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Hotel pick-up (Downtown & South Zone)" },
      fromShort: "from", seeTours: "See tours", ctaWa: "Book on WhatsApp", featT: "Most booked", seePrices: "See prices", perShoot: "per shoot (couple)", shootSee: "See the shoot",
      tagline: "Private tours with a licensed guide and professional photos in Rio de Janeiro",
      trust: ["✅ Licensed by Brazil's Ministry of Tourism", "🎓 Certified tour guide (Cieth)", "📸 Photographer since 2008", "🚐 Hotel pick-up (Downtown & South Zone)"],
      cmpT: "Camera or phone?", cmpL: "On packages, same itinerary with two photo styles. Prices per person for groups of 2–3.",
      cmpCam: "📷 Professional camera", cmpCel: "📱 Phone", cmpCamD: "Professional camera photos, carefully edited. Great for keeping and printing.", cmpCelD: "Photos and videos with iPhone 17 Pro Max. Ready to post and more affordable.",
      revT: "What guests say", combosT: "Combo packages", baT: "Before and after editing", baL: "Drag to compare",
      faqT: "FAQ",
      faq: [["What if it rains?", "If the weather makes the tour unsafe, you choose between rescheduling or a full refund, tickets included. Light rain or cloudy skies don't stop the tour. If the forecast is bad, we decide together up to 24 hours before."],
        ["How do I book?", "Send your request on WhatsApp and confirm with a 40% Pix deposit (or full payment). The rest is paid on the day. You get a voucher by email."],
        ["What is the cancellation policy?", "More than 30 days before: 90% refund. 21–30 days: 50%. 7–20 days: 30%. Less than 7 days or no-show: no refund. Refunds are calculated on the total price, limited to what you have already paid. One reschedule per booking, requested at least 24 hours before and subject to availability. If I need to cancel, you choose between rescheduling or a full refund."],
        ["How many photos do I get?", "There's no fixed number — it depends on light and conditions (it's not a photo shoot). Photos are delivered edited, no RAW files, within 7 business days, with a download link valid for 3 days."],
        ["Are tickets included?", "Only Christ the Redeemer (by van), on tours that say so. The Sugarloaf cable car ticket is not included in any tour. Other tickets are bought separately, at the time I indicate. Tickets follow each attraction's rules: I only buy them after your booking is confirmed, and with less than 24 hours' notice (including a delayed or missed flight) or a no-show, they are not refunded."],
        ["Do you pick up at the hotel?", "Yes, on tours with transport, for stays Downtown or in the South Zone. Farther areas on request."],
        ["Who leads the tour?", "Me or another qualified professional from my team, with the same standard."],
        ["What if I'm late?", "There's a 15-minute tolerance. After that the tour may be shortened or cancelled without refund."],
        ["Can you guarantee blue skies and empty spots?", "No — it's an outdoor service, so blue skies, a perfect sunrise or empty attractions can't be guaranteed."],
        ["Do you use my photos?", "I may use them in my portfolio. If you'd rather I didn't, just tell me before the tour."]],
      pp: "per person", ppShort: "/person", vpp: "Prices per person", total: "Group total",
      h1: '<span class="kw">Tour guide &amp; photographer in Rio de Janeiro</span>Ready to make<br><em>the most</em><br>of your trip?', insta: "Instagram", reviews: "Google reviews",
      opts: "Choose your experience", optsLead: "Tap to see itineraries, prices and book.",
      optCam: "Rio Premium Tour", optCamS: "Professional camera photos",
      optTr: "Adventure Tour", optTrS: "Hikes with phone photos",
      optCel: "Rio Essencial", optCelS: "Tours with phone photos",
      optEn: "Photo shoots", optEnS: "Photo shoot in Rio", optTrfS: "Airport ↔ hotel",
      from: "From", perPerson: "per person", book: "Book", more: "See prices",
      catalog: "Tour catalog", catalogLead: "Prices per person (BRL). On packages, choose 📷 professional camera or 📱 phone photos, then tap Book.",
      qty: "Group", adult: "Adult", child: "Child 5–11 & seniors", ask: "On request",
      q: { "1": "1 person", "2": "2 people", "3": "3 people", "4": "4 people", "4+": "4 or more", "2-3": "2–3 people", "4-6": "4–6 people", "min2": "Minimum 2 people" },
      pay: "<b>Payment:</b> full Pix · Pix deposit (40% to book, 60% on the day) · credit card. Hikes: 10% off with full Pix and up to 6 interest-free card installments.",
      payNote: "Prices for stays in Downtown or the South Zone; farther areas on request. Number of photos depends on the day's conditions (it is not a photo shoot). After payment you get a voucher by email with the summary and cancellation policy.",
      pdfs: "Prefer PDF?", aboutT: "I'm Ramon Viana",
      about1: "In July 2023 I graduated as a licensed tour guide (Cieth). Photography, a hobby since my advertising degree at Unigranrio, became a passion — I bought my first camera in 2008 and have been capturing unique moments ever since.",
      about2: "After many years in an office job, I decided to follow my dreams and work with what makes me happy. That passion gets me out of bed even at 2 am with a smile on my face.",
      cad: "Brazilian Ministry of Tourism registration: 199.042.633-81",
      safeT: "🛡️ Travel safe and worry-free!", safeD: "I'm a tour guide licensed by Brazil's Ministry of Tourism.", safeN: "Name", safeV: "You can check my registration on the Brazilian Government's official portal.", safeB: "Check on Cadastur",
      quote: "“No words to thank Ramon for the tour. He gave us exactly what we needed and a wonderful experience. The photos are a show of their own — absolutely beautiful. Highly recommended.”",
      moreRev: "More reviews on Google",
      fName: "Your name", fDate: "Tour date", fAdults: "Adults", fKids: "Children 5–11 / seniors", fOpt: "Option", fHotel: "Hotel or neighborhood", fMsg: "Notes (spots you'd like to visit, etc.)",
      est: "Estimate", estNote: "Final price confirmed by Ramon on WhatsApp.", send: "Send request on WhatsApp",
      waHi: "Hi Ramon! I'd like to book:", waTour: "Tour", waDate: "Date", waPeople: "People", waAd: "adult(s)", waKid: "child(ren)/senior(s)", waHotel: "Staying at", waEst: "Estimate seen on the website", waObs: "Notes", waName: "Name",
      ensaioMsg: "Hi Ramon! I'd like to know about photo shoots.", hiMsg: "Hi Ramon! I'd like to know more about your tours.",
      trfNote: "Transport included only for hotels Downtown and in the South Zone. Farther neighborhoods cost more: please check availability.",
      notes: { bondinho: "Sugarloaf cable car ticket not included (foreigners R$210).", ticketApart: "Entrance ticket not included.", weather: "Itinerary may change due to weather, for everyone's safety.", cristoNotIncluded: "Not included: Christ the Redeemer ticket (van R$87; train R$134 — check the official website)." },
      extras: { rappel: "Rappel add-on: + R$50 per person", transport100: "Transport: + R$100 per person" },
      spots: "Spots to choose from: Christ the Redeemer, Selarón Steps, Museum of Tomorrow, Dona Marta lookout, Botanical Garden, Sugarloaf cable car (ticket not included), AquaRio and Maracanã."
    },
    es: {
      vCam: "📷 Cámara", vCel: "📱 Celular", g_passeios: "Paseos", g_pacotes: "Paquetes", g_trilhas: "Senderos", optPasS: "Un punto turístico, con cámara profesional", optPacS: "2 o 3 puntos en un día", ptsN: "{n} puntos", ptsHow: "¿Cuántos puntos?", ptsPick: "Elige {n} puntos", ptsCount: "{k} de {n} elegidos", waSpots: "Puntos", spotList: ["Cristo Redentor", "Escalera Selarón", "Museo del Mañana", "Mirador Dona Marta", "Jardín Botánico", "Teleférico Pan de Azúcar (entrada no incluida)", "AquaRio", "Maracanã"], how: "Cómo funciona", howS: ["Elige el paseo", "Envía el pedido por WhatsApp", "Asegura con 40% de seña por Pix", "Recibe el voucher y disfruta Río"],
      howD: ["Compara itinerarios, fotos y precios.", "Fecha, personas y hotel van listos en el mensaje.", "El resto lo pagas el día del paseo.", "Te busco en el hotel y me encargo de las fotos."],
      moments: "Momentos reales de nuestros paseos", badges: { breakfast: "☕ Desayuno", cristoVan: "🎟️ Entrada al Cristo", camPhotos: "📷 Cámara profesional", sunrise: "🌅 Amanecer", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Te busco en el hotel (Centro y Zona Sur)" },
      fromShort: "desde", seeTours: "Ver paseos", ctaWa: "Reservar por WhatsApp", featT: "Los más reservados", seePrices: "Ver precios", perShoot: "por sesión (pareja)", shootSee: "Ver la sesión",
      tagline: "Tours privados con guía acreditado y fotos profesionales en Río de Janeiro",
      trust: ["✅ Guía acreditado por el Ministerio de Turismo", "🎓 Guía de turismo formado en Cieth", "📸 Fotógrafo desde 2008", "🚐 Te busco en el hotel (Centro y Zona Sur)"],
      cmpT: "¿Cámara o celular?", cmpL: "En los paquetes, mismo itinerario con dos estilos de foto. Precios por persona para grupos de 2 a 3.",
      cmpCam: "📷 Cámara profesional", cmpCel: "📱 Celular", cmpCamD: "Fotos con cámara profesional, editadas con cuidado. Ideal para guardar e imprimir.", cmpCelD: "Fotos y videos con iPhone 17 Pro Max. Listas para publicar y más económicas.",
      revT: "Lo que dicen los clientes", combosT: "Paquetes combinados", baT: "Antes y después de la edición", baL: "Desliza para comparar",
      faqT: "Preguntas frecuentes",
      faq: [["¿Y si llueve?", "Si el clima impide el paseo con seguridad, eliges entre reprogramar o el reembolso total, entradas incluidas. Lluvia leve o nublado no impiden el paseo. Si el pronóstico es malo, decidimos juntos hasta 24 horas antes."],
        ["¿Cómo reservo?", "Envía el pedido por WhatsApp y confirma con una seña del 40% por Pix (o pago total). El resto se paga el día. Recibes el voucher por e-mail."],
        ["¿Cuál es la política de cancelación?", "Más de 30 días antes: 90% de reembolso. De 21 a 30 días: 50%. De 7 a 20 días: 30%. Menos de 7 días o no presentarse: sin reembolso. El reembolso se calcula sobre el valor total, limitado a lo que ya pagaste. Un cambio de fecha por reserva, solicitado hasta 24 horas antes y sujeto a disponibilidad. Si yo tengo que cancelar, eliges entre reprogramar o el reembolso total."],
        ["¿Cuántas fotos recibo?", "No hay un número fijo: depende de la luz y las condiciones del día (no es una sesión de fotos). Se entregan editadas, sin RAW, en hasta 7 días hábiles, con enlace de descarga por 3 días."],
        ["¿Las entradas están incluidas?", "Solo la del Cristo Redentor (en van), en los paseos que lo indican. La del teleférico Pan de Azúcar no está incluida en ningún paseo. Las demás se compran aparte, en el horario que yo indique. Las entradas siguen las reglas de cada atracción: solo las compro después de tu confirmación y, con aviso de menos de 24 horas (incluido un vuelo retrasado o perdido) o no presentación, no se reembolsan."],
        ["¿Me buscan en el hotel?", "Sí, en los paseos con transporte, para alojamiento en el Centro o la Zona Sur. Barrios más lejanos, consultar."],
        ["¿Quién guía el paseo?", "Yo u otro profesional calificado de mi equipo, con el mismo estándar."],
        ["¿Y si llego tarde?", "Hay 15 minutos de tolerancia. Después, el paseo puede acortarse o cancelarse sin reembolso."],
        ["¿Pueden garantizar cielo azul y lugares vacíos?", "No: es un servicio al aire libre y no se puede garantizar cielo azul, amanecer perfecto ni lugares vacíos."],
        ["¿Usan mis fotos?", "Puedo usarlas en mi portafolio. Si prefieres que no, avísame antes del paseo."]],
      pp: "por persona", ppShort: "/persona", vpp: "Precios por persona", total: "Total del grupo",
      h1: '<span class="kw">Guía de turismo y fotógrafo en Río de Janeiro</span>¿Ya pensaste en<br><em>aprovechar al máximo</em><br>tu viaje?', insta: "Instagram", reviews: "Reseñas en Google",
      opts: "Conoce las opciones", optsLead: "Toca para ver itinerarios, precios y reservar.",
      optCam: "Rio Premium Tour", optCamS: "Fotos con cámara profesional",
      optTr: "Tour de Aventura", optTrS: "Senderos con fotos de celular",
      optCel: "Rio Essencial", optCelS: "Tours con fotos de celular",
      optEn: "Sesiones de fotos", optEnS: "Sesión de fotos en Río", optTrfS: "Aeropuerto ↔ hotel",
      from: "Desde", perPerson: "por persona", book: "Reservar", more: "Ver precios",
      catalog: "Catálogo de paseos", catalogLead: "Precios por persona (R$). En los paquetes, elige 📷 cámara profesional o 📱 celular y toca Reservar.",
      qty: "Personas", adult: "Adulto", child: "Niño 5–11 y mayores", ask: "A consultar",
      q: { "1": "1 persona", "2": "2 personas", "3": "3 personas", "4": "4 personas", "4+": "4 o más", "2-3": "2 a 3 personas", "4-6": "4 a 6 personas", "min2": "Mínimo 2 personas" },
      pay: "<b>Formas de pago:</b> Pix total · seña por Pix (40% para reservar y 60% el día) · tarjeta de crédito. Senderos: 10% de descuento con Pix total y hasta 6 cuotas sin interés.",
      payNote: "Precios para alojamiento en el Centro o Zona Sur; barrios más lejanos, consultar. La cantidad de fotos varía según las condiciones del día (no es una sesión de fotos). Después del pago recibes el voucher por e-mail con el resumen y la política de cancelación.",
      pdfs: "¿Prefieres en PDF?", aboutT: "Me llamo Ramon Viana",
      about1: "En julio de 2023 me gradué como guía de turismo (Cieth). La fotografía, un hobby desde la facultad de publicidad en Unigranrio, se volvió una pasión: compré mi primera cámara en 2008 y desde entonces registro momentos únicos.",
      about2: "Después de muchos años de oficina, decidí seguir mis sueños y trabajar con lo que me hace feliz. Esa pasión me levanta de la cama, incluso a las 2 de la mañana, con una sonrisa.",
      cad: "Registro en el Ministerio de Turismo de Brasil: 199.042.633-81",
      safeT: "🛡️ ¡Viaja con seguridad y tranquilidad!", safeD: "Soy guía de turismo acreditado por el Ministerio de Turismo de Brasil.", safeN: "Nombre", safeV: "Puedes verificar mi registro en el portal oficial del Gobierno Federal de Brasil.", safeB: "Verificar en Cadastur",
      quote: "“Sin palabras para agradecer a Ramon por el paseo. Nos atendió exactamente como necesitábamos y nos dio una gran experiencia. Las fotos son un espectáculo aparte, quedaron hermosas. Lo recomiendo con los ojos cerrados.”",
      moreRev: "Ver más reseñas en Google",
      fName: "Tu nombre", fDate: "Fecha del paseo", fAdults: "Adultos", fKids: "Niños 5–11 / mayores", fOpt: "Opción", fHotel: "Hotel o barrio", fMsg: "Observaciones (lugares que quieres visitar, etc.)",
      est: "Estimación", estNote: "Precio final confirmado por Ramon en WhatsApp.", send: "Enviar pedido por WhatsApp",
      waHi: "¡Hola Ramon! Quiero reservar:", waTour: "Paseo", waDate: "Fecha", waPeople: "Personas", waAd: "adulto(s)", waKid: "niño(s)/mayor(es)", waHotel: "Alojamiento", waEst: "Estimación vista en el sitio", waObs: "Obs.", waName: "Nombre",
      ensaioMsg: "¡Hola Ramon! Quiero saber sobre las sesiones de fotos.", hiMsg: "¡Hola Ramon! Quiero saber más sobre los paseos.",
      trfNote: "Transporte incluido solo para hoteles en el Centro y la Zona Sur. En barrios más lejanos el precio cambia: consulta la disponibilidad.",
      notes: { bondinho: "Entrada del teleférico Pan de Azúcar no incluida (extranjeros R$210).", ticketApart: "Entrada aparte.", weather: "El itinerario puede cambiar por el clima, por la seguridad de todos.", cristoNotIncluded: "No incluido: entrada al Cristo (van R$87; tren R$134 — consulta el sitio oficial)." },
      extras: { rappel: "Adicional de rapel: + R$50 por persona", transport100: "Transporte: + R$100 por persona" },
      spots: "Puntos a elegir: Cristo Redentor, Escalera Selarón, Museo del Mañana, Mirador Dona Marta, Jardín Botánico, Teleférico Pan de Azúcar (entrada no incluida), AquaRio y Maracanã."
    }
  };
  var INC = {
    transfer: ["Transporte ida e volta (Centro e Zona Sul)", "Round-trip transport (Downtown & South Zone)", "Transporte ida y vuelta (Centro y Zona Sur)"],
    hotelTransfer: ["Transporte ida e volta do seu hotel", "Round-trip transport from your hotel", "Transporte ida y vuelta desde tu hotel"],
    breakfast: ["Café da manhã", "Breakfast", "Desayuno"],
    briefing: ["Briefing antes do tour", "Briefing before the tour", "Briefing antes del tour"],
    cristoVan: ["Ingresso do Cristo Redentor (van)", "Christ the Redeemer ticket (van)", "Entrada al Cristo Redentor (van)"],
    planning: ["Planejamento do tour e orientação", "Tour planning and guidance", "Planificación del tour y orientación"],
    guide: ["Guia de turismo", "Licensed tour guide", "Guía de turismo"],
    guidePhoto: ["Guia de turismo / fotógrafo", "Tour guide / photographer", "Guía de turismo / fotógrafo"],
    camPhotos: ["Fotos de câmera profissional", "Professional camera photos", "Fotos con cámara profesional"],
    iphonePhotos: ["Fotos de iPhone 17 Pro Max", "iPhone 17 Pro Max photos", "Fotos con iPhone 17 Pro Max"],
    iphoneVideo: ["Vídeos com iPhone 17 Pro Max", "iPhone 17 Pro Max videos", "Videos con iPhone 17 Pro Max"],
    edited: ["Fotos editadas", "Edited photos", "Fotos editadas"],
    proMedia: ["Fotos e vídeos com aparelhos profissionais", "Photos and videos with professional gear", "Fotos y videos con equipos profesionales"],
    photosVideos: ["Fotos e vídeos", "Photos and videos", "Fotos y videos"],
    schooner: ["Passeio de escuna compartilhado com água e frutas", "Shared schooner trip with water and fruit", "Paseo en goleta compartido con agua y frutas"],
    insurance: ["Seguro turismo", "Travel insurance", "Seguro de turismo"],
    firstAid: ["Kit de primeiros socorros", "First-aid kit", "Botiquín de primeros auxilios"],
    safetyGear: ["Equipamento de segurança", "Safety equipment", "Equipo de seguridad"],
    photoCoverage: ["Cobertura fotográfica", "Photo coverage", "Cobertura fotográfica"]
  };
  var LI = { pt: 0, en: 1, es: 2 };

  var lang = (function () {
    var q = new URLSearchParams(location.search).get("lang");
    var s; try { s = localStorage.getItem("rg-lang"); } catch (e) {}
    var n = (navigator.language || "pt").slice(0, 2);
    return [q, window.RG_LANG, s, n].filter(function (x) { return x && T[x]; })[0] || "pt";
  })();
  var tab = "passeios";
  // Abas do catálogo: passeios avulsos, pacotes (vários pontos) e trilhas
  var GROUPS = ["passeios", "pacotes", "trilhas"];
  function groupOf(tr) { return tr.cat === "trilhas" ? "trilhas" : (tr.spots || tr.id === "descubra" ? "pacotes" : "passeios"); }
  // Um cartão por passeio: as versões câmera e celular do mesmo nome ficam juntas
  function families(g) {
    var out = [], seen = {};
    D.tours.forEach(function (x) { if (groupOf(x) !== g) return; var k = slug(x.name); if (!seen[k]) { seen[k] = []; out.push(seen[k]); } seen[k].push(x); });
    return out;
  }
  // de onde veio o cliente (?ref=instagram, ?utm_source=...): vai junto na mensagem do WhatsApp
  var REF = (function () {
    var q = new URLSearchParams(location.search), r = q.get("ref") || q.get("utm_source");
    try { if (r) sessionStorage.setItem("rg-ref", r); else r = sessionStorage.getItem("rg-ref"); } catch (e) {}
    return r ? "\n(via " + r.replace(/[^\w .-]/g, "").slice(0, 30) + ")" : "";
  })();

  function slug(n) { return n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  // Endereços das páginas próprias em cada idioma
  var PATHS = { pt: { tour: "/passeios/", shoot: "/ensaio-fotografico/", transfer: "/transfer/", home: "/" },
    en: { tour: "/en/tours/", shoot: "/en/photo-shoot/", transfer: "/en/transfer/", home: "/en/" },
    es: { tour: "/es/tours/", shoot: "/es/sesion-de-fotos/", transfer: "/es/transfer/", home: "/es/" } };
  function P(k) { return PATHS[lang][k]; }
  function tourUrl(n) { return P("tour") + slug(n) + "/"; }
  function t(k) { return T[lang][k]; }
  function L(o) { return o && typeof o === "object" ? (o[lang] || o.pt) : o; }
  function money(v) { return v == null ? t("ask") : "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function byId(id) { return D.tours.filter(function (x) { return x.id === id; })[0]; }
  function rowsOf(tr) { return tr.variants ? tr.variants.reduce(function (a, v) { return a.concat(v.rows); }, []) : tr.rows; }
  function minPrice(ids) {
    var m = Infinity;
    ids.forEach(function (id) { rowsOf(byId(id)).forEach(function (r) { if (r[1] != null && r[1] < m) m = r[1]; }); });
    return m;
  }
  // Etiqueta "2 pontos" / "3 pontos" dos pacotes montáveis
  function ptsTag(tr) { return tr && tr.pts ? '<span class="pts">' + t("ptsN").replace("{n}", tr.pts) + "</span>" : ""; }
  function ptsSibling(tr) { return D.tours.filter(function (x) { return x.spots && x.cat === tr.cat && x.pts && x.pts !== tr.pts; })[0]; }
  function wa(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var waIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.4.1.1.1.7-.1 1.3z"/></svg>';

  function gallery(key, alt) {
    var n = (D.galleries || {})[key] || 1, h = '<div class="car" data-car>';
    for (var i = 1; i <= n; i++) h += '<img ' + (i > 1 ? 'loading="lazy" ' : "") + 'src="' + IMG + "g-" + key + "-" + i + '.jpg" alt="' + esc(alt) + '">';
    h += "</div>";
    if (n > 1) { h += '<div class="dots">'; for (var j = 0; j < n; j++) h += "<i" + (j ? "" : ' class="on"') + "></i>"; h += "</div>"; }
    return h;
  }
  function badges(tr) {
    var b = t("badges"), out = [];
    ["breakfast", "cristoVan", "camPhotos", "iphonePhotos"].forEach(function (k) { if (tr.inc.indexOf(k) >= 0) out.push(b[k]); });
    if (tr.sub && /sol/.test(tr.sub.pt)) out.unshift(b.sunrise);
    if (tr.inc.indexOf("transfer") >= 0 || tr.inc.indexOf("hotelTransfer") >= 0) out.push(b.transfer);
    return out.length ? '<div class="bdg">' + out.slice(0, 4).map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "";
  }

  function priceTable(rows, hasChild) {
    var h = '<div class="vpp">' + t("vpp") + '</div><table class="pr"><tr><th>' + t("qty") + "</th><th>" + t("adult") + "</th>" + (hasChild ? "<th>" + t("child") + "</th>" : "") + "</tr>";
    rows.forEach(function (r) {
      h += "<tr><td>" + t("q")[r[0]] + '</td><td class="v">' + money(r[1]) + "</td>" + (hasChild ? '<td class="v">' + (r[2] == null ? "—" : money(r[2])) + "</td>" : "") + "</tr>";
    });
    return h + "</table>";
  }

  function famCard(list) {
    if (list.length === 1) return tourCard(list[0]);
    return '<article class="tc rv fam" id="f-' + slug(list[0].name) + '">' + list.map(function (tr, i) { return tourCard(tr, { list: list, on: i === 0 }); }).join("") + "</article>";
  }
  function tourCard(tr, fam) {
    var hasChild = rowsOf(tr).some(function (r) { return r[2] != null; });
    var mp = minPrice([tr.id]);
    var tog = fam ? '<div class="vtog">' + fam.list.map(function (x) { return '<button type="button" data-var="' + x.id + '" class="' + (x.id === tr.id ? "on" : "") + '">' + t(x.cat === "camera" ? "vCam" : "vCel") + "<small>" + t("fromShort") + " " + money(minPrice([x.id])) + "</small>" + "</button>"; }).join("") + "</div>" : "";
    var h = (fam ? '<div class="vv' + (fam.on ? "" : " off") + '" id="t-' + tr.id + '"><div class="ph">' : '<article class="tc rv" id="t-' + tr.id + '"><div class="ph">') + gallery(tr.gal, tr.name) + (mp < Infinity ? '<div class="pt">' + t("fromShort") + " <b>" + money(mp) + "</b> " + t("ppShort") + "</div>" : "") + '</div><div class="bd">';
    h += '<h3><a class="tl" href="' + tourUrl(tr.name) + '">' + esc(tr.name) + "</a></h3>" + ptsTag(tr) + tog + badges(tr);
    if (tr.sub) h += '<p class="sub">' + esc(L(tr.sub)) + "</p>";
    if (tr.info) h += '<p class="info">' + esc(L(tr.info)) + "</p>";
    h += "<ul>" + tr.inc.map(function (k) { return "<li>" + INC[k][LI[lang]] + "</li>"; }).join("") + "</ul>";
    if (tr.spots) h += '<p class="info">' + t("spots") + "</p>";
    h += '<div class="det">';
    if (tr.variants) tr.variants.forEach(function (v) { h += '<div class="vlabel">' + esc(L(v.label)) + "</div>" + priceTable(v.rows, false); });
    else h += priceTable(tr.rows, hasChild);
    if (tr.extra) h += '<p class="info">' + t("extras")[tr.extra] + "</p>";
    if (tr.inc.indexOf("transfer") >= 0) h += '<p class="note">' + t("trfNote") + "</p>";
    if (tr.note) h += '<p class="note">' + t("notes")[tr.note] + "</p>";
    h += "</div>";
    h += '<div class="row"><button class="btn sm" data-book="' + tr.id + '">' + t("book") + '</button><a class="btn ghost sm tv" href="' + tourUrl(tr.name) + '">' + t("seePrices") + "</a></div></div>" + (fam ? "</div>" : "</article>");
    return h;
  }

  function render() { setTimeout(function () { if (typeof effects === "function") effects(); }, 0);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    var feat = '<h2>' + t("featT") + '</h2>' + D.featured.map(function (f) {
      if (f.pick) return '<div class="feat rv pickf"><div class="pic">' + gallery(f.gal, L(f.name)) + '</div><div><h3>' + esc(L(f.name)) + '</h3><p class="sub">' + esc(L(f.sub)) + '</p><div class="chips">' + t("spotList").map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + '</div><div class="pkopts">' +
        f.pick.map(function (ids) { var tr = byId(ids[0]); return '<div class="pko"><div class="pkn"><b>' + t("ptsN").replace("{n}", tr.pts) + "</b><span>" + esc(tr.name) + '</span></div><p class="pkp">' + t("fromShort") + " <b>" + money(minPrice(ids)) + "</b> " + t("ppShort") + '</p><div class="row"><button class="btn sm" data-book="' + tr.id + '">' + t("book") + '</button><a class="btn ghost sm" href="' + tourUrl(tr.name) + '">' + t("more") + "</a></div></div>"; }).join("") + "</div></div></div>";
      if (f.shoot) return '<div class="feat rv"><div class="pic">' + gallery(f.gal, L(f.name)) + '</div><div><h3>' + esc(L(f.name)) + '</h3><p class="sub">' + esc(L(f.sub)) + "</p><ul>" +
        L(f.items).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><p class="price"><b>' + money(f.price) + "</b> " + t("perShoot") + '</p><div class="row"><a class="btn" data-wa="ensaio" href="' + wa(t("ensaioMsg") + REF) + '">' + t("book") + '</a><a class="btn ghost" href="' + P("shoot") + '">' + t("shootSee") + "</a></div></div></div>";
      return '<div class="feat rv"><div class="pic">' + gallery(f.gal, f.name) + '</div><div><h3>' + esc(f.name) + '</h3><p class="sub">' + esc(L(f.sub)) + "</p><ul>" +
        f.inc.map(function (k) { return "<li>" + INC[k][LI[lang]] + "</li>"; }).join("") + '</ul><p class="price">' + t("from") + " <b>" + money(minPrice(f.ids)) + "</b> " + t("perPerson") + '</p><div class="row"><button class="btn" data-book="' + f.open + '">' + t("book") + '</button><a class="btn ghost" href="' + tourUrl(byId(f.open).name) + '">' + t("more") + "</a></div></div></div>";
    }).join("");
    var tabs = GROUPS.map(function (c) { return '<button data-tab="' + c + '" class="' + (c === tab ? "on" : "") + '">' + t("g_" + c) + "</button>"; }).join("");
    var cards = families(tab).map(famCard).join("");

    document.getElementById("app").innerHTML =
      '<div class="lang">' + ["pt", "en", "es"].map(function (l) { return '<button data-lang="' + l + '" class="' + (l === lang ? "on" : "") + '">' + l.toUpperCase() + "</button>"; }).join("") + "</div>" +
      '<header class="hero">' + (D.heroVideo && matchMedia("(max-width:720px)").matches ? '<video class="hv" autoplay muted loop playsinline webkit-playsinline preload="auto" poster="' + IMG + 'ramon-cristo.jpg"><source src="' + VCDN + D.heroVideo + '" type="video/mp4"></video>' : "") + '<div class="slides">' + D.heroSlides.map(function (x, i) { return '<img class="' + (i ? "" : "on") + '" ' + (i ? 'loading="lazy" ' : "") + 'src="' + IMG + x + '.jpg" alt="Passeio com Ramon Guia RJ no Rio de Janeiro">'; }).join("") + '</div><div class="wrap"><img class="logo" src="' + IMG + 'logo.png" alt="Ramon Guia RJ"><h1>' + t("h1") + '</h1><p class="tagline">' + t("tagline") + '</p><a class="btn" data-wa="topo" href="' + wa(t("hiMsg") + REF) + '">' + waIcon + " " + t("ctaWa") + '</a><div class="social"><a href="https://www.instagram.com/ramonguiarj/">' + t("insta") + '</a><a href="https://www.tiktok.com/@ramonguiarj">TikTok</a><a href="https://g.co/kgs/GFY3wLH">' + t("reviews") + "</a></div></div></header>" + extras() +
      '<section class="featw"><div class="wrap">' + feat + "</div></section>" +
      '<section><div class="wrap"><h2>' + t("opts") + '</h2><p class="lead">' + t("optsLead") + '</p><div class="opts">' +
      '<a class="opt" href="#catalogo" data-tab="passeios"><img loading="lazy" src="' + IMG + 'favela.jpg" alt="' + t("g_passeios") + '"><span>' + t("g_passeios") + "<small>" + t("optPasS") + "</small></span></a>" +
      '<a class="opt" href="#catalogo" data-tab="pacotes"><img loading="lazy" src="' + IMG + 'umdia.jpg" alt="' + t("g_pacotes") + '"><span>' + t("g_pacotes") + "<small>" + t("optPacS") + "</small></span></a>" +
      '<a class="opt" href="#catalogo" data-tab="trilhas"><img loading="lazy" src="' + IMG + 'aventura.jpg" alt="' + t("optTr") + '"><span>' + t("optTr") + "<small>" + t("optTrS") + "</small></span></a>" +
      '<a class="opt" href="' + P("shoot") + '"><img loading="lazy" src="' + IMG + 'ensaio.jpg" alt="' + t("optEn") + '"><span>' + t("optEn") + "<small>" + t("optEnS") + "</small></span></a>" +
      '<a class="opt" href="' + P("transfer") + '"><img loading="lazy" src="' + IMG + (D.transferImg || "g-descubra-1") + '.jpg" alt="Transfer"><span>Transfer<small>' + t("optTrfS") + "</small></span></a>" +
      "</div></div></section>" +
      '<section class="how"><div class="wrap"><h2>' + t("how") + '</h2><div class="steps">' + t("howS").map(function (x, i) { return '<div class="step rv"><b>' + (i + 1) + "</b><h4>" + x + "</h4><p>" + t("howD")[i] + "</p></div>"; }).join("") + "</div></div></section>" +
      compareSection() + combosSection() +
      '<section id="catalogo" class="cmpct"><div class="wrap"><h2>' + t("catalog") + '</h2><p class="lead">' + t("catalogLead") + '</p><div class="tabs">' + tabs + '</div><div class="grid-t">' + cards + "</div>" +
      '<div class="pay">' + t("pay") + "<br><br>" + t("payNote") + '</div><p class="pdfs">' + t("pdfs") + ' <a href="/tour-camera">' + L(D.cats.camera) + '</a> · <a href="/tour-celular">' + L(D.cats.celular) + '</a> · <a href="/trilhas-celular">' + L(D.cats.trilhas) + "</a></p></div></section>" +
      baSection() +
      '<section class="mq"><div class="wrap"><h2>' + t("moments") + '</h2></div><div class="track">' + (function () { var a = ["g-premium-1", "g-dmarta-2", "g-telegrafo-2", "g-cristo-2", "g-selaron-1", "g-arraial-1", "g-bonita-3", "g-jb-2", "g-angra-2", "g-doisirmaos-1", "g-pao-2", "g-gavea-2"]; return a.concat(a).map(function (x) { return '<img loading="lazy" src="' + IMG + x + '.jpg" alt="' + t("moments") + '">'; }).join(""); })() + "</div></section>" +
      '<section class="about"><div class="wrap grid"><div class="pic">' + (function () { var p = D.aboutPhotos || ["ramon"]; return '<div class="car" data-car>' + p.map(function (x) { return '<img loading="lazy" src="' + IMG + x + '.jpg" alt="Ramon Viana">'; }).join("") + "</div>" + (p.length > 1 ? '<div class="dots">' + p.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : ""); })() + '</div><div><h2>' + t("aboutT") + "</h2><p>" + t("about1") + "</p><p>" + t("about2") + '</p><div class="safe"><b>' + t("safeT") + "</b><p>" + t("safeD") + '</p><p class="cad">' + t("cad") + "<br>" + t("safeN") + ': Ramon Viana Barbosa Moura</p><p class="cad">' + t("safeV") + '</p><a class="btn ghost sm" href="https://cadastur.turismo.gov.br/" target="_blank" rel="noopener">' + t("safeB") + " ↗</a></div></div></div></section>" +
      reviewsSection() + faqSection() +
      '<footer><img src="' + IMG + 'logo.png" alt=""><p>Ramon Guia RJ · Rio de Janeiro<br><a href="https://www.instagram.com/ramonguiarj/">Instagram @ramonguiarj</a> · <a href="https://www.tiktok.com/@ramonguiarj">TikTok @ramonguiarj</a> · <a data-wa="rodape" href="' + wa(t("hiMsg") + REF) + '">(21) 96662-6398</a></p><nav class="flinks">' + D.tours.filter(function (x, i, a) { return a.map(function (y) { return y.name; }).indexOf(x.name) === i; }).map(function (x) { return '<a href="' + tourUrl(x.name) + '">' + esc(x.name) + "</a>"; }).join("") + '<a href="' + P("shoot") + '">' + t("optEn") + '</a><a href="' + P("transfer") + '">Transfer</a></nav></footer>' +
      '<div class="sbar"><a class="btn" href="#catalogo">' + t("seeTours") + '</a><a class="btn wa" data-wa="barra" href="' + wa(t("hiMsg") + REF) + '">' + waIcon + ' WhatsApp</a></div>' +
      '<a class="wa-float" data-wa="flutuante" href="' + wa(t("hiMsg") + REF) + '" aria-label="WhatsApp">' + waIcon.replace(/22/g, "30") + "</a>" +
      '<div class="modal" id="m"><div class="sheet" id="sheet"></div></div>';
  }

  function extras() {
    return '<div class="trust">' + t("trust").concat((D.stats || []).map(L)).map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>";
  }
  function compareSection() {
    var rows = (D.compare || []).map(function (p) {
      var a = byId(p[0]), b = byId(p[1]); if (!a || !b) return "";
      function pr(tr) { var r = rowsOf(tr).filter(function (x) { return x[0] === "2-3"; })[0] || rowsOf(tr)[0]; return money(r[1]); }
      return "<tr><td>" + esc(a.name === b.name ? a.name : a.name + " / " + b.name) + ptsTag(a) + '</td><td class="v">' + pr(a) + '</td><td class="v">' + pr(b) + "</td></tr>";
    }).join("");
    return '<section class="cmp"><div class="wrap"><h2>' + t("cmpT") + '</h2><p class="lead">' + t("cmpL") + '</p><div class="cmpcards"><div class="rv"><h4>' + t("cmpCam") + "</h4><p>" + t("cmpCamD") + '</p></div><div class="rv"><h4>' + t("cmpCel") + "</h4><p>" + t("cmpCelD") + '</p></div></div><div class="tw"><table class="pr cmpt"><tr><th></th><th>' + t("cmpCam") + "</th><th>" + t("cmpCel") + "</th></tr>" + rows + "</table></div></div></section>";
  }
  function reviewsSection() {
    var r = D.reviews || []; if (!r.length) return "";
    return '<section><div class="wrap review"><h2>' + t("revT") + '</h2><div class="car revs" data-car>' + r.map(function (x) {
      return '<div class="rc"><div class="stars">' + "★★★★★".slice(0, x.stars || 5) + "</div><blockquote>“" + esc(x.text) + "”</blockquote><p>— " + esc(x.name) + "</p></div>";
    }).join("") + "</div>" + (r.length > 1 ? '<div class="dots static">' + r.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") +
      '<p style="margin-top:24px"><a class="btn ghost" href="https://g.co/kgs/GFY3wLH">' + t("moreRev") + "</a></p></div></section>";
  }
  function combosSection() {
    var c = D.combos || []; if (!c.length) return "";
    return '<section><div class="wrap"><h2>' + t("combosT") + '</h2><div class="grid-t">' + c.map(function (x, i) {
      return '<article class="tc rv"><div class="ph"><img loading="lazy" src="' + IMG + x.img + '.jpg" alt="' + esc(L(x.name)) + '"><div class="pt"><b>' + money(x.price) + "</b> " + t("perPerson") + '</div></div><div class="bd"><h3>' + esc(L(x.name)) + "</h3><ul>" + x.ids.map(function (id) { return "<li>" + esc(byId(id).name) + "</li>"; }).join("") + '</ul><div class="row"><button class="btn sm" data-combo="' + i + '">' + t("book") + "</button></div></div></article>";
    }).join("") + "</div></div></section>";
  }
  function baSection() {
    var b = D.beforeAfter || []; if (!b.length) return "";
    return '<section><div class="wrap"><h2>' + t("baT") + '</h2><p class="lead">' + t("baL") + '</p><div class="grid-t">' + b.map(function (x) {
      return '<div class="ba"><img src="' + IMG + x.after + '.jpg" alt=""><div class="bb"><img src="' + IMG + x.before + '.jpg" alt=""></div><input type="range" min="0" max="100" value="50" aria-label="' + t("baL") + '"></div>';
    }).join("") + "</div></div></section>";
  }
  function faqSection() {
    return '<section class="faq"><div class="wrap"><h2>' + t("faqT") + "</h2>" + t("faq").map(function (q) { return "<details><summary>" + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("") + "</div></section>";
  }

  var timers = [];
  function effects() {
    timers.forEach(clearInterval); timers = [];
    // vídeo do topo: se o celular não deixar tocar (ex.: modo economia), volta para as fotos
    var v = document.querySelector(".hv");
    if (v && !v._rg) {
      v._rg = 1;
      var fallback = function () { if (v.parentNode) v.parentNode.removeChild(v); };
      v.muted = true;
      var pr = v.play(); if (pr && pr.catch) pr.catch(fallback);
      v.addEventListener("error", fallback, true);
      setTimeout(function () { if (v.paused || v.readyState < 2) fallback(); }, 4000);
    }
    // fotos do topo passando
    var sl = document.querySelectorAll(".slides img"), k = 0;
    if (sl.length > 1) timers.push(setInterval(function () { sl[k].classList.remove("on"); k = (k + 1) % sl.length; sl[k].classList.add("on"); }, 5000));
    // carrosséis com bolinhas e troca automática
    document.querySelectorAll("[data-car]").forEach(function (c, idx) {
      var dots = c.parentNode.querySelectorAll(".dots i"); if (!dots.length) return;
      if (!c._rg) c.addEventListener("scroll", function () { var i = Math.round(c.scrollLeft / c.clientWidth); dots.forEach(function (d, j) { d.classList.toggle("on", j === i); }); }, { passive: true });
      c._rg = 1;
      timers.push(setInterval(function () {
        var r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || c.matches(":hover")) return;
        var n = c.children.length, i = Math.round(c.scrollLeft / c.clientWidth);
        c.scrollTo({ left: ((i + 1) % n) * c.clientWidth, behavior: "smooth" });
      }, 3500 + (idx % 4) * 600));
    });
    document.querySelectorAll(".ba input").forEach(function (r) { r.oninput = function () { r.parentNode.querySelector(".bb").style.width = r.value + "%"; }; });
    // aparecer ao rolar
    var els = document.querySelectorAll(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach(function (e) { io.observe(e); });
    } else els.forEach(function (e) { e.classList.add("in"); });
  }

  function openBook(id) {
    var tr = byId(id);
    var m = document.getElementById("m"), s = document.getElementById("sheet");
    var opts = tr.variants ? tr.variants.map(function (v, i) { return '<option value="' + i + '">' + esc(L(v.label)) + "</option>"; }).join("") : "";
    var today = new Date().toISOString().slice(0, 10);
    var sib = tr.pts ? ptsSibling(tr) : null;
    var ptsBox = "";
    if (tr.pts) {
      var pair = [tr, sib].filter(Boolean).sort(function (a, b) { return a.pts - b.pts; });
      ptsBox = "<label>" + t("ptsHow") + '</label><div class="vtog pseg">' + pair.map(function (x) { return '<button type="button" data-book="' + x.id + '" class="' + (x.id === tr.id ? "on" : "") + '">' + t("ptsN").replace("{n}", x.pts) + "<small>" + esc(x.name) + "</small></button>"; }).join("") + "</div>" +
        '<label>' + t("ptsPick").replace("{n}", tr.pts) + ' <span class="cad" id="fpc"></span></label><div class="chips pick" id="fsp">' + t("spotList").map(function (x, i) { return '<button type="button" data-spot="' + i + '">' + esc(x) + "</button>"; }).join("") + "</div>";
    }
    // mesmo passeio em câmera e em celular: deixa trocar aqui mesmo
    var twins = D.tours.filter(function (x) { return x.name === tr.name; });
    var camBox = twins.length > 1 ? '<div class="vtog">' + twins.map(function (x) { return '<button type="button" data-book="' + x.id + '" class="' + (x.id === tr.id ? "on" : "") + '">' + t(x.cat === "camera" ? "vCam" : "vCel") + "<small>" + t("fromShort") + " " + money(minPrice([x.id])) + "</small></button>"; }).join("") + "</div>" : "";
    s.innerHTML = '<button class="x" aria-label="X" data-close>×</button><h3>' + esc(tr.name) + ptsTag(tr) + '</h3><p class="sub">' + L(D.cats[tr.cat]) + "</p>" + camBox + ptsBox +
      (opts ? "<label>" + t("fOpt") + '</label><select id="fv">' + opts + "</select>" : "") +
      "<label>" + t("fName") + '</label><input id="fn" autocomplete="name">' +
      "<label>" + t("fDate") + '</label><input id="fd" type="date" min="' + today + '">' +
      '<div class="two"><div><label>' + t("fAdults") + '</label><input id="fa" type="number" min="1" value="2"></div><div><label>' + t("fKids") + '</label><input id="fk" type="number" min="0" value="0"></div></div>' +
      "<label>" + t("fHotel") + '</label><input id="fh">' +
      "<label>" + t("fMsg") + '</label><textarea id="fo" rows="2"></textarea>' +
      '<p class="est" id="fe"></p><p class="cad">' + t("estNote") + '</p><button class="btn" style="width:100%;margin-top:10px" id="fs">' + waIcon + " " + t("send") + "</button>";
    m.classList.add("open");
    function rows() { return tr.variants ? tr.variants[+(document.getElementById("fv") || { value: 0 }).value].rows : tr.rows; }
    function estimate() {
      var a = Math.max(0, +document.getElementById("fa").value || 0), k = Math.max(0, +document.getElementById("fk").value || 0), n = a + k;
      if (!n) return null;
      var r = rows().filter(function (r) {
        var q = r[0];
        if (q === "min2") return n >= 2;
        if (q === "4+") return n >= 4;
        if (q.indexOf("-") > 0) { var p = q.split("-"); return n >= +p[0] && n <= +p[1]; }
        return n === +q;
      })[0];
      if (!r || r[1] == null) return null;
      return { a: r[1], k: k ? (r[2] == null ? r[1] : r[2]) : null, total: a * r[1] + k * (r[2] == null ? r[1] : r[2]) };
    }
    function pp(e) { return money(e.a) + " " + t("pp") + " (" + t("adult").toLowerCase() + ")" + (e.k != null ? " · " + money(e.k) + " " + t("pp") + " (" + t("child").toLowerCase() + ")" : ""); }
    function upd() { var e = estimate(); document.getElementById("fe").innerHTML = e == null ? "" : "<b>" + money(e.a) + "</b> " + t("pp") + (e.k != null ? '<br><span class="cad">' + t("child") + ": " + money(e.k) + " " + t("pp") + "</span>" : "") + '<br><span class="cad">' + t("total") + ": " + money(e.total) + "</span>"; }
    ["fa", "fk", "fv"].forEach(function (i) { var el = document.getElementById(i); if (el) el.addEventListener("input", upd); });
    upd();
    // escolha dos pontos: no máximo o número do pacote
    var sp = document.getElementById("fsp");
    function chosen() { return sp ? [].slice.call(sp.querySelectorAll("button.on")).map(function (b) { return b.textContent; }) : []; }
    function updSpots() {
      if (!sp) return; var k = chosen().length;
      sp.querySelectorAll("button").forEach(function (b) { b.disabled = !b.classList.contains("on") && k >= tr.pts; });
      document.getElementById("fpc").textContent = "(" + t("ptsCount").replace("{k}", k).replace("{n}", tr.pts) + ")";
    }
    if (sp) { sp.addEventListener("click", function (ev) { var b = ev.target.closest("[data-spot]"); if (!b || b.disabled) return; b.classList.toggle("on"); updSpots(); }); updSpots(); }
    document.getElementById("fs").onclick = function () {
      var v = function (i) { var el = document.getElementById(i); return el ? el.value.trim() : ""; };
      var e = estimate();
      var name = tr.name + (tr.pts ? " (" + t("ptsN").replace("{n}", tr.pts) + ")" : "") + " — " + L(D.cats[tr.cat]) + (tr.variants ? " (" + L(tr.variants[+v("fv")].label) + ")" : "");
      var d = v("fd") ? v("fd").split("-").reverse().join("/") : "";
      var msg = [t("waHi"), "", t("waTour") + ": " + name, d ? t("waDate") + ": " + d : "",
        t("waPeople") + ": " + (v("fa") || 0) + " " + t("waAd") + (+v("fk") ? " + " + v("fk") + " " + t("waKid") : ""),
        chosen().length ? t("waSpots") + ": " + chosen().join(", ") : "",
        v("fh") ? t("waHotel") + ": " + v("fh") : "", e != null ? t("waEst") + ": " + pp(e) + " — " + t("total").toLowerCase() + " " + money(e.total) : "",
        v("fo") ? t("waObs") + ": " + v("fo") : "", v("fn") ? t("waName") + ": " + v("fn") : ""].filter(Boolean).join("\n") + REF;
      try { if (window.va) window.va("event", { name: "reserva_whatsapp", data: { tour: tr.id } }); } catch (x) {}
      if (window.rgClick) window.rgClick("reserva-" + tr.id);
      location.href = wa(msg);
    };
  }

  // Troca a aba do catálogo sem refazer a página inteira (no iPhone, refazer tudo fazia a tela pular para longe do catálogo)
  function showTab(c) {
    if (GROUPS.indexOf(c) < 0) return;
    tab = c;
    var cat = document.getElementById("catalogo"); if (!cat) { render(); return; }
    cat.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === c); });
    var g = cat.querySelector(".grid-t");
    g.innerHTML = families(c).map(famCard).join("");
    g.querySelectorAll(".rv").forEach(function (e) { e.classList.add("in"); });
    effects();
  }
  function toCatalog() {
    var cat = document.getElementById("catalogo"); if (!cat) return;
    var y = cat.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop) - 10;
    try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (x) { window.scrollTo(0, y); }
  }

  document.addEventListener("click", function (ev) {
    var vb = ev.target.closest("[data-var]");
    if (vb) { var card = vb.closest(".fam"); card.querySelectorAll(".vv").forEach(function (v) { v.classList.toggle("off", v.id !== "t-" + vb.dataset.var); }); return; }
    var el = ev.target.closest("[data-lang],[data-tab],[data-book],[data-combo],[data-close],[data-tabfor],#m");
    if (!el) return;
    if (el.id === "m" && ev.target === el) { el.classList.remove("open"); return; }
    if (el.hasAttribute("data-close")) { document.getElementById("m").classList.remove("open"); return; }
    if (el.dataset.lang) { lang = el.dataset.lang; window.RG_LANG = lang; try { localStorage.setItem("rg-lang", lang); history.replaceState(null, "", P("home") + location.hash); } catch (x) {} render(); return; }
    if (el.dataset.book) { openBook(el.dataset.book); return; }
    if (el.dataset.combo) { var cb = D.combos[+el.dataset.combo]; location.href = wa(t("waHi") + "\n\n" + L(cb.name) + " (" + cb.ids.map(function (i) { return byId(i).name; }).join(" + ") + ")" + REF); return; }
    if (el.dataset.tab) { ev.preventDefault(); showTab(el.dataset.tab); if (!el.closest("#catalogo")) toCatalog(); return; }
    if (el.dataset.tabfor) { var tr = byId(el.dataset.tabfor); ev.preventDefault(); showTab(groupOf(tr)); var c = document.getElementById("t-" + tr.id); if (c && c.classList.contains("off")) { var b = c.closest(".fam").querySelector('[data-var="' + tr.id + '"]'); if (b) b.click(); c = c.closest(".fam"); } if (c) c.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });

  render(); effects();
  // Atalhos: /catalogo, /catalogo?cat=trilhas, #catalogo
  var p = new URLSearchParams(location.search).get("cat");
  if (p === "trilhas" || p === "pacotes" || p === "passeios") showTab(p); else if (p === "camera" || p === "celular") showTab("passeios");
  if (/catalogo/.test(location.pathname) || location.hash === "#catalogo" || p) setTimeout(function () { document.getElementById("catalogo").scrollIntoView(); }, 50);
})();
