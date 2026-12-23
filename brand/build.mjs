// The Adscendo identity, version 2: `node brand/build.mjs` writes the logo files, the social and print pieces and the
// guide (brand/guia-da-marca.html and .pdf). One light per piece: the period of the wordmark, or the window in the
// symbol. Needs Google Chrome (CHROME=/path to use another one). Version 1 is kept in brand/v1.
import { readFileSync, writeFileSync, mkdirSync, rmSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { home, contact } from "../src/content.mjs";

const here = dirname(fileURLToPath(import.meta.url)), kit = join(here, "kit");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const tmp = mkdtempSync(join(tmpdir(), "brand-"));
for (const d of ["logo", "social", "papelaria"]) mkdirSync(join(kit, d), { recursive: true });

const C = { noite: "#12173A", janela: "#FFC24B", tinta: "#1D1D1F", branco: "#FFFFFF", nevoa: "#F5F5F7", grafite: "#424245", luar: "#B9BEDA" };
// The wordmark in outlines (Geist 500), taken from version 1; its last subpath is the period, a square.
const v1 = readFileSync(join(here, "v1/kit/logo/adscendo-lockup-positive.svg"), "utf8");
const word = [...v1.matchAll(/<path d="([^"]+)"/g)][1][1], cut = word.lastIndexOf("M"), letters = word.slice(0, cut), dot = word.slice(cut);
const CLOUD = "M15 27H37a6.5 6.5 0 0 0 0-13a9.2 9.2 0 0 0-17.6 1.2A6.6 6.6 0 0 0 10 25";
const stroke = (ink, w = 2.4) => `fill="none" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const lockup = (ink, light) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20.41 15.5 658.79 78.97" width="658.79" height="78.97"><title>Adscendo</title><g transform="scale(3.2917)"><path d="${CLOUD}" ${stroke(ink)}/></g><path d="${letters}" fill="${ink}"/><path d="${dot}" fill="${light}"/></svg>`;
const symbol = (ink, light) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 3 40 27" width="400" height="270"><title>Adscendo</title><path d="${CLOUD}" ${stroke(ink)}/><rect x="24" y="16.2" width="5.6" height="5.6" fill="${light}"/></svg>`;
export const icon = (bg, ink, light, r = 11) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="1024" height="1024"><title>Adscendo</title><rect width="48" height="48" rx="${r}" fill="${bg}"/><path d="M15 33H35a6 6 0 0 0 0-12a8.5 8.5 0 0 0-16.3 1.1A6.1 6.1 0 0 0 10.5 31.2" ${stroke(ink, 2.6)}/><rect x="22.4" y="22.6" width="6" height="6" fill="${light}"/></svg>`;

const css = `@font-face{font-family:Geist;src:url("file://${join(here, "../assets/fonts/geist-latin.woff2")}");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Geist,Arial,sans-serif;color:${C.tinta};-webkit-font-smoothing:antialiased;letter-spacing:-.012em}svg{display:block}`;
const chrome = (...a) => execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--no-first-run", "--allow-file-access-from-files", `--user-data-dir=${tmp}/c`, ...a], { stdio: "ignore" });
const shot = (html, out, w, h, scale = 1) => {
  const f = join(tmp, "p.html"); writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${css}body{width:${w}px;height:${h}px;overflow:hidden;position:relative}</style>${html}`);
  chrome(`--screenshot=${join(kit, out)}`, `--window-size=${w},${h}`, `--force-device-scale-factor=${scale}`, "--default-background-color=00000000", "--virtual-time-budget=1500", `file://${f}`);
};
const svg = (name, s) => { writeFileSync(join(kit, "logo", `${name}.svg`), s + "\n"); return s; };

// Logo
const L = {
  "adscendo-logo-dia": lockup(C.tinta, C.tinta), "adscendo-logo-noite": lockup(C.nevoa, C.janela), "adscendo-logo-branco": lockup("#fff", "#fff"),
  "adscendo-simbolo-dia": symbol(C.tinta, C.tinta), "adscendo-simbolo-noite": symbol(C.nevoa, C.janela),
};
for (const [n, s] of Object.entries(L)) { svg(n, s); const logo = n.includes("logo"); shot(s.replace(/width="[\d.]+" height="[\d.]+"/, 'width="100%"'), `logo/${n}.png`, logo ? 1000 : 800, logo ? 120 : 540, 2); }
svg("adscendo-icone", icon(C.noite, C.nevoa, C.janela)); shot(icon(C.noite, C.nevoa, C.janela), "logo/adscendo-icone.png", 1024, 1024);

// City photographs: the film of the home, by day and at night.
const city = t => `file://${join(here, `../assets/city/${t}.webp`)}`;
const photo = (t, pos = "50% 100%") => `<img src="${city(t)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos}">`;
const veil = `<div style="position:absolute;inset:0;background:linear-gradient(${C.noite} 20%,#12173a00 75%)"></div>`;
const at = (x, y, w, s) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px">${s}</div>`;
const sized = (s, w) => s.replace(/width="[\d.]+" height="[\d.]+"/, `width="${w}"`);
const night = L["adscendo-logo-noite"], day = L["adscendo-logo-dia"];

// Social
shot(icon(C.noite, C.nevoa, C.janela, 0), "social/avatar-1080.png", 1080, 1080);
// The words sit on sky: the photo is placed so the skyline (62% down the picture) starts below them.
const cover = (w, h, x, y, lw, fs, line) => `<div style="position:absolute;inset:0;background:${C.noite}"></div><img src="${city("night")}" style="position:absolute;left:0;width:${w}px;height:${w * 9 / 16}px;top:${line - w * 9 / 16 * .62}px"><div style="position:absolute;inset:0;background:linear-gradient(${C.noite},#12173a00 ${Math.round(line / h * 100)}%)"></div>${at(x, y, w - x, `${sized(night, lw)}<p style="margin-top:${fs * .62}px;font-size:${fs}px;font-weight:600;line-height:1.04;letter-spacing:-.04em;color:${C.nevoa}">Agentes de IA sob medida.</p>`)}`;
shot(cover(1584, 396, 600, 70, 190, 54, 306), "social/linkedin-perfil-1584x396.png", 1584, 396);
shot(cover(2100, 350, 840, 58, 220, 62, 290), "social/linkedin-empresa-4200x700.png", 2100, 350, 2);
home.pt.areas.forEach((a, n) => {
  const dark = n % 2 === 0, ink = dark ? C.nevoa : C.tinta;
  shot(`<div style="position:absolute;inset:0;background:${dark ? C.noite : C.nevoa}"></div>${at(80, 84, 920, sized(dark ? lockup(C.nevoa, C.nevoa) : day, 300))}${at(80, 300, 920, `<p style="font-size:${[124, 108, 108, 86][n]}px;font-weight:600;line-height:1.02;letter-spacing:-.045em;color:${ink};text-wrap:balance">${a.h}</p><p style="margin-top:44px;font-size:44px;line-height:1.36;letter-spacing:-.02em;color:${dark ? C.luar : C.grafite}">${a.p}</p>`)}${at(80, 1200, 920, `<p style="font-size:34px;font-weight:500;letter-spacing:-.02em;color:${ink}">${a.role}</p>`)}<div style="position:absolute;right:80px;top:1192px;width:64px;height:64px;background:${dark ? C.janela : C.tinta}"></div>`, `social/post-${n + 1}-${a.id}.png`, 1080, 1350);
});

// Print and email
const card = side => side === "frente" ? `<div style="position:absolute;inset:0;background:${C.noite}"></div>${at(205, 252, 640, sized(night, 640))}`
  : `<div style="position:absolute;inset:0;background:#fff"></div>${at(76, 70, 800, `<p style="font-size:52px;font-weight:600;letter-spacing:-.04em">Jean Menezes</p><p style="margin-top:6px;font-size:30px;color:${C.grafite}">Fundador</p>`)}${at(76, 420, 800, `<p style="font-size:30px;line-height:1.5">${contact.email}<br>adscendo.pro</p>`)}<div style="position:absolute;right:76px;bottom:80px;width:44px;height:44px;background:${C.tinta}"></div>`;
for (const s of ["frente", "verso"]) shot(card(s), `papelaria/cartao-${s}-90x50mm.png`, 1050, 583, 2);
shot(`<div style="position:absolute;inset:0;background:${C.noite}"></div><div style="position:absolute;left:0;right:0;bottom:0;height:760px">${photo("night", "72% 100%")}<div style="position:absolute;inset:0;background:linear-gradient(${C.noite},#12173a00 50%)"></div></div>${at(90, 96, 700, sized(night, 280))}${at(90, 330, 1000, `<p style="font-size:104px;font-weight:600;line-height:1;letter-spacing:-.045em;color:${C.nevoa}">Proposta<br>comercial.</p><p style="margin-top:32px;font-size:34px;line-height:1.4;color:${C.luar}">[Cliente]<br>[Data]</p>`)}`, "papelaria/capa-proposta-a4.png", 1240, 1754);
writeFileSync(join(kit, "papelaria/assinatura-email.html"), `<!doctype html><meta charset="utf-8"><title>Assinatura de email</title>
<table cellpadding="0" cellspacing="0" style="font:15px/1.5 Arial,sans-serif;color:${C.tinta}"><tr><td style="padding-right:16px"><img src="https://adscendo.pro/apple-touch-icon.png" width="48" height="48" alt="Adscendo" style="display:block;border-radius:11px"></td><td><b>Jean Menezes</b><br>Fundador, Adscendo<br><a href="mailto:${contact.email}" style="color:${C.tinta}">${contact.email}</a> · <a href="https://adscendo.pro" style="color:${C.tinta}">adscendo.pro</a></td></tr></table>
`);

// The guide: 16:9 pages, the same file for screen and PDF.
const file = p => `kit/${p}`;
const page = (cls, s) => `<section class="${cls}">${s}</section>`;
const swatch = (n, hex, use, dark) => `<div class="sw" style="background:${hex};color:${dark ? C.nevoa : C.tinta}"><b>${n}</b><span>${hex}<br>${use}</span></div>`;
const guide = [
  page("n cover", `<img class="bg" src="../assets/city/night.webp" alt=""><i class="veil"></i><div class="in">${sized(night, 300)}<h1>Guia da marca.</h1><p class="lede">Versão 2, dezembro de 2026</p></div>`),
  page("", `<div class="two"><h2>Uma luz acesa.</h2><div class="txt"><p>Adscendo vem do latim: “eu subo”. Em português, soa como “acender”.</p><p>Uma janela acesa à noite quer dizer que alguém ainda trabalha ali. É o que um agente faz: cuida do processo enquanto a equipe cuida do resto.</p><p>Por isso a marca tem uma luz só, sempre quadrada, como uma janela. De dia ela é escura. À noite, acende.</p></div></div><div class="pair"><div class="st d">${sized(day, 420)}</div><div class="st k">${sized(night, 420)}</div></div>`),
  page("g", `<h2>Logo e símbolo.</h2><div class="pair tall"><div class="st w">${sized(day, 440)}<p>Logo. O ponto final é a janela. É a versão preferida.</p></div><div class="st k">${sized(L["adscendo-simbolo-noite"], 210)}<p>Símbolo. Sem o nome, a janela fica dentro da nuvem.</p></div><div class="st w"><div class="ic">${sized(icon(C.noite, C.nevoa, C.janela), 150)}${sized(icon(C.noite, C.nevoa, C.janela), 64)}${sized(icon(C.noite, C.nevoa, C.janela), 32)}</div><p>Ícone, para foto de perfil, favicon e aplicativo.</p></div></div>`),
  page("", `<h2>Como usar o logo.</h2><div class="rules"><div><div class="st g2"><div class="clear">${sized(day, 330)}</div></div><h3>Respiro</h3><p>Deixe em volta um espaço igual à altura da nuvem.</p></div><div><div class="st g2">${sized(day, 110)}</div><h3>Tamanho mínimo</h3><p>110 px na tela ou 25 mm no papel. Abaixo disso, use o ícone.</p></div><div><div class="st" style="background:url(../assets/city/day.webp) 50% 100%/cover">${sized(L["adscendo-logo-branco"], 330)}</div><h3>Sobre foto</h3><p>Só em área lisa e com contraste. Este exemplo está errado: o nome some no prédio.</p></div></div><p class="foot">Não mude a cor da janela, não acenda duas luzes, não tire o ponto e não distorça o logo.</p>`),
  page("sws", `<h2>Cores.</h2><div class="sw-grid">${swatch("Noite", C.noite, "Fundo de capas, redes e apresentações", 1)}${swatch("Janela", C.janela, "A luz. Uma por peça, só sobre Noite")}${swatch("Tinta", C.tinta, "Texto e botões", 1)}${swatch("Névoa", C.nevoa, "Faixas e quadros")}${swatch("Branco", C.branco, "Fundo das páginas")}</div><p class="foot">Janela nunca é cor de texto nem fundo claro: sobre branco, ela não tem contraste. Se tudo acende, nada chama atenção.</p>`),
  page("", `<div class="two"><h2>Geist, em poucos tamanhos.</h2><div class="txt"><p>Uma família só. O peso e o tamanho dão a ênfase.</p><p>Onde não houver Geist, como no Word e no email, use Arial.</p></div></div><div class="type"><p class="t1">Agentes de IA sob medida.</p><p class="cap">Título: Semibold 600, entrelinha 1,04, espaço entre letras −4%. No máximo duas linhas.</p><p class="t2">Implantamos agentes que executam processos inteiros nos sistemas da sua empresa.</p><p class="cap">Apoio: Regular 400, entrelinha 1,38, espaço entre letras −2%.</p></div>`),
  page("photos", `<div><img src="../assets/city/day.webp" alt="São Paulo de dia"></div><div><img src="../assets/city/night.webp" alt="São Paulo à noite"></div><div class="over"><h2>Cidades de verdade.</h2><p>Fotos e filmes reais de cidades onde as empresas trabalham, vistas do alto, de dia ou à noite. Sem ilustração, robô, cérebro ou código brilhando.</p></div>`),
  page("g", `<h2>Como a Adscendo fala.</h2><table><tr><th>Diga</th><th>Evite</th></tr><tr><td>O agente lê o pedido no WhatsApp e lança no ERP.</td><td>Solução disruptiva de IA para transformar seu negócio.</td></tr><tr><td>Implantamos, medimos e ajustamos.</td><td>Eu faço, a gente ajuda.</td></tr><tr><td>90 horas livres por mês, com a conta à mostra.</td><td>Resultados garantidos. Até 10 vezes mais.</td></tr><tr><td>Sua equipe aprova os descontos.</td><td>Substitua seus funcionários.</td></tr></table><p class="foot">Uma empresa que fala com donos e gestores: frases curtas, o processo pelo nome e nenhum número sem explicação.</p>`),
  page("", `<h2>Aplicações.</h2><div class="apps"><img src="${file("social/post-1-pedidos.png")}" alt=""><img src="${file("social/post-2-compras.png")}" alt=""><img src="${file("papelaria/capa-proposta-a4.png")}" alt=""><div><img src="${file("papelaria/cartao-frente-90x50mm.png")}" alt=""><img src="${file("papelaria/cartao-verso-90x50mm.png")}" alt="" class="bd"></div></div>`),
  page("n", `<div class="two"><h2>Arquivos.</h2><div class="txt"><p><b>kit/logo</b><br>Logo e símbolo em SVG e PNG, de dia e de noite, e o ícone.</p><p><b>kit/social</b><br>Foto de perfil, capas do LinkedIn e quatro posts, um por agente.</p><p><b>kit/papelaria</b><br>Cartão, capa de proposta e assinatura de email.</p></div></div><div class="end">${sized(night, 620)}</div>`),
];
writeFileSync(join(here, "guia-da-marca.html"), `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=1600"><title>Adscendo: guia da marca</title><style>
@page{size:1600px 900px;margin:0}@font-face{font-family:Geist;src:url("../assets/fonts/geist-latin.woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:400 24px/1.45 Geist,Arial,sans-serif;letter-spacing:-.015em;color:${C.tinta};background:#fff;-webkit-font-smoothing:antialiased}svg,img{display:block}
section{position:relative;width:1600px;height:900px;margin:0 auto;padding:88px 96px;overflow:hidden;break-after:page;background:#fff}section.g{background:${C.nevoa}}section.n{background:${C.noite};color:${C.nevoa}}
h1{font-size:132px;font-weight:600;line-height:1;letter-spacing:-.045em}h2{font-size:72px;font-weight:600;line-height:1.04;letter-spacing:-.04em;text-wrap:balance}h3{margin-top:24px;font-size:28px;font-weight:600;letter-spacing:-.025em}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}.veil{position:absolute;inset:0;background:linear-gradient(${C.noite} 25%,#12173a00 80%)}.in{position:relative}.in h1{margin-top:96px}.lede{margin-top:28px;font-size:30px;color:${C.luar}}
.two{display:grid;grid-template-columns:1fr 1fr;gap:64px}.txt{display:grid;gap:18px;align-content:start}.pair{position:absolute;left:96px;right:96px;bottom:88px;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:24px;height:340px}.pair.tall{height:520px}
.st{position:relative;display:grid;place-items:center;border-radius:20px;background:${C.nevoa};min-height:300px}.st.w{background:#fff}.st.k{background:${C.noite};color:${C.luar}}.st p{position:absolute;left:28px;right:28px;bottom:24px;font-size:20px;line-height:1.35}.pair.tall .st>svg,.pair.tall .ic{margin-bottom:50px}.pair.tall .st>svg{max-width:80%}.ic{display:flex;align-items:end;gap:24px}
.rules{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px}.rules p{margin-top:6px;font-size:22px;line-height:1.4}.clear{padding:40px;outline:2px dashed #b8b8c0}.foot{position:absolute;left:96px;right:96px;bottom:64px;font-size:22px;line-height:1.4;color:${C.grafite}}
.sws{background:#e9e9ee}.sw-grid{display:grid;grid-template-columns:2.2fr .8fr 1.2fr 1fr 1fr;height:480px;margin-top:56px;border-radius:20px;overflow:hidden}.sw{display:flex;flex-direction:column;justify-content:space-between;padding:28px 24px;font-size:20px;line-height:1.4}.sw b{font-size:30px;font-weight:600;letter-spacing:-.03em}
.type{position:absolute;left:96px;right:96px;bottom:80px}.t1{font-size:120px;font-weight:600;line-height:1.04;letter-spacing:-.045em}.t2{margin-top:44px;max-width:24em;font-size:36px;line-height:1.38;letter-spacing:-.02em}.cap{margin-top:14px;font-size:20px;color:${C.grafite}}
.photos{display:grid;grid-template-columns:1fr 1fr;padding:0;background:${C.noite}}.photos>div:not(.over){height:560px;overflow:hidden}.photos img{width:100%;height:100%;object-fit:cover;object-position:72% 100%}.over{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:64px;padding:64px 96px;color:${C.nevoa}}.over p{color:${C.luar}}
table{width:100%;margin-top:48px;border-collapse:collapse;font-size:26px;letter-spacing:-.02em}th{padding-bottom:16px;text-align:left;font-size:22px;font-weight:600}td{width:50%;padding:22px 28px 22px 0;vertical-align:top}td+td{color:#6e6e73}tr+tr td{border-top:1px solid #d2d2d7}
.apps{display:grid;grid-template-columns:384px 384px 339px 1fr;gap:28px;margin-top:56px;align-items:start}.apps img{width:100%;height:480px;object-fit:cover;border-radius:10px}.apps div{display:grid;gap:28px}.apps div img{height:auto;width:100%}.apps .bd{box-shadow:0 0 0 1px #d2d2d7}.end{position:absolute;left:96px;bottom:110px}.n .txt{color:${C.luar}}.n .txt b{color:${C.nevoa}}
</style></head><body>
${guide.join("\n")}
</body></html>
`);
chrome(`--print-to-pdf=${join(here, "guia-da-marca.pdf")}`, "--no-pdf-header-footer", "--virtual-time-budget=3000", `file://${join(here, "guia-da-marca.html")}`);
rmSync(tmp, { recursive: true, force: true });
console.log("brand kit and guide written");
