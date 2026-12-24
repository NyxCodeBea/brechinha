import './moldura.js';
import { AULAS, CONCEITOS, ULTIMA, ANO } from './aulas.js';
import { E, salvar, dia, feitas, proxima, vencidas, plantar, lembrou, esqueceu, naVida, ESPERA } from './estado.js';
import * as nuvem from './nuvem.js';
import * as ia from './ia.js';
import * as cofre from './cofre.js';
import { A, CARTAO, DEFS, guaxi, casa, cartao, sol, paisagem, fundo, pinho, cabana } from './arte.js';
const VERSAO = '1.1.0';
const $ = s => document.querySelector(s), app = $('#app'), folha = $('#folha');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rico = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const misturar = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const X = '<svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg>`);
let aba = 'hoje', S = null, T = null, acoes = {}, acoesF = {};
// Títulos ficam sempre em uma linha: se não couber, a letra diminui.
function caber(raiz) { for (const e of raiz.querySelectorAll('h1,h2')) { e.style.fontSize = ''; let f = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > e.clientWidth && f > 13) e.style.fontSize = (f -= 1) + 'px'; } }
function pintar(html, a = {}, novo = true) {
  const y = app.querySelector('.rola')?.scrollTop || 0, foco = document.activeElement?.dataset?.a;
  acoes = a; app.innerHTML = html; caber(app);
  if (novo) { const h = app.querySelector('h1'); h?.setAttribute('tabindex', '-1'); h?.focus({ preventScroll: true }); }
  else { const r = app.querySelector('.rola'); if (r) r.scrollTop = y; if (foco) app.querySelector(`[data-a="${CSS.escape(foco)}"]`)?.focus({ preventScroll: true }); }
}
const clicar = mapa => ev => { const b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; const [n, v] = b.dataset.a.split(':'); mapa()[n]?.(v, b); };
app.addEventListener('click', clicar(() => acoes));
app.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[data-a]')) { e.preventDefault(); const [n, v] = e.target.dataset.a.split(':'); acoes[n]?.(v, e.target); } });
folha.addEventListener('click', ev => ev.target === folha ? fechar() : clicar(() => acoesF)(ev));
function abrir(html, a = {}, rotulo = 'Fechar') { acoesF = { fechar, ...a }; folha.innerHTML = `<div class="fl" role="dialog" aria-modal="true">${html}<button class="btn claro" data-a="fechar">${rotulo}</button></div>`; app.inert = true; caber(folha); const h = folha.querySelector('h2'); h?.setAttribute('tabindex', '-1'); h?.focus(); }
function fechar() { folha.innerHTML = ''; app.inert = false; }
addEventListener('keydown', e => { if (e.key === 'Escape' && folha.innerHTML) fechar(); });

// ---------- menu ----------
const MENU = [['hoje', 'Serra', 'M2 20L9 7l4 7 2-3 7 9z'], ['ano', 'Meu ano', 'M5 4h2V2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 6v9h14v-9z'], ['caderno', 'Caderno', 'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm3 5v2h7V7zm0 4v2h7v-2z']];
const nav = () => `<nav class="nav" aria-label="Menu">${MENU.map(([k, n, d]) => `<button data-a="ir:${k}" ${aba === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${d}"/></svg>${n}</button>`).join('')}</nav>`;
const tela = (corpo, a = {}, novo) => pintar(`<div class="tela"><main class="rola">${corpo}</main>${nav()}</div>`, { ir, ...a }, novo);
const TELAS = { hoje, ano, caderno, ajustes };
function ir(k) { S = T = null; aba = k; TELAS[k](); }

// ---------- entrada ----------
// Sem entrar na conta, nada aparece: nem nome, nem progresso.
function entrada(msg = '') {
  S = T = null; aba = ''; fechar();
  pintar(`<div class="tela"><form class="rola" id="fl" style="justify-content:safe center"><div class="retrato">${paisagem('tarde', 7, 340, 250)}<div>${guaxi()}</div></div><h1 style="text-align:center">Brechinha</h1>
  <div class="card pilha"><label class="campo">E-mail<input id="mail" type="email" autocomplete="username" autocapitalize="off" required></label><label class="campo">Senha<input id="senha" type="password" autocomplete="current-password" required></label><p id="el" class="erro" role="alert">${esc(msg)}</p></div>
  <button class="btn">Entrar</button><button type="button" class="btn claro men" data-a="esqueci">Esqueci a senha</button></form></div>`, {
    esqueci: async (_, b) => { const m = $('#mail').value.trim(), l = $('#el'); if (!m) { l.textContent = 'Escreva o seu e-mail primeiro.'; return; } b.disabled = true; try { await nuvem.esqueci(m); l.textContent = 'Se esse e-mail tiver conta, vai chegar um link. A senha nova é criada no Traço e vale em todos os seus apps.'; } catch { l.textContent = 'Sem internet agora. Tente de novo.'; } b.disabled = false; } }, false);
  $('#fl').onsubmit = async ev => {
    ev.preventDefault(); const b = $('#fl .btn'), l = $('#el'); b.disabled = true; b.textContent = 'Entrando...'; l.textContent = '';
    try { await nuvem.entrar($('#mail').value, $('#senha').value); abrirApp(); } catch (x) { if (l.isConnected) { l.textContent = x.message; b.disabled = false; b.textContent = 'Entrar'; } }
  };
}
function abrirApp() { if (!nuvem.conta()) return entrada(); E().nome ? ir('hoje') : comeco(); }

// ---------- começo ----------
function comeco() {
  pintar(`<div class="tela"><form class="rola" id="fn" style="justify-content:safe center"><div class="retrato">${paisagem('tarde', 7, 340, 250)}<div>${guaxi()}</div></div><h1 style="text-align:center">Oi! Eu sou a Brechinha</h1><p style="text-align:center">Vamos ser detetives do bem? Eu ensino cibersegurança desde o comecinho, uma cabaninha por dia.</p>
  <label class="campo">Como posso te chamar?<input id="nome" maxlength="24" autocomplete="given-name" required></label><button class="btn">Começar</button></form></div>`, {}, false);
  $('#fn').onsubmit = e => { e.preventDefault(); const n = $('#nome').value.trim(); if (!n) return; Object.assign(E(), { nome: n, tsNome: Date.now() }); salvar(); ir('hoje'); };
}

// ---------- serra (início) ----------
const KS = ['manha', 'dia', 'tarde'];
function hoje(novo) {
  const n = proxima(), tem = n <= ULTIMA, v = vencidas().length, fez = Object.values(E().feitas).some(f => f.em === dia()), meio = E().passo?.fase === n && tem, q = Math.min(v, 6);
  const ti = v ? 'Você ainda lembra?' : !tem ? 'Serra inteira acesa!' : fez && !meio ? 'Por hoje, é só isso!' : AULAS[n].nome;
  const fala = v ? `Tenho ${q === 1 ? 'uma perguntinha' : q + ' perguntinhas'} do que você já viu. É lembrar que faz ficar na cabeça.` : !tem ? 'Você fez todas as cabaninhas que existem até agora. As próximas estão chegando.' : fez && !meio ? 'Descansa, que a cabeça guarda melhor. Amanhã eu pergunto de novo.' : `${AULAS[n].curto}. Uns 5 minutinhos.`;
  const aula = (cls, txt) => `<button class="btn ${cls}" data-a="jogar:${n}">${txt}</button>`;
  tela(`<div class="cena"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${fundo('tarde', 7, 400, 400)}${pinho(26, 356, 1.4, '#2c4356')}${pinho(196, 352, 1.1, '#2c4356')}<g transform="translate(24 202)scale(.62)">${cabana(v || (tem && (!fez || meio)) ? ['j1'] : [], 0)}</g><path d="M0 362q100-10 200-4t200-6v48H0z" fill="#1f3b4d"/>${pinho(6, 384, 1.3, '#152a38')}</svg>
  <div class="topo"><h1>Oi, ${esc(E().nome)}!</h1><button class="x" data-a="ir:ajustes" aria-label="Ajustes"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h7M19 8h1M4 16h1M13 16h7"/><circle cx="15" cy="8" r="3"/><circle cx="9" cy="16" r="3"/></svg></button></div><div class="bicho">${guaxi()}</div></div>
  <div class="serra"><section class="card pilha"><h2>${ti}</h2><p>${esc(fala)}</p>${v ? '<button class="btn" data-a="revisar">Vamos lembrar</button>' : ''}${tem ? v ? aula('claro men', 'Ir para a aula') : fez && !meio ? aula('claro men', 'Quero mais uma') : aula('', meio ? 'Continuar' : 'Começar') : ''}</section>
  <div class="linha"><h2>Janeiro na serra</h2><span class="selo">${Math.min(feitas(), ULTIMA)} de ${ULTIMA}</span></div><div class="rua">${Object.entries(AULAS).map(([k, a], i) => { const f = E().feitas[k], ja = +k === n; return `<button class="no ${f ? 'ok' : ja ? 'ja' : 'presa'}" data-a="espiar:${k}">${sol(KS[i % 3], i * 3 + 1)}<span><b>${a.nome}</b><br><span class="s">${f ? 'Feita' : ja ? a.curto : 'Ainda dormindo'}</span></span></button>`; }).join('')}</div>
  <p class="s">A serra dorme até você voltar. Nada novo chega e nada acumula.</p></div>`, { jogar: k => iniciar(+k), revisar, espiar }, novo !== false);
}
function espiar(k) {
  k = +k; const a = AULAS[k], f = E().feitas[k], ja = k === proxima();
  abrir(`<h2>${a.nome}</h2>${f ? a.conc.map(c => `<div class="card">${esc(CONCEITOS[c].ideia)}</div>`).join('') : `<p>${ja ? 'Uns 5 minutinhos, sem pressa.' : `Ela acorda quando você terminar a cabaninha ${k - 1}.`}</p>`}${f || ja ? `<button class="btn" data-a="vai">${f ? 'Jogar de novo' : 'Começar'}</button>` : ''}`, { vai: () => { fechar(); iniciar(k); } });
}

// ---------- meu ano ----------
function ano() {
  tela(`<h1>Meu ano</h1><p>Um pouquinho por dia, sem correr. Em junho, você já abre brechas simples de treino.</p><div class="meses">${ANO.map((m, i) => `<div class="mes">${cartao(KS[i % 3], i * 2 + 3)}<div><h3>${m[0]}</h3>${m[1]}</div></div>`).join('')}</div><p class="s">Janeiro já está pronto. Os outros meses chegam aos poucos.</p>`);
}

// ---------- caderno ----------
const FORCA = n => n >= 5 ? 'Guardada de vez' : n >= 3 ? 'Bem firme' : n >= 1 ? 'Ficando firme' : 'Novinha';
function volta(r) { if (r.n >= ESPERA.length) return ''; const d = Math.round((new Date(r.em + 'T12:00') - new Date(dia() + 'T12:00')) / 864e5); return d <= 0 ? ' · volta hoje' : d === 1 ? ' · volta amanhã' : ` · volta em ${d} dias`; }
function caderno() {
  const fs = Object.keys(AULAS).filter(k => AULAS[k].conc.some(c => E().rev[c]));
  tela(`<h1>Caderno de pistas</h1><p>O que você descobre fica aqui. De tempos em tempos, eu pergunto de novo.</p>${fs.length ? fs.map(k => `<section class="pista"><svg viewBox="0 0 340 62" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fundo(KS[(k - 1) % 3], k * 4, 340, 92)}</svg><div class="pilha"><h2>${AULAS[k].nome}</h2>${AULAS[k].conc.filter(c => E().rev[c]).map(c => `<p>${esc(CONCEITOS[c].ideia)}<br><span class="s">${FORCA(E().rev[c].n)}${volta(E().rev[c])}</span></p>`).join('')}${E().explica[k] ? `<p class="meu"><b>Do seu jeito</b><br>${esc(E().explica[k].txt)}</p>` : ''}</div></section>`).join('') : `<div style="width:56%;margin:8px auto">${guaxi()}</div><p style="text-align:center">Faça a primeira aula para ganhar suas primeiras pistas.</p>`}
  <section class="regra"><h2>A regra de ouro</h2><p>Só testar o que é meu ou o que me deram permissão para testar.</p></section>`);
}

// ---------- aula ----------
function iniciar(k) {
  const p = E().passo;
  if (p && p.fase === k && p.pos < p.fila.length && p.fila.every(i => typeof i === 'number' ? AULAS[k].passos[i] : CONCEITOS[i])) S = { ...p, erros: { ...p.erros } };
  else { const a = AULAS[k]; S = { fase: k, fila: [...vencidas().filter(c => CONCEITOS[c]?.fase !== k).slice(0, 2), ...a.passos.keys()], pos: 0, erros: {}, denovo: !!E().feitas[k] }; }
  passo();
}
function revisar() { const f = vencidas().filter(c => CONCEITOS[c]).slice(0, 6); if (f.length) { S = { fase: 0, fila: f, pos: 0, erros: {}, certas: 0 }; passo(); } }
function guardar() { if (!S?.fase || !nuvem.conta()) return; E().passo = { fase: S.fase, fila: S.fila, pos: S.pos, erros: S.erros, denovo: S.denovo }; E().tsPasso = Date.now(); salvar(); }
let p;
function passo() {
  if (S.pos >= S.fila.length) return terminar();
  const id = S.fila[S.pos];
  if (typeof id === 'string') { // pergunta que voltou: a cada vez, uma diferente
    const c = CONCEITOS[id], q = c.p[(E().rev[id]?.v || 0) % c.p.length];
    p = { t: 'escolha', c: id, rev: true, ti: 'Você lembra?', perg: q[0], ops: q[1], sim: 'Lembrou! Essa pista ficou mais forte.', nao: 'Quase! Olhe com calma e tente outra.' };
  } else p = AULAS[S.fase].passos[id];
  T = { ok: p.t === 'conta', fala: p.fala || p.perg || '', erros: 0 };
  if (p.ops && p.t === 'escolha') T.ordem = misturar(p.ops.length);
  if (p.t === 'ordem') { do T.ordem = misturar(p.itens.length); while (T.ordem.every((v, i) => v === i)); T.fez = []; }
  if (p.t === 'toca') T.viu = [];
  if (p.t === 'fecha') T.abre = [...p.abre];
  if (p.t === 'cartoes') T.nao = [];
  if (p.rev) T.pensa = true; // primeiro lembrar de cabeça, só depois ver as opções
  if (p.t === 'separar') T.i = 0;
  if (p.t === 'montar') T.sel = p.partes.map(() => -1);
  if (p.t === 'ia') T.txt = p.sug;
  if (p.t === 'explica') T.txt = '';
  desenhar(true);
}
function errou() { T.erros++; if (!p.c) return; if (!S.erros[p.c]) { S.erros[p.c] = 1; if (p.rev) { esqueceu(p.c); salvar(); } else guardar(); } }
const bolha = (cls = '') => `<div class="falas"><div class="masc">${guaxi()}</div><p class="bolha ${cls || (T.ok ? 'boa' : '')}" role="status">${rico(T.fala)}</p></div>`;
const bot = (a, txt, cls, extra = '') => `<button class="${cls}" data-a="${a}" ${extra}>${txt}</button>`;
const CORPO = {
  conta: () => `<div class="quadro">${A[p.arte]()}</div>${p.txt.map(x => `<p class="bolha">${rico(x)}</p>`).join('')}`,
  toca: () => `${bolha()}<div class="quadro">${casa(['ta'], 1, p.cor)}</div>`,
  acha: () => `${bolha()}<div class="quadro">${casa([p.alvo], 1, p.cor)}</div>`,
  fecha: () => `${bolha()}<div class="quadro">${casa(T.abre, 1, p.cor)}</div>`,
  cartoes: () => `${bolha()}${p.agenda ? `<div class="card agenda">${p.agenda.map(x => `<p><span>${x[0]}</span><b>${x[1]}</b></p>`).join('')}</div>` : ''}<div class="${p.itens[0][0] === 'barra' ? 'ops' : p.itens.length === 3 ? 'grade tres' : 'grade'}">${p.itens.map((x, i) => { const c = T.ok && i === p.certo ? 'ok' : T.nao.includes(i) ? 'nao' : ''; return x[0] === 'barra' ? bot('cartao:' + i, `<span>${esc(x[1])}</span>`, `op end ${c}`, T.ok ? 'disabled' : '') : bot('cartao:' + i, `${CARTAO[x[0]]({ n: x[2], ab: x[3], c: x[4] })}<span>${esc(x[1])}</span>`, `carta ${c}`, `aria-label="${esc(x[1])}${x[0] === 'porta' ? `, porta ${x[2]}, ${x[3] ? 'aberta' : 'fechada'}` : ''}" ${T.ok ? 'disabled' : ''}`); }).join('')}</div>`,
  escolha: () => T.pensa ? `${bolha()}<p class="s">Tente responder de cabeça, sem ajuda. Pode ser em voz alta!</p>${bot('mostra', 'Já pensei', 'btn claro')}` : `${p.rev || p.perg ? `<p class="bolha">${esc(p.perg)}</p>` : ''}<div class="ops">${T.ordem.map(i => bot('marca:' + i, esc(p.ops[i]), `op ${T.ok && i === 0 ? 'ok' : T.ruins?.includes(i) ? 'nao' : ''}`, T.ok ? 'disabled' : '')).join('')}</div>${T.fala && T.fala !== p.perg ? bolha() : ''}`,
  separar: () => `${bolha()}${T.i < p.itens.length ? `<div class="card" style="text-align:center;font-size:20px;padding:26px 16px">${esc(p.itens[T.i][0])}</div><div class="cestos">${p.cestos.map((c, i) => bot('cesto:' + i, c, 'btn claro')).join('')}</div><p class="s" style="text-align:center">${T.i + 1} de ${p.itens.length}</p>` : `<div class="cestos">${p.cestos.map((c, i) => `<section class="card pilha" style="align-content:start"><b>${c}</b>${p.itens.filter(x => x[1] === i).map(x => `<span class="s">${esc(x[0])}</span>`).join('')}</section>`).join('')}</div>`}`,
  ordem: () => `${bolha()}<div class="card nos" style="min-height:76px;align-items:center">${T.fez.map(i => `<span class="ficha ok">${esc(p.itens[i])}</span>`).join('') || '<span class="s">Vai aparecendo aqui</span>'}</div><div class="nos">${T.ordem.filter(i => !T.fez.includes(i)).map(i => bot('poe:' + i, esc(p.itens[i]), 'ficha')).join('')}</div>`,
  ia: () => `${bolha()}<label class="campo">Sua pergunta<textarea id="txt" maxlength="600" rows="4">${esc(T.txt)}</textarea></label>${bot('manda', T.indo ? 'Pensando...' : T.resp ? 'Mandar de novo' : 'Mandar', 'btn claro men', T.indo ? 'disabled' : '')}${T.resp ? `<section class="card" role="status"><p class="s">${T.pronta ? 'Resposta de exemplo (sem a chave do Gemini)' : 'A Brechinha respondeu (com o Gemini)'}</p><p class="resp">${esc(T.resp)}</p></section>` : ''}${T.erro ? `<p class="erro" role="alert">${esc(T.erro)}</p>` : ''}`,
  explica: () => `${T.nota ? '' : bolha()}<label class="campo">Com as suas palavras<textarea id="txt" maxlength="600" rows="4" placeholder="Toque no microfone do teclado para falar">${esc(T.txt)}</textarea></label>${T.nota ? bolha() : ''}${T.guia ? `<section class="card"><p class="s">Um jeito de contar</p><p>${esc(p.guia)}</p></section>` : ''}${bot('le', T.indo ? 'Lendo...' : T.nota ? 'Contar de novo' : 'Pronto, contei!', 'btn claro men', T.indo ? 'disabled' : '')}`,
};
function desenhar(novo) {
  const pct = 4 + 92 * S.pos / Math.max(1, S.fila.length - 1);
  pintar(`<div class="tela"><main class="rola"><div class="barra"><button class="x" data-a="sair" aria-label="Sair da aula">${X}</button><div class="trilho" role="img" aria-label="Passo ${S.pos + 1} de ${S.fila.length}"><i style="width:${pct}%"></i><em style="left:${pct}%"></em></div></div><h1>${p.ti}</h1>${CORPO[p.t]()}</main><div class="pe">${bot('segue', p.b || 'Continuar', 'btn', T.ok ? '' : 'disabled')}</div></div>`, ACOES, novo);
  const t = $('#txt'); if (t) t.oninput = () => { T.txt = t.value; };
}
const certo = f => { T.ok = true; T.fala = f; desenhar(); const e = app.querySelector('.falas'); e?.scrollIntoView({ block: 'nearest' }); };
const DICA = { j1: 'Dica: olhe as janelas grandes.', j2: 'Dica: olhe as janelas grandes.', so: 'Dica: olhe bem lá no alto, no telhado.', po: 'Dica: olhe a entrada principal.', ga: 'Dica: é uma entrada para alguém de quatro patas.', ta: 'Dica: olhe para o chão, na frente da porta.' };
const ACOES = {
  sair: () => { guardar(); ir('hoje'); },
  segue: () => { S.pos++; guardar(); passo(); },
  mostra: () => { T.pensa = false; T.fala = ''; desenhar(); },
  parte: k => {
    if (T.ok && p.t !== 'toca') return;
    if (p.t === 'toca') { k = { j2: 'j1', so: 'j1', ga: 'j1' }[k] || k; if (!T.viu.includes(k)) T.viu.push(k); T.fala = p.dep[k]; T.ok = T.viu.length === 3; return desenhar(); }
    if (p.t === 'acha') { if (k === p.alvo) return certo(p.sim); T.erros++; T.fala = T.erros > 2 ? DICA[p.alvo] : 'Aqui está bem fechadinho. Procure mais!'; return desenhar(); }
    if (!T.abre.includes(k)) { T.fala = 'Esta já está fechada.'; return desenhar(); }
    T.abre = T.abre.filter(x => x !== k); if (!T.abre.length) return certo(p.sim);
    T.fala = T.abre.length === 1 ? 'Fechou! Falta só uma.' : `Fechou! Faltam ${T.abre.length}.`; desenhar();
  },
  cartao: i => { i = +i; if (T.ok || T.nao.includes(i)) return; if (i === p.certo) return certo(p.sim); T.nao.push(i); T.fala = p.nao; desenhar(); app.querySelector('.falas')?.scrollIntoView({ block: 'nearest' }); },
  marca: i => { i = +i; if (T.ok) return; if (i === 0) { if (p.rev && !S.erros[p.c]) { lembrou(p.c); S.certas = (S.certas || 0) + 1; salvar(); } return certo(p.sim); } (T.ruins ||= []).push(i); T.fala = p.nao; errou(); desenhar(); app.querySelector('.falas')?.scrollIntoView({ block: 'nearest' }); },
  cesto: i => { const x = p.itens[T.i], bom = +i === x[1]; T.fala = (bom ? '' : 'Olha só: ') + x[2]; T.i++; if (T.i === p.itens.length) return certo(T.fala); desenhar(); },
  poe: i => { i = +i; if (p.itens[i] !== p.itens[T.fez.length]) { T.fala = 'Ainda não é a vez desse. O que vem antes?'; return desenhar(); } T.fez.push(i); if (T.fez.length === p.itens.length) return certo(p.dep); T.fala = 'Isso! E agora?'; desenhar(); },
  manda: async () => {
    const t = T, txt = t.txt.trim(); if (!txt) { t.erro = 'Escreva uma pergunta primeiro.'; return desenhar(); }
    t.erro = ''; $('#txt')?.blur();
    if (!ia.temChave()) { t.resp = p.pronta; t.pronta = true; return certo(p.dep); }
    t.indo = true; desenhar();
    try { t.resp = await ia.conversar(txt); t.pronta = false; } catch (e) { t.erro = e.message; }
    if (T !== t) return; t.indo = false; t.ok = true; if (t.resp && !t.erro) t.fala = p.dep; desenhar(); app.querySelector('.resp')?.scrollIntoView({ block: 'nearest' });
  },
  le: async () => {
    const t = T, txt = t.txt.trim(); if (txt.length < 8) { t.fala = 'Conta um pouquinho mais. Pode ser do seu jeito!'; t.nota = false; return desenhar(); }
    $('#txt')?.blur(); E().explica[S.fase] = { txt, ts: Date.now() }; salvar();
    if (!ia.temChave()) { t.guia = t.nota = true; return certo('Adorei! Agora compare com este jeito de contar. O principal está aí?'); }
    t.indo = true; desenhar();
    try { const r = await ia.corrigir(p.perg, p.guia, txt); t.fala = r.fala; t.guia = !r.ok; } catch (e) { t.fala = e.message + ' Enquanto isso, compare com este jeito.'; t.guia = true; }
    if (T !== t) return; t.indo = false; t.nota = t.ok = true; desenhar(); app.querySelector('.falas')?.scrollIntoView({ block: 'nearest' });
  },
};

// ---------- fim ----------
function terminar() {
  const k = S.fase, st = E(), certas = S.certas || 0, total = S.fila.length, primeira = k && !st.feitas[k];
  st.dias[dia()] = (st.dias[dia()] || 0) + 1;
  if (k) { const f = st.feitas[k]; st.feitas[k] = { em: f?.em || dia(), vezes: (f?.vezes || 0) + 1 }; AULAS[k].conc.forEach(plantar); st.passo = null; st.tsPasso = Date.now(); }
  S = T = null; salvar(); const n = proxima();
  pintar(`<div class="tela"><main class="rola"><div class="retrato">${paisagem(KS[(k || 3) % 3], 7, 340, 270)}<div>${guaxi()}</div></div><h1 style="text-align:center">${primeira ? 'Cabaninha acesa!' : k ? 'Muito bem!' : 'Que memória!'}</h1>
  ${k ? `<section class="card pilha"><h2>Novas pistas</h2>${AULAS[k].conc.map(c => `<p>${esc(CONCEITOS[c].ideia)}</p>`).join('')}</section><p class="s" style="text-align:center">Amanhã eu faço uma perguntinha para ver se ficou.</p>` : `<p style="text-align:center">${certas === total ? 'Você lembrou de tudo!' : `Você lembrou de ${certas} de ${total}. As outras voltam amanhã, e tudo bem.`}</p>`}</main>
  <div class="pe">${!k && n <= ULTIMA ? bot('jogar:' + n, 'Ir para a aula', 'btn') : ''}${bot('ir:' + (k ? 'caderno' : 'hoje'), k ? 'Guardar no caderno' : 'Voltar para a serra', 'btn ' + (!k && n <= ULTIMA ? 'claro' : ''))}</div></div>`, { ir, jogar: x => iniciar(+x) });
}

// ---------- chave do Gemini ----------
const SITE_CHAVE = 'https://aistudio.google.com/apikey';
function cartaoChave() {
  const s = cofre.situacao(), resta = `Restam ${ia.restam()} de ${ia.LIMITE} conversas hoje.`, apagar = bot('semchave', 'Apagar a chave', 'btn claro men'), criar = bot('guia', 'Como crio a minha?', 'btn claro men');
  const campo = '<label class="campo">Senha da conta<input id="senha2" type="password" autocomplete="current-password" required></label>', erro = '<p id="ek" class="erro" role="alert"></p>';
  const senha = `<form id="fs" class="pilha">${campo}${erro}<button class="btn men">Ligar à minha conta</button></form>`;
  const colar = `<form id="fk" class="pilha"><label class="campo">Cole a chave aqui<input id="chave" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required></label>${cofre.aberto() ? '' : campo}${erro}<button class="btn men">Salvar chave</button></form>`;
  if (s === 'pronta') return `<p class="bom">Chave ligada à sua conta!</p><p class="s">${resta} Ela fica criptografada e volta sozinha quando você entra.</p>${apagar}`;
  if (s === 'solta') return `<p class="bom">Sua chave está funcionando.</p><p class="s">${resta} Falta um passo: confirme a senha da conta para eu embaralhar a chave e guardar com você.</p>${senha}${apagar}`;
  if (s === 'trancada') return `<p class="s">Sua chave está guardada na conta. Confirme a senha para usar neste aparelho.</p>${senha}${apagar}`;
  if (s === 'perdida') return `<p class="s">Sua senha mudou, e a chave antiga não abre mais. É uma proteção. Cole a chave outra vez ou crie uma nova.</p>${criar}${colar}`;
  return `<p class="s">É ela que me deixa conversar com você e ler as suas explicações. É grátis e só sua.</p>${criar}${colar}`;
}
function guiaChave() {
  const passo = (n, t, x) => `<li><i>${n}</i><div><b>${t}</b><span>${x}</span></div></li>`;
  abrir(`<h2>Criar a minha chave</h2><p>Leva uns 3 minutos e não precisa de cartão.</p><ol class="guia">
  ${passo(1, 'Abra o site do Google', 'Use o botão vermelho aqui embaixo e entre com o seu Gmail.')}
  ${passo(2, 'Aceite os termos', 'Só aparece na primeira vez. O Google pode já criar uma chave para você. Se ela estiver na lista, pule para o passo 4.')}
  ${passo(3, 'Toque em Create API key', 'Quer dizer “criar chave”. Se pedir um nome, escreva Brechinha.')}
  ${passo(4, 'Copie a chave', 'É um texto comprido, de letras e números. Copie inteiro.')}
  ${passo(5, 'Volte e cole aqui', 'Cole em “Cole a chave aqui” e toque em Salvar chave.')}</ol>
  <div class="card"><b>Cuide dela como uma senha</b><br>Não mande para ninguém, nem por mensagem. Se o site oferecer plano pago ou pedir cartão, não aceite: a parte grátis basta.</div>
  <a class="btn elo" href="${SITE_CHAVE}" target="_blank" rel="noopener noreferrer">Abrir o site do Google</a>`, {}, 'Já tenho a chave');
}

// ---------- ajustes ----------
function ajustes(novo) {
  const c = nuvem.conta(); if (!c) return entrada();
  pintar(`<div class="tela"><main class="rola"><div class="topo"><h1>Ajustes</h1><button class="x" data-a="volta" aria-label="Fechar ajustes">${X}</button></div>
  <section class="card pilha"><h2>Sua conta</h2><p style="overflow-wrap:anywhere">${esc(c.email)}</p><p class="s" id="sit" role="status">${esc(nuvem.situacao())}</p>${bot('sinc', 'Salvar agora', 'btn men')}${bot('sair', 'Sair da conta', 'btn claro men')}</section>
  <section class="card pilha"><h2>Chave do Gemini</h2>${cartaoChave()}</section>
  <section class="card"><form id="fn" class="pilha"><h2>Seu nome</h2><input id="n1" maxlength="24" value="${esc(E().nome)}" aria-label="Seu nome"><button class="btn claro men">Salvar nome</button><p id="en" class="bom" role="status"></p></form></section><p class="s" style="text-align:center">Brechinha ${VERSAO}</p></main></div>`, {
    volta: abrirApp, sinc: () => { nuvem.sincronizar(); if ($('#sit')) $('#sit').textContent = nuvem.situacao(); },
    sair: () => abrir(`<h2>Sair da conta?</h2><p>Guardo tudo na sua conta e limpo este aparelho. Quando você entrar de novo, volta tudo.</p>${cofre.situacao() === 'solta' ? '<p>Falta proteger a sua chave do Gemini. Escreva a senha da conta para ela ir junto.</p><label class="campo">Senha da conta<input id="senha3" type="password" autocomplete="current-password"></label>' : ''}<p id="es" class="erro" role="alert"></p>${bot('sim', 'Sair e limpar', 'btn')}`, { sim: async (_, b) => { b.disabled = true; b.textContent = 'Guardando tudo...'; $('#es').textContent = ''; try { if ($('#senha3')?.value) await nuvem.confirmar($('#senha3').value); await nuvem.sair(); entrada(); } catch (x) { if (b.isConnected) { $('#es').textContent = x.message; b.disabled = false; b.textContent = 'Sair e limpar'; } } } }, 'Ficar'), guia: guiaChave,
    semchave: () => abrir(`<h2>Apagar a chave?</h2><p>Ela sai da sua conta e de todos os aparelhos. Para conversar comigo de novo, você vai precisar colar uma chave.</p>${bot('sim', 'Apagar a chave', 'btn')}`, { sim: () => { ia.tirarChave(); fechar(); ajustes(); } }, 'Ficar com ela') }, novo !== false);
  const ligar = (id, f, el) => { const x = $(id); if (x) x.onsubmit = async ev => { ev.preventDefault(); const b = x.querySelector('button'), t = b.textContent; b.disabled = true; b.textContent = 'Um momento...'; if (el) $(el).textContent = ''; try { await f(); } catch (e) { if (el && $(el)) $(el).textContent = e.message; } if (b.isConnected) { b.disabled = false; b.textContent = t; } }; };
  ligar('#fk', async () => { const k = $('#chave').value; if ($('#senha2')) await nuvem.confirmar($('#senha2').value); await ia.salvarChave(k); ajustes(); }, '#ek');
  ligar('#fs', async () => { await nuvem.confirmar($('#senha2').value); ajustes(); }, '#ek');
  ligar('#fn', async () => { const n = $('#n1').value.trim(); if (n) { Object.assign(E(), { nome: n, tsNome: Date.now() }); salvar(); $('#en').textContent = 'Nome salvo!'; } });
}

// ---------- ligação geral ----------
nuvem.aoSincronizar(novo => {
  if (!nuvem.conta()) { if (!$('#mail')) entrada(nuvem.situacao()); return; }
  const s = $('#sit'); if (s) s.textContent = nuvem.situacao();
  if (S || folha.innerHTML || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) return;
  if (novo && E().nome && app.querySelector('.nav')) aba === 'hoje' ? hoje(false) : TELAS[aba]?.();
});
const vv = window.visualViewport;
if (vv) vv.addEventListener('resize', () => { const k = innerHeight - vv.height > 120; document.documentElement.style.setProperty('--alt', k ? vv.height + 'px' : '100dvh'); if (k) { scrollTo(0, 0); document.activeElement?.scrollIntoView?.({ block: 'center' }); } });
addEventListener('pagehide', guardar);
document.addEventListener('visibilitychange', () => { if (!document.hidden && !S && !folha.innerHTML && aba === 'hoje' && nuvem.conta() && E().nome && app.querySelector('.nav')) hoje(false); });
document.fonts?.ready.then(() => caber(app));
await cofre.carregar();
abrirApp();
if (nuvem.conta()) nuvem.sincronizar();
// saiu ou trocou de conta em outra aba: recarrega esta também
addEventListener('storage', ev => { if (ev.key === null || (ev.key === 'brechinha.nuvem' && !ev.newValue) || ev.key === 'brechinha.dono') location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
