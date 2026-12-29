// All copy for the site, in English (primary, served at /) and Portuguese (served at /pt/).
// Edit here, then run `node src/build.mjs` to regenerate the HTML.

// Home sections with their own clean address (/how-we-work, /pt/como-trabalhamos): the home page is
// served there (vercel.json rewrites, written by build.mjs; serve.mjs locally) and site.js scrolls to
// the section. Keyed by the section's id on the home page.
export const sections = {
  build: { en: "services", pt: "servicos" },
  about: { en: "about", pt: "sobre" },
  contact: { en: "contact", pt: "contato" },
};
// Old addresses: AI consulting became AI implementation (user decision, 2026-12-24), and sections the home no longer has (three sections since 2026-12-23), and the page that took their place.
// Inside the code that page is still called `consultoria`.
export const moved = {
  en: { portfolio: "work", "how-we-work": "consultoria", faq: "agents", "ai-consulting": "consultoria", "work/minha-companhia": "work", "work/adscendo": "work", "work/blip": "work", "work/orbit": "work" },
  pt: { portfolio: "work", "como-trabalhamos": "consultoria", perguntas: "agents", "consultoria-ia": "consultoria", "work/minha-companhia": "work", "work/adscendo": "work", "work/blip": "work", "work/orbit": "work" },
};

export const contact = {
  email: "jean@adscendo.pro",
  whatsappLabel: "+55 51 99327-1160",
  linkedin: "https://www.linkedin.com/in/jean-magalhaes/",
  instagram: "https://www.instagram.com/adscendo.pro/",
  // Adscendo's Business Profile on Google (Search and Maps), by its stable Maps id. Also in the
  // structured data's sameAs, which ties the site to the profile.
  google: "https://maps.google.com/?cid=2100136628409895635",
};

export const ui = {
  en: {
    nav: { consulting: "AI implementation", work: "Our work", studies: "AI studies", cta: "Schedule a meeting" },
    // The services, for search engines (`to`: "consultoria" or an AI guide). The menu has one link: it is all AI implementation.
    menu: {
      services: [
        // AI only. Websites and apps keep their pages, linked from the footer (`web` below).
        { h: "AI implementation", p: "We study your process and find where AI helps", to: "consultoria" },
        { h: "AI automation", p: "For what your team copies and pastes", to: "automation" },
        { h: "AI agents", p: "Orders, payments, purchasing and scheduling", to: "agents" },
      ],
    },
    other: "Português", otherShort: "PT", switchTo: "Mudar para português", darkMode: "Dark mode", web: "Websites and apps",
    menuOpen: "Open menu", menuClose: "Close menu",
    skip: "Skip to content",
    // Strip above the nav on the website and app pages (the prices are theirs); {p} is the largest launch discount in `quote`.
    offer: { label: "Last launch spots", text: "Our first projects are signed, and only a few spots are left at up to {p}% off.", cta: "Claim yours", close: "Close" },
    simulation: "Simulation", measured: "Measured", readStory: "Read the case study",
    learnMore: "Learn more",
    back: "All case studies",
    visit: "Visit site",
    trial: "Try it free",
    download: "Download free now",
    next: "Next case study",
    footer: "An AI implementation agency.",
    backTop: "Back to top",
    privacy: "Privacy",
    // Footer card linking to the partner program (its only link on the site); {rate} is partnerPage.rate.
    partners: "Refer clients, earn {rate}%",
    googleProfile: "Business Profile",
  },
  pt: {
    nav: { consulting: "Implementação de IA", work: "Cases", studies: "Estudos", cta: "Agendar uma reunião" },
    menu: {
      services: [
        // AI only. Websites and apps keep their pages, linked from the footer (`web` below).
        { h: "Implementação de IA", p: "Estudamos seu processo e achamos onde a IA ajuda", to: "consultoria" },
        { h: "Automação com IA", p: "Para o que sua equipe copia e cola", to: "automation" },
        { h: "Agentes de IA", p: "Pedidos, cobrança, compras e agenda", to: "agents" },
      ],
    },
    other: "English", otherShort: "EN", switchTo: "Switch to English", darkMode: "Modo escuro", web: "Sites e apps",
    menuOpen: "Abrir menu", menuClose: "Fechar menu",
    skip: "Pular para o conteúdo",
    offer: { label: "Últimas vagas de lançamento", text: "Já fechamos os primeiros projetos e restam poucas vagas com até {p}% de desconto.", cta: "Garanta a sua", close: "Fechar" },
    simulation: "Simulação", measured: "Medido", readStory: "Ler o case",
    learnMore: "Saiba mais",
    back: "Todos os cases",
    visit: "Ver site",
    trial: "Teste grátis",
    download: "Baixe grátis agora",
    next: "Próximo case",
    footer: "Agência de implementação de IA.",
    backTop: "Voltar ao topo",
    privacy: "Privacidade",
    partners: "Indique clientes e ganhe {rate}%",
    googleProfile: "Perfil da empresa",
  },
};

// The case studies page (/work, /pt/work): the three projects (user decision, 2026-12-23), Tom first. Each one shows at once what
// changed, in one chart (`gain` in `projects`, repeated in its story). `sim` = a simulation, always labeled as one and with its
// assumptions beside it (user decision, 2026-12-25); `measured` = something we ran and counted. Then the booking form.
export const workPage = {
  en: {
    name: "Case studies",
    title: "AI case studies: Tom, Prospector and Sidemed | Adscendo",
    description: "Three operations built by Adscendo and its founder: travel insurance sold in a conversation, customers found by AI and a digital health passport.",
    h1: "Case studies.",
    lede: "How it was before, and how it works now.", bookId: "schedule",
  },
  pt: {
    name: "Cases",
    title: "Cases de IA: Tom, Prospector e Sidemed | Adscendo",
    description: "Três operações construídas pela Adscendo e por seu fundador: seguro viagem vendido numa conversa, clientes encontrados por IA e um passaporte de saúde digital.",
    h1: "Cases.",
    lede: "Como era antes e como funciona agora.", bookId: "agendar",
  },
};

// Optional founder photo, e.g. "/assets/jean.webp". Empty = the cloud mark.
export const founderPhoto = "/assets/jean.webp";

// The home page, three sections: the city with the demo (`order`), how much AI multiplies (src/studies.mjs) and the meeting.
// The company speaks ("we"), in very few words. The demo is an invented scene without an "example" label (user decision,
// 2026-12-23), so it never shows a real company's name or a result. The big names are the founder's record.

// Prices of the agents: starting points at the level the competitors publish (user decision, 2026-12-23; read on
// their pages that day: Otto and Pixelize in Brazil, God Digital Marketing, Layer3Labs and Main & Machine in the US).
// Every project is priced for the client, so the copy always says "from" and never "fixed price".
export const agentPrices = {
  en: { one: "$3,000", system: "$5,000", month: "$500" },
  pt: { one: "R$ 6.900", system: "R$ 9.900", month: "R$ 990" },
};
const AE = agentPrices.en, AP = agentPrices.pt;

export const home = {
  en: {
    title: "AI Implementation Agency for Businesses | Adscendo",
    description: "Adscendo is an AI implementation agency. We learn how your company works and build the AI that makes your team more productive.",
    h1: ["Get more done", "with the same team."],
    sub: "We are an AI implementation agency. We learn your processes and build the AI that makes your company more productive.",
    ctaMain: "Schedule a meeting", ctaNote: "The first meeting is free.",
    cityAlt: "São Paulo, Brazil, seen from above",
    // One animation explains the gain, so the page needs almost no text (home.js, .race): the same team, the same day and the same
    // `jobs`, without AI and with AI. 6 against 10 is the MIT result the first chart below shows (40% less time is 1.67 times the
    // work), so change `done` only together with that study. `p` says it in one line, for screen readers.
    race: { jobs: 10, title: "Same team, same day.", start: "10 proposals to write.", end: "With AI, teams do more.",
      lanes: [{ name: "Without AI", done: 6 }, { name: "With AI", done: 10, ai: 1 }], one: "proposal", many: "proposals",
      p: "Same team, same day, 10 proposals to write. Without AI, 6 get done. With AI, all 10.", pause: "Pause the animation", play: "Resume the animation" },
    // The service named in the structured data.
    order: { name: "Orders", p: "Reads the order, records it, tells the warehouse and replies to the customer." },
    founderRole: "Founder of Adscendo",
    founder: "Has worked on projects for McDonald's, AT&amp;T, Petronas, PagBank and Multilaser, and created Sidemed, a health app used in 17 countries.",
    // For llms.txt only: the home has no questions section.
    faq: [
      ["What does an AI implementation agency do?", "It finds where AI saves time in your company, builds it, connects it to your systems and trains your team."],
      ["What is an AI agent?", "It is software that does one job in your company from start to finish, in your systems and by your rules."],
      ["I already use ChatGPT. What's different?", "ChatGPT helps when someone opens it and asks. An agent works without anyone opening anything."],
      ["Do I have to change systems?", "Before the proposal, we check whether the agent can work with what you already use."],
      ["What if it makes a mistake?", "At first, nothing goes out without your yes. Later, you choose what it can do on its own."],
      ["How much does it cost?", `From ${AE.one} for a simple task, and from ${AE.system} when the agent uses your system. The final price depends on your case and comes in the proposal.`],
      ["Who owns the agent?", "Your company does. The code, the accounts and the phone number stay in your name."],
    ],
    contactTitle: "Schedule a meeting.",
    contactLede: "15 minutes by video, free of charge.",
    // In English the contact shows where we are and when we answer instead of WhatsApp (user decision, 2026-12-25). The hours are
    // the ones api/meeting.mjs offers (8:00 to 18:00 in São Paulo), cut to what holds in Eastern time in winter and in summer.
    contactFacts: [["Based in", "Porto Alegre, Brazil"], ["Hours", "Mon to Fri, 7 am to 4 pm ET"]],
  },
  pt: {
    title: "Agência de Implementação de IA para Empresas | Adscendo",
    description: "A Adscendo é uma agência de implementação de IA. Entendemos seus processos e desenvolvemos agentes de IA que aumentam a produtividade da sua empresa.",
    h1: ["Faça mais", "com a mesma equipe."],
    sub: "Somos uma agência de implementação de&nbsp;IA. Entendemos seus processos e desenvolvemos a IA que aumenta a produtividade da sua empresa.",
    ctaMain: "Agendar uma reunião", ctaNote: "A primeira reunião é gratuita.",
    cityAlt: "São Paulo vista do alto",
    race: { jobs: 10, title: "Mesma equipe, mesmo dia.", start: "10 propostas para fazer.", end: "Com IA, a equipe faz mais.",
      lanes: [{ name: "Sem IA", done: 6 }, { name: "Com IA", done: 10, ai: 1 }], one: "proposta", many: "propostas",
      p: "Mesma equipe, mesmo dia, 10 propostas para fazer. Sem IA, 6 ficam prontas. Com IA, as 10.", pause: "Pausar a animação", play: "Continuar a animação" },
    order: { name: "Pedidos", p: "Lê o pedido, registra, avisa o depósito e responde o cliente." },
    founderRole: "Fundador da Adscendo",
    founder: "Já desenvolveu projetos para McDonald's, AT&amp;T, Petronas, PagBank e Multilaser, e criou a Sidemed, app de saúde usado em 17 países.",
    faq: [
      ["O que faz uma agência de implementação de IA?", "Descobre onde a IA economiza tempo na sua empresa, desenvolve, liga aos seus sistemas e treina a sua equipe."],
      ["O que é um agente de IA?", "É um programa que faz uma tarefa da sua empresa do começo ao fim, nos seus sistemas e com as suas regras."],
      ["Já uso o ChatGPT. Qual a diferença?", "O ChatGPT ajuda quando alguém abre e pergunta. O agente trabalha sem ninguém abrir nada."],
      ["Preciso trocar de sistema?", "Antes da proposta, verificamos se o agente consegue trabalhar com o que você já usa."],
      ["E se ele errar?", "No começo, nada sai sem o seu sim. Depois, você escolhe o que ele pode fazer sozinho."],
      ["Quanto custa?", `A partir de ${AP.one} para uma tarefa simples e de ${AP.system} quando o agente usa o seu sistema. O valor final depende do seu caso e vem na proposta.`],
      ["De quem é o agente?", "Da sua empresa. O código, as contas e o número de telefone ficam no seu nome."],
    ],
    contactTitle: "Agende uma reunião.",
    contactLede: "15 minutos por vídeo, sem custo.",
  },
};

// Shared by the website and app pages: how a website project goes, and the AI answer in the /ai mock-up.
export const webPages = {
  en: {
    processTitle: "How we work.",
    processLede: "Simple, from the first conversation to launch day.",
    steps: [
      ["Listen", "We meet, learn how your business works, what gets in the way and where you want to go. Then we show you how we can help."],
      ["Build", "We design and build a first version, and you see it working on your own phone and computer."],
      ["Launch", "We adjust whatever is needed and put it live for you. You never have to touch anything technical."],
    ],
    foundAi: { label: "AI answer", ask: "Who's a good family dentist in Austin?", answer: "A great pick is <b>Your Business</b>: highly rated, open on Saturdays and known for being gentle with kids.", source: "yourbusiness.com" },
  },
  pt: {
    processTitle: "Como trabalhamos.",
    processLede: "Simples, da primeira conversa ao dia do lançamento.",
    steps: [
      ["Ouvir", "Fazemos uma reunião, entendemos como seu negócio funciona, o que atrapalha e aonde você quer chegar. Daí mostramos como podemos ajudar."],
      ["Construir", "Desenhamos e construímos uma primeira versão, e você vê tudo funcionando no seu celular e no seu computador."],
      ["Lançar", "Ajustamos o que for preciso e colocamos no ar para você. Sem você precisar mexer em nada técnico."],
    ],
    foundAi: { label: "Resposta da IA", ask: "Qual um bom dentista em Porto Alegre?", answer: "Uma ótima opção é o <b>Seu Negócio</b>: muito bem avaliado, abre aos sábados e é conhecido pelo cuidado com crianças.", source: "seunegocio.com.br" },
  },
};

// The websites' prices, in US dollars: regular price and launch discount (%), with their names and the note under them.
export const quote = {
  new: { regular: 800, off: 50 },      // no website yet: built from scratch
  redo: { regular: 1200, off: 30 },    // has a website, no integrations: we already have most of the content
  complex: { regular: 2000, off: 5 },  // has a website that connects to other tools
};
export const quoteText = {
  en: {
    tiers: { new: "A new website, from scratch", redo: "A new version of your website", complex: "A new website, with your integrations" },
    fine: "Estimate only. Final price after a closer look at your project.",
  },
  pt: {
    tiers: { new: "Um site novo, do zero", redo: "Uma nova versão do seu site", complex: "Um site novo, com as suas integrações" },
    fine: "Apenas uma estimativa. O valor final sai depois de avaliarmos seu projeto com calma.",
  },
};
// Booking a meeting, on the home page (assets/book.js): a day, a time, a name, an email. Nothing else is asked,
// so it takes a few seconds (user decision, 2026-12-23: it replaced a chat with seven questions).
export const booking = {
  en: {
    locale: "en-US", day: "Day", time: "Time", name: "Your name", email: "Your email",
    confirm: "Confirm meeting", confirmAt: "Confirm {when}", ask: "Request a meeting", askAt: "Request {when}", send: "Send", sending: "One moment…",
    badTime: "Pick a time.", badName: "Enter your name.", badEmail: "Check your email.",
    taken: "Someone just took that time. Pick another one.",
    noTimes: "Leave your name and email. We'll reply with times within 6 hours.",
    booked: "Meeting booked.", bookedText: "{when}. The invite with the Google Meet link is on its way to {email}.",
    exists: "You already have a meeting with us.",
    sent: "Got it.", sentText: "We'll write to {email} within 6 hours to set the time.", askedText: "{when}. We'll confirm by email at {email} within 6 hours.",
    failed: `That didn't go through. Email us at ${contact.email}.`,
    title: "Adscendo + {name}", subject: "Meeting booked: {name}", subjectOpen: "Wants a meeting: {name}",
    labels: { name: "Name", email: "Email", meeting: "Meeting", wanted: "Time wanted (not booked)", source: "Source", siteSource: "Website pages" },
  },
  pt: {
    locale: "pt-BR", day: "Dia", time: "Horário", name: "Seu nome", email: "Seu email",
    confirm: "Confirmar reunião", confirmAt: "Confirmar {when}", ask: "Pedir reunião", askAt: "Pedir {when}", send: "Enviar", sending: "Um momento…",
    badTime: "Escolha um horário.", badName: "Digite seu nome.", badEmail: "Confira seu email.",
    taken: "Esse horário acabou de ser ocupado. Escolha outro.",
    noTimes: "Deixe seu nome e email. Respondemos com os horários em até 6 horas.",
    booked: "Reunião marcada.", bookedText: "{when}. O convite com o link do Google Meet está a caminho de {email}.",
    exists: "Você já tem uma reunião conosco.",
    sent: "Recebemos.", sentText: "Escrevemos para {email} em até 6 horas para combinar o horário.", askedText: "{when}. Confirmamos por email em {email} em até 6 horas.",
    failed: "Não deu certo. Fale conosco pelo WhatsApp.",
    title: "Adscendo + {name}", subject: "Reunião marcada: {name}", subjectOpen: "Quer uma reunião: {name}",
    labels: { name: "Nome", email: "Email", meeting: "Reunião", wanted: "Horário escolhido (não marcado)", source: "Origem", siteSource: "Páginas de sites" },
  },
};

// The AI optimization page, at /ai and /pt/ia: a new website sold together with GEO. Linked from the home
// SEO section. Prices come from `quote`; the before/after mock-ups are generic, like the home ones (the
// "after" one is the home's `foundAi`). The free AI check is offered on WhatsApp, with `waText` prefilled.
export const aiPage = {
  en: {
    slug: "ai",
    name: "AI optimization",
    title: "Websites built for AI search and ChatGPT | Adscendo",
    description: "A new website built so ChatGPT, Gemini and Perplexity can read, trust and recommend your business. AI optimization included, from {new} at launch.",
    eyebrow: "New website + AI optimization",
    h1: "Be the answer AI gives.",
    lede: "More and more customers ask ChatGPT before they search on Google. We build you a new website made for AI to read, trust and recommend.",
    ctaCheck: "Get a free AI check",
    ctaPrices: "See prices",
    waText: "Hi Jean, I'd like a free AI check for my business. My website is: ",
    before: { label: "Before", answer: "Three popular options are <b>Practice A</b>, <b>Practice B</b> and <b>Practice C</b>.", source: "3 other websites" },
    after: "After",
    howTitle: "How AI picks who to recommend.",
    howLede: "ChatGPT, Gemini and Perplexity read the web, then name a few businesses. To be one of them, your site has to pass three tests.",
    how: [
      ["Read", "AI tools visit websites to read them, a bit like a person would. If your site turns them away or is hard to read, they move on to the next one."],
      ["Trust", "They check that you are real: the same name, address and phone everywhere, reviews, and who runs the business."],
      ["Quote", "They pick sentences that answer the question directly. A site that answers what your customers ask, in plain words, gets quoted."],
    ],
    whyTitle: "Why it comes with a new website.",
    whyLede: "Most small business sites were made before anyone asked AI for a recommendation. They tend to fail in the same three ways.",
    why: [
      ["Closed to AI", "Many sites turn AI tools away without the owner knowing, because of a setting nobody remembers turning on."],
      ["Hard to read", "On many sites the important words are inside pictures, behind pop-ups or slow to appear. People can see them. AI often can't."],
      ["Nothing to quote", "The site never says clearly what you do, where and for whom, and doesn't answer the questions customers really ask."],
    ],
    whyNote: "Patching an old site piece by piece usually costs more and works worse. So we build the new one with AI optimization inside from day one.",
    incTitle: "What's included.",
    incLede: "One project, one price: a new website, and everything AI needs to recommend it.",
    inc: [
      { h: "A new website", p: "Fast, beautiful and made for phones. It tells your story in seconds and turns visits into calls, bookings and messages.", chips: ["Designed for phones", "Fast loading", "Booking and contact", "One or more languages", "Ready for Google"] },
      { h: "AI optimization", p: "What helps ChatGPT, Gemini and Perplexity read your site and understand your business.", chips: ["Open to AI tools", "A summary of your business written for AI", "Your details in a format AI understands", "Answers to your customers' questions", "A page for each service", "Your experience and reviews", "Same details on Google, Bing and Apple Maps"] },
    ],
    pricesTitle: "Prices.",
    pricesLede: "AI optimization is included in every website.",
    included: "AI optimization included",
    regular: "{price} regular · {off}% launch discount",
    honest: "Nobody can honestly guarantee that an AI will recommend you: answers change with each question and each person. We make sure AI can read and understand your site, and we show you where you stand.",
    faqTitle: "Questions about AI optimization.",
    faq: [
      ["What is AI optimization?", "It's the work that makes your website easy for AI assistants like ChatGPT, Gemini and Perplexity to read, trust and recommend. Being found on Google gets you on a list of links. Being recommended by AI gets your name in the answer. You may also see it called GEO."],
      ["Why do you sell it with a new website?", "Because most of what AI needs is built into the site itself: how the pages load, how they are organized and what they say. Fixing that on an old site usually costs more and works worse than building a new one the right way, so we do both in one project, for one price."],
      ["Can you guarantee ChatGPT will recommend my business?", "No, and be careful with anyone who does. AI answers change with each question, each person and each day. We make sure AI can read and understand your site, and we show you where you stand before and after launch."],
      ["How long until AI starts mentioning my business?", "It varies. AI tools that look things up online as they answer, like ChatGPT, Perplexity and Google's AI answers, can find a new site within a few weeks. What they already \"know\" changes more slowly, over months. We ask the same questions at launch and again later, so you see what changed."],
      ["What is the free AI check?", "We ask ChatGPT, Gemini and Perplexity the questions your customers ask, look at how your website is built and send you one page with what we found. It is free, and you don't have to hire us."],
      ["My website is new and I like it. Can you do only the AI part?", "Sometimes. If your site is recent and well built, we can add AI optimization to it. Send us the address and we'll tell you honestly whether it's worth it."],
    ],
    ctaTitle: "Is AI recommending you?",
    ctaText: "Send us your website. We ask ChatGPT, Gemini and Perplexity what your customers ask, and show you what they answer. Free, on one page.",
    ctaProject: "Start a project",
  },
  pt: {
    slug: "ia",
    name: "Otimização para IA",
    title: "Site otimizado para IA e ChatGPT | Adscendo",
    description: "Um site novo feito para o ChatGPT, o Gemini e o Perplexity lerem, confiarem e recomendarem seu negócio. Otimização para IA inclusa, a partir de {new}.",
    eyebrow: "Site novo + otimização para IA",
    h1: "Seja a resposta da IA.",
    lede: "Cada vez mais clientes perguntam ao ChatGPT antes de pesquisar no Google. Criamos um site novo, feito para a IA ler e entender o seu negócio.",
    ctaCheck: "Quero o teste grátis",
    ctaPrices: "Ver preços",
    waText: "Oi Jean, quero o teste grátis de IA para o meu negócio. Meu site é: ",
    before: { label: "Antes", answer: "Três opções conhecidas são a <b>Clínica A</b>, a <b>Clínica B</b> e a <b>Clínica C</b>.", source: "3 outros sites" },
    after: "Depois",
    howTitle: "Como a IA escolhe quem indicar.",
    howLede: "O ChatGPT, o Gemini e o Perplexity leem a internet e citam alguns negócios. Para ser um deles, seu site precisa passar em três testes.",
    how: [
      ["Ler", "As ferramentas de IA visitam os sites para ler, mais ou menos como uma pessoa faria. Se o seu site barra a entrada delas ou é difícil de ler, elas passam para o próximo."],
      ["Confiar", "Elas conferem se você existe de verdade: o mesmo nome, endereço e telefone em todo lugar, avaliações, e quem está à frente do negócio."],
      ["Citar", "Elas escolhem frases que respondem a pergunta de forma direta. Um site que responde o que seus clientes perguntam, com palavras simples, é citado."],
    ],
    whyTitle: "Por que vem junto com um site novo.",
    whyLede: "A maioria dos sites de pequenas empresas foi feita antes de alguém pedir indicação a uma IA. E eles costumam falhar nos mesmos três pontos.",
    why: [
      ["Fechado para a IA", "Muitos sites barram as ferramentas de IA sem o dono saber, por causa de uma configuração que ninguém lembra de ter ligado."],
      ["Difícil de ler", "Em muitos sites as informações importantes estão dentro de imagens, atrás de pop-ups ou demoram para aparecer. As pessoas veem. A IA muitas vezes não."],
      ["Nada para citar", "O site não diz com clareza o que você faz, onde e para quem, e não responde as perguntas que os clientes realmente fazem."],
    ],
    whyNote: "Remendar um site antigo aos poucos costuma custar mais e funcionar pior. Por isso construímos o novo já com a otimização para IA desde o primeiro dia.",
    incTitle: "O que está incluso.",
    incLede: "Um projeto, um preço: um site novo, e tudo o que a IA precisa para indicá-lo.",
    inc: [
      { h: "Um site novo", p: "Rápido, bonito e pensado para o celular. Conta sua história em segundos e transforma visitas em ligações, agendamentos e mensagens.", chips: ["Pensado para o celular", "Carrega rápido", "Agendamento e contato", "Um ou mais idiomas", "Pronto para o Google"] },
      { h: "Otimização para IA", p: "O que ajuda o ChatGPT, o Gemini e o Perplexity a ler seu site e entender seu negócio.", chips: ["Aberto às ferramentas de IA", "Um resumo do seu negócio feito para a IA", "Seus dados num formato que a IA entende", "Respostas para as perguntas dos seus clientes", "Uma página para cada serviço", "Sua experiência e avaliações", "Mesmos dados no Google, Bing e Apple Maps"] },
    ],
    pricesTitle: "Preços.",
    pricesLede: "A otimização para IA vem inclusa em todo site.",
    included: "Otimização para IA inclusa",
    regular: "{price} preço cheio · {off}% de desconto de lançamento",
    honest: "Ninguém pode garantir com honestidade que uma IA vai indicar você: as respostas mudam a cada pergunta e a cada pessoa. Garantimos que a IA consegue ler e entender o seu site, e mostramos onde você está.",
    faqTitle: "Perguntas sobre otimização para IA.",
    faq: [
      ["O que é otimização para IA?", "É o trabalho que deixa seu site fácil para assistentes de IA como ChatGPT, Gemini e Perplexity lerem, confiarem e indicarem. Aparecer no Google coloca você numa lista de links. Ser indicado pela IA coloca seu nome na resposta. Você também pode ver isso com o nome de GEO."],
      ["Por que vocês vendem junto com um site novo?", "Porque quase tudo o que a IA precisa está no próprio site: como as páginas carregam, como estão organizadas e o que dizem. Corrigir isso num site antigo costuma custar mais e funcionar pior do que construir um novo do jeito certo, então fazemos as duas coisas num projeto só, por um preço só."],
      ["Vocês garantem que o ChatGPT vai indicar meu negócio?", "Não, e desconfie de quem garante. As respostas da IA mudam a cada pergunta, a cada pessoa e a cada dia. Garantimos que a IA consegue ler e entender o seu site, e mostramos onde você está antes e depois do lançamento."],
      ["Quanto tempo até a IA começar a citar meu negócio?", "Depende. As ferramentas de IA que pesquisam na internet na hora de responder, como o ChatGPT, o Perplexity e as respostas de IA do Google, podem encontrar um site novo em poucas semanas. O que elas já \"sabem\" muda mais devagar, ao longo de meses. Fazemos as mesmas perguntas no lançamento e de novo depois, para você ver o que mudou."],
      ["O que é o teste grátis de IA?", "Perguntamos ao ChatGPT, ao Gemini e ao Perplexity o que seus clientes perguntam, olhamos como seu site é feito e mandamos uma página com o que encontramos. É grátis, e você não precisa contratar a gente."],
      ["Meu site é novo e eu gosto dele. Dá para fazer só a parte de IA?", "Às vezes. Se o seu site é recente e bem feito, podemos adicionar a otimização para IA nele. Mande o endereço e dizemos com sinceridade se vale a pena."],
    ],
    ctaTitle: "A IA está indicando você?",
    ctaText: "Mande o endereço do seu site. A gente pergunta ao ChatGPT, ao Gemini e ao Perplexity o que seus clientes perguntam, e mostra o que eles respondem. Grátis, em uma página.",
    ctaProject: "Começar um projeto",
  },
};

// AI implementation, at /ai-implementation and /pt/implementacao-de-ia, each the other's hreflang twin. The page explains the process
// (user decision, 2026-12-23): how the assessment works, what comes after it and what the client gets at each step, then the
// booking form. `map` is one everyday process, step by step, with who does each step today and with AI: a scene, never a
// client's result, so the two totals are only the rows counted (build.mjs). The Portuguese page is where Meta ads can point:
// its second button opens WhatsApp with `waText`, and `pixel: true` gives it the Meta Pixel behind the cookie banner in
// `cookies` (used by the Portuguese home too: see homePage). Keep every claim true to the rest of the site.
export const consultoriaPage = {
  en: {
    slug: "ai-implementation",
    bookId: "schedule",
    areaServed: "United States",
    name: "AI implementation",
    title: "AI Implementation for Small Businesses | Adscendo",
    description: "AI implementation for small businesses, step by step: we map how your team works, find what AI can take over, build it and follow the results. First call free.",
    h1: ["AI implementation,", "start to finish."],
    lede: "We learn how your company works, build the AI and follow the results.",
    ctaMain: "Schedule a meeting",
    findTitle: "It starts with an assessment.",
    findLede: "Before we build anything, we learn how the work gets done.",
    find: [
      ["We listen to who does it", "The person who types in the order, answers the customer, closes the report."],
      ["We watch it happen", "We follow real cases from start to finish."],
      ["We count the time", "How often the task repeats, and how many minutes it takes."],
      ["We choose where to start", "The task that takes the most hours goes first. If AI isn't worth it, we tell you."],
    ],
    map: {
      title: "An order by email", step: "Step", today: "Today", ai: "With AI", team: "Team", bot: "AI", total: "Steps for the team",
      steps: [["Read the email"], ["Find each product code"], ["Check stock and price"], ["Prepare the quote"], ["Approve", 1], ["Enter it in the ERP"], ["Reply to the customer"]],
    },
    findGet: "<b>You get this map of your own process:</b> what AI takes over, what stays with your team and what isn't worth changing.",
    nextTitle: "Then we build the AI.",
    getLabel: "You get",
    next: [
      ["Proposal", "We define what the AI will do and the goal it has to meet.", "Price, timeline and goal in writing."],
      ["Build", "We connect the AI to the systems you already use and test it on orders and messages you already received.", "An AI tested on your own cases."],
      ["Launch", "At first, your team approves everything the AI does. Later, only the exceptions.", "A trained team, with examples from your day to day."],
      ["Follow-up", "We put the result next to the goal and fix what falls short.", "Before and after, in numbers."],
    ],
    faqTitle: "Questions.",
    faq: [
      ["What can AI do for us?", "Take on whole jobs in your company. It <a href=\"/ai-agents\">serves customers, sells</a>, <a href=\"/ai-agent-for-orders\">handles orders</a>, buys, collects payments, analyzes data and <a href=\"/ai-automation\">keeps the operation running</a>, day and night. It learns the rules of your business, works in your systems and makes decisions within the limits you set. If the work goes through a computer, AI can almost always help."],
      ["How much does it cost?", `From ${AE.one} for one task, or ${AE.system} connected to your ERP or CRM. Optional follow-up starts at ${AE.month} a month. WhatsApp and AI usage are separate.`],
      ["Does it work for a small business?", "Yes. AI takes on jobs that keep your team busy today, or that nobody has time to do."],
      ["What do you need from us?", "Someone who knows the process, a few real examples and access to your systems."],
      ["Do I need to understand technology?", "No. We handle the technical side."],
      ["What happens to my team?", "AI runs the day to day. Your team decides, approves and handles the exceptions."],
      ["What about our data?", "AI only gets access to what you authorize."],
    ],
  },
  pt: {
    slug: "implementacao-de-ia",
    bookId: "agendar",
    areaServed: "Brazil",
    pixel: true,
    name: "Implementação de IA",
    title: "Implementação de IA para empresas | Adscendo",
    description: "Implementação de IA para empresas, passo a passo: mapeamos como a sua equipe trabalha, mostramos o que a IA pode assumir, implementamos e acompanhamos.",
    waText: "Oi Jean, vi o site da Adscendo e quero entender como aplicar IA na minha empresa.",
    // Used instead when the visit comes from an ad (site.js: the address carries fbclid or utm_).
    waAdText: "Oi Jean, vi o anúncio sobre implementação de IA e quero entender como aplicar na minha empresa.",
    // Cookie banner: the Meta Pixel loads only after "Aceitar".
    cookies: {
      label: "Cookies",
      text: "Usamos cookies da Meta para medir quais anúncios trazem você até aqui. Eles só são ativados se você aceitar.",
      more: "Política de privacidade",
      href: "/pt/privacidade",
      deny: "Recusar",
      accept: "Aceitar",
    },
    ctaWa: "Conversar no WhatsApp",
    h1: ["Implementação de IA", "do começo ao fim."],
    lede: "Entendemos como a sua empresa trabalha, criamos a IA e acompanhamos o resultado.",
    ctaMain: "Agendar uma reunião",
    findTitle: "Tudo começa pelo diagnóstico.",
    findLede: "Antes de criar qualquer coisa, entendemos como o trabalho é feito.",
    find: [
      ["Ouvimos quem faz", "Quem digita o pedido, responde o cliente, fecha o relatório."],
      ["Vemos de perto", "Acompanhamos casos reais, do começo ao fim."],
      ["Contamos o tempo", "Quantas vezes a tarefa se repete e quantos minutos leva."],
      ["Escolhemos por onde começar", "Primeiro, a tarefa que toma mais horas. Se a IA não valer a pena, dizemos."],
    ],
    map: {
      title: "Um pedido pelo WhatsApp", step: "Etapa", today: "Hoje", ai: "Com IA", team: "Equipe", bot: "IA", total: "Etapas para a equipe",
      steps: [["Ler a mensagem"], ["Achar o código de cada item"], ["Conferir estoque e preço"], ["Montar o orçamento"], ["Aprovar", 1], ["Lançar no ERP"], ["Responder ao cliente"]],
    },
    findGet: "<b>Você recebe este mapa do seu processo:</b> o que a IA assume, o que fica com a equipe e o que não vale a pena mudar.",
    nextTitle: "Depois, criamos a IA.",
    getLabel: "Você recebe",
    next: [
      ["Proposta", "Definimos o que a IA vai fazer e a meta que ela precisa cumprir.", "Preço, prazo e meta por escrito."],
      ["Construção", "Ligamos a IA aos sistemas que você já usa e testamos com pedidos e mensagens que você já recebeu.", "Uma IA testada com casos da sua empresa."],
      ["Entrada no ar", "No começo, a equipe aprova tudo o que a IA faz. Depois, só as exceções.", "Equipe treinada, com exemplos do dia a dia."],
      ["Acompanhamento", "Comparamos o resultado com a meta e corrigimos o que ficou abaixo.", "O antes e o depois, em números."],
    ],
    faqTitle: "Perguntas.",
    faq: [
      ["O que a IA pode fazer?", "Assumir funções inteiras da empresa. Ela <a href=\"/pt/agentes-de-ia\">atende, vende</a>, <a href=\"/pt/agente-de-ia-para-pedidos\">cuida dos pedidos</a>, compra, cobra, analisa dados e <a href=\"/pt/automacao-com-ia\">toca a operação</a>, de dia e de noite. Aprende as regras do seu negócio, trabalha nos seus sistemas e toma decisões dentro dos limites que você define. Se o trabalho passa por um computador, a IA quase sempre pode ajudar."],
      ["Quanto custa?", `A partir de ${AP.one} para uma tarefa, ou ${AP.system} com ligação ao seu ERP ou CRM. O acompanhamento é opcional, a partir de ${AP.month} por mês. O uso do WhatsApp e da IA é à parte.`],
      ["Serve para empresa pequena?", "Sim. A IA assume funções que hoje ocupam a equipe ou que ninguém tem tempo de fazer."],
      ["O que vocês precisam da minha empresa?", "Uma pessoa que conheça o processo, alguns exemplos reais e acesso aos sistemas."],
      ["Preciso entender de tecnologia?", "Não. A parte técnica fica conosco."],
      ["O que muda para a equipe?", "A IA toca o dia a dia. A equipe decide, aprova e cuida das exceções."],
      ["E os dados da empresa?", "A IA só acessa o que você autorizar, de acordo com a LGPD."],
    ],
  },
};

// AI service guides: the AI automation page (/ai-automation, /pt/automacao-com-ia) and the AI agents guide
// (/ai-agents, /pt/agentes-de-ia). Both answer what people search for before hiring (what it is, examples,
// which tasks are worth it, what it costs) and lead to the AI implementation process. Linked from the AI
// implementation page, the Services menu (automation) and each other. `service` adds a Service node to the
// structured data; every page is an Article by Jean. Dates: change `modified` only when the content changes.
export const aiGuides = {
  orders: {
    service: "AI order agent",
    published: "2026-12-22", modified: "2026-12-23",
    en: {
      slug: "ai-agent-for-orders",
      name: "AI agent for orders",
      title: "AI Agent for Orders and Quotes in Your ERP | Adscendo",
      description: "An AI agent that takes orders by email or WhatsApp, checks products, prices and stock, prepares the quote and enters it in your ERP. Your team approves.",
      eyebrow: "Orders and quotes",
      h1: "AI agent for orders.",
      lede: "Your customer sends text, a voice note or a photo of a list. The agent finds each product code, checks price and stock and leaves the order ready in your ERP. Your team approves.",
      updated: "Updated December 23, 2026 · By Jean Menezes, founder of Adscendo",
      ctaMain: "Schedule a meeting",
      ctaSecond: "See an example",
      sectionsId: "example",
      sections: [
        { h: "One order, from start to finish", p: [
          { rows: [
            ["The customer writes", "“Hi, I need 40 boxes of the 5 mm screw and 10 of the large washer, same as last time. Can it get here by Friday?”"],
            ["The agent understands", "Finds the customer and the last order, and matches each item to the product code."],
            ["The agent checks", "Screw: 40 in stock. Washer: only 6 in stock, and 4 more arrive on Thursday. Price from this customer's list."],
            ["The agent prepares", "A quote with items, prices, the delivery date and the note about the washer."],
            ["Your team approves", "One person reviews the quote and confirms. Later, only the exceptions need this step."],
            ["The agent finishes", "Replies to the customer and enters the order in the ERP."],
          ] },
        ] },
        { h: "Who it is for", p: [
          "Distributors, wholesalers and manufacturers that receive many orders by message and still type them into the system. It makes the most sense when there is an ERP with up-to-date products, prices and stock.",
          "If you get only a few orders a week, or all of them already come through an online store, you probably don't need it.",
        ] },
        { h: "How many hours it takes today", p: [
          "Multiply the orders you receive in a month by the minutes each one takes to type in, and divide by 60. That is how many hours your team spends typing.",
          "In the assessment we check that number against real orders, and it becomes the starting point for the agent's goal.",
        ] },
        { h: "What it needs to work", p: [
          [
            "A way to connect to your ERP. We check this in the assessment, before you make any commitment.",
            "A product list with codes, and the names your customers actually use for them.",
            "Clear rules for prices, discounts, minimum orders and delivery dates.",
            "Someone on your team to approve the orders at the beginning.",
          ],
        ] },
        { h: "How we implement it", p: [
          "We time how long order entry takes today and put together a proposal for your case, with the goal the agent has to meet. It starts with your team approving every order and gains autonomy as it gets things right. The code, the accounts and the phone number stay in your company's name. See <a href=\"/ai-implementation\">how our AI implementation works</a> or the guide to <a href=\"/ai-agents\">AI agents for business</a>.",
        ] },
      ],
      faqTitle: "Questions about the order agent.",
      faq: [
        ["Does it work with my ERP?", "It depends on what your ERP allows. We check the connection in the assessment and tell you before you make any commitment."],
        ["What happens when the agent isn't sure?", "It asks the customer or passes the order to your team. It should never guess a product, a price or a discount."],
        ["What if it makes a mistake?", "At first, nothing goes into the system without a person's approval. Each order keeps a record of what was received and what was entered, so a mistake can be found and corrected."],
        ["Can it read voice messages and photos?", "Yes, it can turn voice messages into text and read photos of a list. Quality varies, so anything unclear goes to a person."],
        ["How much does it cost?", `Connected to your ERP, it starts at ${AE.system}. The final price depends on the volume, your rules and how the ERP connects. Monthly follow-up, if you want it, starts at ${AE.month}. WhatsApp and AI usage are listed separately.`],
      ],
      ctaTitle: "How many orders a month?",
      ctaText: "Bring the number of orders your team types to the first meeting. It is free, and we reply within 6 hours.",
    },
    pt: {
      slug: "agente-de-ia-para-pedidos",
      name: "Agente de IA para pedidos",
      title: "Agente de IA para pedidos no WhatsApp e no ERP | Adscendo",
      description: "Agente de IA que recebe pedidos por WhatsApp ou email, confere produto, preço e estoque, prepara o orçamento e lança no ERP. Sua equipe aprova.",
      eyebrow: "Pedidos e orçamentos",
      h1: "Agente de IA para pedidos.",
      lede: "O cliente manda texto, áudio ou a foto de uma lista. O agente acha o código de cada produto, confere preço e estoque e deixa o pedido pronto no ERP. Sua equipe aprova.",
      updated: "Atualizado em 23 de dezembro de 2026 · Por Jean Menezes, fundador da Adscendo",
      ctaMain: "Agendar uma reunião",
      ctaSecond: "Ver um exemplo",
      sectionsId: "exemplo",
      sections: [
        { h: "Um pedido, do começo ao fim", p: [
          { rows: [
            ["O cliente escreve", "“Oi, preciso de 40 caixas do parafuso de 5 mm e 10 da arruela grande, igual da última vez. Chega até sexta?”"],
            ["O agente entende", "Encontra o cliente e o último pedido, e liga cada item ao código do produto."],
            ["O agente confere", "Parafuso: 40 em estoque. Arruela: só 6 em estoque, e mais 4 chegam na quinta. Preço da tabela desse cliente."],
            ["O agente prepara", "O orçamento com itens, preços, data de entrega e o aviso sobre a arruela."],
            ["Sua equipe aprova", "Uma pessoa revisa o orçamento e confirma. Depois, só as exceções passam por essa etapa."],
            ["O agente conclui", "Responde ao cliente e lança o pedido no ERP."],
          ] },
        ] },
        { h: "Para quem é", p: [
          "Distribuidoras, atacadistas e indústrias que recebem muitos pedidos por mensagem e ainda digitam tudo no sistema. Faz mais sentido quando existe um ERP com produtos, preços e estoque atualizados.",
          "Se você recebe poucos pedidos por semana, ou se todos já entram por uma loja virtual, provavelmente não precisa dele.",
        ] },
        { h: "Quantas horas isso toma hoje", p: [
          "Multiplique os pedidos do mês pelos minutos que cada um leva para ser digitado e divida por 60. São as horas que sua equipe passa digitando.",
          "No diagnóstico, conferimos esse número com pedidos reais, e ele vira o ponto de partida da meta do agente.",
        ] },
        { h: "O que ele precisa para funcionar", p: [
          [
            "Uma forma de se conectar ao seu ERP. Verificamos isso no diagnóstico, antes de você assumir qualquer compromisso.",
            "Uma lista de produtos com código, e os nomes que seus clientes usam para cada um.",
            "Regras claras de preço, desconto, pedido mínimo e prazo de entrega.",
            "Uma pessoa da equipe para aprovar os pedidos no começo.",
          ],
        ] },
        { h: "Como implementamos", p: [
          "Medimos quanto tempo a digitação toma hoje e montamos uma proposta para o seu caso, com a meta que o agente precisa cumprir. Ele começa com sua equipe aprovando cada pedido e ganha autonomia conforme acerta. Código, contas e número de telefone ficam no nome da sua empresa. Veja <a href=\"/pt/implementacao-de-ia\">como funciona nossa implementação de IA</a> ou o guia de <a href=\"/pt/agentes-de-ia\">agentes de IA para empresas</a>.",
        ] },
      ],
      faqTitle: "Perguntas sobre o agente de pedidos.",
      faq: [
        ["Funciona com o meu ERP?", "Depende do que o seu ERP permite. Verificamos a conexão no diagnóstico e avisamos antes de você assumir qualquer compromisso."],
        ["E quando o agente não tem certeza?", "Ele pergunta ao cliente ou passa o pedido para a equipe. Não deve adivinhar produto, preço ou desconto."],
        ["E se ele errar?", "No começo, nada entra no sistema sem a aprovação de uma pessoa. Cada pedido guarda o registro do que chegou e do que foi lançado, para encontrar e corrigir um erro."],
        ["Ele entende áudio e foto?", "Sim, ele transforma o áudio em texto e lê a foto de uma lista. A qualidade varia, por isso o que não estiver claro vai para uma pessoa."],
        ["Quanto custa?", `Ligado ao ERP, parte de ${AP.system}. O valor final depende do volume, das suas regras e de como o ERP se conecta. O acompanhamento mensal, se você quiser, parte de ${AP.month}. O uso do WhatsApp e da IA vem informado à parte.`],
      ],
      ctaTitle: "Quantos pedidos por mês?",
      ctaText: "Traga para a primeira reunião quantos pedidos sua equipe digita. Ela é gratuita, e respondemos em até 6 horas.",
    },
  },
  automation: {
    service: "AI automation",
    published: "2026-11-11", modified: "2026-12-23",
    en: {
      slug: "ai-automation",
      name: "AI automation",
      title: "AI Automation Agency for Small Businesses | Adscendo",
      description: "AI automation agency for small businesses: we find the busywork, build AI workflow automations on the tools you use and keep a person in charge.",
      eyebrow: "AI automation agency",
      h1: "AI automation for small teams.",
      lede: "The order copied from the email, the invoice typed in by hand, the Monday report. We are a small AI automation agency, and we build the software that does this work and asks a person when it isn't sure.",
      updated: "Updated December 23, 2026 · By Jean Menezes, founder of Adscendo",
      ctaMain: "Talk to us",
      ctaSecond: "See examples",
      sectionsId: "examples",
      sections: [
        { h: "What is AI automation?", p: [
          "AI automation is software that does repetitive work for you and uses AI for the parts that used to need a person to read, write or decide: sorting emails, pulling data out of documents, drafting replies, qualifying leads.",
          "Classic automation, including RPA (robotic process automation), follows fixed rules: if this happens, do that. AI automation also handles messy inputs, like a free-text email or a scanned invoice, and hands off to a person when it isn't sure.",
        ] },
        { h: "What an AI automation agency does", p: [
          "An agency like ours does the whole job, not just the tool:",
          [
            "Maps how the work happens today and where the time goes.",
            "Picks which tasks are worth automating first, and says which ones aren't.",
            "Builds the workflows and connects them to your email, spreadsheets, CRM, WhatsApp or business software, where they allow it.",
            "Tests them on real cases from your business before they go live.",
            "Trains your team and fine-tunes everything in the weeks after launch.",
          ],
        ] },
        { h: "Examples of AI workflow automation for small businesses", p: [
          [
            "<b>Orders and quotes.</b> An order arrives by email or WhatsApp, AI checks products, prices and stock, prepares the quote and enters it in your ERP. See the <a href=\"/ai-agent-for-orders\">AI agent for orders</a>.",
            "<b>Purchasing.</b> AI requests quotes from suppliers, follows up and puts prices and dates side by side.",
            "<b>New leads.</b> An inquiry arrives, AI reads it, scores it, writes a first reply and adds it to your CRM.",
            "<b>Customer service.</b> An AI agent checks orders and dates in your systems, solves common requests and passes the rest to your team. More in our guide to <a href=\"/ai-agents\">AI agents for business</a>.",
            "<b>Documents.</b> Invoices, orders and forms read automatically and entered into your system.",
            "<b>Reports.</b> Numbers pulled from several tools into one weekly summary, without anyone copying and pasting.",
            "<b>Sales follow-up.</b> Reminders and personalized emails sent at the right time. Our own <a href=\"/work/prospector\">Prospector</a> finds businesses and writes the first email this way.",
          ],
        ] },
        { h: "Which tasks are worth automating?", p: [
          "A task is a good candidate when it shows most of these signs:",
          [
            "It happens many times a week.",
            "It's mostly copying, sorting or answering the same things.",
            "A mistake is easy to spot and fix.",
            "It takes real hours from people who could be selling or serving customers.",
          ],
          "Not worth it yet: tasks that happen once a month, or decisions that need careful judgment every time. Start where the payoff is clear, and expand from there.",
        ] },
        { h: "How we work", p: [
          "The same four steps as our <a href=\"/ai-implementation\">AI implementation</a>: an assessment of how the work happens today, a proposal put together for your case, the build with tests on real cases, and training with follow-up once it's live.",
        ] },
        { h: "What AI automation costs", p: [
          `One workflow starts at ${AE.one}. Connected to your ERP or CRM, it starts at ${AE.system}. The final price depends on how many workflows you need, the tools they connect to and how much data they handle. The first meeting is free.`,
          "AI tools also charge a monthly fee or per use. The proposal includes the expected running cost, so there are no surprises later.",
        ] },
      ],
      faqTitle: "Questions about AI automation.",
      faq: [
        ["What's the difference between AI automation and RPA?", "RPA repeats fixed steps, like a person clicking through the same screens. AI automation can also read and write: it understands an email, extracts data from a document or drafts a reply. Many good workflows combine both."],
        ["Do I need to change my software?", "Usually not. We connect automations to the tools you already use, where they allow it, and only suggest a change when a tool really gets in the way."],
        ["Will automation replace my team?", "The goal is to take repetitive work off your team's plate so they have more time for customers and sales. Where AI isn't sure, a person stays in charge."],
        ["How long until an automation is live?", "It depends on the workflow and on the systems it connects to. The proposal you get after the assessment includes the schedule."],
        ["Is my business data safe?", "We decide with you which data each automation can use, give it access only to what it needs, and choose tools that fit the privacy rules your business follows."],
        ["Where do you work?", "We work remotely with businesses in the United States and Brazil, in English or Portuguese."],
      ],
      ctaTitle: "What would you hand off?",
      ctaText: "Tell us which task eats most of your team's week. We reply within 6 hours.",
    },
    pt: {
      slug: "automacao-com-ia",
      name: "Automação com IA",
      title: "Automação de processos com IA para empresas | Adscendo",
      description: "Automação de processos com IA: mapeamos o trabalho repetitivo e automatizamos com IA ligada ao WhatsApp, ao email e aos sistemas que você já usa.",
      eyebrow: "Automação com IA",
      h1: "Automação de processos com IA.",
      lede: "O pedido copiado do email, a nota digitada à mão, o relatório de toda segunda. Criamos o programa que faz esse trabalho e chama uma pessoa quando fica em dúvida.",
      updated: "Atualizado em 23 de dezembro de 2026 · Por Jean Menezes, fundador da Adscendo",
      ctaMain: "Agendar uma reunião",
      ctaSecond: "Ver exemplos",
      sectionsId: "exemplos",
      sections: [
        { h: "O que é automação de processos?", p: [
          "Automação de processos é usar software para fazer, sem trabalho manual, tarefas que seguem um padrão: copiar dados de um sistema para outro, enviar mensagens, gerar relatórios, mover um pedido para a próxima etapa.",
          "A automação com IA vai além: entende textos e documentos. Ela lê um email escrito do jeito do cliente, tira os dados de uma nota fiscal ou de um PDF, escreve uma resposta e decide para onde o caso vai.",
        ] },
        { h: "Automação com IA, RPA e automação tradicional", p: [
          [
            "<b>Automação tradicional:</b> regras fixas, do tipo \"chegou um formulário, cria um cadastro\". Funciona bem quando os dados chegam sempre no mesmo formato.",
            "<b>RPA (automação robótica de processos):</b> um robô repete os cliques que uma pessoa faria nas telas de um sistema. Útil em sistemas antigos, mas quebra quando a tela muda.",
            "<b>Automação com IA:</b> entende textos, imagens e documentos que não seguem um padrão, e chama uma pessoa quando não tem certeza.",
          ],
          "Na prática, os melhores fluxos misturam as três.",
        ] },
        { h: "Exemplos de automação com IA em pequenas e médias empresas", p: [
          [
            "<b>Pedidos e orçamentos.</b> O pedido chega por WhatsApp ou email, a IA confere produto, preço e estoque, prepara o orçamento e lança no ERP. Veja o <a href=\"/pt/agente-de-ia-para-pedidos\">agente de IA para pedidos</a>.",
            "<b>Compras.</b> A IA pede cotações aos fornecedores, cobra as respostas e coloca preços e prazos lado a lado.",
            "<b>Atendimento.</b> Um agente de IA consulta pedidos e prazos nos seus sistemas, resolve os casos comuns e passa o restante para a equipe. Veja o guia de <a href=\"/pt/agentes-de-ia\">agentes de IA para empresas</a>.",
            "<b>Novos contatos.</b> Um pedido de orçamento chega, a IA entende o que a pessoa quer, responde e registra no seu CRM ou na sua planilha.",
            "<b>Documentos.</b> Notas, pedidos e formulários lidos automaticamente e lançados no sistema.",
            "<b>Relatórios.</b> Números de várias ferramentas reunidos num resumo semanal, sem ninguém copiar e colar.",
            "<b>Vendas.</b> Lembretes e mensagens personalizadas no momento certo. O nosso <a href=\"/pt/work/prospector\">Prospector</a> encontra empresas e escreve o primeiro email assim.",
          ],
        ] },
        { h: "Quais processos vale automatizar?", p: [
          "Um processo é bom candidato quando tem a maior parte destes sinais:",
          [
            "Acontece várias vezes por semana.",
            "É, na maior parte, copiar, organizar ou responder sempre as mesmas coisas.",
            "Um erro é fácil de perceber e corrigir.",
            "Toma horas de quem poderia estar vendendo ou atendendo.",
          ],
          "Ainda não vale: tarefas que acontecem uma vez por mês ou decisões que pedem análise cuidadosa toda vez. Comece onde o retorno é claro e vá ampliando.",
        ] },
        { h: "Como trabalhamos", p: [
          "As mesmas quatro etapas da nossa <a href=\"/pt/implementacao-de-ia\">implementação de IA</a>: diagnóstico de como o trabalho acontece hoje, uma proposta montada para o seu caso, a construção com testes em casos reais, e treinamento com acompanhamento depois que está no ar.",
        ] },
        { h: "Quanto custa automatizar processos com IA", p: [
          `Um fluxo parte de ${AP.one}. Ligado ao seu ERP ou CRM, parte de ${AP.system}. O valor final depende de quantos fluxos você precisa, dos sistemas que eles usam e do volume de dados. A primeira reunião é gratuita.`,
          "As ferramentas de IA também cobram mensalidade ou por uso. A proposta já traz o custo esperado para manter tudo funcionando.",
        ] },
      ],
      faqTitle: "Perguntas sobre automação com IA.",
      faq: [
        ["Dá para automatizar o WhatsApp da empresa?", "Dá. O caminho seguro é a API oficial do WhatsApp Business (a plataforma da Meta para empresas). Soluções que imitam um celular comum arriscam o bloqueio do número."],
        ["Qual a diferença entre automação com IA e RPA?", "O RPA repete passos fixos, como uma pessoa clicando sempre nas mesmas telas. A automação com IA também lê e escreve: entende um email, tira dados de um documento ou escreve uma resposta. Muitos bons fluxos usam as duas."],
        ["Preciso trocar meus sistemas?", "Normalmente não. Ligamos as automações ao que você já usa, quando o sistema permite, e só sugerimos trocar quando uma ferramenta realmente atrapalha."],
        ["A automação vai substituir minha equipe?", "A ideia é tirar da equipe o trabalho repetitivo, para sobrar tempo para atender e vender. Onde a IA não tem certeza, uma pessoa continua no controle."],
        ["E os dados da minha empresa?", "Definimos com você quais dados cada automação pode usar, damos acesso só ao necessário e escolhemos as ferramentas de acordo com a LGPD."],
        ["Vocês atendem empresas de todo o Brasil?", "Sim. Trabalhamos de forma remota, com empresas no Brasil e nos Estados Unidos, em português ou inglês."],
      ],
      ctaTitle: "O que você passaria adiante?",
      ctaText: "Conte qual tarefa mais toma o tempo da sua equipe. Respondemos em até 6 horas.",
    },
  },
  agents: {
    service: "AI agent development",
    published: "2026-11-11", modified: "2026-12-23",
    en: {
      slug: "ai-agents",
      name: "AI agents for business",
      title: "AI Agents for Business: Uses and How to Start | Adscendo",
      description: "What AI agents for business are, how they handle orders, quotes, purchasing, sales and service, how they differ from chatbots and how to start.",
      eyebrow: "Guide",
      h1: "AI agents for business.",
      lede: "An AI agent doesn't just answer questions. It takes steps: checks the stock, prepares the quote, enters the order in your system. Here is what agents can do in a small business, where they fall short and how to start without wasting money.",
      updated: "Updated December 23, 2026 · By Jean Menezes, founder of Adscendo",
      ctaMain: "Schedule a meeting",
      ctaSecond: "What they can do",
      sectionsId: "uses",
      sections: [
        { h: "What is an AI agent?", p: [
          "An AI agent is software that uses a language model, like the ones behind ChatGPT, to work toward a goal. It reads a request, decides the next step, uses the tools you allow (a calendar, your CRM, a database, email) and acts, then reports back or hands off to a person.",
          "A chatbot answers. An agent answers and does something about it.",
        ] },
        { h: "What AI agents can do in a small business", p: [
          [
            "<b>Orders and quotes.</b> Take the order by WhatsApp or email, check products, prices and stock, prepare the quote and enter it in your ERP. See the <a href=\"/ai-agent-for-orders\">AI agent for orders</a>.",
            "<b>Purchasing.</b> Request quotes from suppliers, follow up on the answers and put prices and dates side by side.",
            "<b>Sales.</b> Answer new leads right away, find out what they need, book the meeting and follow up.",
            "<b>Customer service.</b> Check your systems to answer about orders, dates and products at any hour, and hand off to your team when a person is needed.",
          ],
        ] },
        { h: "AI agent, chatbot or automation?", p: [
          [
            "<b>Chatbot:</b> answers questions, usually from a script or a knowledge base. It doesn't act in your systems.",
            "<b>Automation:</b> runs fixed steps when something happens. Reliable, but it doesn't understand messy requests. See <a href=\"/ai-automation\">AI automation</a>.",
            "<b>AI agent:</b> understands the request, chooses among the actions you allowed and carries them out. Most useful when requests vary but the possible actions are clear.",
          ],
        ] },
        { h: "Off-the-shelf platform or custom AI agent?", p: [
          "Ready-made platforms work well for simple cases, like answering questions from a help page. A custom agent makes sense when it has to connect to your own systems, follow your business rules or handle a process that's specific to you.",
          "Either way, the hard part isn't the AI model. It's deciding what the agent may do, giving it the right information and testing it on real cases.",
        ] },
        { h: "What an AI agent costs", p: [
          { rows: [
            ["One task", `From ${AE.one}. For example, answering new leads and booking the call.`],
            ["Connected to your system", `From ${AE.system}. For example, taking an order and entering it in the ERP.`],
            ["A whole job, across several systems", "Priced in the proposal. For example, looking after an order from message to delivery."],
            ["Monthly follow-up", `From ${AE.month} a month, if you want us to keep looking after the agent.`],
          ] },
          "These are starting prices. Each agent is made for one company, so the final price depends on your process, your systems and the volume. WhatsApp and AI usage are listed separately. The first meeting is free.",
        ] },
        { h: "How to start without wasting money", p: [
          [
            "Pick one process with real volume, like the orders your team types in every day.",
            "Write down what the agent can and can't do, and when it must call a person.",
            "Give it access only to the data that task needs.",
            "Test it on real past cases before customers see it.",
            "Launch with a person approving, then measure against how it was before: time, errors and sales.",
          ],
        ] },
        { h: "Risks to plan for", p: [
          "Language models can give confident wrong answers. Good agents limit what they talk about, cite your own information, and pass anything uncertain to a person. Tell customers they're talking to an assistant, and keep sensitive data out of tools that don't need it.",
        ] },
        { h: "How we build AI agents", p: [
          "We count how many hours one job takes today and put together a proposal for your case, with the goal the agent has to meet. Then we build the agent, connect it to your systems and start with your team approving each step. The code, the accounts and the phone number stay in your company's name. It's part of our <a href=\"/ai-implementation\">AI implementation</a>, led by Jean Menezes, who also built <a href=\"/work/prospector\">Prospector</a>, an AI tool that finds businesses and writes the first email.",
        ] },
      ],
      faqTitle: "Questions about AI agents.",
      faq: [
        ["How much does an AI agent for business cost?", `Ready-made platforms charge a monthly fee. A custom agent from us starts at ${AE.one} for one task, or ${AE.system} when it connects to your ERP or CRM. A whole job, across several systems, is priced in the proposal. The final price depends on your process, and WhatsApp and AI usage are listed separately.`],
        ["Can an AI agent work on WhatsApp?", "Yes, through the official WhatsApp Business Platform from Meta. Tools that imitate a regular phone number risk getting it banned."],
        ["Will my customers know they're talking to AI?", "They should. Telling them builds trust, and a good agent hands off to a person quickly when it's needed."],
        ["Do I need technical staff to run an agent?", "No. Once it's live, your team reviews conversations and adjusts answers in plain language. We handle the technical side."],
      ],
      ctaTitle: "Which job would you hand over?",
      ctaText: "Tell us which process takes up most of your team's time. We reply within 6 hours.",
    },
    pt: {
      slug: "agentes-de-ia",
      name: "Agentes de IA para empresas",
      title: "Agente de IA para empresas: o que é e como usar | Adscendo",
      description: "O que é um agente de IA, como ele cuida de pedidos, orçamentos, compras, vendas e atendimento no WhatsApp e no ERP, e como começar com segurança.",
      eyebrow: "Guia",
      h1: "Agente de IA para empresas.",
      lede: "Um agente de IA não só responde perguntas. Ele age: confere o estoque, prepara o orçamento, lança o pedido no sistema. Veja o que um agente faz numa pequena ou média empresa, onde ele não dá conta e como começar sem desperdiçar dinheiro.",
      updated: "Atualizado em 23 de dezembro de 2026 · Por Jean Menezes, fundador da Adscendo",
      ctaMain: "Agendar uma reunião",
      ctaSecond: "O que ele faz",
      sectionsId: "usos",
      sections: [
        { h: "O que é um agente de IA?", p: [
          "Um agente de IA é um software que usa um modelo de linguagem, como os que estão por trás do ChatGPT, para cumprir um objetivo. Ele lê o pedido, decide o próximo passo, usa as ferramentas que você liberar (agenda, CRM, planilha, email) e age, depois avisa o resultado ou passa para uma pessoa.",
          "Um chatbot responde. Um agente responde e resolve.",
        ] },
        { h: "O que um agente de IA faz numa empresa", p: [
          [
            "<b>Pedidos e orçamentos.</b> Recebe o pedido por WhatsApp ou email, confere produto, preço e estoque, prepara o orçamento e lança no ERP. Veja o <a href=\"/pt/agente-de-ia-para-pedidos\">agente de IA para pedidos</a>.",
            "<b>Compras.</b> Pede cotações aos fornecedores, cobra as respostas e coloca preços e prazos lado a lado.",
            "<b>Vendas.</b> Responde novos contatos na hora, entende o que cada um precisa, agenda a reunião e retoma a conversa depois.",
            "<b>Atendimento.</b> Consulta seus sistemas para responder sobre pedidos, prazos e produtos a qualquer hora, e passa para a equipe quando precisa de uma pessoa.",
          ],
        ] },
        { h: "Agente de IA no WhatsApp", p: [
          "É onde a maioria dos clientes já fala com as empresas no Brasil. Um agente no WhatsApp responde na hora, entende áudios e mensagens escritas do jeito de cada um, consulta preços ou horários e chama uma pessoa da equipe quando o assunto pede.",
          "O caminho seguro é a API oficial do WhatsApp Business (a plataforma da Meta para empresas). Soluções que imitam um celular comum arriscam o bloqueio do número.",
        ] },
        { h: "Agente de IA, chatbot ou automação?", p: [
          [
            "<b>Chatbot:</b> responde perguntas, normalmente com menus ou um roteiro. Não age nos seus sistemas.",
            "<b>Automação:</b> executa passos fixos quando algo acontece. Confiável, mas não entende pedidos fora do padrão. Veja <a href=\"/pt/automacao-com-ia\">automação de processos com IA</a>.",
            "<b>Agente de IA:</b> entende o pedido, escolhe entre as ações que você liberou e executa. É mais útil quando os pedidos variam, mas as ações possíveis são claras.",
          ],
        ] },
        { h: "Plataforma pronta ou agente sob medida?", p: [
          "Plataformas prontas funcionam bem em casos simples, como responder com base numa página de perguntas frequentes. Um agente sob medida faz sentido quando ele precisa se ligar aos seus sistemas, seguir as regras do seu negócio ou cuidar de um processo que é só seu.",
          "Nos dois casos, a parte difícil não é o modelo de IA. É definir o que o agente pode fazer, dar a ele as informações certas e testar com casos reais.",
        ] },
        { h: "Quanto custa um agente de IA", p: [
          { rows: [
            ["Uma tarefa só", `A partir de ${AP.one}. Por exemplo, responder novos contatos e marcar a conversa.`],
            ["Ligado ao seu sistema", `A partir de ${AP.system}. Por exemplo, receber um pedido e lançar no ERP.`],
            ["Função inteira, em vários sistemas", "Valor definido na proposta. Por exemplo, cuidar do pedido da mensagem até a entrega."],
            ["Acompanhamento mensal", `A partir de ${AP.month} por mês, se você quiser que continuemos cuidando do agente.`],
          ] },
          "São valores iniciais. Cada agente é feito para uma empresa só, por isso o valor final depende do seu processo, dos seus sistemas e do volume. O uso do WhatsApp e da IA vem informado à parte. A primeira reunião é gratuita.",
        ] },
        { h: "Como começar sem desperdiçar dinheiro", p: [
          [
            "Escolha um processo com volume de verdade, como os pedidos que a equipe digita todo dia.",
            "Escreva o que o agente pode e não pode fazer, e quando ele deve chamar uma pessoa.",
            "Dê acesso só aos dados que essa tarefa precisa.",
            "Teste com casos reais antigos antes de os clientes verem.",
            "Coloque no ar com uma pessoa aprovando e compare com o que era antes: tempo, erros e vendas.",
          ],
        ] },
        { h: "Cuidados antes de colocar no ar", p: [
          "Modelos de linguagem podem dar respostas erradas com toda a confiança. Um bom agente limita os assuntos, usa as informações da própria empresa e passa para uma pessoa tudo o que for incerto. Avise o cliente de que ele fala com um assistente e mantenha dados sensíveis longe de ferramentas que não precisam deles.",
        ] },
        { h: "Como construímos agentes de IA", p: [
          "Contamos quantas horas uma tarefa toma hoje e montamos uma proposta para o seu caso, com a meta que o agente precisa cumprir. Depois criamos o agente, conectamos aos seus sistemas e começamos com a sua equipe aprovando cada etapa. Código, contas e número de telefone ficam no nome da sua empresa. Faz parte da nossa <a href=\"/pt/implementacao-de-ia\">implementação de IA</a>, conduzida por Jean Menezes, que também construiu o <a href=\"/pt/work/prospector\">Prospector</a>, um sistema com IA que encontra empresas e escreve o primeiro email.",
        ] },
      ],
      faqTitle: "Perguntas sobre agentes de IA.",
      faq: [
        ["Quanto custa um agente de IA para empresa?", `Plataformas prontas cobram mensalidade. Um agente sob medida da Adscendo parte de ${AP.one} para uma tarefa só, ou de ${AP.system} quando se liga ao seu ERP ou CRM. A função inteira, em vários sistemas, tem o valor definido na proposta. O valor final depende do seu processo, e o uso do WhatsApp e da IA vem informado à parte.`],
        ["Como criar um agente de IA para a minha empresa?", "Comece por uma tarefa com volume, defina o que o agente pode fazer, dê acesso só aos dados necessários e teste com casos reais. Dá para montar sozinho numa plataforma pronta ou contratar quem construa e ligue aos seus sistemas."],
        ["O cliente vai saber que está falando com uma IA?", "Deveria. Avisar gera confiança, e um bom agente passa para uma pessoa rápido quando é preciso."],
        ["Preciso de alguém técnico para manter o agente?", "Não. Depois de pronto, a equipe revisa as conversas e ajusta as respostas em linguagem simples. A parte técnica fica conosco."],
      ],
      ctaTitle: "Qual tarefa você passaria adiante?",
      ctaText: "Conte qual processo mais ocupa sua equipe. Respondemos em até 6 horas.",
    },
  },
};

// One page per service, at /websites and /apps (/pt/sites, /pt/apps), linked from the "Services" menu
// and the home's "What we build" tiles. `hero` is the project shown on a computer and a phone, `work` the
// projects listed further down. Websites show the prices in `quote`; apps are priced per project.
// The website cost guide (/website-cost, /pt/quanto-custa-um-site): answers "how much does a small business
// website cost" for people budgeting a site, then shows our prices (from `quote`, same tiles as the
// websites page). Market ranges are typical figures, labeled as such, never quotes. Each section's `p` holds
// paragraphs (strings) and bullet lists (arrays). Linked from the websites page and the home FAQ.
export const costPage = {
  en: {
    slug: "website-cost",
    name: "Website cost guide",
    title: "How much does a small business website cost in 2026? | Adscendo",
    description: "Small business website cost in 2026: builders, freelancers, studios and agencies compared, what changes the price and the yearly costs. Ours from {new}.",
    eyebrow: "Website cost guide",
    h1: "How much does a small business website cost?",
    lede: "Usually from a few hundred to several thousand dollars to build, plus a small yearly cost to keep it online. Where you land depends on who builds it and what the site has to do. Here is how the numbers work, with our own prices at the end.",
    updated: "Updated November 10, 2026 · By Jean Menezes, founder of Adscendo",
    ctaMain: "Get a quote",
    ctaSecond: "See our prices",
    sections: [
      { h: "How much does a website cost, by who builds it?", p: [
        "Who builds the site moves the price more than anything else:",
        [
          "<b>You, on a website builder</b> like Wix or Squarespace: roughly $200 to $600 a year in plan fees, plus the hours you put in.",
          "<b>A freelancer</b>: often $1,000 to $5,000, depending on their experience and how much they write and design for you.",
          "<b>A small studio</b>: often $1,000 to $10,000. Ours run from {new} to {complex} at launch prices.",
          "<b>An agency</b>: often $5,000 to $30,000 or more, with a team of designers, writers and developers.",
        ],
        "These are typical ranges in the US, not quotes. Two sites at the same price can include very different work, so compare what's included, not only the total.",
      ] },
      { h: "What changes the price of a website?", p: [
        "Five things decide most of what a website costs:",
        [
          "<b>How many pages.</b> A one-page site for a local service costs less than a site with a page for each service, location and team member.",
          "<b>Who writes the text and finds the photos.</b> If you hand over finished text and photos, the job is smaller. If the designer writes it, it takes longer, but it's usually written better for Google.",
          "<b>Custom design or a template.</b> A template is cheaper and faster. A custom design fits your brand and is built around what your customers need to do.",
          "<b>What the site has to do.</b> Online booking, payments, a store or a connection to your CRM each add work, and each one has to be tested.",
          "<b>How many languages.</b> Each language is close to a second site: its own text, its own pages and its own address on Google.",
        ],
      ] },
      { h: "What does a website redesign cost?", p: [
        "A redesign usually costs a bit less than a new site from the same designer, because your text, photos and pages already exist. It costs about the same when the site needs new pages, new features or a full rewrite.",
        "A good redesign keeps your address and sends old pages to the new ones, so what you've built on Google carries over.",
        "Ours is {redo} at launch prices ({redoRegular} regular), or {complex} if the site connects to booking, payments or a CRM.",
      ] },
      { h: "What does a website cost every year?", p: [
        "The build is paid once. A few smaller costs come back every year:",
        [
          "<b>Domain</b> (your address, like yourbusiness.com): about $10 to $20 a year.",
          "<b>Hosting</b> (the server that keeps the site online): from free to about $30 a month for a small business site. Website builders include it in the plan.",
          "<b>Email at your domain</b>, if you want it: billed per person, per month, by Google or Microsoft.",
          "<b>Changes after launch</b>: you make them yourself, or pay your designer by the hour or by the month.",
        ],
        "Before you sign with anyone, ask what the site will cost per month once it's live. A cheap build with an expensive monthly plan can cost more after two or three years.",
      ] },
      { h: "What our price includes", p: [
        "Every website we build comes with the same basics, in one price for the whole project:",
        [
          "Designed for phones first, then for computers.",
          "Fast pages, even on a weak signal.",
          "Set up for Google, Google Maps included, and for AI assistants like ChatGPT.",
          "A way to call, message, book or ask for a quote on every page.",
          "We put the site live for you.",
        ],
        "See <a href=\"/websites\">what's included in every website</a>, and <a href=\"/work\">everything we've built</a>.",
      ] },
      { h: "Questions to ask before you hire anyone", p: [
        [
          "Who owns the site and the domain once it's paid for?",
          "What will it cost per month after launch, and what does that include?",
          "Who writes the text, and is it written with the words customers type into Google?",
          "Can I change text and photos myself?",
          "Can I see sites you've built, live?",
        ],
        "The answers tell you more than the price does.",
      ] },
    ],
    pricesTitle: "Our prices.",
    faqTitle: "Questions about website cost.",
    faq: [
      ["How much does a basic website cost for a small business?", "A simple site with a few pages usually costs $1,000 to $5,000 from a freelancer or a small studio, or a few hundred dollars a year if you build it yourself on a website builder. Ours starts at {new} with the launch discount ({newRegular} regular)."],
      ["Is a website builder cheaper than hiring a designer?", "At first, yes. Over a few years the plan fees add up, and the hours you spend building are hours away from your business. A builder makes sense to test an idea. A designer makes sense when the site has to bring in customers."],
      ["Why do some websites cost $500 and others $20,000?", "Mostly because of the work behind them: how many pages, who writes the text, custom design or a template, and features like booking, payments or a store. Agencies also have bigger teams to pay. Compare what's included, not only the price."],
      ["How long does it take to build a small business website?", "Usually 2 to 6 weeks for a simple site, depending on how many pages it has and how quickly text and photos are ready. Ours usually take 2 to 3 weeks."],
      ["Do I pay once or every month?", "For our websites, once: one price for the whole project. The domain and hosting are separate yearly costs, usually small. Ask us and we'll tell you what they would be for your site."],
    ],
    ctaTitle: "Get your own estimate.",
    ctaText: "Pick a time. In 15 minutes by video we look at your business and tell you what the site would cost.",
  },
  pt: {
    slug: "quanto-custa-um-site",
    name: "Quanto custa um site",
    title: "Quanto custa um site em 2026? Guia de preços | Adscendo",
    description: "Quanto custa criar um site em 2026: plataformas, freelancers, estúdios e agências comparados, o que muda o preço e os custos anuais. O nosso, de {new}.",
    eyebrow: "Quanto custa um site",
    h1: "Quanto custa um site para pequena empresa?",
    lede: "Criar um site costuma custar de algumas centenas a alguns milhares de reais, mais um custo anual pequeno para manter no ar. O valor depende de quem faz e do que o site precisa fazer. Veja como a conta funciona, com os nossos preços no final.",
    updated: "Atualizado em 10 de novembro de 2026 · Por Jean Menezes, fundador da Adscendo",
    ctaMain: "Peça um orçamento",
    ctaSecond: "Ver nossos preços",
    sections: [
      { h: "Quanto custa um site, conforme quem faz?", p: [
        "Quem faz o site é o que mais muda o preço:",
        [
          "<b>Você mesmo, numa plataforma</b> como Wix ou WordPress.com: a mensalidade do plano, mais as horas que você dedica.",
          "<b>Um freelancer</b>: muitas vezes de R$ 1.500 a R$ 5.000, conforme a experiência e o quanto ele escreve e desenha para você.",
          "<b>Um estúdio pequeno</b>: muitas vezes de R$ 3.000 a R$ 15.000. Os nossos vão de {new} a {complex} com o desconto de lançamento.",
          "<b>Uma agência</b>: muitas vezes de R$ 10.000 a R$ 50.000 ou mais, com uma equipe de designers, redatores e desenvolvedores.",
        ],
        "São faixas comuns no Brasil, não orçamentos. Dois sites com o mesmo preço podem incluir trabalhos bem diferentes, então compare o que está incluído, não só o total.",
      ] },
      { h: "O que muda o preço de um site?", p: [
        "Cinco coisas decidem quase todo o custo de um site:",
        [
          "<b>Quantas páginas.</b> Um site de uma página para um serviço local custa menos que um site com uma página para cada serviço, unidade e pessoa da equipe.",
          "<b>Quem escreve os textos e consegue as fotos.</b> Se você entrega textos e fotos prontos, o trabalho é menor. Se quem faz o site escreve, leva mais tempo, mas o texto costuma sair melhor para o Google.",
          "<b>Design sob medida ou modelo pronto.</b> Um modelo é mais barato e mais rápido. Um design sob medida combina com a sua marca e é pensado para o que seus clientes precisam fazer.",
          "<b>O que o site precisa fazer.</b> Agendamento online, pagamentos, loja virtual ou integração com o seu CRM somam trabalho, e cada um precisa ser testado.",
          "<b>Quantos idiomas.</b> Cada idioma é quase um segundo site: textos próprios, páginas próprias e endereço próprio no Google.",
        ],
      ] },
      { h: "Quanto custa refazer um site?", p: [
        "Refazer um site costuma custar um pouco menos que um site novo com o mesmo profissional, porque textos, fotos e páginas já existem. Custa quase o mesmo quando o site precisa de páginas novas, recursos novos ou textos do zero.",
        "Uma boa reforma mantém o seu endereço e leva as páginas antigas para as novas, para você não perder o que já conquistou no Google.",
        "O nosso sai por {redo} com o desconto de lançamento ({redoRegular} cheio), ou {complex} se o site se conecta com agendamento, pagamentos ou CRM.",
      ] },
      { h: "Quanto custa manter um site por ano?", p: [
        "A criação do site é paga uma vez. Alguns custos menores voltam todo ano:",
        [
          "<b>Domínio</b> (seu endereço, como seunegocio.com.br): R$ 40 por ano no Registro.br.",
          "<b>Hospedagem</b> (o servidor que mantém o site no ar): de grátis a algumas dezenas de reais por mês para o site de uma pequena empresa. As plataformas já incluem no plano.",
          "<b>Email com o seu domínio</b>, se você quiser: cobrado por pessoa, por mês, pelo Google ou pela Microsoft.",
          "<b>Alterações depois do lançamento</b>: você mesmo faz, ou paga quem fez o site por hora ou por mês.",
        ],
        "Antes de fechar com qualquer pessoa, pergunte quanto o site vai custar por mês depois de pronto. Um site barato com mensalidade cara pode sair mais caro em dois ou três anos.",
      ] },
      { h: "O que o nosso preço inclui", p: [
        "Todo site que fazemos vem com o mesmo básico, num preço só para o projeto inteiro:",
        [
          "Pensado primeiro para o celular, depois para o computador.",
          "Páginas rápidas, mesmo com sinal fraco.",
          "Preparado para o Google, inclusive o Google Maps, e para assistentes de IA como o ChatGPT.",
          "Um jeito de ligar, mandar mensagem, agendar ou pedir orçamento em todas as páginas.",
          "A gente coloca o site no ar para você.",
        ],
        "Nossos preços são em dólar: usamos a mesma tabela para clientes no Brasil e nos Estados Unidos. Veja <a href=\"/pt/sites\">o que todo site inclui</a> e <a href=\"/pt/work\">tudo o que já construímos</a>.",
      ] },
      { h: "Perguntas para fazer antes de contratar", p: [
        [
          "De quem é o site e o domínio depois de pagos?",
          "Quanto vai custar por mês depois do lançamento, e o que está incluído?",
          "Quem escreve os textos, e eles usam as palavras que os clientes digitam no Google?",
          "Eu consigo trocar textos e fotos sozinho?",
          "Posso ver, no ar, sites que vocês já fizeram?",
        ],
        "As respostas dizem mais do que o preço.",
      ] },
    ],
    pricesTitle: "Nossos preços.",
    faqTitle: "Perguntas sobre o preço de um site.",
    faq: [
      ["Quanto custa um site simples para pequena empresa?", "Um site simples, com poucas páginas, costuma custar de R$ 1.500 a R$ 5.000 com um freelancer ou um estúdio pequeno, ou só a mensalidade se você mesmo montar numa plataforma. O nosso sai a partir de {new} com o desconto de lançamento ({newRegular} cheio)."],
      ["Montar o site sozinho numa plataforma sai mais barato?", "No começo, sim. Em alguns anos as mensalidades somam, e as horas que você passa montando o site são horas longe do negócio. Uma plataforma faz sentido para testar uma ideia. Contratar alguém faz sentido quando o site precisa trazer clientes."],
      ["Por que alguns sites custam R$ 1.000 e outros R$ 30.000?", "Principalmente pelo trabalho por trás: quantas páginas, quem escreve os textos, design sob medida ou modelo pronto, e recursos como agendamento, pagamentos ou loja. Agências também têm equipes maiores para pagar. Compare o que está incluído, não só o preço."],
      ["Quanto tempo leva para fazer um site?", "Normalmente de 2 a 6 semanas para um site simples, conforme o número de páginas e a rapidez com que textos e fotos ficam prontos. Os nossos costumam levar de 2 a 3 semanas."],
      ["Eu pago uma vez ou todo mês?", "Pelos nossos sites, uma vez: um preço para o projeto inteiro. Domínio e hospedagem são custos anuais à parte, normalmente pequenos. Pergunte e a gente diz quanto seriam para o seu site."],
    ],
    ctaTitle: "Receba a sua estimativa.",
    ctaText: "Escolha um horário. Em 15 minutos por vídeo, vemos seu negócio e dizemos quanto o site custaria.",
  },
};

export const servicePages = {
  websites: {
    hero: "tom",
    work: ["tom", "sidemed", "prospector"],
    prices: true,
    serviceType: "Web design",
    en: {
      slug: "websites",
      name: "Websites",
      title: "Small business website designer and web design | Adscendo",
      description: "Website designer for small businesses: custom sites designed for phones, fast, and built to be found on Google and recommended by AI. From {new} at launch.",
      eyebrow: "Small business web design",
      h1: "A website that brings you customers.",
      lede: "Websites for small businesses: beautiful, fast and built to turn visits into calls, bookings and messages. We design it, build it and put it live for you.",
      ctaMain: "Get a quote",
      ctaSecond: "See prices",
      incTitle: "What every website includes.",
      incLede: "Nothing to add on later. Every site comes with the basics done properly.",
      inc: [
        ["Designed for phones", "Most customers will meet your business on a phone first. We design for that screen, then for the computer."],
        ["Fast", "Pages that open in a blink, even on a weak signal. Slow sites lose visitors before they read a word."],
        ["Found on Google", "Clear pages, the words your customers really type and your details where Google looks for them, Maps included."],
        ["Recommended by AI", "Built so ChatGPT, Gemini and Perplexity can read your site, trust it and name you in their answers.", "ai"],
        ["Booking and contact", "A way to call, message, book or ask for a quote on every page, so a visit turns into a conversation."],
        ["One or more languages", "One language or several, each with its own address, so Google shows each customer the right one."],
      ],
      workTitle: "Websites we've built.",
      workLede: "Our own products so far, each with its full story: the idea, the decisions and the site as it went live.",
      pricesTitle: "Prices.",
      pricesLede: "Affordable, fixed prices: one price for the whole project, paid once, with a launch discount for our first clients.",
      regular: "{price} regular · {off}% launch discount",
      priceChips: ["Design and build", "Google and AI setup", "Put live for you"],
      faqTitle: "Questions about websites.",
      faq: [
        ["I already have a website. Do I need a new one?", "Not always. If your site is slow, hard to use on a phone or doesn't bring in customers, a new version usually pays off, and we reuse what already works. Send us the address and we'll tell you honestly what we'd do."],
        ["How much does a website cost?", "Ours run from {new} to {complex} at launch prices, one price for the whole project. Elsewhere it ranges from a few hundred dollars a year on a website builder to $30,000 or more at an agency. Our <a href=\"/website-cost\">website cost guide</a> explains what changes the price and what you pay every year."],
        ["How much does a website redesign cost?", "Ours is {redo} at launch prices ({redoRegular} regular), because we start from what your current site already has. If it connects to booking, payments or a CRM, it's {complex}. Our <a href=\"/website-cost\">website cost guide</a> explains what changes the price."],
        ["Why are your prices lower than most agencies'?", "Because we're a new studio, and our first clients get launch discounts of up to {newOff}%. We're also small and remote, so there's no office or account manager built into the price. You work directly with the person who designs and builds your site."],
        ["How long does it take?", "Usually 2 to 3 weeks for a new site, from the first call to launch, once we have your text and photos. Sites with booking, payments or a CRM take a little longer. You get a date before we start."],
        ["Who owns the website and the domain?", "You do. The domain is registered in your name, and once the project is paid, the site is yours. If you ever move on, we hand everything over."],
        ["Can I change text and photos after launch?", "Yes. Send us the change by email or WhatsApp and we make it for you. Changes after launch are billed per change. Besides that, you only pay the domain and hosting, usually small yearly costs."],
        ["Will my business show up on Google and in ChatGPT?", "We build every site to be found: fast pages, clear organization, your details in a format Google and AI understand, and words written the way your customers ask. Nobody can honestly guarantee first place, so we show you where you stand and what is improving."],
      ],
      aboutTitle: "Your designer, from first call to launch.",
      about: [
        "Adscendo is run by <strong>Jean Menezes</strong>, a designer and developer who spent years building digital products for large companies before opening the studio in October 2026.",
        "He answers your messages, designs your site and builds it. We work remotely from Brazil, in English or Portuguese, and reply within 6 hours.",
      ],
      ctaTitle: "Let's build yours.",
      ctaText: "Pick a time. In 15 minutes by video we look at your business and tell you what the site would cost.",
    },
    pt: {
      slug: "sites",
      name: "Sites",
      title: "Criação de sites para pequenas empresas | Adscendo",
      description: "Sites sob medida para pequenas empresas, pensados para o celular, rápidos e feitos para aparecer no Google e ser recomendados pela IA. A partir de {new}.",
      eyebrow: "Criação de sites",
      h1: "Um site que traz clientes.",
      lede: "Sites para pequenas empresas: bonitos, rápidos e feitos para transformar visitas em ligações, agendamentos e mensagens. A gente desenha, constrói e coloca no ar para você.",
      ctaMain: "Peça um orçamento",
      ctaSecond: "Ver preços",
      incTitle: "O que todo site inclui.",
      incLede: "Nada para adicionar depois. Todo site vem com o básico bem feito.",
      inc: [
        ["Pensado para o celular", "A maioria dos clientes conhece seu negócio primeiro pelo celular. A gente desenha para essa tela, e depois para o computador."],
        ["Rápido", "Páginas que abrem num piscar de olhos, mesmo com sinal fraco. Site lento perde visitas antes de alguém ler uma palavra."],
        ["Encontrado no Google", "Páginas claras, as palavras que seus clientes realmente digitam e seus dados onde o Google procura, inclusive no Maps."],
        ["Recomendado pela IA", "Feito para o ChatGPT, o Gemini e o Perplexity conseguirem ler seu site, confiar nele e citar você nas respostas.", "ai"],
        ["Agendamento e contato", "Um jeito de ligar, mandar mensagem, agendar ou pedir orçamento em todas as páginas, para a visita virar conversa."],
        ["Um ou mais idiomas", "Um idioma ou vários, cada um com seu próprio endereço, para o Google mostrar a versão certa para cada cliente."],
      ],
      workTitle: "Sites que construímos.",
      workLede: "Por enquanto, produtos nossos, cada um com a história completa: a ideia, as decisões e o site como foi ao ar.",
      pricesTitle: "Preços.",
      pricesLede: "Preço fixo e acessível: um valor para o projeto inteiro, pago uma vez, com desconto de lançamento para nossos primeiros clientes. Por enquanto, a tabela em dólar vale também no Brasil.",
      regular: "{price} cheio · {off}% de desconto de lançamento",
      priceChips: ["Design e construção", "Preparado para Google e IA", "Colocamos no ar"],
      faqTitle: "Perguntas sobre sites.",
      faq: [
        ["Eu já tenho site. Preciso de um novo?", "Nem sempre. Se o seu site é lento, ruim de usar no celular ou não traz clientes, uma nova versão costuma valer a pena, e a gente aproveita o que já funciona. Mande o endereço e a gente diz com honestidade o que faria."],
        ["Quanto custa um site?", "Os nossos vão de {new} a {complex} com o desconto de lançamento, num preço só para o projeto inteiro. No mercado, vai da mensalidade de uma plataforma a R$ 50.000 ou mais numa agência. O guia <a href=\"/pt/quanto-custa-um-site\">quanto custa um site</a> explica o que muda o preço e o que você paga todo ano."],
        ["Quanto custa refazer um site?", "O nosso sai por {redo} com o desconto de lançamento ({redoRegular} cheio), porque partimos do que o seu site já tem. Se ele se conecta com agendamento, pagamentos ou CRM, fica {complex}. O guia <a href=\"/pt/quanto-custa-um-site\">quanto custa um site</a> explica o que muda o preço."],
        ["Por que o preço de vocês é menor que o de muitas agências?", "Porque somos um estúdio novo, e nossos primeiros clientes têm desconto de lançamento de até {newOff}%. Também somos pequenos e remotos, sem escritório nem gerente de contas embutidos no preço. Você fala direto com quem desenha e constrói o seu site."],
        ["Quanto tempo leva?", "Normalmente de 2 a 3 semanas para um site novo, da primeira conversa ao lançamento, depois que recebemos textos e fotos. Sites com agendamento, pagamentos ou CRM levam um pouco mais. Você recebe uma data antes de começarmos."],
        ["De quem é o site e o domínio?", "Seus. O domínio fica no seu nome e, depois de pago o projeto, o site é seu. Se um dia quiser mudar de fornecedor, entregamos tudo."],
        ["Posso trocar textos e fotos depois?", "Pode. Mande a alteração por email ou WhatsApp e a gente faz para você. Alterações depois do lançamento são cobradas por alteração. Fora isso, você só paga domínio e hospedagem, custos anuais normalmente pequenos."],
        ["Meu negócio vai aparecer no Google e no ChatGPT?", "Todo site que fazemos é feito para ser encontrado: páginas rápidas, organização clara, seus dados num formato que o Google e a IA entendem e textos escritos do jeito que seus clientes perguntam. Ninguém pode garantir o primeiro lugar com honestidade, por isso mostramos onde você está e o que está melhorando."],
      ],
      aboutTitle: "Seu designer, da primeira conversa ao lançamento.",
      about: [
        "A Adscendo é conduzida por <strong>Jean Menezes</strong>, designer e desenvolvedor que passou anos construindo produtos digitais para grandes empresas antes de abrir o estúdio, em outubro de 2026.",
        "É ele quem responde suas mensagens, desenha e constrói o seu site. Trabalhamos de forma remota, do Brasil, em português ou inglês, e respondemos em até 6 horas.",
      ],
      ctaTitle: "Vamos construir o seu.",
      ctaText: "Escolha um horário. Em 15 minutos por vídeo, vemos seu negócio e dizemos quanto o site custaria.",
    },
  },
  apps: {
    hero: "sidemed",
    work: ["tom", "sidemed", "prospector"],
    prices: false,
    serviceType: "Mobile and web app development",
    en: {
      slug: "apps",
      name: "Apps",
      title: "App development for iPhone, Android and web | Adscendo",
      description: "Apps for iPhone, Android and the web, designed and built by Adscendo, from the first idea to the App Store, Google Play and live online.",
      eyebrow: "Apps",
      h1: "When a website isn't enough.",
      lede: "Apps your customers open every day, for iPhone, Android and the web. We take your idea from the first sketch to the App Store and Google Play.",
      ctaMain: "Talk about your app",
      ctaSecond: "See our apps",
      incTitle: "What we build.",
      incLede: "Apps your customers use, designed and built the same way as our websites: simple, fast and made for the phone.",
      inc: [
        ["iPhone and Android", "Apps people download from the App Store and Google Play, with the look and feel they expect on their phone."],
        ["Web apps", "Tools that run in the browser, on a computer or a phone, with nothing to install. Faster to launch, and easy to share as a link."],
        ["Connected to what you use", "Sign-in, payments, booking, maps and the services you already rely on, working together in one app."],
      ],
      workTitle: "Apps we've built.",
      workLede: "Travel insurance sold in a conversation, a health passport used in 17 countries and our own sales tool.",
      pricesTitle: "How pricing works.",
      pricesLede: "Every app is different, so there's no price list. After a free first call, we send you a proposal with what's included and what it costs, before any work starts.",
      faqTitle: "Questions about apps.",
      faq: [
        ["iPhone, Android or web: which do I need?", "If your customers will use it often and on the go, an app in the stores makes sense. If they'll use it now and then, or at a desk, a web app is faster to launch and needs no download. We recommend what fits on the first call."],
        ["Do you publish it on the App Store and Google Play?", "Yes. We prepare everything both stores ask for and send the app for review, so it reaches your customers' phones."],
        ["Do I need a website too?", "Usually, yes. The website is where people find you on Google and in AI answers, and where they learn about the app before downloading it. We can build both in one project."],
      ],
      ctaTitle: "Have an app in mind?",
      ctaText: "Tell us what it should do and who it's for. We reply within 6 hours, and the first call is free.",
    },
    pt: {
      slug: "apps",
      name: "Apps",
      title: "Criação de apps para iPhone, Android e web | Adscendo",
      description: "Apps para iPhone, Android e web, desenhados e construídos pela Adscendo, da primeira ideia até a App Store, o Google Play e o ar.",
      eyebrow: "Apps",
      h1: "Quando um site não basta.",
      lede: "Apps que seus clientes abrem todo dia, para iPhone, Android e web. A gente leva sua ideia do primeiro rascunho até a App Store e o Google Play.",
      ctaMain: "Conversar sobre seu app",
      ctaSecond: "Ver nossos apps",
      incTitle: "O que construímos.",
      incLede: "Apps que seus clientes usam, desenhados e construídos do mesmo jeito que nossos sites: simples, rápidos e pensados para o celular.",
      inc: [
        ["iPhone e Android", "Apps que as pessoas baixam na App Store e no Google Play, com a aparência e o jeito que elas esperam no celular."],
        ["Web apps", "Ferramentas que rodam no navegador, no computador ou no celular, sem instalar nada. Mais rápidas de lançar e fáceis de compartilhar por link."],
        ["Conectado ao que você usa", "Login, pagamentos, agendamento, mapas e os serviços que você já usa, funcionando juntos num app só."],
      ],
      workTitle: "Apps que construímos.",
      workLede: "Seguro viagem vendido numa conversa, um passaporte de saúde usado em 17 países e nossa própria ferramenta de vendas.",
      pricesTitle: "Como funciona o preço.",
      pricesLede: "Cada app é diferente, por isso não existe tabela de preços. Depois de uma primeira conversa gratuita, mandamos uma proposta com o que está incluído e quanto custa, antes de qualquer trabalho começar.",
      faqTitle: "Perguntas sobre apps.",
      faq: [
        ["iPhone, Android ou web: qual eu preciso?", "Se seus clientes vão usar com frequência e na rua, um app nas lojas faz sentido. Se vão usar de vez em quando, ou no computador, um web app é mais rápido de lançar e não precisa ser baixado. A gente recomenda o que faz sentido na primeira conversa."],
        ["Vocês publicam na App Store e no Google Play?", "Sim. A gente prepara tudo o que as duas lojas pedem e envia o app para aprovação, para ele chegar ao celular dos seus clientes."],
        ["Preciso de um site também?", "Normalmente, sim. O site é onde as pessoas te encontram no Google e nas respostas da IA, e onde conhecem o app antes de baixar. A gente pode fazer os dois no mesmo projeto."],
      ],
      ctaTitle: "Tem um app em mente?",
      ctaText: "Conte o que ele deve fazer e para quem. A gente responde em até 6 horas, e a primeira conversa é gratuita.",
    },
  },
};

// The partner (referral) program, at /partners and /pt/parceiros. Linked from the footer only: the rest of
// the site speaks to business owners. Led by AI implementation; websites and apps count too.
// One flat rate for every service (`rate`, percent of the closed contract). The form emails Jean through
// /api/lead; he replies with the partner materials.
export const partnerPage = {
  rate: 15,
  en: {
    slug: "partners",
    name: "Partner program",
    title: "AI referral partner program: earn 15% commission | Adscendo",
    description: "Join the Adscendo AI referral partner program: introduce small businesses that need AI and earn 15% of every contract that closes. Free to join.",
    eyebrow: "AI referral partner program",
    h1: "Every business will use AI. Refer one, earn 15%.",
    lede: "Know a business that wants to cut costs and get more done with the same team? Introduce them to us. We automate their processes with AI, and if the contract closes, you get 15% of its value.",
    ctaMain: "Become a partner",
    ctaSecond: "How it works",
    rateHeading: "Your commission and what the client gets",
    rateLabel: "Your commission",
    rateText: "of the total value of every <a href=\"/ai-implementation\">AI implementation</a> contract that closes.",
    services: ["Diagnosis", "Automation", "Support agents", "AI in sales", "Team training"],
    gainsLabel: "What the client gets",
    gainsTitle: "Lower costs. A more profitable business.",
    gains: ["Automated processes", "Lower operating costs", "A more productive team"],
    audienceTitle: "Who we work for.",
    audienceLede: "Small and mid-size businesses that want to use AI but have no tech team to build it.",
    audience: [
      ["No in-house developers", "No programmers, no IT. We play that role."],
      ["Small and mid-size", "From a small office to a company with a few teams."],
      ["Any industry", "Wherever automation makes a process faster and cheaper."],
    ],
    partnersTitle: "Who can be a partner.",
    partnersLede: "People who already serve small and mid-size businesses.",
    partners: [
      ["Accountants", "You know your clients' routine and costs."],
      ["Marketing agencies", "Your clients are already asking about AI."],
      ["Social media and marketing", "You see the client's day-to-day up close."],
      ["Consultants", "You already map where the business loses time."],
    ],
    partnersNote: "<b>Anyone can refer.</b> These are just the most common profiles. If you know a business that could gain from AI, we'd love the introduction.",
    howTitle: "How it works",
    how: [
      ["Sign up", "Fill in the form. We email you the materials."],
      ["Introduce", "Send us the business's contact."],
      ["Get paid", "Contract closed, you get 15%."],
    ],
    faqTitle: "Questions",
    faq: [
      ["Do I need to understand AI?", "No. You only make the introduction. We explain, run the diagnosis and build it. The materials show what AI can do, with real examples."],
      ["How much can I earn?", "15% of every contract that closes, for every business you refer. For example, a website with integrations costs {site} at our launch prices, so that one referral pays you {cut}."],
      ["When do I get paid?", "After the client pays. If they pay in installments, you get 15% of each one."],
      ["How do you know the referral is mine?", "Send us the contact before the client reaches out, or ask them to mention your name. We confirm every referral by email."],
      ["Who talks to the client?", "We do. You make the introduction; we handle the conversation, the diagnosis, the proposal and the work."],
      ["Do websites and apps count?", "Yes. If the business you referred needs a website or an app, the same 15% applies."],
      ["Does it cost anything to join?", "No. You fill in the form and we email you the materials."],
      ["Is this an affiliate program?", "Not quite. There are no links or cookies to track: you introduce a business to us directly, and you earn 15% when its contract closes."],
    ],
    formTitle: "Become a partner",
    formLede: "Fill this in and we'll email you the materials to present our AI implementation within one business day.",
    form: {
      name: "Name", email: "Email", phone: "WhatsApp or phone", work: "What do you do?", workHint: "e.g. accountant, marketing agency, social media manager",
      note: "Which businesses could you refer?", optional: "optional",
      send: "Send", sending: "Sending…",
      ok: "Got it! The partner materials will be in your inbox within one business day.",
      fail: "We couldn't send it right now. Email us at {email} or message us on WhatsApp.",
      subject: "New partner: {name}",
    },
  },
  pt: {
    slug: "parceiros",
    // Meta ads for the partner program land here: Meta Pixel + cookie banner, the sent form counts as Lead.
    pixel: true,
    name: "Programa de parceiros",
    title: "Programa de parceiros de IA: indique e ganhe 15% | Adscendo",
    description: "Programa de parceiros e indicação da Adscendo: indique empresas que precisam de IA e receba 15% de cada contrato fechado. Cadastro gratuito.",
    eyebrow: "Programa de parceiros de IA",
    h1: "Toda empresa vai usar IA. Indique e ganhe 15%.",
    lede: "Conhece uma empresa que quer reduzir custos e produzir mais com a mesma equipe? Apresente para a gente. Nós automatizamos os processos com IA e, se o contrato fechar, você recebe 15% do valor.",
    ctaMain: "Quero ser parceiro",
    ctaSecond: "Como funciona",
    rateHeading: "Sua comissão e o que o cliente ganha",
    rateLabel: "Sua comissão",
    rateText: "do valor total de cada contrato de <a href=\"/pt/implementacao-de-ia\">implementação de IA</a> fechado.",
    services: ["Diagnóstico", "Automações", "Agentes de atendimento", "IA em vendas", "Treinamento"],
    gainsLabel: "O que o cliente ganha",
    gainsTitle: "Menos custo. Mais rentabilidade.",
    gains: ["Processos automatizados", "Custo operacional menor", "Equipe mais produtiva"],
    audienceTitle: "Para quem trabalhamos.",
    audienceLede: "Pequenas e médias empresas que querem usar IA, mas não têm uma equipe de tecnologia para isso.",
    audience: [
      ["Sem equipe de desenvolvimento", "Sem programador nem TI. A gente faz esse papel."],
      ["Pequenas e médias", "Do escritório pequeno à empresa com algumas equipes."],
      ["De qualquer setor", "Onde a automação deixa um processo mais rápido e barato."],
    ],
    partnersTitle: "Quem pode ser parceiro.",
    partnersLede: "Quem já atende pequenas e médias empresas.",
    partners: [
      ["Contadores", "Você conhece a rotina e os custos dos seus clientes."],
      ["Agências de marketing", "Seus clientes já perguntam sobre IA."],
      ["Social media e marketing", "Você vê o dia a dia do cliente de perto."],
      ["Consultores", "Você já mapeia onde a empresa perde tempo."],
    ],
    partnersNote: "<b>Qualquer pessoa pode indicar.</b> Esses são só os perfis mais comuns. Se você conhece uma empresa que pode ganhar com IA, sua indicação é muito bem-vinda.",
    howTitle: "Como funciona",
    how: [
      ["Cadastre-se", "Preencha o formulário. Enviamos os materiais por email."],
      ["Indique", "Mande o contato da empresa para a gente."],
      ["Receba", "Fechou o contrato, você recebe 15%."],
    ],
    faqTitle: "Perguntas",
    faq: [
      ["Preciso entender de IA?", "Não. Você só faz a apresentação. Quem explica, faz o diagnóstico e implementa somos nós. Os materiais mostram o que a IA consegue fazer, com exemplos reais."],
      ["Quanto eu posso ganhar?", "15% de cada contrato fechado, para cada empresa que você indicar. Por exemplo, um site com integrações custa {site} no preço de lançamento, então essa indicação rende {cut} para você."],
      ["Quando eu recebo?", "Depois que o cliente paga. Se ele pagar em parcelas, você recebe 15% de cada parcela."],
      ["Como vocês sabem que a indicação é minha?", "Mande o contato antes de o cliente falar com a gente, ou peça para ele citar seu nome. Confirmamos cada indicação por email."],
      ["Quem conversa com o cliente?", "Nós. Você faz a apresentação; a conversa, o diagnóstico, a proposta e o trabalho ficam com a gente."],
      ["Sites e apps também contam?", "Sim. Se a empresa que você indicou precisar de um site ou de um app, valem os mesmos 15%."],
      ["Tem algum custo para participar?", "Não. Você preenche o formulário e enviamos os materiais por email."],
      ["É um programa de afiliados?", "Não exatamente. Não tem link nem cookie para rastrear: você apresenta a empresa direto para a gente e recebe 15% quando o contrato fecha."],
    ],
    formTitle: "Quero ser parceiro",
    formLede: "Preencha e enviamos para o seu email, em até 1 dia útil, os materiais para apresentar a implementação de IA.",
    form: {
      name: "Nome", email: "Email", phone: "WhatsApp", work: "O que você faz?", workHint: "Ex.: contador, agência de marketing, social media",
      note: "Que empresas você pensa em indicar?", optional: "opcional",
      send: "Enviar", sending: "Enviando…",
      ok: "Recebemos! Os materiais de parceiro chegam no seu email em até 1 dia útil.",
      fail: "Não deu para enviar agora. Escreva para {email} ou chame a gente no WhatsApp.",
      subject: "Novo parceiro: {name}",
    },
  },
};

// The privacy policy, at /privacy and /pt/privacidade (linked from the footer, and from the Google sign-in
// screen that lets the contact chat book calls on Jean's calendar). Keep it true to what the site does.
export const privacy = {
  en: {
    slug: "privacy", title: "Privacy policy", updated: "Last updated December 29, 2026",
    lede: "What this site collects, why, and what you can ask us to do with it.",
    sections: [
      { h: "Who we are", p: ["Adscendo is the AI implementation agency of Jean Menezes, based in Brazil. For anything about your data, write to <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a>."] },
      { h: "What we collect", p: [
        "When you book a meeting on the site: your name, your email and the time you picked. Nothing leaves the page until you confirm.",
        "To learn which pages people read and how they found us, we count visits with <b>Google Analytics</b> and <b>Vercel Web Analytics</b>: pages viewed, how you arrived (a search, a link, a post), your approximate country and city, and your kind of device. We also count when someone starts booking, books a meeting or taps WhatsApp or email, never what was typed. Apart from the ad landing pages described below, we use no advertising cookies.",
      ] },
      { h: "Our ad forms", p: [
        "Some of our ads on Facebook and Instagram open a form inside the app. It asks for your name and WhatsApp number. Email is optional.",
        "We use these details only to talk to you, on WhatsApp or by email, about AI implementation in your company. We don't sell them or add you to a mailing list.",
        "The form belongs to Meta, which receives and stores your answers to pass them to us, and also uses them under its own <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Privacy Policy</a>. We only message people who filled it in. To stop hearing from us or have your data deleted, reply \"stop\" in the chat or write to <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a>.",
      ] },
      { h: "How we use it", p: [
        "To reply to you about your project, to hold the call you booked, and to talk to you when you fill in the form in one of our ads. We don't sell your data, share what you write with advertisers, or add you to a mailing list.",
      ] },
      { h: "Who handles it for us", p: [
        "<b>Resend</b> delivers your name, email and chosen time to our inbox. <b>Google Calendar</b> holds the call you book: the event goes on Jean's calendar with you as a guest, and Google emails you the invite with a Google Meet link. <b>Vercel</b> hosts the site and keeps short-lived technical logs. If you message us on WhatsApp, that conversation follows WhatsApp's own terms.",
        "Fonts and pictures come from our own site, so no other service sees your visit because of them.",
      ] },
      { h: "Google user data", p: [
        "The site connects to one Google account only: Jean's own. It reads when his calendar is busy, so it can offer free times, and it creates the events for calls you book. It never asks for access to your Google account and doesn't read the details of other events. Adscendo's use and transfer of information received from Google APIs adheres to the <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Google API Services User Data Policy</a>, including the Limited Use requirements.",
      ] },
      { h: "On your device", p: [
        "The site remembers two small preferences in your browser: light or dark mode, and whether you closed the offer banner. They stay on your device and are never sent to us.",
        "Google Analytics sets cookies (named <code>_ga</code>) to tell a returning visit from a new one; outside Europe they last up to 14 months, and in the European Economic Area, the UK and Switzerland they are not set at all. Vercel Web Analytics uses no cookies. To opt out of Google Analytics on every site, use Google's <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">opt-out add-on</a>.",
        "Pages that receive visits from our ads on Facebook and Instagram (for now, our Portuguese AI implementation page, the Portuguese home page, where meetings are booked, and the Portuguese partner program page) also load the <b>Meta Pixel</b>, so we can see how many people arrive from an ad and how many then tap WhatsApp, book a meeting or sign up as a partner (only that it happened, never what was typed). It sets cookies (such as <code>_fbp</code>, which lasts up to 90 days) and sends Meta the page you visited, your browser and your IP address, which Meta may link to your Facebook or Instagram account under the <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Meta Privacy Policy</a>. You can change which ads you see in your Meta account's ad preferences. It loads only after you tap <b>Aceitar</b> (Accept) on the cookie notice; if you decline, nothing is sent to Meta. To change your choice, clear this site's data in your browser. No other page of the site loads it.",
      ] },
      { h: "How long we keep it", p: [
        "As long as we're talking about your project, and after that only as long as the law requires for work we did together. You can ask us to delete it at any time.",
      ] },
      { h: "Your rights", p: [
        "You can ask to see, correct or delete your data, or to stop us using it, under Brazil's LGPD and similar laws where you live. Write to <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a> and we'll answer within 15 days.",
      ] },
      { h: "Changes", p: ["If this policy changes, we update this page and the date at the top."] },
    ],
  },
  pt: {
    slug: "privacidade", title: "Política de privacidade", updated: "Atualizada em 29 de dezembro de 2026",
    lede: "O que este site coleta, por quê, e o que você pode pedir que a gente faça com isso.",
    sections: [
      { h: "Quem somos", p: ["A Adscendo é a agência de implementação de IA de Jean Menezes, no Brasil. Para qualquer assunto sobre os seus dados, escreva para <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a>."] },
      { h: "O que coletamos", p: [
        "Ao agendar uma reunião no site: seu nome, seu email e o horário escolhido. Nada sai da página até você confirmar.",
        "Para saber quais páginas as pessoas leem e como nos encontraram, contamos as visitas com o <b>Google Analytics</b> e o <b>Vercel Web Analytics</b>: páginas vistas, como você chegou (uma busca, um link, um post), país e cidade aproximados e o tipo de aparelho. Também contamos quando alguém começa a agendar, marca uma reunião ou toca no WhatsApp ou no email, nunca o que foi digitado. Fora das páginas de anúncio descritas abaixo, não usamos cookies de publicidade.",
      ] },
      { h: "Formulário dos nossos anúncios", p: [
        "Alguns dos nossos anúncios no Facebook e no Instagram abrem um formulário dentro do próprio aplicativo. Nele pedimos seu nome e seu WhatsApp. O email é opcional.",
        "Usamos esses dados só para falar com você, por WhatsApp ou email, sobre implementação de IA na sua empresa. Não vendemos e não colocamos você em lista de email.",
        "O formulário é da Meta, que recebe e guarda as respostas para nos entregar, e também as usa conforme a <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Política de Privacidade</a> dela. Só enviamos mensagem para quem preencheu. Para parar de receber ou apagar seus dados, responda \"parar\" na conversa ou escreva para <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a>.",
      ] },
      { h: "Como usamos", p: [
        "Para responder sobre o seu projeto, fazer a chamada que você marcou e falar com você quando preencher o formulário de um anúncio. Não vendemos seus dados, não compartilhamos o que você escreve com anunciantes e não colocamos você em lista de email.",
      ] },
      { h: "Quem cuida disso com a gente", p: [
        "A <b>Resend</b> entrega seu nome, email e horário escolhido no nosso email. O <b>Google Agenda</b> guarda a chamada que você marca: o evento vai para a agenda do Jean com você como convidado, e o Google te manda o convite com o link do Google Meet. A <b>Vercel</b> hospeda o site e guarda registros técnicos por pouco tempo. Se você falar com a gente no WhatsApp, essa conversa segue os termos do próprio WhatsApp.",
        "As fontes e as imagens vêm do nosso próprio site, então nenhum outro serviço fica sabendo da sua visita por causa delas.",
      ] },
      { h: "Dados de usuário do Google", p: [
        "O site se conecta a uma única conta Google: a do próprio Jean. Ele consulta quando a agenda dele está ocupada, para oferecer horários livres, e cria os eventos das chamadas que você marca. Ele nunca pede acesso à sua conta Google e não lê os detalhes de outros eventos. O uso e a transferência de informações recebidas das APIs do Google pela Adscendo seguem a <a href=\"https://developers.google.com/terms/api-services-user-data-policy\" target=\"_blank\" rel=\"noopener\">Política de Dados do Usuário dos Serviços de API do Google</a>, incluindo os requisitos de Uso Limitado.",
      ] },
      { h: "No seu aparelho", p: [
        "O site lembra duas pequenas preferências no seu navegador: modo claro ou escuro, e se você fechou a faixa de oferta. Elas ficam no seu aparelho e nunca são enviadas para a gente.",
        "O Google Analytics grava cookies (chamados <code>_ga</code>) para distinguir uma visita de volta de uma nova; fora da Europa eles duram até 14 meses, e no Espaço Econômico Europeu, no Reino Unido e na Suíça nem são gravados. O Vercel Web Analytics não usa cookies. Para não ser contado pelo Google Analytics em nenhum site, use o <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">complemento de desativação</a> do Google.",
        "As páginas que recebem visitas dos nossos anúncios no Facebook e no Instagram (por enquanto, a de <a href=\"/pt/implementacao-de-ia\">implementação de IA</a>, a página inicial em português, onde as reuniões são agendadas, e a do <a href=\"/pt/parceiros\">programa de parceiros</a>) também carregam o <b>Pixel da Meta</b>, para sabermos quantas pessoas chegaram por um anúncio e quantas tocaram no WhatsApp, marcaram uma reunião ou se cadastraram como parceiros (só que aconteceu, nunca o que foi digitado). Ele grava cookies (como o <code>_fbp</code>, que dura até 90 dias) e envia à Meta a página visitada, o seu navegador e o seu endereço IP, que a Meta pode associar à sua conta do Facebook ou do Instagram, conforme a <a href=\"https://www.facebook.com/privacy/policy/\" target=\"_blank\" rel=\"noopener\">Política de Privacidade da Meta</a>. Você pode mudar os anúncios que vê nas preferências de anúncios da sua conta Meta. O pixel só é carregado depois que você toca em <b>Aceitar</b> no aviso de cookies; se você recusar, nada é enviado à Meta. Para mudar a escolha, limpe os dados do site no seu navegador. Nenhuma outra página do site carrega o pixel.",
      ] },
      { h: "Por quanto tempo guardamos", p: [
        "Enquanto estivermos conversando sobre o seu projeto e, depois disso, só pelo tempo que a lei exigir para trabalhos que fizemos juntos. Você pode pedir a exclusão a qualquer momento.",
      ] },
      { h: "Seus direitos", p: [
        "Pela LGPD, você pode pedir para ver, corrigir ou apagar seus dados, ou para pararmos de usá-los. Escreva para <a href=\"mailto:jean@adscendo.pro\">jean@adscendo.pro</a> e respondemos em até 15 dias.",
      ] },
      { h: "Mudanças", p: ["Se esta política mudar, atualizamos esta página e a data no topo."] },
    ],
  },
};

const img = (src, w, h) => ({ src: `/assets/work/${src}`, w, h });

export const projects = [
  {
    slug: "tom",
    tint: "#f4e6ea", // card hover tone: a light rosé of Tom's wine #8e3b4f
    cardDuo: true, // the card shows the site and the app together
    cta: "visit",
    url: "https://falacomotom.com.br/",
    host: "falacomotom.com.br",
    cover: img("tom/hero.webp", 1600, 1000),
    coverPt: img("tom/hero.pt.webp", 1600, 1000),
    coverPhone: img("tom/plan-m.webp", 780, 1595),
    coverPhonePt: img("tom/plan-m.pt.webp", 780, 1595),
    phoneBar: "#fff",
    // Tom is not an insurer: its terms say the partner insurer guarantees the policy. Never write "seguradora" about it.
    en: {
      name: "Tom",
      h1: ["Travel insurance,", "fully digital."],
      lede: "Tom quotes, takes the payment and looks after the customer. No paper and no forms.",
      summary: "Travel insurance from quote to support, with no paper and no forms. A Sidemed product.",
      card: { h: "Tom: digital travel insurance.", p: "The AI agent quotes, sells and looks after the customer. A Sidemed product, built by us." },
      gain: {"chart": "bars", "h": "From 50 hours to under 2", "p": "Team work for every 100 policies sold", "rows": [["By hand", 3000, "50 h"], ["With Tom", 100, "1 h 40", 1]], "sim": "Assumes 15 min per quote, 5 per payment and 10 per support request. With Tom, 1 in 10 customers still talks to a person for 10 min."},
      seoTitle: "Tom case study: travel insurance, fully digital | Adscendo",
      description: "How Tom, a Sidemed product, turned the quote, payment and support of travel insurance into software, to spend less per sale and sell in volume.",
      intro: [
        "Buying travel insurance usually takes many hands. Someone prepares the quote, sends the proposal, checks the payment, emails the policy and helps the customer when something goes wrong. Every step takes time, and that cost ends up in the price.",
        "Tom was born to take that weight away. It is a product of Sidemed, the company of Adscendo's founder, and we built the whole operation.",
      ],
      sections: [
        { h: "Every step became software", p: [
          { steps: ["Step", "The usual way", "With Tom"], rows: [
            ["Quote", "A form, then waiting for a proposal", "A conversation with the AI agent"],
            ["Payment", "Someone sends the bill and checks it", "All paid inside the app"],
            ["Policy", "A file lost in the inbox", "Kept in the app"],
            ["Support", "In office hours, you talk to the broker, who calls the insurer", "A chat, 24 hours a day. The agent answers within 10 seconds, in 3 languages"],
            ["Cancellation", "Calls and emails", "Requested in the app, with a reference number"],
          ] },
          { gain: 1 },
          "Coverage and claims stay with the partner insurer. And when a customer wants to talk to a person, Tom calls someone from the team.",
        ] },
        { h: "The quote is a conversation", p: [
          "Tom asks where you're going and when. Then it shows the plans with prices, and you pay in a few taps.",
          { fig: { kind: "phones", imgs: [img("tom/ask-m.webp", 780, 1595), img("tom/plan-m.webp", 780, 1595), img("tom/pay-m.webp", 780, 1595)], cap: "Where to, which plan and the payment, in the same app." } },
        ] },
        { h: "The hard part was not making things up", p: ["Left alone, an AI sounds sure even when it is wrong. In insurance, a wrong answer costs the customer money. So Tom was designed around what the AI is not allowed to do.", ["<b>Prices and coverage</b> come from the quote system, never from the AI's own text.", "<b>The customer pays</b>, by tapping the button. The AI never confirms a payment.", "<b>For refunds</b>, the AI understands what happened and a program checks dates and coverage. The insurer makes the final decision."]] },
        { h: "One conversation, four specialists", p: ["Four agents work behind Tom: sales, destination, support and refunds. Each one can only use the tools of its own job. When the subject changes, one hands the conversation to another, and the customer repeats nothing."] },
        { h: "146 pages, without reading them all", p: ["The insurance rules run to 146 pages. Sending all of them to the AI for every question would be slow and expensive. We built a search that understands everyday words: the customer writes “my phone was stolen” and it finds the rule about smartphones.", {"chart": "bars", "h": "The AI reads 2 pages, not 146", "p": "Pages the AI gets for each question", "rows": [["The whole document", 146, "146"], ["With our search", 2, "about 2", 1]], "measured": "Average of 20 questions, in Portuguese, put to Tom's search in December 2026."}] },
        { h: "834 automated tests", p: ["They check, for example, that the AI refuses a plan that is not in the quote and that a refund for an expense after the policy ended is stopped. In the latest run, in December 2026, all 834 passed."] },
        { h: "Lower cost, higher volume", p: [
          "When software quotes, charges and answers, selling one more policy adds almost no work for the team. That is Tom's bet: spend less on each sale and sell travel insurance in volume.",
          "Today Tom is in early access on iPhone. Android comes next.",
        ] },
        { h: "What we built", p: [
          ["<b>The app</b>, with the conversation, the payment and the policy.", "<b>The AI agent</b>, which quotes and answers customers.", "<b>The systems behind it</b>, for quotes, payments and the support team.", "<b>The brand and the site</b>."],
        ] },
      ],
      closing: { h: "And in your company?", p: "Almost every business has a quote, a payment and a support request that pass through many hands. We learn that path and build the AI that takes it over." },
    },
    pt: {
      name: "Tom",
      h1: ["Seguro viagem,", "100% digital."],
      lede: "O Tom faz a cotação, recebe o pagamento e atende o cliente. Sem papel e sem formulário.",
      summary: "Seguro viagem da cotação ao atendimento, sem papel e sem formulário. Um produto da Sidemed.",
      card: { h: "Tom: seguro viagem 100% digital.", p: "O agente de IA cota, vende e atende o cliente. Um produto da Sidemed, construído por nós." },
      gain: {"chart": "bars", "h": "De 50 horas para menos de 2", "p": "Trabalho da equipe a cada 100 seguros vendidos", "rows": [["Na mão", 3000, "50 h"], ["Com o Tom", 100, "1h40", 1]], "sim": "Contas com 15 min por cotação, 5 por cobrança e 10 por atendimento. Com o Tom, 1 em cada 10 clientes ainda fala 10 min com uma pessoa."},
      seoTitle: "Case Tom: seguro viagem 100% digital | Adscendo",
      description: "Como o Tom, um produto da Sidemed, transformou cotação, pagamento e atendimento em sistema, para gastar menos por venda e vender em volume.",
      intro: [
        "Contratar um seguro viagem costuma passar por muitas mãos. Alguém faz a cotação, manda a proposta, confere o pagamento, envia a apólice e atende o cliente quando algo dá errado. Cada etapa toma tempo, e esse custo entra no preço.",
        "O Tom nasceu para tirar esse peso. É um produto da Sidemed, empresa do fundador da Adscendo, e nós construímos a operação inteira.",
      ],
      sections: [
        { h: "Cada etapa virou sistema", p: [
          { steps: ["Etapa", "O jeito comum", "Com o Tom"], rows: [
            ["Cotação", "Formulário e espera pela proposta", "Uma conversa com o agente de IA"],
            ["Pagamento", "Alguém manda a cobrança e confere", "Tudo pago dentro do app"],
            ["Apólice", "Um arquivo perdido no email", "Guardada no app"],
            ["Atendimento", "Em horário comercial, você fala com o corretor e ele liga para a seguradora", "Uma conversa no chat, 24 horas por dia. O agente responde em até 10 segundos, em 3 idiomas"],
            ["Cancelamento", "Ligações e emails", "Pedido no app, com protocolo"],
          ] },
          { gain: 1 },
          "A cobertura e a análise de sinistro continuam com a seguradora parceira. E, quando o cliente quer falar com uma pessoa, o Tom chama alguém do time.",
        ] },
        { h: "A cotação é uma conversa", p: [
          "O Tom pergunta para onde você vai e quando. Depois mostra os planos com o preço, e você paga em poucos toques.",
          { fig: { kind: "phones", imgs: [img("tom/ask-m.pt.webp", 780, 1595), img("tom/plan-m.pt.webp", 780, 1595), img("tom/pay-m.pt.webp", 780, 1595)], cap: "O destino, o plano e o pagamento, no mesmo app." } },
        ] },
        { h: "O difícil era não inventar", p: ["Uma IA solta responde com segurança mesmo quando está errada. Em seguro, uma resposta errada vira prejuízo para o cliente. Por isso, o Tom foi desenhado em torno do que a IA não pode fazer.", ["<b>Preço e cobertura</b> vêm do sistema de cotação, nunca do texto da IA.", "<b>Quem paga é a pessoa</b>, tocando no botão. A IA não confirma pagamento.", "<b>No reembolso</b>, a IA entende o que aconteceu e um programa confere datas e coberturas. A decisão final é da seguradora."]] },
        { h: "Uma conversa, quatro especialistas", p: ["Por trás do Tom trabalham quatro agentes: vendas, destino, suporte e reembolso. Cada um só usa as ferramentas do seu trabalho. Quando o assunto muda, um passa a conversa ao outro, e o cliente não repete nada."] },
        { h: "146 páginas, sem ler todas", p: ["As regras do seguro têm 146 páginas. Mandar tudo para a IA a cada pergunta seria lento e caro. Criamos uma busca que entende palavras do dia a dia: o cliente escreve “roubaram meu celular” e ela acha a regra sobre smartphones.", {"chart": "bars", "h": "A IA lê 2 páginas, não 146", "p": "Páginas que a IA recebe em cada pergunta", "rows": [["O documento inteiro", 146, "146"], ["Com a nossa busca", 2, "cerca de 2", 1]], "measured": "Média de 20 perguntas feitas à busca do Tom em dezembro de 2026."}] },
        { h: "834 testes automáticos", p: ["Eles conferem, por exemplo, se a IA recusa um plano que não está na cotação e se o reembolso de um gasto feito depois do fim do seguro é barrado. Na última rodada, em dezembro de 2026, os 834 passaram."] },
        { h: "Menos custo, mais volume", p: [
          "Quando o sistema cota, cobra e atende, vender mais um seguro quase não dá mais trabalho à equipe. Essa é a aposta do Tom: gastar menos em cada venda e vender seguro viagem em volume.",
          "Hoje o Tom está em versão antecipada para iPhone. O próximo passo é o Android.",
        ] },
        { h: "O que construímos", p: [
          ["<b>O app</b>, com a conversa, o pagamento e o seguro.", "<b>O agente de IA</b>, que faz a cotação e atende o cliente.", "<b>Os sistemas por trás</b>, para cotações, pagamentos e a equipe de atendimento.", "<b>A marca e o site</b>."],
        ] },
      ],
      closing: { h: "E na sua empresa?", p: "Quase toda empresa tem uma cotação, uma cobrança e um atendimento que passam por muitas mãos. Nós entendemos esse caminho e desenvolvemos a IA que assume ele." },
    },
  },
  {
    slug: "prospector",
    tint: "#e8edf4",
    url: "https://prospector.adscendo.pro/",
    cta: "trial",
    host: "prospector.adscendo.pro",
    cover: img("prospector/globe.webp", 1600, 1000),
    coverPt: img("prospector/globe.pt.webp", 1600, 1000),
    coverPhone: img("prospector/globe-m.webp", 780, 1688),
    coverPhonePt: img("prospector/globe-m.pt.webp", 780, 1688),
    phoneBar: "#f5f5f7",
    en: {
      name: "Prospector",
      h1: ["AI finds", "the customers."],
      lede: "You say who you sell to. Prospector finds the companies and writes to each one.",
      summary: "Finds companies on the map, writes to each one and calls you when someone wants to talk.",
      card: { h: "Prospector: AI finds the customers.", p: "It finds the companies, writes to each one and calls you when someone wants to talk. Our own product." },
      gain: {"chart": "bars", "h": "From 25 hours to just over 3", "p": "Work to write to 100 companies", "rows": [["By hand", 1500, "25 h"], ["With Prospector", 200, "3 h 20", 1]], "sim": "Assumes 2 min to find each company, 5 to study its website and 8 to write. With Prospector, 2 min to review each email."},
      seoTitle: "Prospector case study: finding customers with AI | Adscendo",
      description: "How Prospector, Adscendo's own product, handed the search for new customers to AI: it finds companies, studies each one, writes the email and follows up.",
      intro: [
        "Finding customers was a second job. Hours on Google Maps, opening websites one by one, hunting for emails and writing to each company by hand.",
        "Prospector does that work. It was the first thing Adscendo built.",
      ],
      sections: [
        { h: "What AI took over", p: [
          { steps: ["Step", "By hand", "With Prospector"], rows: [
            ["Find companies", "Google Maps, one by one", "Pick a city and a type of business, and they appear on the map"],
            ["Study each one", "Open every website", "The AI visits the site and notes what could be better"],
            ["Write", "The same text for everyone", "A personal email, in each company's language"],
            ["Follow up", "A spreadsheet and memory", "Every contact in one place, and the AI follows up"],
          ] },
          { gain: 1 },
        ] },
        { h: "It starts on the map", p: [
          "Pick a city, a type of business and a distance. The companies appear with rating, website and phone.",
          { fig: { kind: "browser", img: img("prospector/map.webp", 1600, 1000), cap: "Looking for dentists within 10 km of downtown Austin." } },
        ] },
        { h: "The email writes itself", p: [
          "The AI writes a short email about what it found on that company's site. You review each one before it goes out, or turn on autopilot and it sends them within the limits you set.",
          { fig: { kind: "browser", img: img("prospector/email.webp", 1600, 1000), cap: "A first email, ready for review." } },
        ] },
        { h: "It learns from every reply", p: ["Prospector has four ways of writing. At first it tries them all. With each reply that comes in, it uses what works more often, and never stops testing the others.", {"chart": "curve", "h": "Same emails, 55% more replies", "p": "Replies received from 1,000 emails", "points": [[0, 0, 0], [100, 8, 6.8], [200, 17.4, 13.5], [300, 27.3, 20.3], [400, 37.5, 27], [500, 48.1, 33.8], [600, 59.1, 40.5], [700, 70.5, 47.3], [800, 81.7, 54], [900, 93.1, 60.8], [1000, 104.6, 67.5]], "ends": ["105", "68"], "names": ["learning", "not learning"], "x": ["0", "1,000 emails"], "sim": "We ran Prospector's own code 800 times, assuming one way of writing gets 12% replies and the other three get 5%."}] },
        { h: "The best chances come first", p: ["Before writing, it works out how likely each company is to reply, from its type of business, its reviews and the contact it found. The math starts from an estimate and corrects itself with real results."] },
        { h: "The limits are part of the design", p: ["An AI that sends emails on its own has to know when to stop.", ["<b>At most 3 contacts</b> with each company.", "<b>Anyone who opts out</b> gets nothing more.", "<b>Only emails the company published</b>. It never guesses an address.", "<b>It starts at 10 emails a day</b> and grows slowly. If too many bounce, it cuts the limit in half."]] },
        { h: "You join when it matters", p: [
          "The search, the writing and the follow-up stay with the AI. You come in when someone wants to talk.",
          { fig: { kind: "pair", items: [{ kind: "browser", img: img("prospector/crm.webp", 1600, 1000) }, { kind: "phone", img: img("prospector/crm-m.webp", 780, 1688), bar: "#fff" }], cap: "Every contact, on a computer and a phone." } },
        ] },
      ],
      closing: { h: "And in your company?", p: "If your team loses hours looking for customers, that work can be handed over. We learn how you sell and build the AI for it." },
    },
    pt: {
      name: "Prospector",
      h1: ["A IA procura", "os clientes."],
      lede: "Você diz para quem vende. O Prospector acha as empresas e escreve para cada uma.",
      summary: "Acha empresas no mapa, escreve para cada uma e chama você quando alguém quer conversar.",
      card: { h: "Prospector: a IA procura os clientes.", p: "Acha as empresas, escreve para cada uma e chama você quando alguém quer conversar. Um produto nosso." },
      gain: {"chart": "bars", "h": "De 25 horas para pouco mais de 3", "p": "Trabalho para escrever a 100 empresas", "rows": [["Na mão", 1500, "25 h"], ["Com o Prospector", 200, "3h20", 1]], "sim": "Contas com 2 min para achar cada empresa, 5 para estudar o site e 8 para escrever. Com o Prospector, 2 min para revisar cada email."},
      seoTitle: "Case Prospector: achar clientes com IA | Adscendo",
      description: "Como o Prospector, produto da Adscendo, passou a busca por clientes para a IA: ele acha as empresas, estuda cada uma, escreve o email e acompanha.",
      intro: [
        "Achar cliente era um segundo emprego. Horas no Google Maps, abrindo sites um por um, caçando emails e escrevendo para cada empresa na mão.",
        "O Prospector faz esse trabalho. Foi a primeira coisa que a Adscendo construiu.",
      ],
      sections: [
        { h: "O que a IA assumiu", p: [
          { steps: ["Etapa", "Na mão", "Com o Prospector"], rows: [
            ["Achar empresas", "Google Maps, uma por uma", "Escolha a cidade e o ramo, e elas aparecem no mapa"],
            ["Estudar cada uma", "Abrir site por site", "A IA visita o site e anota o que pode melhorar"],
            ["Escrever", "O mesmo texto para todos", "Um email pessoal, no idioma de cada empresa"],
            ["Acompanhar", "Planilha e memória", "Todos os contatos num lugar só, e a IA acompanha"],
          ] },
          { gain: 1 },
        ] },
        { h: "Tudo começa no mapa", p: [
          "Escolha uma cidade, um ramo e a distância. As empresas aparecem com nota, site e telefone.",
          { fig: { kind: "browser", img: img("prospector/map.pt.webp", 1600, 1000), cap: "Buscando dentistas num raio de 10 km do centro de Austin." } },
        ] },
        { h: "O email já vem escrito", p: [
          "A IA escreve um email curto sobre o que encontrou no site daquela empresa. Você revisa cada um antes de sair, ou liga o piloto automático e ele envia dentro dos limites que você definir.",
          { fig: { kind: "browser", img: img("prospector/email.pt.webp", 1600, 1000), cap: "Um primeiro email, pronto para revisão." } },
        ] },
        { h: "Ele aprende com cada resposta", p: ["O Prospector tem quatro jeitos de escrever. No começo, testa todos. A cada resposta que chega, usa mais o que funciona, sem parar de testar os outros.", {"chart": "curve", "h": "Os mesmos emails, 55% mais respostas", "p": "Respostas recebidas em 1.000 emails", "points": [[0, 0, 0], [100, 8, 6.8], [200, 17.4, 13.5], [300, 27.3, 20.3], [400, 37.5, 27], [500, 48.1, 33.8], [600, 59.1, 40.5], [700, 70.5, 47.3], [800, 81.7, 54], [900, 93.1, 60.8], [1000, 104.6, 67.5]], "ends": ["105", "68"], "names": ["aprendendo", "sem aprender"], "x": ["0", "1.000 emails"], "sim": "Rodamos o código do Prospector 800 vezes, supondo que um jeito de escrever recebe 12% de respostas e os outros três, 5%."}] },
        { h: "Primeiro, quem tem mais chance", p: ["Antes de escrever, ele calcula a chance de cada empresa responder, com base no ramo, nas avaliações e no contato encontrado. A conta começa com uma estimativa e se corrige com os resultados reais."] },
        { h: "Os limites são parte do projeto", p: ["Uma IA que envia emails sozinha precisa saber parar.", ["<b>No máximo 3 contatos</b> com cada empresa.", "<b>Quem pede para sair</b> não recebe mais nada.", "<b>Só emails publicados</b> pela empresa. Ele nunca adivinha um endereço.", "<b>Começa com 10 emails por dia</b> e cresce aos poucos. Se muitos voltam, corta o limite pela metade."]] },
        { h: "Você entra na hora certa", p: [
          "A busca, a escrita e o acompanhamento ficam com a IA. Você entra quando alguém quer conversar.",
          { fig: { kind: "pair", items: [{ kind: "browser", img: img("prospector/crm.pt.webp", 1600, 1000) }, { kind: "phone", img: img("prospector/crm-m.pt.webp", 780, 1688), bar: "#fff" }], cap: "Todos os contatos, no computador e no celular." } },
        ] },
      ],
      closing: { h: "E na sua empresa?", p: "Se a sua equipe perde horas procurando clientes, esse trabalho pode mudar de mãos. Nós entendemos como você vende e desenvolvemos a IA para isso." },
    },
  },
  {
    slug: "sidemed",
    tint: "#e4ebff",
    cta: "download",
    ctaUrl: "https://www.sidemed.com.br/app",
    url: "https://www.sidemed.com.br/",
    host: "sidemed.com.br",
    cover: img("sidemed/home.webp", 1600, 1000),
    coverPt: img("sidemed/home.pt.webp", 1600, 1000),
    phoneBar: "#1957ff",
    coverPhone: img("sidemed/home-m.webp", 780, 1688),
    coverPhonePt: img("sidemed/home-m.pt.webp", 780, 1688),
    en: {
      name: "Sidemed",
      h1: ["A passport", "for your health."],
      lede: "Allergies, medication and exams on your phone, in the doctor's language.",
      summary: "Your medical history on your phone, in the doctor's language. Used in 17 countries.",
      card: { h: "Sidemed: your health on your phone.", p: "Your medical history in the doctor's language. Created by Adscendo's founder and used in 17 countries." },
      gain: {"chart": "bars", "h": "From over 2 hours to 5 minutes", "p": "Time to show 20 exams to a doctor abroad", "rows": [["By hand", 140, "2 h 20"], ["With Sidemed", 5, "5 min", 1]], "sim": "Assumes 2 min to find each exam and 5 to translate it. With Sidemed the exams are already in the app: 5 min to choose and show them."},
      seoTitle: "Sidemed case study: a digital health passport | Adscendo",
      description: "How Sidemed, a free app used in 17 countries, turned papers and exams kept in drawers into a health passport any doctor can read.",
      intro: [
        "You get sick on a trip. The exams are in a drawer at home, the allergies are in your head, and the doctor doesn't speak your language.",
        "Sidemed puts all of it on your phone. It was created in 2026 by Adscendo's founder, with its own engineering team, and people in 17 countries use it.",
      ],
      sections: [
        { h: "From the drawer to the phone", p: [
          { steps: ["Step", "Before", "With Sidemed"], rows: [
            ["Keep", "Exams in drawers and photo galleries", "Allergies, medication, exams and vaccines in one place"],
            ["Translate", "Explaining from memory", "The app shows everything in English, Spanish or Portuguese"],
            ["Show", "Papers and photos", "A QR code the doctor opens without installing anything"],
            ["Protect", "A photo left on someone else's phone", "You choose what the doctor sees and for how long"],
          ] },
          { gain: 1 },
        ] },
        { h: "Read first, then translate", p: ["An exam arrives as a photo or a PDF. First, a program reads the image and pulls out the text. Then the AI translates it, and Sidemed builds a new PDF in the doctor's language. The original is kept."] },
        { h: "Same medicine, another name", p: ["Brazil's paracetamol is called acetaminophen in the United States. Here, a word-for-word translation confuses the doctor.", "So a list of names kept by the team comes before the AI. If the medicine is on the list, that name is used, and the AI has no say."] },
        { h: "Each exam is translated once", p: ["The translation is saved. The next doctor who reads the same language gets the exam already translated, with no new AI cost. And if a translation fails, the doctor sees the original, never an empty page.", {"chart": "bars", "h": "From 100 translations to 20", "p": "Translations needed to show 20 exams to 5 doctors", "rows": [["Translating at every visit", 100, "100"], ["With Sidemed", 20, "20", 1]], "sim": "Assumes the same 20 exams and 5 doctors who read the same language."}] },
        { h: "One page for the doctor", p: [
          "The doctor gets everything on one page, with allergies first.",
          { fig: { kind: "browser", img: img("sidemed/passport.webp", 1600, 1000), cap: "What a doctor needs to know, on one page." } },
        ] },
        { h: "You decide who sees it", p: [
          "Before showing it, you choose what the doctor sees and for how long. When the time is up, access ends on its own.",
          "The rule lives on the server, not on the doctor's phone. Each time someone opens the link, it checks the deadline and whether you have canceled access.",
          { fig: { kind: "browser", img: img("sidemed/how.webp", 1600, 1000), cap: "The choice comes before the QR code." } },
        ] },
      ],
      closing: { h: "And in your company?", p: "If important information in your company lives in paper, photos and people's memory, it can become software. We learn how it works today and build it." },
    },
    pt: {
      name: "Sidemed",
      h1: ["Um passaporte", "para a sua saúde."],
      lede: "Alergias, remédios e exames no celular, no idioma do médico.",
      summary: "Seu histórico de saúde no celular, no idioma do médico. Usada em 17 países.",
      card: { h: "Sidemed: sua saúde no celular.", p: "Seu histórico médico no idioma do médico. Criada pelo fundador da Adscendo e usada em 17 países." },
      gain: {"chart": "bars", "h": "De mais de 2 horas para 5 minutos", "p": "Tempo para mostrar 20 exames a um médico de outro país", "rows": [["Na mão", 140, "2h20"], ["Com a Sidemed", 5, "5 min", 1]], "sim": "Contas com 2 min para achar cada exame e 5 para traduzir. Com a Sidemed, os exames já estão no app: 5 min para escolher e mostrar."},
      seoTitle: "Case Sidemed: um passaporte de saúde digital | Adscendo",
      description: "Como a Sidemed, um app grátis usado em 17 países, transformou papéis e exames guardados na gaveta em um passaporte de saúde que qualquer médico lê.",
      intro: [
        "Você passa mal numa viagem. Os exames estão numa gaveta em casa, as alergias estão na sua cabeça, e o médico não fala a sua língua.",
        "A Sidemed põe tudo isso no celular. Ela foi criada em 2026 pelo fundador da Adscendo, com um time próprio de engenharia, e é usada por pessoas em 17 países.",
      ],
      sections: [
        { h: "Da gaveta para o celular", p: [
          { steps: ["Etapa", "Antes", "Com a Sidemed"], rows: [
            ["Guardar", "Exames na gaveta e na galeria de fotos", "Alergias, remédios, exames e vacinas num lugar só"],
            ["Traduzir", "Explicar de memória", "O app mostra tudo em inglês, espanhol ou português"],
            ["Mostrar", "Papéis e fotos", "Um QR code que o médico abre sem instalar nada"],
            ["Proteger", "Uma foto que fica no celular de outra pessoa", "Você escolhe o que o médico vê e por quanto tempo"],
          ] },
          { gain: 1 },
        ] },
        { h: "Primeiro ler, depois traduzir", p: ["Um exame chega como foto ou PDF. Primeiro, um programa lê a imagem e tira o texto. Depois, a IA traduz, e a Sidemed monta um novo PDF no idioma do médico. O original continua guardado."] },
        { h: "O mesmo remédio, outro nome", p: ["O paracetamol do Brasil se chama acetaminophen nos Estados Unidos. Aqui, uma tradução ao pé da letra confunde o médico.", "Por isso, uma lista de nomes mantida pela equipe vem antes da IA. Se o remédio está na lista, vale o nome dela, e a IA não opina."] },
        { h: "Cada exame é traduzido uma vez", p: ["A tradução fica guardada. O próximo médico que lê o mesmo idioma recebe o exame já traduzido, sem novo custo de IA. E, se a tradução falhar, o médico vê o original, nunca uma página vazia.", {"chart": "bars", "h": "De 100 traduções para 20", "p": "Traduções para mostrar 20 exames a 5 médicos", "rows": [["Traduzindo a cada consulta", 100, "100"], ["Com a Sidemed", 20, "20", 1]], "sim": "Contas com os mesmos 20 exames e 5 médicos que leem o mesmo idioma."}] },
        { h: "Uma página para o médico", p: [
          "O médico recebe tudo em uma página, com as alergias em primeiro lugar.",
          { fig: { kind: "browser", img: img("sidemed/passport.pt.webp", 1600, 1000), cap: "O que um médico precisa saber, em uma página." } },
        ] },
        { h: "Você decide quem vê", p: [
          "Antes de mostrar, você escolhe o que o médico vê e por quanto tempo. Quando o prazo acaba, o acesso some sozinho.",
          "A regra fica no servidor, não no celular do médico. Cada vez que alguém abre o link, ele confere o prazo e se você cancelou o acesso.",
          { fig: { kind: "browser", img: img("sidemed/how.pt.webp", 1600, 1000), cap: "A escolha vem antes do QR code." } },
        ] },
      ],
      closing: { h: "E na sua empresa?", p: "Se informações importantes da sua empresa vivem em papel, foto e memória, elas podem virar sistema. Nós entendemos como funciona hoje e desenvolvemos." },
    },
  },
];
