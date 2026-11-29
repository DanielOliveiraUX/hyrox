/* =============================================================================
   MODELO EM BRANCO
   -----------------------------------------------------------------------------
   Para criar uma nova academia:
     1. duplique este arquivo com o nome da unidade, ex: lifefit-centro.js
     2. preencha os campos
     3. abra index.html?u=lifefit-centro
   Nenhum outro arquivo precisa ser tocado.

   Tokens que você pode usar DENTRO de qualquer texto, entre chaves:
     {cidade} {marca} {produto} {mesAbertura} {vagasTotal} {restam}
     {precoFundador} {precoCheio} {economiaAno} {difMes} {dif5anos}
     {dataCurta} {dataLonga}
   No título do hero: *texto* pinta com a cor de acento, | quebra a linha.
   ========================================================================== */

window.UNIDADE = {

  marca: {
    nome: '',
    produto: 'Hyrox Studio',
    cidade: '',
    endereco: '',
    whatsapp: '',          // só números, com DDI. ex: 5519999999999
    instagram: '',
    tema: 'dark',          // 'dark' | 'light' | 'auto'
    acento: '#F5BA63'      // troque para dar identidade própria a cada unidade
  },

  oferta: {
    encerraEm: '2027-01-15T23:59:00-03:00',
    mesAbertura: '',
    vagasTotal: 100,
    vagasPreenchidas: 0,
    precoFundador: 0,
    precoCheio: 0,
    economiaAno: 0,        // (precoCheio - precoFundador) * 12
    kit: ''
  },

  hero: {
    titulo: 'Chegou o Hyrox.|*Antes do seu verão.*',
    sub: 'O primeiro estúdio Hyrox completo de {cidade} abre em {mesAbertura}. Oito estações oficiais, coach especializado, academia inclusa.',
    imagem: 'assets/img/hyrox_landingpage_mobile_8.jpg',
    imagemAlt: 'Pista de corrida e trenós dentro de um estúdio Hyrox'
  },

  oque: {
    titulo: 'Não é crossfit. Não é corrida de rua.',
    corpo: [
      'Hyrox é uma prova padronizada: 1 km de corrida, 1 estação de força, oito vezes. A mesma prova em Hamburgo, em Nova York ou aqui.',
      'Isso muda tudo. Seu tempo deixa de ser um número solto na planilha do personal e vira um resultado que dá para comparar e perseguir.',
      'E não tem movimento de ginástica olímpica. Correr, empurrar, puxar, carregar e agachar. Se você faz isso, você faz Hyrox.'
    ],
    imagem: 'assets/img/HTC_Munich.jpg',
    imagemAlt: 'Pista Hyrox vista de baixo'
  },

  estacoes: [
    { n: '01', nome: 'SkiErg',            spec: '1.000 m',        img: '' },
    { n: '02', nome: 'Sled Push',         spec: '50 m',           img: '' },
    { n: '03', nome: 'Sled Pull',         spec: '50 m',           img: '' },
    { n: '04', nome: 'Burpee Broad Jump', spec: '80 m',           img: '' },
    { n: '05', nome: 'Remo',              spec: '1.000 m',        img: '' },
    { n: '06', nome: 'Farmers Carry',     spec: '200 m',          img: '' },
    { n: '07', nome: 'Sandbag Lunges',    spec: '100 m',          img: '' },
    { n: '08', nome: 'Wall Balls',        spec: '100 repetições', img: '' }
  ],

  niveis: [
    { tag: 'Nunca fiz Hyrox', titulo: '', itens: ['', '', ''] },
    { tag: 'Já treino pra competir', titulo: '', itens: ['', '', ''] }
  ],

  // exatamente 4. O primeiro ocupa a célula grande e aceita imagem.
  diferenciais: [
    { icone: 'ph-path',        titulo: '', corpo: '', imagem: 'assets/img/1_Hyrox_02.jpg', imagemAlt: '' },
    { icone: 'ph-timer',       titulo: '', corpo: '' },
    { icone: 'ph-users-three', titulo: '', corpo: '' },
    { icone: 'ph-barbell',     titulo: '', corpo: '' }
  ],

  inclui: ['', '', '', '', '', ''],

  depois: [
    { titulo: '', corpo: '' },
    { titulo: '', corpo: '' },
    { titulo: '', corpo: '' },
    { titulo: '', corpo: '' }
  ],

  faq: [
    { q: '', a: '' }
  ],

  fechamento: {
    titulo: 'Em {dataCurta} essa página vira outra coisa.',
    corpo: 'O contador zera, as vagas fecham e a assinatura vai para R$ {precoCheio}.',
    imagem: 'assets/img/CENTRxHYROX2.jpg'
  },

  form: {
    modo: 'whatsapp',   // 'whatsapp' ou 'endpoint'
    endpoint: '',
    titulo: 'Reserve sua vaga de Fundador',
    sub: 'Menos de um minuto, sem cartão.'
  }
};
