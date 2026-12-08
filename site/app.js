(function () {
  var D = window.RG_DATA;
  var WA = D.whatsapp;
  var IMG = "/img/";
  var T = {
    pt: {
      how: "Como funciona", howS: ["Escolha o passeio", "Envie o pedido pelo WhatsApp", "Garanta com 40% de sinal no Pix", "Receba o voucher e curta o Rio"],
      howD: ["Compare roteiros, fotos e valores no catálogo.", "Data, pessoas e hotel já vão prontos na mensagem.", "O restante você paga no dia do passeio.", "Busco você no hotel e cuido das fotos."],
      moments: "Momentos reais dos nossos passeios", badges: { breakfast: "☕ Café da manhã", cristoVan: "🎟️ Ingresso do Cristo", camPhotos: "📷 Câmera profissional", sunrise: "🌅 Nascer do sol", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Busca no hotel" },
      fromShort: "a partir de", seeTours: "Ver passeios",
      h1: 'Já pensou<br><em>aproveitar o máximo</em><br>da sua viagem?', insta: "Instagram", reviews: "Avaliações no Google",
      opts: "Conheça as opções disponíveis", optsLead: "Toque para ver roteiros, valores e reservar.",
      optCam: "Rio Premium Tour", optCamS: "Fotos com câmera profissional",
      optTr: "Tour de Aventura", optTrS: "Trilhas com fotos de celular",
      optCel: "Rio Essencial", optCelS: "Tour com fotos de celular",
      optEn: "Ensaios", optEnS: "Ensaio fotográfico no Rio",
      from: "Preços a partir de", perPerson: "por pessoa", book: "Reservar", more: "Ver valores",
      catalog: "Catálogo de passeios", catalogLead: "Valores por pessoa. Escolha o passeio e toque em Reservar.",
      qty: "Pessoas", adult: "Adulto", child: "Criança 5–11 e idosos", ask: "A consultar",
      q: { "1": "1 pessoa", "2": "2 pessoas", "3": "3 pessoas", "4": "4 pessoas", "4+": "4 ou mais", "2-3": "2 a 3 pessoas", "4-6": "4 a 6 pessoas", "min2": "Mínimo 2 pessoas" },
      pay: "<b>Formas de pagamento:</b> Pix integral · Pix sinal (40% para reservar e 60% no dia do passeio) · cartão de crédito. Nas trilhas: 10% de desconto no Pix integral e cartão em até 6x sem juros.",
      payNote: "Valores para hospedagem no Centro ou Zona Sul; bairros mais distantes, consultar. A quantidade de fotos varia conforme as condições do dia (não é um ensaio fotográfico). Após o pagamento você recebe o voucher por e-mail com o resumo e a política de cancelamento.",
      pdfs: "Prefere em PDF?", aboutT: "Me chamo Ramon Viana",
      about1: "Em julho de 2023, me formei em guia de turismo pelo Cieth. A fotografia, que já era um hobby desde a faculdade de publicidade e propaganda na Unigranrio, se tornou uma paixão. Em 2008, comprei minha primeira câmera e comecei a registrar experiências e momentos únicos.",
      about2: "Após longos anos de CLT, decidi perseguir meus sonhos e trabalhar com o que me traz felicidade. Essa paixão me faz levantar da cama, mesmo às 2 da manhã, com um sorriso no rosto.",
      cad: "N° do cadastro do Ministério do Turismo: 199.042.633-81",
      quote: "“Sem palavras para agradecer ao Ramon pelo passeio. Ele atendeu exatamente como precisávamos, e nos proporcionou uma ótima experiência. As fotos são um show à parte, ficaram lindíssimas. Indico de olhos fechados.”",
      moreRev: "Ver mais avaliações no Google",
      fName: "Seu nome", fDate: "Data do passeio", fAdults: "Adultos", fKids: "Crianças 5–11 / idosos", fOpt: "Opção", fHotel: "Hotel ou bairro", fMsg: "Observações (pontos que quer visitar etc.)",
      est: "Estimativa", estNote: "Valor final confirmado pelo Ramon no WhatsApp.", send: "Enviar pedido no WhatsApp",
      waHi: "Olá Ramon! Quero reservar:", waTour: "Passeio", waDate: "Data", waPeople: "Pessoas", waAd: "adulto(s)", waKid: "criança(s)/idoso(s)", waHotel: "Hospedagem", waEst: "Estimativa vista no site", waObs: "Obs.", waName: "Nome",
      ensaioMsg: "Olá Ramon! Quero saber sobre os ensaios fotográficos.", hiMsg: "Olá Ramon! Quero saber mais sobre os passeios.",
      notes: { bondinho: "Ingresso do bondinho à parte (promo Brasil R$155 · meia R$97 · estrangeiros R$194).", ticketApart: "Ingresso à parte.", weather: "O roteiro pode mudar por condições do tempo, para a segurança de todos.", cristoNotIncluded: "Não incluso: ingresso do Cristo (van R$87, meia R$60; trem R$134, meia R$107 — confira o site oficial)." },
      extras: { rappel: "Adicional de rapel: + R$50 por pessoa", transport100: "Transporte: + R$100 por pessoa" },
      spots: "Pontos à escolha: Cristo Redentor, Escadaria Selarón, Museu do Amanhã, Mirante Dona Marta, Jardim Botânico, Bondinho Pão de Açúcar, AquaRio e Maracanã."
    },
    en: {
      how: "How it works", howS: ["Pick your tour", "Send your request on WhatsApp", "Secure it with a 40% Pix deposit", "Get your voucher and enjoy Rio"],
      howD: ["Compare itineraries, photos and prices.", "Date, group and hotel go ready in the message.", "Pay the rest on the day of the tour.", "Hotel pick-up and I take care of the photos."],
      moments: "Real moments from our tours", badges: { breakfast: "☕ Breakfast", cristoVan: "🎟️ Christ ticket", camPhotos: "📷 Pro camera", sunrise: "🌅 Sunrise", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Hotel pick-up" },
      fromShort: "from", seeTours: "See tours",
      h1: 'Ready to make<br><em>the most</em><br>of your trip?', insta: "Instagram", reviews: "Google reviews",
      opts: "Choose your experience", optsLead: "Tap to see itineraries, prices and book.",
      optCam: "Rio Premium Tour", optCamS: "Professional camera photos",
      optTr: "Adventure Tour", optTrS: "Hikes with phone photos",
      optCel: "Rio Essencial", optCelS: "Tours with phone photos",
      optEn: "Photo shoots", optEnS: "Photo shoot in Rio",
      from: "From", perPerson: "per person", book: "Book", more: "See prices",
      catalog: "Tour catalog", catalogLead: "Prices per person (BRL). Pick a tour and tap Book.",
      qty: "Group", adult: "Adult", child: "Child 5–11 & seniors", ask: "On request",
      q: { "1": "1 person", "2": "2 people", "3": "3 people", "4": "4 people", "4+": "4 or more", "2-3": "2–3 people", "4-6": "4–6 people", "min2": "Minimum 2 people" },
      pay: "<b>Payment:</b> full Pix · Pix deposit (40% to book, 60% on the day) · credit card. Hikes: 10% off with full Pix and up to 6 interest-free card installments.",
      payNote: "Prices for stays in Downtown or the South Zone; farther areas on request. Number of photos depends on the day's conditions (it is not a photo shoot). After payment you get a voucher by email with the summary and cancellation policy.",
      pdfs: "Prefer PDF?", aboutT: "I'm Ramon Viana",
      about1: "In July 2023 I graduated as a licensed tour guide (Cieth). Photography, a hobby since my advertising degree at Unigranrio, became a passion — I bought my first camera in 2008 and have been capturing unique moments ever since.",
      about2: "After many years in an office job, I decided to follow my dreams and work with what makes me happy. That passion gets me out of bed even at 2 am with a smile on my face.",
      cad: "Brazilian Ministry of Tourism registration: 199.042.633-81",
      quote: "“No words to thank Ramon for the tour. He gave us exactly what we needed and a wonderful experience. The photos are a show of their own — absolutely beautiful. Highly recommended.”",
      moreRev: "More reviews on Google",
      fName: "Your name", fDate: "Tour date", fAdults: "Adults", fKids: "Children 5–11 / seniors", fOpt: "Option", fHotel: "Hotel or neighborhood", fMsg: "Notes (spots you'd like to visit, etc.)",
      est: "Estimate", estNote: "Final price confirmed by Ramon on WhatsApp.", send: "Send request on WhatsApp",
      waHi: "Hi Ramon! I'd like to book:", waTour: "Tour", waDate: "Date", waPeople: "People", waAd: "adult(s)", waKid: "child(ren)/senior(s)", waHotel: "Staying at", waEst: "Estimate seen on the website", waObs: "Notes", waName: "Name",
      ensaioMsg: "Hi Ramon! I'd like to know about photo shoots.", hiMsg: "Hi Ramon! I'd like to know more about your tours.",
      notes: { bondinho: "Sugarloaf cable car ticket not included (foreigners R$194).", ticketApart: "Entrance ticket not included.", weather: "Itinerary may change due to weather, for everyone's safety.", cristoNotIncluded: "Not included: Christ the Redeemer ticket (van R$87; train R$134 — check the official website)." },
      extras: { rappel: "Rappel add-on: + R$50 per person", transport100: "Transport: + R$100 per person" },
      spots: "Spots to choose from: Christ the Redeemer, Selarón Steps, Museum of Tomorrow, Dona Marta lookout, Botanical Garden, Sugarloaf cable car, AquaRio and Maracanã."
    },
    es: {
      how: "Cómo funciona", howS: ["Elige el paseo", "Envía el pedido por WhatsApp", "Asegura con 40% de seña por Pix", "Recibe el voucher y disfruta Río"],
      howD: ["Compara itinerarios, fotos y precios.", "Fecha, personas y hotel van listos en el mensaje.", "El resto lo pagas el día del paseo.", "Te busco en el hotel y me encargo de las fotos."],
      moments: "Momentos reales de nuestros paseos", badges: { breakfast: "☕ Desayuno", cristoVan: "🎟️ Entrada al Cristo", camPhotos: "📷 Cámara profesional", sunrise: "🌅 Amanecer", iphonePhotos: "📱 iPhone 17 Pro Max", transfer: "🚐 Te busco en el hotel" },
      fromShort: "desde", seeTours: "Ver paseos",
      h1: '¿Ya pensaste en<br><em>aprovechar al máximo</em><br>tu viaje?', insta: "Instagram", reviews: "Reseñas en Google",
      opts: "Conoce las opciones", optsLead: "Toca para ver itinerarios, precios y reservar.",
      optCam: "Rio Premium Tour", optCamS: "Fotos con cámara profesional",
      optTr: "Tour de Aventura", optTrS: "Senderos con fotos de celular",
      optCel: "Rio Essencial", optCelS: "Tours con fotos de celular",
      optEn: "Sesiones de fotos", optEnS: "Sesión de fotos en Río",
      from: "Desde", perPerson: "por persona", book: "Reservar", more: "Ver precios",
      catalog: "Catálogo de paseos", catalogLead: "Precios por persona (R$). Elige el paseo y toca Reservar.",
      qty: "Personas", adult: "Adulto", child: "Niño 5–11 y mayores", ask: "A consultar",
      q: { "1": "1 persona", "2": "2 personas", "3": "3 personas", "4": "4 personas", "4+": "4 o más", "2-3": "2 a 3 personas", "4-6": "4 a 6 personas", "min2": "Mínimo 2 personas" },
      pay: "<b>Formas de pago:</b> Pix total · seña por Pix (40% para reservar y 60% el día) · tarjeta de crédito. Senderos: 10% de descuento con Pix total y hasta 6 cuotas sin interés.",
      payNote: "Precios para alojamiento en el Centro o Zona Sur; barrios más lejanos, consultar. La cantidad de fotos varía según las condiciones del día (no es una sesión de fotos). Después del pago recibes el voucher por e-mail con el resumen y la política de cancelación.",
      pdfs: "¿Prefieres en PDF?", aboutT: "Me llamo Ramon Viana",
      about1: "En julio de 2023 me gradué como guía de turismo (Cieth). La fotografía, un hobby desde la facultad de publicidad en Unigranrio, se volvió una pasión: compré mi primera cámara en 2008 y desde entonces registro momentos únicos.",
      about2: "Después de muchos años de oficina, decidí seguir mis sueños y trabajar con lo que me hace feliz. Esa pasión me levanta de la cama, incluso a las 2 de la mañana, con una sonrisa.",
      cad: "Registro en el Ministerio de Turismo de Brasil: 199.042.633-81",
      quote: "“Sin palabras para agradecer a Ramon por el paseo. Nos atendió exactamente como necesitábamos y nos dio una gran experiencia. Las fotos son un espectáculo aparte, quedaron hermosas. Lo recomiendo con los ojos cerrados.”",
      moreRev: "Ver más reseñas en Google",
      fName: "Tu nombre", fDate: "Fecha del paseo", fAdults: "Adultos", fKids: "Niños 5–11 / mayores", fOpt: "Opción", fHotel: "Hotel o barrio", fMsg: "Observaciones (lugares que quieres visitar, etc.)",
      est: "Estimación", estNote: "Precio final confirmado por Ramon en WhatsApp.", send: "Enviar pedido por WhatsApp",
      waHi: "¡Hola Ramon! Quiero reservar:", waTour: "Paseo", waDate: "Fecha", waPeople: "Personas", waAd: "adulto(s)", waKid: "niño(s)/mayor(es)", waHotel: "Alojamiento", waEst: "Estimación vista en el sitio", waObs: "Obs.", waName: "Nombre",
      ensaioMsg: "¡Hola Ramon! Quiero saber sobre las sesiones de fotos.", hiMsg: "¡Hola Ramon! Quiero saber más sobre los paseos.",
      notes: { bondinho: "Entrada del teleférico Pan de Azúcar aparte (extranjeros R$194).", ticketApart: "Entrada aparte.", weather: "El itinerario puede cambiar por el clima, por la seguridad de todos.", cristoNotIncluded: "No incluido: entrada al Cristo (van R$87; tren R$134 — consulta el sitio oficial)." },
      extras: { rappel: "Adicional de rapel: + R$50 por persona", transport100: "Transporte: + R$100 por persona" },
      spots: "Puntos a elegir: Cristo Redentor, Escalera Selarón, Museo del Mañana, Mirador Dona Marta, Jardín Botánico, Teleférico Pan de Azúcar, AquaRio y Maracanã."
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
    return [q, s, n].filter(function (x) { return x && T[x]; })[0] || "pt";
  })();
  var tab = "camera";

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
    var h = '<table class="pr"><tr><th>' + t("qty") + "</th><th>" + t("adult") + "</th>" + (hasChild ? "<th>" + t("child") + "</th>" : "") + "</tr>";
    rows.forEach(function (r) {
      h += "<tr><td>" + t("q")[r[0]] + '</td><td class="v">' + money(r[1]) + "</td>" + (hasChild ? '<td class="v">' + (r[2] == null ? "—" : money(r[2])) + "</td>" : "") + "</tr>";
    });
    return h + "</table>";
  }

  function tourCard(tr) {
    var hasChild = rowsOf(tr).some(function (r) { return r[2] != null; });
    var mp = minPrice([tr.id]);
    var h = '<article class="tc rv" id="t-' + tr.id + '"><div class="ph">' + gallery(tr.gal, tr.name) + (mp < Infinity ? '<div class="pt">' + t("fromShort") + " <b>" + money(mp) + "</b></div>" : "") + '</div><div class="bd">';
    h += "<h3>" + esc(tr.name) + "</h3>" + badges(tr);
    if (tr.sub) h += '<p class="sub">' + esc(L(tr.sub)) + "</p>";
    if (tr.info) h += '<p class="info">' + esc(L(tr.info)) + "</p>";
    h += "<ul>" + tr.inc.map(function (k) { return "<li>" + INC[k][LI[lang]] + "</li>"; }).join("") + "</ul>";
    if (tr.spots) h += '<p class="info">' + t("spots") + "</p>";
    if (tr.variants) tr.variants.forEach(function (v) { h += '<div class="vlabel">' + esc(L(v.label)) + "</div>" + priceTable(v.rows, false); });
    else h += priceTable(tr.rows, hasChild);
    if (tr.extra) h += '<p class="info">' + t("extras")[tr.extra] + "</p>";
    if (tr.note) h += '<p class="note">' + t("notes")[tr.note] + "</p>";
    h += '<div class="row"><button class="btn sm" data-book="' + tr.id + '">' + t("book") + "</button></div></div></article>";
    return h;
  }

  function render() { setTimeout(function () { if (typeof effects === "function") effects(); }, 0);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    var feat = D.featured.map(function (f) {
      return '<div class="feat rv"><div class="pic">' + gallery(f.gal, f.name) + '</div><div><h3>' + esc(f.name) + '</h3><p class="sub">' + esc(L(f.sub)) + "</p><ul>" +
        f.inc.map(function (k) { return "<li>" + INC[k][LI[lang]] + "</li>"; }).join("") + '</ul><p class="price">' + t("from") + " <b>" + money(minPrice(f.ids)) + "</b> " + t("perPerson") + '</p><div class="row"><button class="btn" data-book="' + f.open + '">' + t("book") + '</button><a class="btn ghost" href="#t-' + f.open + '" data-tabfor="' + f.open + '">' + t("more") + "</a></div></div></div>";
    }).join("");
    var tabs = Object.keys(D.cats).map(function (c) { return '<button data-tab="' + c + '" class="' + (c === tab ? "on" : "") + '">' + L(D.cats[c]) + "</button>"; }).join("");
    var cards = D.tours.filter(function (x) { return x.cat === tab; }).map(tourCard).join("");

    document.getElementById("app").innerHTML =
      '<div class="lang">' + ["pt", "en", "es"].map(function (l) { return '<button data-lang="' + l + '" class="' + (l === lang ? "on" : "") + '">' + l.toUpperCase() + "</button>"; }).join("") + "</div>" +
      '<header class="hero"><div class="slides">' + D.heroSlides.map(function (x, i) { return '<img class="' + (i ? "" : "on") + '" ' + (i ? 'loading="lazy" ' : "") + 'src="' + IMG + x + '.jpg" alt="">'; }).join("") + '</div><div class="wrap"><img class="logo" src="' + IMG + 'logo.png" alt="Ramon Guia RJ"><h1>' + t("h1") + '</h1><a class="btn" href="' + wa(t("hiMsg")) + '">' + waIcon + ' (21) 96662-6398</a><div class="social"><a href="https://www.instagram.com/ramonguiarj/">' + t("insta") + '</a><a href="https://g.co/kgs/GFY3wLH">' + t("reviews") + "</a></div></div></header>" +
      '<section><div class="wrap"><h2>' + t("opts") + '</h2><p class="lead">' + t("optsLead") + '</p><div class="opts">' +
      '<a class="opt" href="#catalogo" data-tab="camera"><img loading="lazy" src="' + IMG + 'umdia.jpg" alt=""><span>' + t("optCam") + "<small>" + t("optCamS") + "</small></span></a>" +
      '<a class="opt" href="#catalogo" data-tab="trilhas"><img loading="lazy" src="' + IMG + 'aventura.jpg" alt=""><span>' + t("optTr") + "<small>" + t("optTrS") + "</small></span></a>" +
      '<a class="opt" href="#catalogo" data-tab="celular"><img loading="lazy" src="' + IMG + 'favela.jpg" alt=""><span>' + t("optCel") + "<small>" + t("optCelS") + "</small></span></a>" +
      '<a class="opt" href="' + wa(t("ensaioMsg")) + '"><img loading="lazy" src="' + IMG + 'ensaio.jpg" alt=""><span>' + t("optEn") + "<small>" + t("optEnS") + "</small></span></a>" +
      "</div></div></section>" +
      '<section class="how"><div class="wrap"><h2>' + t("how") + '</h2><div class="steps">' + t("howS").map(function (x, i) { return '<div class="step rv"><b>' + (i + 1) + "</b><h4>" + x + "</h4><p>" + t("howD")[i] + "</p></div>"; }).join("") + "</div></div></section>" +
      '<section><div class="wrap">' + feat + "</div></section>" +
      '<section id="catalogo"><div class="wrap"><h2>' + t("catalog") + '</h2><p class="lead">' + t("catalogLead") + '</p><div class="tabs">' + tabs + '</div><div class="grid-t">' + cards + "</div>" +
      '<div class="pay">' + t("pay") + "<br><br>" + t("payNote") + '</div><p class="pdfs">' + t("pdfs") + ' <a href="/tour-camera">' + L(D.cats.camera) + '</a> · <a href="/tour-celular">' + L(D.cats.celular) + '</a> · <a href="/trilhas-celular">' + L(D.cats.trilhas) + "</a></p></div></section>" +
      '<section class="mq"><div class="wrap"><h2>' + t("moments") + '</h2></div><div class="track">' + (function () { var a = ["g-premium-1", "g-dmarta-2", "g-telegrafo-2", "g-cristo-2", "g-selaron-1", "g-arraial-1", "g-bonita-3", "g-jb-2", "g-angra-2", "g-doisirmaos-1", "g-pao-2", "g-gavea-2"]; return a.concat(a).map(function (x) { return '<img loading="lazy" src="' + IMG + x + '.jpg" alt="">'; }).join(""); })() + "</div></section>" +
      '<section class="about"><div class="wrap grid"><div class="pic"><img loading="lazy" src="' + IMG + 'ramon.jpg" alt=""></div><div><h2>' + t("aboutT") + "</h2><p>" + t("about1") + "</p><p>" + t("about2") + '</p><p class="cad">' + t("cad") + "</p></div></div></section>" +
      '<section><div class="wrap review"><div class="stars">★★★★★</div><blockquote>' + t("quote") + '</blockquote><p>— Lorena Veloso</p><p style="margin-top:24px"><a class="btn ghost" href="https://g.co/kgs/GFY3wLH">' + t("moreRev") + "</a></p></div></section>" +
      '<footer><img src="' + IMG + 'logo.png" alt=""><p>Ramon Guia RJ · Rio de Janeiro<br><a href="https://www.instagram.com/ramonguiarj/">@ramonguiarj</a> · <a href="' + wa(t("hiMsg")) + '">(21) 96662-6398</a></p></footer>' +
      '<div class="sbar"><a class="btn" href="#catalogo">' + t("seeTours") + '</a><a class="btn wa" href="' + wa(t("hiMsg")) + '">' + waIcon + ' WhatsApp</a></div>' +
      '<a class="wa-float" href="' + wa(t("hiMsg")) + '" aria-label="WhatsApp">' + waIcon.replace(/22/g, "30") + "</a>" +
      '<div class="modal" id="m"><div class="sheet" id="sheet"></div></div>';
  }

  var timers = [];
  function effects() {
    timers.forEach(clearInterval); timers = [];
    // fotos do topo passando
    var sl = document.querySelectorAll(".slides img"), k = 0;
    if (sl.length > 1) timers.push(setInterval(function () { sl[k].classList.remove("on"); k = (k + 1) % sl.length; sl[k].classList.add("on"); }, 5000));
    // carrosséis com bolinhas e troca automática
    document.querySelectorAll("[data-car]").forEach(function (c, idx) {
      var dots = c.parentNode.querySelectorAll(".dots i"); if (!dots.length) return;
      c.addEventListener("scroll", function () { var i = Math.round(c.scrollLeft / c.clientWidth); dots.forEach(function (d, j) { d.classList.toggle("on", j === i); }); }, { passive: true });
      timers.push(setInterval(function () {
        var r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || c.matches(":hover")) return;
        var n = c.children.length, i = Math.round(c.scrollLeft / c.clientWidth);
        c.scrollTo({ left: ((i + 1) % n) * c.clientWidth, behavior: "smooth" });
      }, 3500 + (idx % 4) * 600));
    });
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
    s.innerHTML = '<button class="x" aria-label="X" data-close>×</button><h3>' + esc(tr.name) + '</h3><p class="sub">' + L(D.cats[tr.cat]) + "</p>" +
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
      return a * r[1] + k * (r[2] == null ? r[1] : r[2]);
    }
    function upd() { var e = estimate(); document.getElementById("fe").innerHTML = e == null ? "" : t("est") + ": <b>" + money(e) + "</b>"; }
    ["fa", "fk", "fv"].forEach(function (i) { var el = document.getElementById(i); if (el) el.addEventListener("input", upd); });
    upd();
    document.getElementById("fs").onclick = function () {
      var v = function (i) { var el = document.getElementById(i); return el ? el.value.trim() : ""; };
      var e = estimate();
      var name = tr.name + " — " + L(D.cats[tr.cat]) + (tr.variants ? " (" + L(tr.variants[+v("fv")].label) + ")" : "");
      var d = v("fd") ? v("fd").split("-").reverse().join("/") : "";
      var msg = [t("waHi"), "", t("waTour") + ": " + name, d ? t("waDate") + ": " + d : "",
        t("waPeople") + ": " + (v("fa") || 0) + " " + t("waAd") + (+v("fk") ? " + " + v("fk") + " " + t("waKid") : ""),
        v("fh") ? t("waHotel") + ": " + v("fh") : "", e != null ? t("waEst") + ": " + money(e) : "",
        v("fo") ? t("waObs") + ": " + v("fo") : "", v("fn") ? t("waName") + ": " + v("fn") : ""].filter(Boolean).join("\n");
      try { if (window.va) window.va("event", { name: "reserva_whatsapp", data: { tour: tr.id } }); } catch (x) {}
      location.href = wa(msg);
    };
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-lang],[data-tab],[data-book],[data-close],[data-tabfor],#m");
    if (!el) return;
    if (el.id === "m" && ev.target === el) { el.classList.remove("open"); return; }
    if (el.hasAttribute("data-close")) { document.getElementById("m").classList.remove("open"); return; }
    if (el.dataset.lang) { lang = el.dataset.lang; try { localStorage.setItem("rg-lang", lang); } catch (x) {} render(); return; }
    if (el.dataset.book) { openBook(el.dataset.book); return; }
    if (el.dataset.tab) { tab = el.dataset.tab; render(); ev.preventDefault(); document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" }); return; }
    if (el.dataset.tabfor) { var tr = byId(el.dataset.tabfor); tab = tr.cat; render(); ev.preventDefault(); var c = document.getElementById("t-" + tr.id); if (c) c.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });

  render(); effects();
  // Atalhos: /catalogo, /catalogo?cat=trilhas, #catalogo
  var p = new URLSearchParams(location.search).get("cat");
  if (p && D.cats[p]) { tab = p; render(); }
  if (/catalogo/.test(location.pathname) || location.hash === "#catalogo" || p) setTimeout(function () { document.getElementById("catalogo").scrollIntoView(); }, 50);
})();
