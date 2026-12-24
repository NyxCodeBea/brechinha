# Brechinha

App pessoal para aprender cibersegurança e hacking ético do zero, uma cabaninha por dia, com uma guaxinim detetive.

- `js/aulas.js`: aulas, `CONCEITOS` (o que volta na revisão) e o plano do ano. Aula nova entra em `AULAS`. Só use endereços reservados para exemplos (203.0.113.x e `.exemplo`).
- `js/app.js`: telas. `js/arte.js`: desenhos. `js/estado.js`: progresso e aprendizado espaçado (1, 3, 7, 15 e 30 dias).
- `js/nuvem.js`: login e sincronização (Supabase, tabela `brechinha_progress`, em que cada conta só lê e grava a própria linha).
- Sem entrar na conta, o app mostra só a tela de entrada. Sair envia tudo para a nuvem e apaga do aparelho só as chaves `brechinha.*`.
- `js/ia.js`: Gemini. A chave nunca fica neste repositório.
- `js/cofre.js`: criptografa a chave do Gemini com um segredo que nasce da senha da conta. Na nuvem e no aparelho só há o texto criptografado.
- `js/moldura.js`: não deixa o app abrir dentro de outro site.
- A proteção da página (CSP) fica em `index.html`: endereço novo precisa entrar lá.
- `sw.js`: funcionamento sem internet. Só mexe em caches que começam com `brechinha-`.

Ao publicar uma mudança, suba `VERSAO` em `js/app.js` e em `sw.js`.

Fonte: Outfit (SIL Open Font License).
