// Vem antes de tudo: ninguém pode pôr a Brechinha dentro de outra página para enganar os toques.
if (self !== top) { document.body.textContent = 'Abra a Brechinha direto no endereço dela.'; throw new Error('dentro de outra página'); }
