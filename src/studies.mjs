// Two things made from the same research: the home's numbers (`numbers`) and the article (/ai-studies, /pt/estudos-de-ia).
// Third-party research, read at the source on 2026-12-23. Every number is in the document linked beside it: before
// changing one, open the source again. Never present these as Adscendo's results or as a promise to a client.
// `numbers` (user decision, 2026-12-23): `x` is the multiple against 1x, `short` is one scene in one line, `bars` draw it
// (label, value, what is written, 1 = with AI; no "1x" written). `id` is the paragraph of the article that tells the study.
// Worked out from the source: 1.7x is 40% less time (1 / 0.6); 1.6x is 18.9% / 11.6%; 1.5x is a 55% rise, rounded down.
// The article is a blog post with one argument, not a list of figures (user decision, 2026-12-23): companies that apply AI
// get ahead, and AI goes far beyond asking a chat. In `sections`, a string is a paragraph, { id, t } one with an anchor,
// an array a list, { chart } a chart (build.mjs, `chart`) that repeats the paragraph above it: `h` says the finding, `p` what
// is counted, `rows` are [label, value, what is written, 1 = with AI]. Each study is quoted with its source linked.
const src = {
  bis: "https://www.bis.org/publications/working-paper-1325-ai-adoption-productivity-and-employment-evidence-european-firms.pdf",
  census: "https://www2.census.gov/library/working-papers/2026/adrm/ces/CES-WP-26-25R.pdf",
  accounting: "https://www.gsb.stanford.edu/insights/ai-reshaping-accounting-jobs-doing-boring-stuff",
  writing: "https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714",
  team: "https://www.nationalbanken.dk/media/m2rn4owp/ai-adoption-and-firm-size-employment-effects-in-monthly-administrative-data.pdf",
  kenya: "https://www.hbs.edu/ris/Publication%20Files/24-042_567db548-5b24-4182-b703-9d5ef1328043.pdf",
  startups: "https://www.insead.edu/faculty-research/publications/working-papers/mapping-ai-production-a-field-experiment-firm",
  brazil: "https://cetic.br/pt/publicacao/pesquisa-sobre-o-uso-das-tecnologias-de-informacao-e-comunicacao-nas-empresas-brasileiras-tic-empresas-2025/",
};

const a = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;

export const studies = {
  published: "2026-12-23", modified: "2026-12-23",
  en: {
    slug: "ai-studies",
    name: "AI studies",
    title: "Companies With AI Get Ahead: What Studies Show | Adscendo",
    description: "Why companies that apply AI produce more with the same team, and why AI goes far beyond asking ChatGPT questions. With studies from MIT, Stanford and Harvard.",
    h1: ["Companies with AI", "get ahead."],
    lede: "They get more done with the same team. And they use AI for much more than asking questions.",
    date: "December 23, 2026", by: "Written by Jean Menezes, founder of Adscendo.", dated: "Published on December 23, 2026.",
    source: "Source", sourcesTitle: "Sources",
    sources: [
      ["Study finds ChatGPT boosts worker productivity for some writing tasks", "MIT News and Science, 2023", src.writing],
      ["Human + AI in Accounting: Early Evidence from the Field", "Stanford and MIT, 2025", src.accounting],
      ["The Uneven Impact of Generative AI on Entrepreneurial Performance", "Harvard and Berkeley, 2026 version", src.kenya],
      ["AI Adoption and Firm Size: Employment Effects in Monthly Administrative Data", "Danmarks Nationalbank, 2026", src.team],
      ["AI adoption, productivity and employment: evidence from European firms", "Bank for International Settlements, 2026", src.bis],
      ["Mapping AI into Production: A Field Experiment on Firm Performance", "INSEAD and Harvard, 2026", src.startups],
      ["The Microstructure of AI Diffusion", "US Census Bureau, 2026", src.census],
    ],
    coverAlt: "São Paulo at night, seen from above, with office windows lit",
    numbersTitle: "How much AI multiplies.",
    numbers: [
      { id: "output", x: "1.7x", h: "Work done", short: "Almost 17 proposals in the time of 10.", bars: [["Without AI", 1, ""], ["With AI", 1.67, "1.7x", 1]], by: "MIT, 2023" },
      { id: "clients", x: "1.5x", h: "Customers served", short: "One accountant serves 15 clients instead of 10.", bars: [["Without AI", 1, ""], ["With AI", 1.55, "1.5x", 1]], by: "Stanford and MIT, 2025" },
      { id: "sales", x: "1.6x", h: "Sales going up", short: "Sales rose at 19 in 100 companies. Without AI, 12.", bars: [["Without AI", 11.6, ""], ["With AI", 18.9, "1.6x", 1]], by: "US Census Bureau, 2026" },
      { id: "revenue", x: "1.9x", h: "Revenue", short: "$190,000 instead of $100,000.", bars: [["AI, without knowing where to use it", 1, ""], ["AI in the right place", 1.9, "1.9x", 1]], by: "INSEAD and Harvard, 2026" },
    ],
    intro: [
      "Picture two companies of the same size, in the same business. In the first, someone spends the morning copying orders from WhatsApp into the system. In the second, the orders are already entered when the team arrives, and that same person spends the morning talking to customers.",
      "The payroll is the same. The second company serves more people.",
      "That is the gap opening up between companies that apply AI and those that don't yet. And researchers are already measuring it.",
    ],
    sections: [
      { h: "More work, same team", p: [
        { id: "output", t: `In ${a(src.writing, "an MIT experiment")}, 453 professionals wrote everyday work texts, such as short reports and delicate emails. Those who used AI took 40% less time, and quality went up 18%. Put simply: in the time it takes to write 10, almost 17 get done.` },
        { chart: "units", h: "In the time of 10 texts, almost 17", p: "Work texts finished in the same time", rows: [["Without AI", 10, "10"], ["With AI", 16.7, "almost 17", 1]], src: ["MIT, 2023", src.writing], note: "Worked out from the 40% cut in time." },
        { id: "clients", t: `With accountants, it happened inside real companies. Researchers from ${a(src.accounting, "Stanford and MIT")} looked at 79 small and mid-size firms. Accountants using AI supported 55% more clients a week and closed the month 7.5 days sooner. Part of the time that went into data entry went to clients instead.` },
        { chart: "bars", h: "Same week, 55% more clients", p: "Clients each accountant supports in a week", rows: [["Without AI", 100, ""], ["With AI", 155, "+55%", 1]], src: ["Stanford and MIT, 2025", src.accounting] },
      ] },
      { h: "AI goes far beyond ChatGPT", p: [
        "Say AI and most people think of ChatGPT: you ask, it answers. That helps. But someone still has to open the screen, ask, copy the answer and do the rest of the work.",
        `A study in Kenya shows how far that goes. ${a(src.kenya, "Of 640 small business owners")}, half got an AI assistant to ask for advice. On average, their results didn't clearly change.`,
        "An AI that works is another story. The customer's message comes in, and it checks the stock, enters the order in the system, tells the warehouse and replies. Nobody has to open a chat and ask.",
      ] },
      { h: "You can teach it a whole job", p: [
        "Think of someone who spends the day at a computer repeating the same process: opens the email, downloads the invoice, types it into the system, checks the amount, replies. That work has rules. And rules can be taught.",
        "It is a lot like training a new employee. You show it:",
        ["how the task is done today, step by step;", "which systems it goes through;", "what it can decide on its own;", "when it has to call someone."],
        "From then on, it takes care of the routine and calls you when something falls outside the rule. Orders, invoices, late payments, stock, scheduling: if it repeats every day in front of a screen, it is a good candidate.",
        "And the person who used to do it? They move on to what needs a person: selling, negotiating, solving the hard case.",
      ] },
      { h: "Growing without hiring as fast", p: [
        { id: "team", t: `Denmark's central bank followed ${a(src.team, "companies with fewer than 100 people")}. Those that adopted AI started hiring less, with no wave of layoffs. In the study's example, a company of 50 people was on its way to 60 and got to 53. The authors don't claim AI was the cause, but the pattern is worth noting: the company keeps growing, and the team grows less.` },
        { chart: "lines", h: "The company grows, the team grows less", p: "People in a company that started with 50", from: ["January 2023", 50, "50"], to: ["Late 2025", [["At the old pace", 60, "60"], ["With AI", 53, "53", 1]]], src: ["Danmarks Nationalbank, 2026", src.team], note: "The study's own example. The lines join its first and last figures." },
      ] },
      { h: "Knowing where to use it makes the difference", p: [
        `Buying a tool and waiting for results pays off little. Across ${a(src.bis, "more than 12,000 companies")} in Europe and the US, the average productivity gain was 4%.`,
        { id: "revenue", t: `The leap comes from knowing where to put AI. ${a(src.startups, "INSEAD and Harvard")} gave AI and training to 515 startups. Only part of them also saw how other companies had reorganized their work around it. That group made 1.9 times the revenue of the other one.` },
        { chart: "bars", h: "AI in the right place almost doubled revenue", p: "Revenue of startups that all had AI and training", rows: [["Weren't shown where to use it", 100, ""], ["Saw where to use it", 190, "1.9x", 1]], src: ["INSEAD and Harvard, 2026", src.startups] },
        { id: "sales", t: `The difference shows up in sales too. When the ${a(src.census, "US Census Bureau")} asked companies how they were doing, 19 in every 100 that use AI said sales had gone up. Among those that don't, 12. That alone doesn't prove AI was the cause, but there are more companies growing on the side that uses it.` },
        { chart: "dots", h: "More companies growing among those that use AI", p: "Out of every 100 companies, how many said sales went up", rows: [["Without AI", 12, "12"], ["With AI", 19, "19", 1]], src: ["US Census Bureau, 2026", src.census] },
      ] },
      { h: "Where to start", p: [
        "Pick one task that repeats every day, takes hours from your team and has clear rules. Start with it. Measure how long it takes today and how long it takes afterwards. Then move on to the next one.",
        "If you want help, that is our job: we learn your process, find where AI pays off most and build it.",
      ] },
    ],
    ctaTitle: "Which task would you hand over first?", ctaText: "Tell us how your team works today. The first meeting is free.", ctaMain: "Schedule a meeting",
    home: { text: "We build AI for your company." },
  },
  pt: {
    slug: "estudos-de-ia",
    name: "Estudos de IA",
    title: "Empresas com IA saem na frente: o que dizem os estudos | Adscendo",
    description: "Por que empresas que aplicam IA produzem mais com a mesma equipe, e por que a IA vai muito além de fazer perguntas ao ChatGPT. Com estudos do MIT, de Stanford e de Harvard.",
    h1: ["Empresas com IA", "saem na frente."],
    lede: "Elas produzem mais com a mesma equipe. E usam a IA para muito mais do que fazer perguntas.",
    date: "23 de dezembro de 2026", by: "Escrito por Jean Menezes, fundador da Adscendo.", dated: "Publicado em 23 de dezembro de 2026.",
    source: "Fonte", sourcesTitle: "Fontes",
    sources: [
      ["Study finds ChatGPT boosts worker productivity for some writing tasks", "MIT News e Science, 2023", src.writing],
      ["Human + AI in Accounting: Early Evidence from the Field", "Stanford e MIT, 2025", src.accounting],
      ["The Uneven Impact of Generative AI on Entrepreneurial Performance", "Harvard e Berkeley, versão de 2026", src.kenya],
      ["AI Adoption and Firm Size: Employment Effects in Monthly Administrative Data", "Banco Central da Dinamarca, 2026", src.team],
      ["AI adoption, productivity and employment: evidence from European firms", "Banco de Compensações Internacionais (BIS), 2026", src.bis],
      ["Mapping AI into Production: A Field Experiment on Firm Performance", "INSEAD e Harvard, 2026", src.startups],
      ["The Microstructure of AI Diffusion", "Censo dos EUA, 2026", src.census],
      ["TIC Empresas 2025", "Cetic.br, 2025", src.brazil],
    ],
    coverAlt: "São Paulo à noite, vista do alto, com janelas de escritórios acesas",
    numbersTitle: "Quanto a IA multiplica.",
    numbers: [
      { id: "producao", x: "1,7x", h: "Trabalho entregue", short: "Quase 17 propostas no tempo de 10.", bars: [["Sem IA", 1, ""], ["Com IA", 1.67, "1,7x", 1]], by: "MIT, 2023" },
      { id: "clientes", x: "1,5x", h: "Clientes atendidos", short: "Um contador atende 15 clientes em vez de 10.", bars: [["Sem IA", 1, ""], ["Com IA", 1.55, "1,5x", 1]], by: "Stanford e MIT, 2025" },
      { id: "vendas", x: "1,6x", h: "Vendas em alta", short: "As vendas subiram em 19 de cada 100 empresas. Sem IA, 12.", bars: [["Sem IA", 11.6, ""], ["Com IA", 18.9, "1,6x", 1]], by: "Censo dos EUA, 2026" },
      { id: "faturamento", x: "1,9x", h: "Faturamento", short: "R$&nbsp;190 mil em vez de R$&nbsp;100 mil.", bars: [["IA, sem saber onde usar", 1, ""], ["IA no lugar certo", 1.9, "1,9x", 1]], by: "INSEAD e Harvard, 2026" },
    ],
    intro: [
      "Imagine duas empresas do mesmo tamanho, no mesmo ramo. Na primeira, alguém passa a manhã copiando pedidos do WhatsApp para o sistema. Na segunda, os pedidos já estão lançados quando a equipe chega, e essa mesma pessoa passa a manhã falando com clientes.",
      "A folha de pagamento é a mesma. A segunda atende mais gente.",
      "É essa a distância que está se abrindo entre quem aplica IA e quem ainda não aplica. E já tem pesquisador medindo.",
    ],
    sections: [
      { h: "Mais trabalho, a mesma equipe", p: [
        { id: "producao", t: `Em ${a(src.writing, "um experimento do MIT")}, 453 profissionais escreveram textos comuns de trabalho, como relatórios curtos e emails delicados. Quem usou IA levou 40% menos tempo, e a qualidade subiu 18%. Traduzindo: no tempo de escrever 10, saem quase 17.` },
        { chart: "units", h: "No tempo de 10 textos, saem quase 17", p: "Textos de trabalho prontos no mesmo tempo", rows: [["Sem IA", 10, "10"], ["Com IA", 16.7, "quase 17", 1]], src: ["MIT, 2023", src.writing], note: "Cálculo a partir dos 40% de tempo a menos." },
        { id: "clientes", t: `Com contadores, aconteceu dentro de empresas de verdade. Pesquisadores de ${a(src.accounting, "Stanford e do MIT")} olharam para 79 pequenas e médias empresas. Os contadores que usavam IA atendiam 55% mais clientes por semana e fechavam o mês 7,5 dias antes. Parte do tempo que ia para a digitação passou a ir para o cliente.` },
        { chart: "bars", h: "Na mesma semana, 55% mais clientes", p: "Clientes que cada contador atende por semana", rows: [["Sem IA", 100, ""], ["Com IA", 155, "+55%", 1]], src: ["Stanford e MIT, 2025", src.accounting] },
      ] },
      { h: "A IA vai muito além do ChatGPT", p: [
        "Quando se fala em IA, quase todo mundo pensa no ChatGPT: você pergunta, ele responde. Isso ajuda. Mas alguém ainda precisa abrir a tela, perguntar, copiar a resposta e fazer o resto do trabalho.",
        `Um estudo no Quênia mostra até onde isso vai. ${a(src.kenya, "De 640 donos de pequenos negócios")}, metade recebeu uma IA para pedir conselhos. Na média, o resultado deles não mudou de forma clara.`,
        "Uma IA que trabalha é outra história. A mensagem do cliente chega, e ela confere o estoque, lança o pedido no sistema, avisa o depósito e responde. Ninguém precisa abrir um chat e pedir.",
      ] },
      { h: "Dá para ensinar a ela uma função inteira", p: [
        "Pense em quem passa o dia no computador repetindo o mesmo processo: abre o email, baixa a nota, digita no sistema, confere o valor, responde. Esse trabalho tem regras. E regra dá para ensinar.",
        "É bem parecido com treinar um funcionário novo. Você mostra:",
        ["como a tarefa é feita hoje, passo a passo;", "por quais sistemas ela passa;", "o que ela pode decidir sozinha;", "quando ela precisa chamar alguém."],
        "A partir daí, ela cuida da rotina e chama você quando algo foge da regra. Pedidos, notas, cobranças, estoque, agenda: se repete todo dia na frente de uma tela, é um bom candidato.",
        "E a pessoa que fazia isso? Vai cuidar do que precisa de gente: vender, negociar, resolver o caso difícil.",
      ] },
      { h: "Crescer sem contratar no mesmo ritmo", p: [
        { id: "equipe", t: `O Banco Central da Dinamarca acompanhou ${a(src.team, "empresas com menos de 100 pessoas")}. As que adotaram IA passaram a contratar menos, sem onda de demissões. No exemplo do estudo, uma empresa de 50 pessoas caminhava para ter 60 e chegou a 53. Os autores não afirmam que a IA foi a causa, mas o padrão chama a atenção: a empresa continua crescendo, e a equipe cresce menos.` },
        { chart: "lines", h: "A empresa cresce, a equipe cresce menos", p: "Pessoas em uma empresa que começou com 50", from: ["Janeiro de 2023", 50, "50"], to: ["Fim de 2025", [["No ritmo de antes", 60, "60"], ["Com IA", 53, "53", 1]]], src: ["Banco Central da Dinamarca, 2026", src.team], note: "Exemplo do próprio estudo. As linhas ligam o primeiro e o último número." },
      ] },
      { h: "Saber onde usar faz a diferença", p: [
        `Comprar uma ferramenta e esperar o resultado rende pouco. Em ${a(src.bis, "mais de 12 mil empresas")} da Europa e dos EUA, o ganho médio de produtividade foi de 4%.`,
        { id: "faturamento", t: `O salto vem de saber onde colocar a IA. ${a(src.startups, "INSEAD e Harvard")} deram IA e treinamento a 515 startups. Só uma parte delas viu também como outras empresas tinham reorganizado o trabalho em volta da IA. Esse grupo faturou 1,9 vez o que o outro faturou.` },
        { chart: "bars", h: "IA no lugar certo quase dobrou o faturamento", p: "Faturamento de startups que tinham IA e treinamento", rows: [["Não viram onde usar", 100, ""], ["Viram onde usar", 190, "1,9x", 1]], src: ["INSEAD e Harvard, 2026", src.startups] },
        { id: "vendas", t: `A diferença aparece nas vendas também. Quando o ${a(src.census, "Censo dos EUA")} perguntou às empresas como elas iam, 19 em cada 100 das que usam IA disseram que as vendas subiram. Entre as que não usam, 12. Só isso não prova que a IA foi a causa, mas há mais empresas crescendo do lado de quem usa.` },
        { chart: "dots", h: "Mais empresas crescendo entre as que usam IA", p: "De cada 100 empresas, quantas disseram que as vendas subiram", rows: [["Sem IA", 12, "12"], ["Com IA", 19, "19", 1]], src: ["Censo dos EUA, 2026", src.census] },
      ] },
      { h: "No Brasil, dá tempo de sair na frente", p: [
        { id: "brasil", t: `Só ${a(src.brazil, "17% das empresas brasileiras")} com 10 pessoas ou mais usam IA. Entre as pequenas, são 15 em cada 100. Entre as grandes, metade. Se a sua empresa é pequena ou média, é provável que a maioria dos seus concorrentes ainda não tenha começado.` },
        { chart: "cols", h: "Nas pequenas, poucas começaram", p: "Empresas brasileiras que usam IA, por tamanho", rows: [["Pequenas", 15, "15%"], ["Médias", 32, "32%"], ["Grandes", 50, "50%"]], src: ["Cetic.br, TIC Empresas 2025", src.brazil] },
      ] },
      { h: "Por onde começar", p: [
        "Escolha uma tarefa que se repete todo dia, toma horas da equipe e tem regras claras. Comece por ela. Meça quanto tempo leva hoje e quanto leva depois. Só então passe para a próxima.",
        "Se quiser ajuda, esse é o nosso trabalho: entendemos o seu processo, achamos onde a IA rende mais e desenvolvemos.",
      ] },
    ],
    ctaTitle: "Que tarefa você passaria primeiro?", ctaText: "Conte como sua equipe trabalha hoje. A primeira reunião é gratuita.", ctaMain: "Agendar uma reunião",
    home: { text: "Implementamos IA na sua empresa." },
  },
};
