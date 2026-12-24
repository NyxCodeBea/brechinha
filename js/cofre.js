// Cofre da chave do Gemini. A chave só é guardada, aqui e na nuvem, criptografada (AES-GCM de 256 bits).
// O segredo que abre o cofre nasce da senha da conta (PBKDF2) e nunca é enviado nem escrito em texto:
// fica no aparelho como uma chave que o navegador usa, mas não deixa copiar. A senha não é guardada.
import * as estado from './estado.js';
const { E, salvar, donoMudou } = estado;
const SOLTA = 'brechinha.gemini', BD = 'brechinha-cofre', VOLTAS = 600000;
let segredo = null, dono = '', clara = '', lida = null;
let falhou = ''; // pacote que nem a senha atual da conta abre: a senha mudou longe daqui
const ler = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const tirar = k => { try { localStorage.removeItem(k); } catch {} };
const txt = new TextEncoder();
const b64 = u => btoa(String.fromCharCode(...u)), deB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

function banco(modo, f) {
  const limite = new Promise((_, erro) => setTimeout(() => erro(new Error('demorou')), 2500)); // o iPhone às vezes não responde: o app abre mesmo assim
  return Promise.race([limite, new Promise((ok, erro) => {
    const a = indexedDB.open(BD, 1);
    a.onupgradeneeded = () => a.result.createObjectStore('s'); a.onerror = () => erro(a.error); a.onblocked = () => erro(new Error('ocupado'));
    a.onsuccess = () => { const d = a.result, t = d.transaction('s', modo), r = f(t.objectStore('s')); t.oncomplete = () => { d.close(); ok(r.result); }; t.onabort = t.onerror = () => { d.close(); erro(t.error); }; };
  })]);
}
async function nascer(senha, uid) {
  const m = await crypto.subtle.importKey('raw', txt.encode(senha), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: txt.encode('brechinha|gemini|' + uid), iterations: VOLTAS }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function fechar(texto, s, uid) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return 'v1.' + b64(iv) + '.' + b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: txt.encode(uid) }, s, txt.encode(texto))));
}
async function abrir(pacote, s, uid) {
  try { const [v, iv, c] = pacote.split('.'); if (v !== 'v1') return ''; return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(iv), additionalData: txt.encode(uid) }, s, deB64(c))); }
  catch { return ''; }
}
const por = pacote => { E().chave = pacote; E().tsChave = Date.now(); lida = pacote; salvar(); };

// Lê o que está guardado. Roda ao abrir o app e sempre que chega algo novo da nuvem.
export async function carregar() {
  if (!segredo) { try { const g = await banco('readonly', l => l.get('atual')); if (g && g.dono === estado.dono()) { segredo = g.segredo; dono = g.dono; falhou = g.falhou || ''; } } catch {} }
  const p = E().chave;
  if (p === lida) return;
  const c = p && segredo ? await abrir(p, segredo, dono) : '';
  if (p === E().chave) { clara = c; lida = p; }
}
// Chamado quando a senha acaba de ser conferida pela conta, o único momento em que ela existe no app.
export async function destrancar(senha, uid) {
  const novo = await nascer(senha, uid); if (donoMudou()) return;
  const velho = dono === uid ? segredo : null, p = E().chave, solta = ler(SOLTA);
  let c = p ? await abrir(p, novo, uid) : '', refazer = false;
  if (!c && p && velho) { c = await abrir(p, velho, uid); refazer = !!c; } // a senha mudou: troca a fechadura
  if (!c && solta) { c = solta; refazer = true; } // chave da versão 1.0.0, que ficava sem criptografia
  const novoPacote = refazer ? await fechar(c, novo, uid) : p;
  if (refazer && await abrir(novoPacote, novo, uid) !== c) throw new Error('cofre');
  if (donoMudou()) return;
  segredo = novo; dono = uid; falhou = p && !c ? p : '';
  if (p !== E().chave) { lida = null; await carregar(); c = clara; } // chegou outra da nuvem enquanto isso: vale a nova
  else { clara = c; lida = p; if (refazer) por(novoPacote); }
  try { await banco('readwrite', l => l.put({ segredo, dono, falhou }, 'atual')); } catch {}
  if (c && estado.salvou) tirar(SOLTA); // a antiga só sai depois que a criptografada está guardada
}
export const aberto = () => !!segredo;
export const chave = () => clara || ler(SOLTA);
// vazia: não há chave | pronta | solta: falta criptografar | trancada: falta a senha | perdida: a senha mudou
export function situacao() {
  if (clara) return 'pronta';
  if (ler(SOLTA)) return 'solta';
  return !E().chave ? 'vazia' : falhou === E().chave ? 'perdida' : 'trancada';
}
export async function guardar(k) {
  if (!segredo) throw new Error('Falta a senha da conta para proteger a chave. Escreva a senha e tente de novo.');
  const p = await fechar(k, segredo, dono); clara = k; falhou = ''; por(p); tirar(SOLTA);
}
export function apagarChave() { clara = ''; falhou = ''; tirar(SOLTA); por(''); }
export async function esvaziar() { segredo = null; dono = clara = falhou = ''; lida = null; try { await banco('readwrite', l => l.clear()); } catch {} }
