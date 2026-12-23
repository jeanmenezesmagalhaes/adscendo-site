// The studies page (/ai-studies, /pt/estudos-de-ia); its first group is also the home's second section.
// Third-party research, read at the source on 2026-12-23. Every number is in the document linked beside it: before
// changing one, open the source again. Never present these as Adscendo's results or as a promise to a client.
// How a finding is told (user decision, 2026-12-23): `x` is the multiple against 1x, `p` says it as a scene an owner
// pictures ("in the time of 10, 17 come out"), `short` is that scene in one line for the home, `bars` draw it (no "1x" written). No bare counts such as "115 problems".
// `bars`: [label, value, what is written, 1 = with AI]. The values share one scale inside each study.
// Worked out from the source: 1.7x is 40% less time (1 / 0.6); 1.6x is 18.9% / 11.6%; 1.5x is a 55% rise, rounded down.
const src = {
  bis: "https://www.bis.org/publications/working-paper-1325-ai-adoption-productivity-and-employment-evidence-european-firms.pdf",
  census: "https://www2.census.gov/library/working-papers/2026/adrm/ces/CES-WP-26-25R.pdf",
  support: "https://doi.org/10.1093/qje/qjae044",
  accounting: "https://www.gsb.stanford.edu/insights/ai-reshaping-accounting-jobs-doing-boring-stuff",
  writing: "https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714",
  consultants: "https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf",
  team: "https://www.nationalbanken.dk/media/m2rn4owp/ai-adoption-and-firm-size-employment-effects-in-monthly-administrative-data.pdf",
  growth: "https://ramp.com/data/ai-jobs-impact/paper",
  kenya: "https://www.hbs.edu/ris/Publication%20Files/24-042_567db548-5b24-4182-b703-9d5ef1328043.pdf",
  ecb: "https://www.ecb.europa.eu/pub/pdf/scpops/ecb.op395.en.pdf",
  startups: "https://www.insead.edu/faculty-research/publications/working-papers/mapping-ai-production-a-field-experiment-firm",
  brazil: "https://cetic.br/pt/publicacao/pesquisa-sobre-o-uso-das-tecnologias-de-informacao-e-comunicacao-nas-empresas-brasileiras-tic-empresas-2025/",
};

export const studies = {
  published: "2026-12-23", modified: "2026-12-23",
  en: {
    slug: "ai-studies",
    name: "AI studies",
    title: "Companies With and Without AI: What Studies Show | Adscendo",
    description: "Productivity, sales and team size in companies with AI and without it: twelve studies with their sources and limits.",
    h1: ["Companies with AI", "and without it."],
    lede: "What changed in productivity, sales and team size, according to people who measured it.",
    note: "These are third-party studies, not results of Adscendo clients. Read at the source on December 23, 2026.",
    source: "Source", limit: "Keep in mind",
    groups: [
      { h: "How much AI multiplies.", items: [
        { id: "output", x: "1.7x", h: "Work done", short: "Almost 17 proposals in the time of 10.", p: "In the time it takes to write 10 proposals or reports, almost 17 get done with AI.",
          bars: [["Without AI", 1, ""], ["With AI", 1.67, "1.7x", 1]],
          limit: "An experiment with 453 professionals and short tasks. They took 40% less time, which means 1.7x in the same time. Quality also went up 18%.", by: "MIT, 2023", url: src.writing },
        { id: "clients", x: "1.5x", h: "Customers served", short: "One accountant serves 15 clients instead of 10.", p: "In a week in which one accountant served 10 clients, another one using AI served 15.",
          bars: [["Without AI", 1, ""], ["With AI", 1.55, "1.5x", 1]],
          limit: "79 small and mid-size companies. They also closed the month 7.5 days sooner. Participants weren't chosen at random.", by: "Stanford and MIT, 2025", url: src.accounting },
        { id: "sales", x: "1.6x", h: "Sales going up", short: "Sales rose at 19 in 100 companies. Without AI, 12.", p: "Out of every 100 companies with AI, 19 saw sales go up. Without AI, only 12 did.",
          bars: [["Without AI", 11.6, ""], ["With AI", 18.9, "1.6x", 1]],
          limit: "It is the share of companies with rising sales, not how much they sold. It doesn't prove AI was the cause: among similar companies, the gap is smaller.", by: "US Census Bureau, 2026", url: src.census },
        { id: "revenue", x: "1.9x", h: "Revenue", short: "$190,000 instead of $100,000.", p: "For every $100,000 one company made, the other made $190,000. Both had AI. Only one was shown where to use it.",
          bars: [["AI, without knowing where to use it", 1, ""], ["AI in the right place", 1.9, "1.9x", 1]],
          limit: "515 startups, split at random. All got AI and training; one group also saw how other companies had reorganized their work around it. The biggest gains went to the best ones.", by: "INSEAD and Harvard, 2026", url: src.startups },
      ] },
      { h: "It helps beginners most.", items: [
        { id: "beginners", x: "1.3x", h: "New employees", p: "10 new support agents with AI solve as much as 13 without it. In two months, they work like someone with six months on the job.",
          bars: [["Without AI", 1, ""], ["With AI", 1.3, "1.3x", 1]],
          limit: "5,172 agents at one company. Across the whole team, the gain was 1.15x. The most experienced gained almost nothing.", by: "Quarterly Journal of Economics, 2025", url: src.support },
        { id: "quality", x: "1.4x", h: "Quality of the work", p: "The same consultants, the same tasks. Those who used AI got scores 40% higher, and finished 25% faster.",
          bars: [["Without AI", 1, ""], ["With AI", 1.4, "1.4x", 1]],
          limit: "758 consultants. On a task AI wasn't good at, those who used it got the answer right less often. Knowing where not to use it matters too.", by: "Harvard, MIT and others, 2023", url: src.consultants },
      ] },
      { h: "Grow without hiring as much.", items: [
        { id: "team", x: "53", h: "people instead of 60", p: "A company with 50 people was on its way to 60. With AI, it got to 53. That is 7 fewer hires, with no wave of layoffs.",
          bars: [["At the old pace", 60, "60"], ["With AI", 53, "53", 1]],
          limit: "It is the study's own example, for Danish companies with fewer than 100 people. The authors don't claim AI was the cause, and saw no clear change in revenue or profit.", by: "Danmarks Nationalbank, 2026", url: src.team },
        { id: "growth", x: "1.1x", h: "Team size, for heavy users", p: "The opposite also happens. Companies that spent the most on AI went from 100 to 110 people in two years.",
          bars: [["Before", 1, ""], ["With a lot of AI", 1.1, "1.1x", 1]],
          limit: "21,559 US companies. The heavy users were already growing faster, and those that spent little saw no change. The data comes from Ramp, which sells corporate cards.", by: "Ramp and Revelio Labs, 2026", url: src.growth },
      ] },
      { h: "When the gain is small.", items: [
        { id: "productivity", x: "1.04x", h: "The average company", p: "Just having AI changes little. For every $100,000 each employee brought in, it became $104,000. In large companies, $108,000.",
          bars: [["Without AI", 1, ""], ["With AI", 1.04, "1.04x", 1]],
          limit: "More than 12,000 companies in Europe and the US. Those with fewer than 50 people showed no clear gain. Those that also trained their team gained more.", by: "Bank for International Settlements, 2026", url: src.bis },
        { id: "advice", x: "1x", h: "Only an AI chat", p: "640 small business owners in Kenya took part, and half got an AI to ask for advice. On average, profit didn't clearly change.",
          limit: "Those already doing well may have gained 15%. Those struggling lost almost 10%.", by: "Harvard and Berkeley, 2026 version", url: src.kenya },
        { id: "europe", x: "1x", h: "The average in Europe", p: "Companies with AI and without it showed no clear difference in productivity. Technology companies did gain.",
          limit: "It is based on what companies answered in a survey.", by: "European Central Bank, 2026", url: src.ecb },
      ] },
      { h: "In Brazil, few use it.", items: [
        { id: "brazil", x: "17%", h: "of companies use AI", p: "Among small companies it is 15 in every 100. Among large ones, half.",
          bars: [["Small", 15, "15%", 1], ["Medium", 32, "32%", 1], ["Large", 50, "50%", 1]],
          limit: "Companies with 10 people or more. We found no Brazilian study comparing the results of companies with AI and without it.", by: "Cetic.br, ICT Enterprises 2025", url: src.brazil },
      ] },
    ],
    ctaTitle: "Where would it help you?", ctaText: "Show us how your team works today. The first meeting is free.", ctaMain: "Schedule a meeting",
    // The home's three comparisons. `h` and `p` are shorter than on the page; the bars are the same.
    // The home shows the first group above (with `short`), then `text`: what Adscendo does.
    home: { text: "We build AI for your company." },
  },
  pt: {
    slug: "estudos-de-ia",
    name: "Estudos de IA",
    title: "Empresas com IA e sem IA: o que dizem os estudos | Adscendo",
    description: "Produtividade, vendas e tamanho da equipe em empresas com IA e sem IA: doze estudos, com as fontes e os limites de cada um.",
    h1: ["Empresas com IA", "e sem IA."],
    lede: "O que mudou na produtividade, nas vendas e na equipe, segundo quem mediu.",
    note: "São estudos de terceiros, e não resultados de clientes da Adscendo. Lidos na fonte em 23 de dezembro de 2026.",
    source: "Fonte", limit: "Atenção",
    groups: [
      { h: "Quanto a IA multiplica.", items: [
        { id: "producao", x: "1,7x", h: "Trabalho entregue", short: "Quase 17 propostas no tempo de 10.", p: "No tempo de escrever 10 propostas ou relatórios, com IA saem quase 17.",
          bars: [["Sem IA", 1, ""], ["Com IA", 1.67, "1,7x", 1]],
          limit: "Experimento com 453 profissionais e tarefas curtas. Eles levaram 40% menos tempo, o que dá 1,7x no mesmo tempo. A qualidade também subiu 18%.", by: "MIT, 2023", url: src.writing },
        { id: "clientes", x: "1,5x", h: "Clientes atendidos", short: "Um contador atende 15 clientes em vez de 10.", p: "Na semana em que um contador atendeu 10 clientes, outro, com IA, atendeu 15.",
          bars: [["Sem IA", 1, ""], ["Com IA", 1.55, "1,5x", 1]],
          limit: "79 pequenas e médias empresas. Elas também fecharam o mês 7,5 dias antes. Os participantes não foram sorteados.", by: "Stanford e MIT, 2025", url: src.accounting },
        { id: "vendas", x: "1,6x", h: "Vendas em alta", short: "As vendas subiram em 19 de cada 100 empresas. Sem IA, 12.", p: "De cada 100 empresas com IA, 19 viram as vendas subir. Sem IA, só 12.",
          bars: [["Sem IA", 11.6, ""], ["Com IA", 18.9, "1,6x", 1]],
          limit: "É a parcela de empresas com vendas em alta, e não o quanto venderam. Não prova que a IA foi a causa: entre empresas parecidas, a diferença é menor.", by: "Censo dos EUA, 2026", url: src.census },
        { id: "faturamento", x: "1,9x", h: "Faturamento", short: "R$&nbsp;190 mil em vez de R$&nbsp;100 mil.", p: "Para cada R$&nbsp;100 mil que uma empresa faturou, a outra faturou R$&nbsp;190 mil. As duas tinham IA. Só uma viu onde usar.",
          bars: [["IA, sem saber onde usar", 1, ""], ["IA no lugar certo", 1.9, "1,9x", 1]],
          limit: "515 startups, divididas por sorteio. Todas receberam IA e treinamento; um grupo também viu como outras empresas reorganizaram o trabalho com ela. Os maiores ganhos ficaram com as melhores.", by: "INSEAD e Harvard, 2026", url: src.startups },
      ] },
      { h: "Novatos ganham mais.", items: [
        { id: "novatos", x: "1,3x", h: "Funcionários novos", p: "10 atendentes novos com IA resolvem o mesmo que 13 sem ela. Com dois meses de casa, trabalham como quem tem seis.",
          bars: [["Sem IA", 1, ""], ["Com IA", 1.3, "1,3x", 1]],
          limit: "5.172 atendentes de uma empresa. Na equipe toda, o ganho foi de 1,15x. Os mais experientes quase não ganharam.", by: "Quarterly Journal of Economics, 2025", url: src.support },
        { id: "qualidade", x: "1,4x", h: "Qualidade do trabalho", p: "Consultores com as mesmas tarefas. Quem usou IA tirou notas 40% maiores e terminou 25% mais rápido.",
          bars: [["Sem IA", 1, ""], ["Com IA", 1.4, "1,4x", 1]],
          limit: "758 consultores. Em uma tarefa em que a IA não era boa, quem usou acertou menos. Saber onde não usar também conta.", by: "Harvard, MIT e outros, 2023", url: src.consultants },
      ] },
      { h: "Menos contratações.", items: [
        { id: "equipe", x: "53", h: "pessoas em vez de 60", p: "Uma empresa de 50 pessoas caminhava para ter 60. Com IA, chegou a 53. São 7 contratações a menos, sem onda de demissões.",
          bars: [["No ritmo de antes", 60, "60"], ["Com IA", 53, "53", 1]],
          limit: "É o exemplo do próprio estudo, para empresas dinamarquesas com menos de 100 pessoas. Os autores não afirmam que a IA foi a causa e não viram mudança clara em receita ou lucro.", by: "Banco Central da Dinamarca, 2026", url: src.team },
        { id: "crescimento", x: "1,1x", h: "Equipe de quem usou muito", p: "O contrário também acontece. Empresas que mais gastaram com IA foram de 100 para 110 pessoas em dois anos.",
          bars: [["Antes", 1, ""], ["Com muita IA", 1.1, "1,1x", 1]],
          limit: "21.559 empresas dos EUA. As que usaram muito já cresciam mais rápido, e as que gastaram pouco não mudaram. Os dados são da Ramp, que vende cartões corporativos.", by: "Ramp e Revelio Labs, 2026", url: src.growth },
      ] },
      { h: "Quando o ganho é pequeno.", items: [
        { id: "produtividade", x: "1,04x", h: "A empresa média", p: "Só ter IA muda pouco. Cada R$&nbsp;100 mil que um funcionário gerava viraram R$&nbsp;104 mil. Nas grandes, R$&nbsp;108 mil.",
          bars: [["Sem IA", 1, ""], ["Com IA", 1.04, "1,04x", 1]],
          limit: "Mais de 12 mil empresas da Europa e dos EUA. As com menos de 50 pessoas não tiveram ganho claro. As que também treinaram a equipe ganharam mais.", by: "Banco de Compensações Internacionais (BIS), 2026", url: src.bis },
        { id: "conselhos", x: "1x", h: "Só um chat de IA", p: "640 donos de pequenos negócios no Quênia participaram, e metade recebeu uma IA para pedir conselhos. Na média, o lucro não mudou de forma clara.",
          limit: "Quem já ia bem pode ter ganhado 15%. Quem ia mal perdeu quase 10%.", by: "Harvard e Berkeley, versão de 2026", url: src.kenya },
        { id: "europa", x: "1x", h: "A média da Europa", p: "Empresas com IA e sem IA não mostraram diferença clara de produtividade. As de tecnologia ganharam.",
          limit: "O estudo se baseia nas respostas das empresas a uma pesquisa.", by: "Banco Central Europeu, 2026", url: src.ecb },
      ] },
      { h: "No Brasil, poucos usam.", items: [
        { id: "brasil", x: "17%", h: "das empresas usam IA", p: "Entre as pequenas, são 15 em cada 100. Entre as grandes, metade.",
          bars: [["Pequenas", 15, "15%", 1], ["Médias", 32, "32%", 1], ["Grandes", 50, "50%", 1]],
          limit: "Empresas com 10 pessoas ou mais. Não achamos estudo brasileiro que compare os resultados de empresas com IA e sem IA.", by: "Cetic.br, TIC Empresas 2025", url: src.brazil },
      ] },
    ],
    ctaTitle: "Onde ela ajudaria você?", ctaText: "Mostre como sua equipe trabalha hoje. A primeira reunião é gratuita.", ctaMain: "Agendar uma reunião",
    home: { text: "Implementamos IA na sua empresa." },
  },
};
