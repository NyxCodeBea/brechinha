// O conteúdo da Brechinha. Cada aula tem uns 5 minutos e uma ideia principal.
// Passos: conta, toca, acha, fecha, cartoes, escolha, separar, ordem, ia, explica.
// Em "escolha", a primeira opção é a certa (a tela embaralha). Em "cartoes", "certo" é a posição do cartão certo.
// CONCEITOS são o que volta na revisão espaçada, sempre com uma pergunta diferente.
// Endereços: só os reservados para exemplos (203.0.113.x e nomes terminados em .exemplo), que não são de ninguém.
export const CONCEITOS = {
  c1a: { fase: 1, ideia: 'Brecha é um caminho que ficou aberto sem querer.', p: [
    ['O que é uma brecha?', ['Um caminho que ficou aberto sem querer', 'Um computador muito velho', 'Um programa que deixa tudo rápido']],
    ['A chave ficou à vista, do lado do tapete. No site, isso seria...', ['Uma senha deixada onde todos veem', 'Uma internet lenta', 'Um site bonito']],
    ['Por que a maioria das brechas aparece?', ['Por esquecimento de alguém', 'Por causa da chuva', 'Porque o site é famoso']]] },
  c1b: { fase: 1, ideia: 'A porta é a tela de login, e a chave é a senha.', p: [
    ['Na nossa casinha, o que é a chave?', ['A senha', 'A tela do celular', 'O nome do site']],
    ['Qual é a entrada certa de um site?', ['A tela de login', 'A janela do sótão', 'A chaminé']]] },
  c1c: { fase: 1, ideia: 'Só testo o que é meu ou o que o dono autorizou.', p: [
    ['Quando uma hacker ética pode testar um site?', ['Quando o dono autorizou', 'Quando está curiosa', 'Quando ninguém está olhando']],
    ['Achei uma brecha no site que me contratou. O que eu faço?', ['Conto para o dono e ajudo a fechar', 'Entro e fico passeando', 'Guardo segredo']]] },
  c2a: { fase: 2, ideia: 'IP é o endereço em números de um aparelho na internet.', p: [
    ['O que é um IP?', ['O endereço em números de um aparelho', 'A senha do wi-fi', 'Um tipo de vírus']],
    ['Para que serve o endereço IP?', ['Para a mensagem saber aonde ir', 'Para deixar a tela colorida', 'Para guardar fotos']]] },
  c2b: { fase: 2, ideia: 'O endereço IP pode mudar.', p: [
    ['O IP da sua casa é sempre o mesmo?', ['Não, ele pode mudar', 'Sim, para sempre', 'Só muda se o celular quebrar']],
    ['Levei o celular para a casa da vizinha e usei o wi-fi dela. E o IP?', ['Pode ser outro', 'Fica colado no celular', 'Some para sempre']]] },
  c2c: { fase: 2, ideia: 'Saber o endereço não é o mesmo que entrar.', p: [
    ['Alguém sabe o IP de um site. Já está dentro dele?', ['Não. Ainda precisa de uma porta aberta', 'Sim, na mesma hora', 'Sim, se for de noite']],
    ['O endereço da casa está na rua. Isso é uma brecha?', ['Não, o endereço existe para ser achado', 'Sim, tem que esconder a rua', 'Só se a casa for azul']]] },
  c3a: { fase: 3, ideia: 'A mensagem viaja picada em pacotes.', p: [
    ['Como uma foto viaja pela internet?', ['Picada em vários pacotinhos', 'Inteira, de uma vez só', 'Impressa em papel']],
    ['Como se chamam os pedacinhos da mensagem?', ['Pacotes', 'Tijolos', 'Senhas']]] },
  c3b: { fase: 3, ideia: 'Os pacotes têm número, para serem montados na ordem.', p: [
    ['Os pacotes chegaram fora de ordem. E agora?', ['O número de cada um ajuda a montar', 'A mensagem se perde', 'Precisa comprar outro celular']],
    ['Faltou um pacotinho. O que acontece?', ['Pede para mandar aquele de novo', 'Inventa o pedaço que falta', 'Apaga tudo']]] },
  c3c: { fase: 3, ideia: 'No caminho, a mensagem passa por muitas mãos.', p: [
    ['Quem leva o pacote de um lugar para outro na internet?', ['Os roteadores', 'Os teclados', 'As senhas']],
    ['Por que é bom fechar bem o pacote?', ['Porque ele passa por muitas mãos', 'Porque ele é pesado', 'Porque ele sente frio']]] },
  c4a: { fase: 4, ideia: 'O DNS é a agenda que troca o nome pelo número.', p: [
    ['O que o DNS faz?', ['Troca o nome do site pelo endereço em números', 'Guarda as suas senhas', 'Acelera o celular']],
    ['Digitei padaria.exemplo. Quem descobre o número?', ['O DNS', 'A câmera', 'O carteiro sozinho']]] },
  c4b: { fase: 4, ideia: 'Se a agenda está trocada, você vai parar na casa errada.', p: [
    ['Alguém trocou um número na agenda. O que pode acontecer?', ['Eu digito o nome certo e caio no site errado', 'O celular desliga', 'Nada, a agenda não importa']],
    ['Digitei o nome certinho e caí em um site falso. Uma causa possível é...', ['A agenda (DNS) foi trocada', 'A tela está suja', 'O teclado está em inglês']]] },
  c4c: { fase: 4, ideia: 'Golpista usa nome quase igual ao verdadeiro.', p: [
    ['O que há de estranho em banc0.exemplo?', ['Tem um zero no lugar da letra o', 'É curto demais', 'Nada, é igual']],
    ['Antes de digitar a senha, eu olho...', ['O nome do site, letra por letra', 'Se a página é bonita', 'Se tem música']]] },
  c5a: { fase: 5, ideia: 'Cada serviço usa uma porta com número.', p: [
    ['O que é uma porta, na internet?', ['A entrada numerada de um serviço', 'Um botão do teclado', 'Um cabo azul']],
    ['Qual porta os sites com cadeado costumam usar?', ['443', '7', '1000000']]] },
  c5b: { fase: 5, ideia: 'Porta que ninguém usa deve ficar fechada.', p: [
    ['Uma porta está aberta e ninguém usa. O melhor é...', ['Fechar', 'Abrir mais uma', 'Pintar de outra cor']],
    ['Por que ter poucas portas abertas é melhor?', ['São menos lugares para vigiar', 'Fica mais bonito', 'Gasta menos tinta']]] },
  c5c: { fase: 5, ideia: 'Porta aberta não é sempre brecha: depende de precisar e de estar protegida.', p: [
    ['O site está com a porta 443 aberta. Isso é um problema?', ['Não, é por ela que as pessoas visitam', 'Sim, tem que fechar tudo', 'Sim, todo número é perigoso']],
    ['Quando uma porta aberta vira brecha?', ['Quando ninguém precisa dela ou ela não tem proteção', 'Sempre', 'Quando o número é par']]] },
  c6a: { fase: 6, ideia: 'O cadeado (HTTPS) fecha a carta durante a viagem.', p: [
    ['O que o cadeado do site faz?', ['Fecha a mensagem para ninguém ler no caminho', 'Prova que a loja é honesta', 'Deixa o site mais rápido']],
    ['Um site sem cadeado é parecido com...', ['Um cartão-postal, que todos podem ler', 'Um cofre', 'Uma carta lacrada']]] },
  c6b: { fase: 6, ideia: 'Cadeado não prova que o site é honesto.', p: [
    ['O site tem cadeado. Posso confiar de olhos fechados?', ['Não. Golpista também pode ter cadeado', 'Sim, cadeado é prova', 'Sim, se for verde']],
    ['Além do cadeado, eu confiro...', ['O nome do site', 'A cor do botão', 'O tamanho da letra']]] },
  c6c: { fase: 6, ideia: 'Criptografar é embaralhar para só quem tem a chave entender.', p: [
    ['O que é criptografar?', ['Embaralhar a mensagem para só o dono da chave ler', 'Apagar a mensagem', 'Imprimir a mensagem']],
    ['Alguém pegou a minha mensagem criptografada no caminho. O que vê?', ['Só letras embaralhadas', 'Tudo, direitinho', 'A minha foto']]] },
  c7a: { fase: 7, ideia: 'Escopo é a lista do que eu posso testar.', p: [
    ['O que é o escopo?', ['A lista do que o dono deixou testar', 'Um tipo de lupa', 'O preço do serviço']],
    ['O dono autorizou só o site da loja. Posso testar o e-mail dele?', ['Não, está fora do escopo', 'Sim, é tudo dele', 'Sim, se for rapidinho']]] },
  c7b: { fase: 7, ideia: 'O trabalho termina no relatório: o que achei, o risco e como fechar.', p: [
    ['O que vai em um bom relatório?', ['O que achei, o risco e como fechar', 'Só um "achei!"', 'As senhas de todo mundo']],
    ['Para que serve o relatório?', ['Para o dono conseguir consertar', 'Para mostrar que sou esperta', 'Para guardar na gaveta']]] },
};
const PODE = ['Pode', 'Não pode'];
export const AULAS = {
  1: { nome: 'A casinha e a porta', curto: 'O que é uma brecha', conc: ['c1a', 'c1b', 'c1c'], passos: [
    { t: 'conta', ti: 'Tudo é uma casinha', arte: 'casa', txt: ['Oi! Imagine que todo computador, celular ou site é uma **casinha**.', 'Lá dentro ficam as coisas de alguém: fotos, conversas, pedidos.'], b: 'Entendi' },
    { t: 'toca', ti: 'Toque para conhecer', fala: 'Toque na porta, em uma janela e no tapete.', cor: 'tarde', dep: { po: 'A porta é a entrada certa. No site, é a tela de login.', ta: 'Tem quem esconda a chave no tapete. A chave é a senha!', j1: 'A janela é outro caminho para dentro. Sites também têm vários.' } },
    { t: 'escolha', c: 'c1b', ti: 'E a chave?', perg: 'Na nossa casinha, a chave é...', ops: ['A senha', 'O nome do site', 'A tela do celular'], sim: 'Isso! Chave abre porta, e senha abre login.', nao: 'Pensa: o que você digita para a porta abrir?' },
    { t: 'conta', ti: 'O que é uma brecha', arte: 'aberta', txt: ['Olha a janela da direita. Ninguém quebrou nada: só **esqueceram aberta**.', 'Isso é uma brecha: um caminho que ficou aberto sem querer.'], b: 'Quero procurar!' },
    { t: 'acha', ti: 'Ache a brecha', fala: 'Use seus olhos de detetive. O que ficou aberto?', alvo: 'j1', cor: 'manha', sim: 'Isso! No site, seria uma página secreta que abre sem senha.' },
    { t: 'acha', ti: 'Mais uma casinha', fala: 'Aqui parece tudo fechado. Olhe com calma!', alvo: 'ta', cor: 'dia', sim: 'Boa! A chave ficou à vista. É como a senha em um papelzinho na mesa.' },
    { t: 'acha', ti: 'A mais escondida', fala: 'Esta é pequenininha. Quase ninguém lembra dela.', alvo: 'ga', cor: 'tarde', sim: 'Você achou! Brechas adoram os lugares que todo mundo esquece.' },
    { t: 'escolha', c: 'c1a', ti: 'Então, o que é brecha?', ops: ['Um caminho que ficou aberto sem querer', 'Um computador muito velho', 'Um programa que deixa tudo rápido'], sim: 'Isso mesmo! Um descuido que vira caminho.', nao: 'Quase! Lembra da janela que ficou aberta.' },
    { t: 'conta', ti: 'A regra de ouro', arte: 'papel', txt: ['Quem procura brecha para ajudar é **hacker ética**. E ela tem uma regra:', 'Só testo o que é meu ou o que o dono autorizou **por escrito**.'], b: 'Combinado' },
    { t: 'separar', ti: 'Posso testar?', fala: 'Lembre da regra de ouro. Pode ou não pode?', cestos: PODE, itens: [['A minha própria casinha', 0, 'É sua, então pode!'], ['A casa da vizinha, sem ela saber', 1, 'Sem permissão, não. Nem para ajudar!'], ['A casa da vizinha, que me pediu por escrito', 0, 'Com permissão por escrito, pode!'], ['Um site que achei por aí, só por curiosidade', 1, 'Não é seu e ninguém autorizou.']] },
    { t: 'fecha', ti: 'Agora feche tudo', fala: 'Achar é metade do trabalho. Toque em cada brecha para fechar.', abre: ['so', 'j2', 'po', 'ta'], cor: 'tarde', sim: 'Casinha segura! Quem acha a brecha também ajuda a fechar.' },
    { t: 'escolha', c: 'c1c', ti: 'Achei! E agora?', perg: 'Você achou uma brecha na casa de quem contratou você.', ops: ['Conto para o dono e ajudo a fechar', 'Entro e fico passeando', 'Guardo segredo e vou embora'], sim: 'Perfeito! É isso que uma hacker ética faz.', nao: 'Pensa: quem precisa saber para poder fechar?' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: o que é uma brecha?', guia: 'É um caminho que alguém esqueceu aberto, como uma janela ou uma chave à vista. Hacker ética acha com permissão e ajuda a fechar.' },
  ] },
  2: { nome: 'O endereço da casa', curto: 'Como um computador acha o outro', conc: ['c2a', 'c2b', 'c2c'], passos: [
    { t: 'conta', ti: 'Onde fica a casa?', arte: 'casa', txt: ['Você quer mandar uma carta. A primeira coisa que precisa saber é o **endereço**.', 'Na internet é igualzinho.'], b: 'Faz sentido' },
    { t: 'conta', ti: 'Endereço de números', arte: 'placa', txt: ['O endereço de um aparelho na internet é feito de números: **203.0.113.7**.', 'O nome disso é **endereço IP**. Pode chamar só de IP.'], b: 'IP, anotado' },
    { t: 'cartoes', ti: 'Entregue a carta', fala: 'Esta carta vai para 203.0.113.7. Qual é a casa?', itens: [['cabana', '203.0.113.9'], ['cabana', '203.0.113.7'], ['cabana', '203.0.113.70'], ['cabana', '203.0.113.17']], certo: 1, sim: 'Entregue! Um número errado e a carta vai para outra casa.', nao: 'Quase! Compare o finalzinho do número.' },
    { t: 'cartoes', ti: 'Mais uma carta', fala: 'Agora vai para 203.0.113.42.', itens: [['cabana', '203.0.113.24'], ['cabana', '203.0.113.4'], ['cabana', '203.0.113.2'], ['cabana', '203.0.113.42']], certo: 3, sim: 'Isso! Você é uma ótima carteira.', nao: 'Olha com calma: 42 no final.' },
    { t: 'escolha', c: 'c2a', ti: 'Então, IP é...', ops: ['O endereço em números de um aparelho', 'A senha do wi-fi', 'Um vírus'], sim: 'Isso! O endereço da casinha.', nao: 'Pensa na carta. Do que ela precisa para chegar?' },
    { t: 'conta', ti: 'A placa pode mudar', arte: 'muda', txt: ['Esse endereço não é para sempre. Mudou de wi-fi? **O IP pode ser outro.**', 'É como mudar de casa: você é a mesma pessoa, com outro endereço.'], b: 'Entendi' },
    { t: 'separar', ti: 'Muda ou não muda?', fala: 'O endereço IP do celular pode mudar aqui?', cestos: ['Pode mudar', 'Não muda'], itens: [['Saí do wi-fi de casa e usei os dados do celular', 0, 'Pode! É outra rede.'], ['Troquei o papel de parede', 1, 'Não. Pintar a casa não muda o endereço.'], ['Usei o wi-fi do café', 0, 'Pode! Ali você está em outra rua.'], ['Tirei uma foto', 1, 'Não tem nada a ver com o endereço.']] },
    { t: 'escolha', c: 'c2b', ti: 'No wi-fi da vizinha', perg: 'Levei o celular e entrei no wi-fi dela. E o meu IP?', ops: ['Pode ser outro', 'Fica colado no celular', 'Some para sempre'], sim: 'Isso! O endereço vem do lugar em que você se conecta.', nao: 'Lembra: mudou de rua, mudou de placa.' },
    { t: 'conta', ti: 'Endereço não é chave', arte: 'placa', txt: ['Saber onde fica a casa **não é** estar dentro dela.', 'Todo site precisa ter um endereço. Senão, ninguém visita! O que importa é se as portas estão bem cuidadas.'], b: 'Ufa!' },
    { t: 'escolha', c: 'c2c', ti: 'Ele sabe o meu IP!', perg: 'Uma pessoa diz: "Sei o IP do site, então já entrei!"', ops: ['Não: ainda precisa de uma entrada aberta', 'Sim, na mesma hora', 'Sim, se for de noite'], sim: 'Isso! Endereço é só o começo do caminho.', nao: 'Pensa: saber a rua da vizinha abre a porta dela?' },
    { t: 'acha', ti: 'Chegamos na casa', fala: 'Com o endereço certo e autorização, você chegou. Tem brecha aqui?', alvo: 'so', cor: 'dia', sim: 'Achou! Primeiro o endereço, depois a brecha.' },
    { t: 'ordem', ti: 'O caminho da detetive', fala: 'Toque na ordem do que uma hacker ética faz.', itens: ['Pedir autorização', 'Descobrir o endereço', 'Procurar brechas', 'Contar para o dono'], dep: 'Isso! A autorização vem sempre primeiro.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: o que é um endereço IP?', guia: 'É o endereço em números de um aparelho na internet. Serve para a mensagem chegar na casa certa. Ele pode mudar, e saber o endereço não abre a porta.' },
  ] },
  3: { nome: 'O carteiro da internet', curto: 'Como a mensagem viaja', conc: ['c3a', 'c3b', 'c3c'], passos: [
    { t: 'conta', ti: 'Uma foto muito grande', arte: 'pacotes', txt: ['Você manda uma foto para uma amiga. Ela é grande demais para ir inteira!', 'Então o celular pica a foto em pedacinhos: os **pacotes**.'], b: 'Que esperto!' },
    { t: 'escolha', c: 'c3a', ti: 'Como a foto viaja?', ops: ['Picada em vários pacotinhos', 'Inteira, de uma vez só', 'Impressa em papel'], sim: 'Isso! Cada pedacinho vai por conta própria.', nao: 'Lembra: ela não cabia inteira.' },
    { t: 'conta', ti: 'Chegou bagunçado', arte: 'baguncados', txt: ['Cada pacote pode ir por uma rua diferente. Às vezes, o 3 chega antes do 1!', 'Por isso, cada um leva um **número**.'], b: 'Vou arrumar' },
    { t: 'ordem', ti: 'Monte a mensagem', fala: 'Toque nos pacotes na ordem certa.', itens: ['1: Oi', '2: vamos', '3: tomar', '4: um café?'], dep: 'Oi, vamos tomar um café? Montou direitinho!' },
    { t: 'cartoes', ti: 'Falta um pacote', fala: 'Chegaram o 1, o 2 e o 4. Qual vamos pedir de novo?', itens: [['pacote', 'Pacote 2', 2], ['pacote', 'Pacote 3', 3], ['pacote', 'Pacote 4', 4], ['pacote', 'Pacote 5', 5]], certo: 1, sim: 'Isso! Pede só o que faltou, e não tudo de novo.', nao: 'Conta comigo: 1, 2... e depois?' },
    { t: 'escolha', c: 'c3b', ti: 'Para que o número?', ops: ['Para montar na ordem e ver o que faltou', 'Para dar sorte', 'Para cobrar o frete'], sim: 'Isso! O número resolve a bagunça.', nao: 'Pensa em um quebra-cabeça com peças numeradas.' },
    { t: 'conta', ti: 'De mão em mão', arte: 'caminho', txt: ['O pacote não vai direto. Ele passa por vários postos dos correios no caminho.', 'Na internet, cada posto se chama **roteador**. Tem um na sua casa: a caixinha do wi-fi!'], b: 'Olha só!' },
    { t: 'escolha', c: 'c3c', ti: 'Quem leva o pacote?', ops: ['Os roteadores', 'Os teclados', 'As senhas'], sim: 'Isso! Um passa para o outro até chegar.', nao: 'Pensa na caixinha do wi-fi.' },
    { t: 'conta', ti: 'Muitas mãos', arte: 'postal', txt: ['Se o pacote passa por muitas mãos, alguém curioso no caminho pode **espiar**.', 'Por isso, coisa importante precisa viajar bem fechada. Você vai aprender isso já, já.'], b: 'Fiquei curiosa' },
    { t: 'separar', ti: 'Precisa ir fechado?', fala: 'Se alguém espiar no caminho, tem problema?', cestos: ['Vai fechado', 'Tanto faz'], itens: [['A senha do banco', 0, 'Fechadíssimo!'], ['A previsão do tempo', 1, 'Todo mundo pode saber.'], ['O número do cartão', 0, 'Fechado, sempre!'], ['A receita de bolo de um blog', 1, 'Tanto faz. Já está no blog!'], ['Uma conversa com a sua mãe', 0, 'Fechada. É só de vocês.']] },
    { t: 'ordem', ti: 'A viagem inteira', fala: 'O que acontece quando você manda uma foto?', itens: ['Picar em pacotes', 'Colocar o endereço', 'Passar pelos roteadores', 'Montar do outro lado'], dep: 'Você acabou de explicar a internet!' },
    { t: 'ia', ti: 'Pergunte para mim', fala: 'Pode me perguntar o que quiser sobre a viagem. Troque a pergunta se quiser.', sug: 'O que acontece se um pacote se perder no caminho?', pronta: 'Quem está recebendo percebe que faltou um número. Aí pede: "Manda o 3 de novo?". O outro lado manda só aquele, e a mensagem fica completa.', dep: 'Perguntar é o jeito mais rápido de aprender sozinha.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: como uma foto chega ao celular da amiga?', guia: 'Ela é picada em pacotes com número e endereço. Eles passam por vários roteadores e são montados na ordem quando chegam.' },
  ] },
  4: { nome: 'A lista de nomes', curto: 'Por que digitamos o nome do site', conc: ['c4a', 'c4b', 'c4c'], passos: [
    { t: 'conta', ti: 'Ninguém decora número', arte: 'placa', txt: ['Você lembra do endereço 203.0.113.7? Nem eu!', 'As pessoas lembram de **nomes**. Os computadores usam **números**.'], b: 'Verdade' },
    { t: 'conta', ti: 'A agenda da internet', arte: 'agenda', txt: ['Existe uma agenda gigante que sabe o número de cada nome.', 'Ela se chama **DNS**. Você digita o nome, e ela conta o número.'], b: 'Que prática!' },
    { t: 'cartoes', ti: 'Consulte a agenda', fala: 'Alguém digitou escola.exemplo. Para qual casa vamos?', agenda: [['padaria.exemplo', '203.0.113.7'], ['escola.exemplo', '203.0.113.20'], ['banco.exemplo', '203.0.113.44']], itens: [['cabana', '203.0.113.7'], ['cabana', '203.0.113.44'], ['cabana', '203.0.113.20'], ['cabana', '203.0.113.2']], certo: 2, sim: 'Isso! O DNS faz isso em um piscar de olhos.', nao: 'Olha na agenda a linha da escola.' },
    { t: 'escolha', c: 'c4a', ti: 'Então, o DNS...', ops: ['Troca o nome pelo número', 'Guarda as suas senhas', 'Acelera o celular'], sim: 'Isso! É a agenda da internet.', nao: 'Pensa na agenda: de um lado o nome, do outro...' },
    { t: 'conta', ti: 'Rabiscaram a agenda!', arte: 'rabiscada', txt: ['E se alguém trocar o número do banco na agenda?', 'Você digita o nome **certinho** e vai parar na casa do golpista.'], b: 'Que susto!' },
    { t: 'escolha', c: 'c4b', ti: 'Digitei certo, mas...', perg: 'O nome estava certinho e caí em um site falso. O que pode ter sido?', ops: ['A agenda foi trocada', 'A tela está suja', 'O teclado está em inglês'], sim: 'Isso! Por isso a agenda também precisa de cuidado.', nao: 'Quem é que transforma o nome em número?' },
    { t: 'conta', ti: 'O nome parecido', arte: 'disfarce', txt: ['Tem um truque ainda mais comum: um nome **quase igual**.', 'Olha bem: banc0.exemplo tem um **zero** no lugar da letra o!'], b: 'Nem tinha visto!' },
    { t: 'cartoes', ti: 'Ache o verdadeiro', fala: 'O site certo é lojadaserra.exemplo. Qual é ele?', itens: [['barra', 'lojadasserra.exemplo'], ['barra', 'lojadaserra.exemplo'], ['barra', 'l0jadaserra.exemplo'], ['barra', 'loja-daserra.exemplo']], certo: 1, sim: 'Que olho! Letra por letra é o segredo.', nao: 'Esse tem uma diferença pequenininha. Leia letra por letra.' },
    { t: 'cartoes', ti: 'De novo, mais difícil', fala: 'O site certo é correio.exemplo. Qual é ele?', itens: [['barra', 'corrreio.exemplo'], ['barra', 'correi0.exemplo'], ['barra', 'correio.exemplo'], ['barra', 'correio-ofertas.exemplo']], certo: 2, sim: 'Perfeito! Golpista nenhum engana você.', nao: 'Quase! Compare com o nome certo, devagar.' },
    { t: 'escolha', c: 'c4c', ti: 'Antes de pôr a senha', ops: ['Leio o nome do site letra por letra', 'Vejo se a página é bonita', 'Escuto se tem música'], sim: 'Isso! Cinco segundos que valem ouro.', nao: 'Página bonita qualquer um copia. E o nome?' },
    { t: 'ordem', ti: 'Do nome até a casa', fala: 'O que acontece quando você digita um site?', itens: ['Eu digito o nome', 'O DNS conta o número', 'A mensagem vai até lá', 'O site aparece'], dep: 'Tudo isso em menos de um segundo!' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: para que serve o DNS?', guia: 'É a agenda da internet. Eu digito o nome do site, e ela diz o número da casa. Se a agenda for trocada, eu caio no lugar errado.' },
  ] },
  5: { nome: 'As portas com número', curto: 'Cada serviço tem a sua', conc: ['c5a', 'c5b', 'c5c'], passos: [
    { t: 'conta', ti: 'Uma casa, várias portas', arte: 'portas', txt: ['Um computador é uma casa com **muitas portas**, e cada porta tem um número.', 'Cada serviço atende na sua: uma para o site, outra para o e-mail.'], b: 'Quero ver' },
    { t: 'conta', ti: 'As mais famosas', arte: 'portas', txt: ['**443** é a dos sites com cadeado. **25** é a do carteiro de e-mail.', '**22** é a do técnico, que cuida da casa de longe. Não precisa decorar!'], b: 'Tá bom' },
    { t: 'cartoes', ti: 'Bata na porta certa', fala: 'Você quer visitar um site com cadeado. Qual porta?', itens: [['porta', 'E-mail', 25, 0, '#a9535a'], ['porta', 'Site', 443, 0, '#2f6470'], ['porta', 'Técnico', 22, 0, '#7b5a55']], certo: 1, sim: 'Toc, toc! Pode entrar, é a 443.', nao: 'Essa atende outra coisa. Procure a do site.' },
    { t: 'cartoes', ti: 'E o técnico?', fala: 'O técnico precisa cuidar da casa de longe. Qual porta ele usa?', itens: [['porta', 'Técnico', 22, 0, '#7b5a55'], ['porta', 'Site', 443, 0, '#2f6470'], ['porta', 'E-mail', 25, 0, '#a9535a']], certo: 0, sim: 'Isso! E ela precisa de uma chave muito boa.', nao: 'Quase! Olha o nome embaixo da porta.' },
    { t: 'escolha', c: 'c5a', ti: 'Então, uma porta é...', ops: ['A entrada numerada de um serviço', 'Um cabo azul', 'Um botão do teclado'], sim: 'Isso! Cada serviço atende na sua.', nao: 'Pensa na casa com várias portas numeradas.' },
    { t: 'conta', ti: 'Porta esquecida', arte: 'portaaberta', txt: ['Olha a porta **23**. É de um jeito bem antigo de controlar computador, e ninguém usa mais aqui.', 'Mas ela ficou aberta. É assim que nasce uma brecha!'], b: 'Fecha isso!' },
    { t: 'cartoes', ti: 'Qual fechar?', fala: 'A casa só tem um site. Qual porta aberta está sobrando?', itens: [['porta', 'Site', 443, 1, '#2f6470'], ['porta', 'Controle antigo', 23, 1, '#c4452f'], ['porta', 'E-mail', 25, 0, '#a9535a']], certo: 1, sim: 'Isso! Ninguém usa, então fecha.', nao: 'Essa está em uso ou já está fechada. Procure a que sobrou.' },
    { t: 'escolha', c: 'c5b', ti: 'Por que fechar?', ops: ['São menos lugares para vigiar', 'Fica mais bonito', 'Economiza tinta'], sim: 'Isso! Menos porta, menos preocupação.', nao: 'Pensa em quem cuida da casa à noite.' },
    { t: 'escolha', c: 'c5c', ti: 'A 443 está aberta!', perg: 'O site da padaria está com a 443 aberta. É um problema?', ops: ['Não: é por ela que os clientes entram', 'Sim, tem que fechar tudo', 'Sim, 443 dá azar'], sim: 'Isso! Porta aberta só é brecha se sobra ou está sem proteção.', nao: 'Se fechar essa, como os clientes visitam o site?' },
    { t: 'separar', ti: 'Deixa ou fecha?', fala: 'Você cuida desta casa. O que faz com cada porta?', cestos: ['Deixa aberta', 'Fecha'], itens: [['A do site da loja, com cadeado', 0, 'Deixa! Os clientes usam.'], ['Uma de teste que esqueceram', 1, 'Fecha! Teste acabou, porta fechada.'], ['A do controle antigo, sem uso', 1, 'Fecha! Ninguém precisa dela.'], ['A do técnico, aberta para o mundo todo', 1, 'Fecha para o mundo, e deixa só para o técnico.']] },
    { t: 'fecha', ti: 'Feche as que sobram', fala: 'Os clientes só usam a porta da frente. Feche o resto!', abre: ['j1', 'ga', 'so'], cor: 'dia', sim: 'Prontinho! Só a porta da frente, bem cuidada.' },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: por que fechar uma porta que ninguém usa?', guia: 'Cada serviço usa uma porta com número. Se ninguém usa uma delas, ela só serve para alguém entrar sem ser notado. Então é melhor fechar.' },
  ] },
  6: { nome: 'A carta fechada', curto: 'O que o cadeado do site faz', conc: ['c6a', 'c6b', 'c6c'], passos: [
    { t: 'conta', ti: 'O cartão-postal', arte: 'postal', txt: ['Lembra que a mensagem passa por muitas mãos?', 'Sem proteção, ela é um cartão-postal: **qualquer um no caminho lê**.'], b: 'Minha senha não!' },
    { t: 'conta', ti: 'O envelope lacrado', arte: 'envelope', txt: ['Com o cadeado, a mensagem vai em um envelope lacrado.', 'O nome disso é **HTTPS**. É o que aparece no começo do endereço do site.'], b: 'Bem melhor' },
    { t: 'cartoes', ti: 'Como mandar a senha?', fala: 'Você vai mandar a sua senha. Qual escolhe?', itens: [['postal', 'Cartão-postal'], ['envelope', 'Envelope lacrado']], certo: 1, sim: 'Isso! Senha só viaja fechada.', nao: 'Olha o postal: dá para ler a senha!' },
    { t: 'conta', ti: 'Letras embaralhadas', arte: 'cadeado', txt: ['Como se lacra uma mensagem? **Embaralhando** as letras.', 'Só quem tem a chave desembaralha. O nome disso é **criptografia**.'], b: 'Quero tentar!' },
    { t: 'escolha', ti: 'Desembaralhe!', perg: 'O segredo é voltar uma letra no alfabeto. O que quer dizer "HBUP"?', ops: ['GATO', 'PATO', 'BOLO'], sim: 'Isso! H volta para G, B para A... Você quebrou o código!', nao: 'Comece pelo H. Que letra vem antes dele?' },
    { t: 'escolha', c: 'c6c', ti: 'Criptografar é...', ops: ['Embaralhar para só quem tem a chave ler', 'Apagar a mensagem', 'Imprimir a mensagem'], sim: 'Isso! A de verdade é bem mais difícil que a do gato.', nao: 'Lembra do que fizemos com as letras de GATO.' },
    { t: 'escolha', c: 'c6a', ti: 'O cadeado serve para...', ops: ['Ninguém ler a mensagem no caminho', 'Provar que a loja é honesta', 'Deixar o site rápido'], sim: 'Isso! Ele protege a **viagem**.', nao: 'Pensa no envelope: ele protege quando?' },
    { t: 'conta', ti: 'O golpista tem envelope', arte: 'disfarce', txt: ['Atenção! O golpista também pode usar envelope lacrado.', 'O cadeado diz que a carta vai **fechada**. Não diz que quem recebe é **honesto**.'], b: 'Boa pegadinha' },
    { t: 'cartoes', ti: 'Onde pôr a senha?', fala: 'O seu banco é bancodaserra.exemplo. Onde é seguro entrar?', itens: [['barra', 'https://bancodaserrra.exemplo'], ['barra', 'http://bancodaserra.exemplo'], ['barra', 'https://bancodaserra.exemplo'], ['barra', 'https://bancodaserra-login.exemplo']], certo: 2, sim: 'Isso! Tem o s do https e o nome está certinho.', nao: 'Confira duas coisas: o https e o nome, letra por letra.' },
    { t: 'escolha', c: 'c6b', ti: 'Tem cadeado, e aí?', perg: 'Uma loja desconhecida tem cadeado. Posso confiar?', ops: ['Ainda não: confiro o nome e quem é', 'Sim, cadeado é prova', 'Sim, se a foto for bonita'], sim: 'Isso! Cadeado é só o começo.', nao: 'O golpista também pode ter cadeado, lembra?' },
    { t: 'separar', ti: 'Verdade ou lorota?', fala: 'Um amigo falou isto. É verdade?', cestos: ['Verdade', 'Lorota'], itens: [['Com HTTPS, a mensagem vai fechada', 0, 'Verdade! Envelope lacrado.'], ['Todo site com cadeado é honesto', 1, 'Lorota! Golpista também usa.'], ['Sem o s do https, não digito senha', 0, 'Verdade! Ótima regra.'], ['Se a página é bonita, é segura', 1, 'Lorota! Beleza se copia.']] },
    { t: 'explica', ti: 'Agora você me ensina', perg: 'Conta para uma criança: o que o cadeado do site faz?', guia: 'Ele fecha a mensagem em um envelope, embaralhando as letras, para ninguém ler no caminho. Mas não prova que o site é honesto, então eu confiro o nome.' },
  ] },
  7: { nome: 'A missão da serra', curto: 'Juntar tudo que você viu', conc: ['c7a', 'c7b'], passos: [
    { t: 'conta', ti: 'Sua primeira missão', arte: 'casa', txt: ['A dona da **Padaria da Serra** está preocupada com o site dela e chamou você!', 'É tudo de mentirinha, mas o passo a passo é o de uma hacker ética de verdade.'], b: 'Aceito a missão' },
    { t: 'escolha', c: 'c1c', ti: 'Antes de tudo', perg: 'Qual é a primeira coisa a fazer?', ops: ['Pedir a autorização por escrito', 'Sair testando tudo', 'Contar para os amigos'], sim: 'Isso! Sem papel assinado, nada feito.', nao: 'Lembra da regra de ouro?' },
    { t: 'conta', ti: 'O que está no papel', arte: 'papel', txt: ['A dona assinou! No papel está escrito: "Pode testar **só o site da padaria**".', 'Essa lista do que pode se chama **escopo**.'], b: 'Só o site' },
    { t: 'separar', ti: 'Está no escopo?', fala: 'O papel diz: só o site da padaria.', cestos: PODE, itens: [['O site da padaria', 0, 'Pode! Está no papel.'], ['O e-mail da dona', 1, 'Não está no papel.'], ['O site da loja vizinha', 1, 'Nem é dela!'], ['A página de pedidos do site', 0, 'Pode! Faz parte do site.']] },
    { t: 'escolha', c: 'c7a', ti: 'Então, escopo é...', ops: ['A lista do que o dono deixou testar', 'Um tipo de lupa', 'O preço do serviço'], sim: 'Isso! Fora da lista, não se mexe.', nao: 'Pensa no que estava escrito no papel.' },
    { t: 'cartoes', ti: 'Qual é a casa?', fala: 'Ache o endereço do site padaria.exemplo.', agenda: [['padaria.exemplo', '203.0.113.7'], ['loja.exemplo', '203.0.113.70'], ['escola.exemplo', '203.0.113.20']], itens: [['cabana', '203.0.113.70'], ['cabana', '203.0.113.20'], ['cabana', '203.0.113.7'], ['cabana', '203.0.113.77']], certo: 2, sim: 'Achou! O DNS ajudou.', nao: 'Olha a linha da padaria na agenda.' },
    { t: 'cartoes', ti: 'Olhe as portas', fala: 'O site só precisa de uma porta. Qual está sobrando?', itens: [['porta', 'Site', 443, 1, '#2f6470'], ['porta', 'E-mail', 25, 0, '#a9535a'], ['porta', 'Teste antigo', 8080, 1, '#c4452f']], certo: 2, sim: 'Primeira brecha! Um teste antigo que esqueceram.', nao: 'Essa está certa. Procure uma aberta que ninguém usa.' },
    { t: 'acha', ti: 'Olhe com calma', fala: 'Tem mais uma brecha nesta casinha. Cadê?', alvo: 'ta', cor: 'manha', sim: 'Segunda brecha! A senha ficou à vista.' },
    { t: 'escolha', ti: 'Achei a senha à vista', perg: 'Você já sabe que a senha está exposta. E agora?', ops: ['Paro e anoto para contar à dona', 'Uso a senha para ler os pedidos', 'Troco a senha sem avisar'], sim: 'Isso! Provou o problema, parou. Os dados dos clientes não são seus.', nao: 'Pensa: a dona ia gostar disso?' },
    { t: 'conta', ti: 'O relatório', arte: 'papel', txt: ['Agora vem a parte que vale o seu pagamento: o **relatório**.', 'Ele conta três coisas: **o que** achei, **qual o risco** e **como fechar**.'], b: 'Vou escrever' },
    { t: 'separar', ti: 'Vai no relatório?', fala: 'O que você coloca no papel para a dona?', cestos: ['Vai', 'Fica fora'], itens: [['"A porta de teste está aberta"', 0, 'Vai! É o que você achou.'], ['"Alguém pode entrar por ela"', 0, 'Vai! É o risco.'], ['Fofoca sobre os clientes', 1, 'Fora! Isso não se olha nem se conta.'], ['"Feche a porta e troque a senha"', 0, 'Vai! É como fechar.']] },
    { t: 'escolha', c: 'c7b', ti: 'Um bom relatório tem...', ops: ['O que achei, o risco e como fechar', 'Só um "achei!"', 'A senha de todo mundo'], sim: 'Isso! Assim a dona consegue consertar.', nao: 'São três coisas. O que ajuda a dona a consertar?' },
    { t: 'fecha', ti: 'Ajude a fechar', fala: 'A dona leu e pediu ajuda. Feche as brechas!', abre: ['ta', 'j2'], cor: 'tarde', sim: 'Padaria segura! Missão cumprida, detetive.' },
    { t: 'explica', ti: 'Conte a sua missão', perg: 'O que uma hacker ética faz, do começo ao fim?', guia: 'Pede autorização, vê o escopo, procura brechas sem estragar nada, escreve o relatório e ajuda a fechar.' },
  ] },
};
export const ULTIMA = Object.keys(AULAS).length;
export const ANO = [['Janeiro', 'Como a internet funciona'], ['Fevereiro', 'Senhas, golpes e proteção'], ['Março', 'Como um site é por dentro'], ['Abril', 'Por que as brechas aparecem'], ['Maio', 'Suas primeiras brechas de treino'], ['Junho', 'Abrir brechas simples sozinha'], ['Julho', 'Ferramentas de verdade, no computador'], ['Agosto', 'Laboratórios de treino'], ['Setembro', 'Laboratórios mais espertos'], ['Outubro', 'Escrever o relatório'], ['Novembro', 'Conhecer os programas que pagam'], ['Dezembro', 'Sua missão final']];
