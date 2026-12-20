/* =====================================================================
   CONTEÚDO DO SITE — tudo o que aparece escrito fica neste arquivo.
   Para mudar um texto, é só editar entre as aspas e salvar.

   Dicas rápidas
   - Cada gaveta do móvel é um item da lista GAVETAS, na ordem do móvel.
   - "etiqueta" é o que vai no papelzinho da gaveta. O "|" quebra a linha.
   - Campo vazio ('') ou apagado não aparece no site.
   - "apuracao: true" põe o carimbo EM APURAÇÃO: use enquanto faltar
     material daquela gaveta. Quando tiver, troque para false.
   - Imagens das galerias ficam em js/galerias.js (lista gerada) e em
     img/projetos/<nome-da-gaveta>/.
   - Os títulos das gavetas e dos cases são os do mapa do site que o
     Filipe mandou.
   ===================================================================== */

window.SITE = {
  nome: 'Filipe Frossard Papini',
  apelido: 'Didi',
  funcao: 'Jornalista, fotógrafo e estrategista de conteúdo',
  cidade: 'Belo Horizonte, MG',
  foto: 'img/fotos/filipe.jpg',          // troque pela foto nova (formato retrato 3x4)
  email: 'filipedidi@gmail.com',          // CONFIRMAR: é o e-mail do "About me" de 2016
  redes: [
    // { nome: 'LinkedIn', url: 'https://www.linkedin.com/in/...' },
    // { nome: 'Instagram', url: 'https://www.instagram.com/...' },
    // { nome: 'X (Twitter)', url: 'https://x.com/FilipeDidi' },
  ],
  whatsapp: '',                            // só números com DDI e DDD, ex.: '5531999999999'
};

/* ---------------------------------------------------------------------
   SOBRE
   --------------------------------------------------------------------- */
window.SOBRE = {
  quemSou: {
    chamada: '',   // frase grande opcional antes dos parágrafos
    paragrafos: [
      'Sou o Filipe Frossard Papini, o Didi para os amigos. Jornalista formado pela UNIBH em 2012 e fotógrafo formado pela Escola Metrópole em 2014, também sou autodidata e ferrenho estudioso de comunicação digital.',
      'Escrevo sobre futebol francês desde 2007, quando criei o BrasiLyonnais. Depois colaborei com o blog do Lédio Carmona e com o portal Os Geraldinos, da Placar, e assinei o C’est Le Foot no Globoesporte.com. Também trabalhei com áudio: fiz parte do Le Podcast du Foot, comentei futebol na webrádio Futebol Plus e escrevi pílulas para a Rádio Globo de São Paulo.',
      'Do outro lado do balcão, fui assessor de imprensa de jogadores de futebol pela Francis Melo e trabalhei na comunicação interna do metrô de BH. Fui editor regional da fanpage da Cerveja Kaiser, moderei conteúdo na Studio Sol e, como analista digital da FSB, prestei consultoria para o jornal Hoje em Dia.',
      'No mercado de apostas esportivas, liderei o conteúdo da Yolo Group, dona da Sportsbet.io, e fui gerente de conteúdo na multinacional Rivalo. Fui ainda redator principal do Grupo H2.',
      'Cada trabalho virou uma gaveta deste móvel. Pode abrir à vontade.',
    ],
    // Crachás da seção "Por onde passei". "gaveta" liga o crachá à gaveta do móvel.
    crachas: [
      { nome: 'Rivalo', papel: 'Gerente de conteúdo', gaveta: 'rivalo' },
      { nome: 'Grupo H2', papel: 'Redator principal', gaveta: 'grupo-h2' },
      { nome: 'Yolo Group', papel: 'Líder de conteúdo', gaveta: 'yolo-group' },
      { nome: 'PRO Brasil', papel: 'Conteúdo para marcas', gaveta: 'pro-brasil' },
      { nome: 'FSB', papel: 'Consultor digital', gaveta: 'fsb' },
      { nome: 'Hoje em Dia', papel: 'Estratégia e redação', gaveta: 'hoje-em-dia' },
      { nome: 'Globoesporte.com', papel: 'Colunista', gaveta: 'cest-le-foot' },
      { nome: 'Sou BH', papel: 'Social media e blogueiro', gaveta: 'sou-bh' },
      { nome: 'Studio Sol', papel: 'Moderação de conteúdo', gaveta: 'studio-sol' },
      { nome: 'Doentes por Futebol', papel: 'Cofundador', gaveta: 'doentes-por-futebol' },
      { nome: 'Cerveja Kaiser', papel: 'Editor regional', gaveta: 'kaiser' },
      { nome: 'CBTU · Metrô BH', papel: 'Comunicação', gaveta: 'cbtu' },
      { nome: 'Francis Melo', papel: 'Assessor de imprensa', gaveta: 'francis-melo' },
      { nome: 'Rádio Globo SP', papel: 'Pílulas de esporte', gaveta: 'esporte-globo' },
    ],
  },

  // Viram as notícias do jornal "A Gazeta do Didi". "credito" vai embaixo da foto.
  curiosidades: [
    { chapeu: 'Paixão francesa', titulo: 'Torcedor do Lyon mantém blog sobre o clube desde 2007',
      texto: 'Virou torcedor vendo pela TV o Lyon de Juninho Pernambucano, Benzema e Fred. Na comunidade do clube no Orkut, era ele quem avisava a turma sobre jogos e transmissões, e foi daí que nasceu o BrasiLyonnais.' },
    { chapeu: 'Acervo', titulo: 'Coleciona camisas de times de futebol',
      texto: 'No texto de apresentação que escreveu em 2016, ele se definia como “torcedor do Lyon e colecionador de camisas de times”.' },
    { chapeu: 'Diploma em dobro', titulo: 'Jornalista de formação, fotógrafo também',
      texto: 'Formou-se em Jornalismo pela UNIBH em 2012 e em Fotografia pela Escola Metrópole em 2014.' },
    { chapeu: 'Flagrante', titulo: 'Foi à TV de camisa da Itália falar de futebol',
      texto: 'A entrevista saiu em março de 2013, no programa Rede Social Esporte Clube, da BH News TV. O assunto era o Doentes por Futebol, projeto do qual ele foi cofundador.',
      foto: 'img/projetos/doentes-por-futebol/mini/fpdpf.webp', credito: 'Reprodução/BH News TV' },
    { chapeu: 'Pioneirismo', titulo: 'Fez parte do primeiro podcast brasileiro sobre futebol francês',
      texto: 'Em 2013, o Le Podcast du Foot saía toda semana, com ele e mais dois colegas falando da Ligue 1.' },
    { chapeu: 'Variedades', titulo: 'Já escreveu sobre Tamagotchi, Masterchef e apps de paquera',
      texto: 'Foi em 2016, no site do jornal Hoje em Dia, onde também fez a lista dos 100 perfis com mais seguidores no Instagram.' },
    { chapeu: 'Assinatura', titulo: 'Para os amigos, é o Didi',
      texto: 'O apelido virou e-mail e arroba. Se alguém chamar “Didi” numa redação, pode ser com ele.' },
  ],
};

/* ---------------------------------------------------------------------
   CASES — a pasta sanfonada em cima do móvel.
   "aba" é o texto curto da aba colorida.
   Campos do case: desafio, feito, resultado (cada um é um parágrafo).
   "numero" é o número em destaque. "gavetas" liga às gavetas do móvel.
   --------------------------------------------------------------------- */
window.CASES = [
  {
    slug: 'patrocinio-rivalo', aba: 'Rivalo', cor: '#d9452f',
    titulo: 'O maior patrocínio esportivo coletivo da história na Rivalo',
    onde: 'Rivalo', papel: 'Gerente de conteúdo',
    resumo: 'Como gerente de conteúdo da Rivalo, participei do maior patrocínio esportivo coletivo da história da marca.',
    desafio: '', feito: '', resultado: '',
    apuracao: true, gavetas: ['rivalo'],
  },
  {
    slug: 'sportsbet-io', aba: 'Sportsbet.io', cor: '#2fae5a',
    titulo: 'A bet mais descolada do Brasil no Sportsbet.io',
    onde: 'Sportsbet.io · Yolo Group', papel: 'Líder de conteúdo',
    resumo: 'Na Sportsbet.io, uma das frentes de conteúdo foi a parceria com o streamer Cid Cidoso, na Twitch.',
    desafio: '', feito: '', resultado: '',
    video: { src: 'midia/sportsbet-cid-1-ano.mp4', poster: 'img/projetos/yolo-group/cid-1-ano.jpg', legenda: 'A festa de um ano da parceria da Sportsbet.io com o Cid Cidoso, na Twitch. Contém palavrões.' },
    apuracao: true, gavetas: ['yolo-group'],
  },
  {
    slug: 'bet-sem-bet', aba: 'Bet sem bet', cor: '#e8862a',
    titulo: 'Falando de bet sem falar de bet. E engajando muito!',
    onde: '', papel: '',
    resumo: 'Como fazer uma marca de apostas virar assunto sem que cada post seja um anúncio de odd.',
    desafio: '', feito: '', resultado: '',
    apuracao: true, gavetas: [],
  },
  {
    slug: 'futebol-frances', aba: 'Futebol francês', cor: '#3a78c2',
    titulo: 'O blog mais relevante de futebol francês já feito no Brasil',
    onde: 'C’est Le Foot · Globoesporte.com / SporTV', papel: 'Colunista',
    resumo: 'O C’est Le Foot era o meu espaço no site do SporTV e do Globoesporte.com para pensar e escrever sobre futebol francês. Os textos circulavam nas redes do Globo Esporte e chegavam à capa do portal.',
    desafio: 'Futebol francês é assunto de nicho no Brasil, e os textos precisavam interessar também a quem nunca tinha visto um jogo da Ligue 1.',
    feito: 'Escolhia pautas com um pé no Brasil ou com cara de curiosidade, como a camisa do PSG em homenagem ao Brasil e o humorista que ganhou vaga no time do Montpellier.',
    resultado: 'Só o post sobre a camisa do PSG passou de 5,6 mil reações e 100 comentários na página do Globo Esporte no Facebook.',
    numero: { valor: '5,6 mil', legenda: 'reações em um único post do Globo Esporte' },
    galeria: 'cest-le-foot', gavetas: ['cest-le-foot', 'brasilyonnais', 'ledio-carmona', 'os-geraldinos'],
  },
  {
    slug: 'podcast', aba: 'Podcast', cor: '#8156b8',
    titulo: 'Fiz podcast quando ninguém sabia o que era isso',
    onde: 'Le Podcast du Foot', papel: 'Integrante',
    resumo: 'Em 2013, o Le Podcast du Foot saía toda semana, comigo e mais dois colegas falando de Ligue 1. Foi o primeiro podcast brasileiro só sobre futebol francês, e até hoje é o único.',
    desafio: '', feito: '', resultado: '',
    apuracao: true, gavetas: ['le-podcast-du-foot'],
  },
  {
    slug: 'kaiser', aba: 'Kaiser', cor: '#c8302b',
    titulo: 'Disrupção total do modo de conversar da Cerveja Kaiser',
    onde: 'Cerveja Kaiser · agência F.biz', papel: 'Editor regional (Minas Gerais)',
    resumo: 'Em 2012, a Kaiser largou o “curta e compartilhe” e passou a conversar com sotaque nas redes. Fui um dos editores regionais e fiquei com Minas Gerais.',
    desafio: 'A marca queria fugir do papo genérico de cerveja nas redes, aquele cheio de meme e de “uhul, é sexta-feira”.',
    feito: 'Escrevi posts com a cara de Belo Horizonte: boteco, clássico mineiro, Mercado Central, Feira Hippie, truco, sinuca e muito “trem bão”.',
    resultado: 'A fanpage chegou a 100 mil curtidas antes do previsto e comemorou o número em 5 de junho de 2012, Dia da Cerveja Brasileira.',
    numero: { valor: '100 mil', legenda: 'curtidas antes do previsto' },
    galeria: 'kaiser', gavetas: ['kaiser'],
  },
  {
    slug: 'pinterest', aba: 'Pinterest', cor: '#d65a91',
    titulo: '12% dos cliques do portal inteiro vindo pelo Pinterest',
    onde: '', papel: '',
    resumo: 'O Pinterest chegou a trazer 12% dos cliques de todo o portal.',
    desafio: '', feito: '', resultado: '',
    numero: { valor: '12%', legenda: 'dos cliques do portal inteiro vindos do Pinterest' },
    apuracao: true, gavetas: [],
  },
];

/* ---------------------------------------------------------------------
   GAVETAS — o portfólio, na ordem do móvel (da esquerda para a direita,
   de cima para baixo).
   Campos úteis:
     categoria, periodo, papel, onde ........ ficha técnica
     resumo .................................. texto de abertura
     texto: [ ... ] .......................... parágrafos
     numeros: [{valor, legenda}] ............. números em destaque
     citacao: {texto, autor} ................. frase em destaque
     galeria: 'nome' ......................... imagens de js/galerias.js
     video / audio ........................... arquivos em midia/
     pautas: [{data, titulo}] ................ lista de matérias
     links: [{texto, url}] ................... botões para fora do site
   --------------------------------------------------------------------- */
window.GAVETAS = [
  {
    slug: 'fotografia', etiqueta: 'Fotografia',
    titulo: 'Fotografia profissional',
    categoria: 'Fotografia', papel: 'Fotógrafo', onde: 'Formação pela Escola Metrópole (2014)',
    resumo: 'Também sou fotógrafo, formado pela Escola Metrópole, em Belo Horizonte, em 2014.',
    texto: ['Aqui vai ficar uma seleção das minhas fotos.'],
    apuracao: true,
  },
  {
    slug: 'kaiser', etiqueta: 'Cerveja|Kaiser',
    titulo: 'Projeto Fanpage da Kaiser',
    categoria: 'Redes sociais', periodo: '2012 a 2013', papel: 'Editor regional (Minas Gerais)', onde: 'Fanpage da Cerveja Kaiser · agência F.biz',
    resumo: 'Fui um dos editores regionais da fanpage da Cerveja Kaiser e falava com Minas Gerais do jeito mineiro.',
    texto: [
      'Em 2012, a Kaiser decidiu deixar de lado o “curta e compartilhe” e conversar nas redes com sotaque. Cada região do país ganhou um editor, e Minas ficou comigo.',
      'Eu criava as pautas e escrevia os posts para Belo Horizonte. Falei de clássico mineiro, Mercado Central, Feira Hippie, Duelo de MCs, Copa Kaiser e do título de Capital Nacional do Boteco.',
      'A fanpage chegou a 100 mil curtidas antes do previsto, e a marca comemorou em 5 de junho de 2012, Dia da Cerveja Brasileira.',
    ],
    numeros: [{ valor: '100 mil', legenda: 'curtidas antes do previsto' }, { valor: '70', legenda: 'posts guardados nesta gaveta' }],
    galeria: 'kaiser', case: 'kaiser',
  },
  {
    slug: 'todo-dia-um-album', etiqueta: 'Todo Dia|um Álbum',
    titulo: 'Crítica musical: “Todo Dia um Álbum”',
    categoria: 'Crítica musical', papel: 'Redator', onde: 'Projeto colaborativo Todo Dia um Álbum',
    resumo: 'Também escrevi sobre música: fui um dos redatores do “Todo Dia um Álbum”, um projeto colaborativo de crítica musical.',
    texto: ['Estou juntando as resenhas que escrevi para o projeto.'],
    apuracao: true,
  },
  {
    slug: 'ledio-carmona', etiqueta: 'Blog do|Lédio Carmona',
    titulo: 'Publicações no blog do jornalista Lédio Carmona',
    categoria: 'Blog esportivo', periodo: '2010', papel: 'Colaborador', onde: 'Blog Jogo Aberto · SporTV / globo.com',
    resumo: 'O blog do Lédio Carmona, comentarista do SporTV, publicava textos de colaboradores, e eu fui um deles.',
    texto: [
      'Escrevia principalmente sobre futebol francês: a temporada do Lyon, o título do Marseille, as zebras da Ligue 1 e quem era o Ederson, brasileiro que fazia sucesso na França.',
      'Também escrevi sobre futebol brasileiro, como o Atlético-MG e o Santos dos Meninos da Vila. Um dos posts ganhou destaque na capa do Globoesporte.com.',
    ],
    numeros: [{ valor: '12', legenda: 'posts guardados nesta gaveta' }],
    galeria: 'ledio-carmona',
  },
  {
    slug: 'futebol-plus', etiqueta: 'Rádio|Futebol Plus',
    titulo: 'Comentarista na Rádio Futebol Plus',
    categoria: 'Rádio', papel: 'Comentarista', onde: 'Webrádio Futebol Plus',
    resumo: 'Fui comentarista na webrádio Futebol Plus.',
    texto: ['Os áudios dessa fase ainda estão sendo garimpados.'],
    apuracao: true,
  },
  {
    slug: 'esporte-globo', etiqueta: 'Esporte@|Globo',
    titulo: 'Esporte@Globo: pílulas para a Rádio Globo de São Paulo',
    categoria: 'Rádio', papel: 'Redator', onde: 'Programa Esporte@Globo · Rádio Globo São Paulo',
    resumo: 'Escrevia pílulas para o programa Esporte@Globo, da Rádio Globo de São Paulo. São textos curtos, feitos para serem lidos no ar.',
    texto: ['Os roteiros e os áudios das pílulas ainda vão entrar aqui.'],
    apuracao: true,
  },
  {
    slug: 'os-geraldinos', etiqueta: 'Os|Geraldinos',
    titulo: 'Portal “Os Geraldinos”, da Revista Placar',
    categoria: 'Portal esportivo', periodo: '2011', papel: 'Colunista de futebol francês', onde: 'Os Geraldinos · Placar.com.br',
    resumo: 'No portal Os Geraldinos, da Revista Placar, eu era o colunista de futebol francês.',
    texto: [
      'Escrevi sobre as camisas novas da seleção francesa, a crise no elenco do Lyon, os jogadores mais bem pagos da França, o “doblete” do Lille e a chegada de Benzema aos holofotes.',
    ],
    numeros: [{ valor: '7', legenda: 'textos nesta gaveta' }],
    galeria: 'os-geraldinos',
  },
  {
    slug: 'le-podcast-du-foot', etiqueta: 'Le Podcast|du Foot',
    titulo: 'Le Podcast du Foot: o 1º e único podcast de futebol francês',
    categoria: 'Podcast', papel: 'Integrante', onde: 'Le Podcast du Foot',
    resumo: 'Fiz parte do Le Podcast du Foot, o primeiro podcast brasileiro dedicado ao futebol francês.',
    texto: [
      'Em 2013, saía um episódio por semana. Eu e mais dois colegas, que entendem muito de futebol francês, conversávamos sobre a Ligue 1.',
      'Faltam os episódios e os links, que estão sendo organizados.',
    ],
    apuracao: true, case: 'podcast',
  },
  {
    slug: 'brasilyonnais', etiqueta: 'Brasi|Lyonnais',
    titulo: 'BrasiLyonnais: duas décadas de site',
    categoria: 'Site e blog', periodo: 'Desde 2007', papel: 'Criador e editor', onde: 'BrasiLyonnais',
    resumo: 'Sou torcedor do Lyon e criei o BrasiLyonnais, o único blog sobre o clube no Brasil, no ar desde 2007.',
    texto: [
      'Virei torcedor vendo pela TV aquele Lyon ofensivo, no 4-3-3, com Juninho Pernambucano, Benzema e Fred. Fui procurar a comunidade do clube no Orkut e, quando vi, era eu quem avisava a turma sobre jogos e transmissões. O blog nasceu daí.',
      'Em 2013, saía post praticamente toda semana, e quem procurava “blog do Lyon” no Google encontrava o BrasiLyonnais em primeiro lugar.',
      'Em 2010, o Lédio Carmona, comentarista do SporTV, contou no blog dele que lia o BrasiLyonnais quase todo dia.',
    ],
    citacao: { texto: 'Blog especializado no Lyon (…) muito bem produzido pelo amigo Filipe Frossard Papini.', autor: 'Lédio Carmona, no blog do SporTV, em 8/3/2010' },
    links: [],   // ex.: { texto: 'Visitar o BrasiLyonnais', url: 'https://...' }
  },
  {
    slug: 'cest-le-foot', etiqueta: 'C’est|Le Foot',
    titulo: 'C’est Le Foot (blog no portal da Globo.com)',
    categoria: 'Blog esportivo', periodo: '2016', papel: 'Colunista', onde: 'Globoesporte.com / SporTV',
    resumo: 'O C’est Le Foot era o meu espaço no site do SporTV e do Globoesporte.com para pensar e escrever sobre futebol francês.',
    texto: [
      'Os textos circulavam pelas redes do Globo Esporte e apareciam na capa do portal, na área de opinião. O post sobre a camisa do PSG em homenagem ao Brasil passou de 5,6 mil reações no Facebook.',
    ],
    numeros: [{ valor: '5,6 mil', legenda: 'reações em um único post' }],
    galeria: 'cest-le-foot', case: 'futebol-frances',
  },
  {
    slug: 'studio-sol', etiqueta: 'Studio|Sol',
    titulo: 'Studio Sol: Cifra Club e Letras.mus.br',
    categoria: 'Moderação de conteúdo', papel: 'Moderador de conteúdo', onde: 'Studio Sol · Cifra Club e Letras.mus.br',
    resumo: 'Passei um período moderando conteúdo para a Studio Sol, a empresa que cuida de sites como o Cifra Club e o Letras.mus.br.',
    texto: [],
    apuracao: true,
  },
  {
    slug: 'francis-melo', etiqueta: 'Francis|Melo',
    titulo: 'Assessoria de jogadores de futebol: Francis Melo',
    categoria: 'Assessoria de imprensa', periodo: '2011 a 2013', papel: 'Assessor de imprensa', onde: 'Francis Melo Assessoria de Imprensa',
    resumo: 'Pela Francis Melo Assessoria de Imprensa, cuidei da comunicação de jogadores e treinadores de futebol no Brasil e na Europa.',
    texto: [
      'Eu escrevia os releases publicados no site da assessoria e enviados à imprensa: entrevistas, bastidores, recuperação de lesão, convocação para a Seleção e até as férias dos atletas.',
      'Passaram pelo meu teclado Ederson (Lyon), Neto (Fiorentina e Seleção), Jonathan (Inter de Milão), Kléber (Porto), Guerrón (Atlético-PR), Arouca (Santos), Rafael Moura (Fluminense), o técnico Marcelo Oliveira e outros nomes.',
      'Em 2013, a assessoria também cuidou da imprensa de uma feira de esportes em Belo Horizonte. Na semana do evento, era eu quem organizava os entrevistados dos programas de TV.',
    ],
    numeros: [{ valor: '73', legenda: 'releases nesta gaveta' }, { valor: '4', legenda: 'países: Brasil, França, Itália e Portugal' }],
    galeria: 'francis-melo',
  },
  {
    slug: 'cbtu', etiqueta: 'CBTU|Metrô BH',
    titulo: 'CBTU: Comunicação interna do metrô de Belo Horizonte',
    categoria: 'Comunicação interna', periodo: '2012', papel: 'Equipe de comunicação', onde: 'CBTU · Metrô BH',
    resumo: 'Na equipe de comunicação da CBTU, a companhia que opera o metrô de Belo Horizonte, eu fiz de tudo.',
    texto: [
      'Fazia releases, matérias para o Jornal Metrô BH, transcrição de sonoras, campanhas internas e até rádio. Entre as pautas estavam a Maratona da Linha Verde, o Shopping Estação BH, o convênio com a UFMG, as campanhas de saúde nas estações, o Festival de Arte Negra e os projetos ambientais do metrô.',
    ],
    numeros: [{ valor: '5', legenda: 'edições do Jornal Metrô BH (fev. a jun. de 2012)' }],
    jornal: 'cbtu-jornal',
    audio: { src: 'midia/cbtu-radio-trilhos.mp3', titulo: 'Trilhos', legenda: 'Boletim de rádio de 11/6/2012' },
    pautas: [
      { data: '09/02/2012', titulo: 'Campanha no Metrô busca conscientizar usuários de Vilarinho' },
      { data: '13/02/2012', titulo: 'Metrô de BH cria horários especiais para o Carnaval' },
      { data: '15/02/2012', titulo: 'Campanha contra a Aids mobiliza Estação Eldorado' },
      { data: 'Mar/2012', titulo: 'CBTU assina convênio com a UFMG' },
      { data: 'Mar/2012', titulo: 'Dia Mundial da Água na CBTU' },
      { data: 'Mar/2012', titulo: 'Shopping Estação BH: o centro de compras do metrô' },
      { data: 'Abr/2012', titulo: 'BH recebe a 5ª Maratona Linha Verde' },
      { data: 'Abr/2012', titulo: 'Festival de Arte Negra leva exposições ao Metrô' },
      { data: 'Abr/2012', titulo: 'Jovens aprendizes da CBTU concluem oficinas do “Projeto Posso Falar”' },
      { data: 'Abr/2012', titulo: 'Aposentadoria: funcionários da CBTU tiram dúvidas em palestra' },
      { data: '2012', titulo: 'CBTU incentiva o combate ao fumo' },
    ],
  },
  {
    slug: 'doentes-por-futebol', etiqueta: 'Doentes por|Futebol',
    titulo: 'Projeto Doentes por Futebol: do zero ao hype',
    categoria: 'Projeto digital', periodo: '2012 a 2013', papel: 'Cofundador e coordenador da equipe', onde: 'Doentes por Futebol',
    resumo: 'Uma comunidade do Orkut virou fanpage, site e assunto na TV. Coordenei a equipe desde que a fanpage nasceu, em 2012.',
    texto: [
      'O Doentes por Futebol começou em 2004, como uma comunidade do Orkut cheia de gente que entendia muito de futebol. Em 2012, o publicitário Felipe Garcia criou uma fanpage para levar aquele debate para o Facebook e me chamou para coordenar a equipe.',
      'Montei as editorias e escolhi, um por um, quem escrevia melhor sobre cada campeonato. A fanpage fez mil curtidas logo no primeiro dia. Em poucos meses éramos 60 colaboradores espalhados pelo Brasil e pelo mundo, com revisão, arte e marketing, tudo organizado em grupos fechados do Facebook.',
      'No começo de 2013, o projeto ganhou site próprio e a fanpage virou a porta de entrada, com foto, resumo do texto e o link no fim do post. Na mesma época, um vídeo comparando Neymar e Messi, feito por um parceiro e assinado com a marca do Doentes, foi parar no jornal Marca, da Espanha, e em canais como ESPN e SporTV.',
      'Também escrevi crônicas, como “Show do Artista”, sobre a noite de Ronaldinho com a camisa do Galo, em outubro de 2012. Em março de 2013, fui ao programa Rede Social Esporte Clube, da BH News TV, contar a história do projeto.',
    ],
    numeros: [{ valor: '60', legenda: 'colaboradores no Brasil e no exterior' }, { valor: '1 mil', legenda: 'curtidas no primeiro dia de fanpage' }],
    video: { src: 'midia/doentes-por-futebol-tv.mp4', poster: 'img/projetos/doentes-por-futebol/tv.jpg', legenda: 'Rede Social Esporte Clube, BH News TV, 29/3/2013. No trecho, conto como a fanpage virou site.' },
    galeria: 'doentes-por-futebol',
  },
  {
    slug: 'sou-bh', etiqueta: 'Portal|Sou BH',
    titulo: 'Produção de conteúdo para o Portal Sou BH',
    categoria: 'Conteúdo digital', papel: 'Social media e blogueiro', onde: 'Portal Sou BH',
    resumo: 'No portal Sou BH, fui social media e blogueiro: escrevia para o site e cuidava das redes sociais.',
    texto: ['Os posts e os resultados desse trabalho estão sendo reunidos.'],
    apuracao: true,
  },
  {
    slug: 'fsb', etiqueta: 'FSB|Holding',
    titulo: 'Consultor pela FSB Holding, a maior empresa de PR da América Latina',
    categoria: 'Consultoria digital', papel: 'Analista e consultor digital', onde: 'FSB · Belo Horizonte',
    resumo: 'Fui analista digital da FSB em Belo Horizonte.',
    texto: ['Nessa função, prestei consultoria digital para o jornal Hoje em Dia.'],
    relacionadas: ['hoje-em-dia'],
  },
  {
    slug: 'hoje-em-dia', etiqueta: 'Jornal|Hoje em Dia',
    titulo: 'Jornal Hoje em Dia: do planejamento à execução',
    categoria: 'Jornalismo digital', periodo: '2016', papel: 'Consultor digital e redator', onde: 'Jornal Hoje em Dia · via FSB',
    resumo: 'Cheguei ao Hoje em Dia como consultor digital, pela FSB. Pensei a estratégia e também botei a mão na massa: escrevi para o site do jornal.',
    texto: [
      'Eram listas, serviços e matérias de comportamento e tecnologia, como os 100 perfis com mais seguidores no Instagram, os aplicativos que relembravam o Tamagotchi, os apps de paquera para o Dia do Solteiro e os exageros da final do Masterchef.',
    ],
    galeria: 'hoje-em-dia',
    pautas: [
      { data: '2016', titulo: 'Lista: os 100 perfis com mais seguidores no Instagram; Brasil emplaca 9 no ranking' },
      { data: '2016', titulo: 'Aplicativos para smartphones relembram Tamagotchi, sucesso meteórico da década de 90' },
      { data: '2016', titulo: 'No Dia do Solteiro, confira 10 aplicativos que podem te tirar da fossa' },
      { data: '2016', titulo: '6 motivos que tornaram a final do Masterchef exagerada e sensacionalista' },
    ],
    relacionadas: ['fsb'],
  },
  {
    slug: 'pro-brasil', etiqueta: 'PRO|Brasil',
    titulo: 'PRO Brasil (agência de PP): conteúdo para marcas de consumo',
    categoria: 'Publicidade', papel: 'Conteúdo para marcas', onde: 'PRO Brasil · agência de propaganda',
    resumo: 'Na PRO Brasil, agência de propaganda, produzi conteúdo para marcas de consumo.',
    texto: ['Ainda vou escolher as peças que entram aqui.'],
    apuracao: true,
  },
  {
    slug: 'yolo-group', etiqueta: 'Yolo|Group',
    titulo: 'Liderança de conteúdo na Yolo Group: o boom das bets!',
    categoria: 'Apostas esportivas', papel: 'Líder de conteúdo', onde: 'Yolo Group · Sportsbet.io',
    resumo: 'Na Yolo Group, dona da Sportsbet.io, liderei o conteúdo em pleno boom das apostas esportivas no Brasil.',
    texto: [
      'Uma das frentes foi a parceria com o streamer Cid Cidoso, na Twitch.',
    ],
    video: { src: 'midia/sportsbet-cid-1-ano.mp4', poster: 'img/projetos/yolo-group/cid-1-ano.jpg', legenda: 'A festa de um ano da parceria da Sportsbet.io com o Cid Cidoso, na Twitch. Contém palavrões.' },
    case: 'sportsbet-io',
  },
  {
    slug: 'grupo-h2', etiqueta: 'Grupo|H2',
    titulo: 'Redator principal do Grupo H2',
    categoria: 'Redação', papel: 'Redator principal', onde: 'Grupo H2',
    resumo: 'No Grupo H2, fui o redator principal.',
    texto: [],
    apuracao: true,
  },
  {
    slug: 'rivalo', etiqueta: 'Rivalo',
    titulo: 'Gerente de Conteúdo na multinacional Rivalo',
    categoria: 'Apostas esportivas', papel: 'Gerente de conteúdo', onde: 'Rivalo',
    resumo: 'Fui gerente de conteúdo da Rivalo, multinacional de apostas esportivas.',
    texto: ['Lá, participei do maior patrocínio esportivo coletivo da história da marca.'],
    apuracao: true, case: 'patrocinio-rivalo',
  },
];
