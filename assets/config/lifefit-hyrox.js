/* =============================================================================
   UNIDADE: LifeFit · Hyrox Studio
   -----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que muda de uma academia para outra.
   Para criar outra unidade: duplique este arquivo, troque os valores e abra
   index.html?u=nome-do-arquivo (sem o .js).

   >>> VALORES DE DEMONSTRAÇÃO <<<
   Os campos marcados com DEMO abaixo são exemplos para você ver a página
   funcionando. Troque antes de publicar.
   ========================================================================== */

window.UNIDADE = {

  /* --- Identidade ------------------------------------------------------- */
  marca: {
    nome: 'LifeFit',
    produto: 'Hyrox Studio',
    cidade: 'Campinas',              // DEMO
    endereco: 'Av. Exemplo, 1200',   // DEMO
    whatsapp: '5519999999999',       // DEMO (só números, com DDI)
    instagram: 'lifefit',            // DEMO
    tema: 'dark',                    // 'dark' | 'light' | 'auto'
    acento: '#F5BA63'                // o acento único da página
  },

  /* --- Oferta ----------------------------------------------------------- */
  oferta: {
    encerraEm: '2026-12-15T23:59:00-03:00', // DEMO: data/hora do fim
    mesAbertura: 'janeiro',                  // DEMO
    vagasTotal: 100,
    vagasPreenchidas: 63,                    // DEMO: ligar no número real
    precoFundador: 309,
    precoCheio: 379,
    economiaAno: 840,                        // (cheio - fundador) * 12
    kit: 'Kit Fundador: camiseta e garrafa'  // DEMO
  },

  /* --- Hero ------------------------------------------------------------- */
  hero: {
    // cada | é uma linha, e cada linha sobe de dentro de uma máscara.
    // *asteriscos* pintam com a cor de acento. Use 2 ou 3 linhas, não mais.
    titulo: 'Chegou o Hyrox.|*Antes do seu verão.*',
    sub: 'O primeiro estúdio Hyrox completo de {cidade} abre em {mesAbertura}. Oito estações oficiais, coach especializado e a academia inteira na mesma assinatura.',
    imagem: 'assets/img/1_Hyrox_02.jpg',
    imagemAlt: 'Estúdio Hyrox completo com pista demarcada e trenós'
  },

  /* --- Faixa deslizante --------------------------------------------------- */
  marquee: [
    'Hyrox Training', '8 estações oficiais', 'Coach especializado',
    'Turma com horário', 'Academia inclusa', 'Abre em {mesAbertura}'
  ],

  /* --- Seção: o que é --------------------------------------------------- */
  oque: {
    titulo: 'Não é crossfit. Não é corrida de rua.',
    corpo: [
      'Hyrox é uma prova padronizada: 1 km de corrida, 1 estação de força, oito vezes. A mesma prova em Hamburgo, em Nova York ou aqui.',
      'Isso muda tudo. Seu tempo deixa de ser um número solto na planilha do personal e vira um resultado que dá para comparar e perseguir.',
      'E não tem movimento de ginástica olímpica. Correr, empurrar, puxar, carregar e agachar. Se você faz isso, você faz Hyrox.'
    ],
    imagem: 'assets/img/HTC_Munich.jpg',
    imagemAlt: 'Pista Hyrox vista de baixo, com racks e anilhas ao fundo'
  },

  /* --- As 8 estações ----------------------------------------------------- */
  estacoes: [
    { n: '01', nome: 'SkiErg',          spec: '1.000 m',        img: '' },
    { n: '02', nome: 'Sled Push',       spec: '50 m',           img: '' },
    { n: '03', nome: 'Sled Pull',       spec: '50 m',           img: '' },
    { n: '04', nome: 'Burpee Broad Jump', spec: '80 m',         img: '' },
    { n: '05', nome: 'Remo',            spec: '1.000 m',        img: '' },
    { n: '06', nome: 'Farmers Carry',   spec: '200 m',          img: '' },
    { n: '07', nome: 'Sandbag Lunges',  spec: '100 m',          img: '' },
    { n: '08', nome: 'Wall Balls',      spec: '100 repetições', img: '' }
  ],

  /* --- Níveis ------------------------------------------------------------ */
  niveis: [
    {
      tag: 'Nunca fiz Hyrox',
      titulo: 'Você começa abaixo do peso oficial.',
      itens: [
        'Técnica de cada estação antes de fazer contra o relógio',
        'Peso e distância sobem conforme o corpo aguenta, não conforme o calendário',
        'Em 12 semanas você completa uma simulação de prova inteira'
      ]
    },
    {
      tag: 'Já treino pra competir',
      titulo: 'Peso oficial e treino de transição.',
      itens: [
        'Pacing e transição, que é onde a prova é ganha ou perdida',
        'Blocos de força e corrida periodizados para a temporada',
        'Equipamento no padrão da prova, sem adaptação'
      ]
    }
  ],

  /* --- Diferenciais (bento de 4) ----------------------------------------- */
  diferenciais: [
    {
      icone: 'ph-path',
      titulo: 'As oito estações, no padrão',
      corpo: 'Piso específico, metragem de pista e o equipamento certo. Montar isso dá trabalho e é por isso que quase ninguém monta.',
      imagem: 'assets/img/1_Hyrox_02.jpg',
      imagemAlt: 'Estúdio Hyrox completo com pista demarcada e trenós'
    },
    { icone: 'ph-timer', titulo: 'Coach especializado',  corpo: 'Alguém que entende pacing e transição, e que corrige sua lunge antes de ela virar lesão.' },
    { icone: 'ph-users-three', titulo: 'Turma com horário',  corpo: 'É o que faz você aparecer na terça de chuva. Tem hora marcada e tem gente te esperando.' },
    { icone: 'ph-barbell', titulo: 'Academia inclusa',       corpo: 'O estúdio fica dentro da {marca}. Musculação e cardio na mesma assinatura, com check-in diário.' }
  ],

  /* --- O que você leva --------------------------------------------------- */
  inclui: [
    'Todas as aulas de Hyrox da grade, nas oito estações',
    'Academia completa com check-in diário',
    'Avaliação e montagem de trilha com o coach',
    'Escolha de horário antes da abertura ao público',
    'Sem taxa de matrícula e sem adesão',
    'Kit Fundador: camiseta e garrafa'
  ],

  /* --- O que acontece depois --------------------------------------------- */
  depois: [
    { titulo: 'A assinatura vai para R$ {precoCheio}', corpo: 'E não volta. Nem em promoção, nem em Black Friday, nem para quem já era aluno.' },
    { titulo: 'Os horários saem por ordem de cadastro', corpo: 'Quem entrou primeiro escolhe primeiro. Os horários de pico fecham antes.' },
    { titulo: 'A primeira turma fecha com {vagasTotal} pessoas', corpo: 'Da vaga seguinte em diante, entra fila de espera para a próxima turma.' },
    { titulo: 'A diferença acumula todo mês', corpo: 'São R$ {difMes} por mês a menos, para sempre. Em cinco anos isso dá R$ {dif5anos}.' }
  ],

  /* --- FAQ ---------------------------------------------------------------- */
  faq: [
    { q: 'Nunca ouvi falar de Hyrox. É tipo crossfit?',
      a: 'A inspiração é parecida, a execução não. Hyrox não tem movimento de ginástica nem levantamento técnico, e a prova é sempre igual no mundo inteiro. É mais perto de uma corrida de rua com estações de força.' },
    { q: 'Preciso estar em forma pra começar?',
      a: 'Não. Começamos com peso e distância reduzidos e você progride no seu ritmo. A maior parte da primeira turma nunca competiu na vida.' },
    { q: 'Nunca corri 8 km na vida.',
      a: 'E você não vai correr 8 km no primeiro dia. São oito blocos de 1 km separados por estações, o que é bem mais acessível do que o número sugere.' },
    { q: 'Tenho mais de 40 anos. É pra mim?',
      a: 'É. Hyrox tem divisão por faixa de idade exatamente por isso, e as estações são movimentos do dia a dia: empurrar, puxar, carregar e agachar.' },
    { q: 'Quais são os planos?',
      a: 'Não tem plano pra escolher. É uma assinatura só, de R$ {precoFundador} por mês para os Fundadores, com Hyrox Studio e academia completa inclusos. Depois do encerramento, a assinatura é R$ {precoCheio}.' },
    { q: 'Vou pagar alguma coisa agora?',
      a: 'Não. O cadastro reserva a vaga e trava a condição. A primeira cobrança acontece na abertura, em {mesAbertura}.' },
    { q: 'E se eu desistir antes de abrir?',
      a: 'Você cancela com uma mensagem, sem custo nenhum, e a vaga volta para a fila.' },
    { q: 'O prazo é de verdade ou vai ser prorrogado?',
      a: 'É de verdade. São {vagasTotal} vagas porque essa é a capacidade da primeira turma, e a data existe porque precisamos montar as turmas antes da abertura. Não vai ter segunda chamada no mesmo valor.' },
    { q: 'Preciso competir?',
      a: 'Não. A maior parte dos alunos treina pelo método e nunca se inscreve numa prova. A prova fica como opção, para quando você quiser.' }
  ],

  /* --- Fechamento + formulário -------------------------------------------- */
  fechamento: {
    titulo: 'Em {dataCurta} essa página vira outra coisa.',
    corpo: 'O contador zera, as vagas fecham e a assinatura vai para R$ {precoCheio}. Você vai treinar aqui de qualquer jeito. A pergunta é por quanto.',
    imagem: 'assets/img/CENTRxHYROX2.jpg'
  },

  form: {
    // 'whatsapp' abre a conversa com a mensagem pronta (funciona sem backend)
    // 'endpoint' envia POST em JSON para a url abaixo
    modo: 'whatsapp',
    endpoint: '',
    titulo: 'Reserve sua vaga de Fundador',
    sub: 'Menos de um minuto, sem cartão.'
  }
};
