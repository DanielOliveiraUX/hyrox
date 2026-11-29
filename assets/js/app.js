/* =============================================================================
   app.js - motor da página. Não precisa ser editado para criar outra unidade.
   Tudo que muda de academia para academia vive em assets/config/<unidade>.js
   ========================================================================== */
(function () {
  'use strict';

  var C = window.UNIDADE;
  if (!C) { console.error('Config da unidade não carregou.'); return; }

  /* --- valores derivados ------------------------------------------------- */
  var fim        = new Date(C.oferta.encerraEm);
  var restam     = Math.max(0, C.oferta.vagasTotal - C.oferta.vagasPreenchidas);
  var difMes     = C.oferta.precoCheio - C.oferta.precoFundador;
  var pad        = function (n) { return String(n).padStart(2, '0'); };
  var dataCurta  = pad(fim.getDate()) + '/' + pad(fim.getMonth() + 1);
  var dataLonga  = dataCurta + ' às ' + pad(fim.getHours()) + 'h' + pad(fim.getMinutes());

  C.t = {
    restam: restam,
    dataCurta: dataCurta,
    dataLonga: dataLonga,
    novo: 'Novo em ' + C.marca.cidade,
    difMes: difMes,
    dif5anos: (difMes * 60).toLocaleString('pt-BR'),
    whatsappUrl: 'https://wa.me/' + C.marca.whatsapp,
    instagramUrl: 'https://instagram.com/' + C.marca.instagram
  };

  /* --- interpolação de tokens -------------------------------------------- */
  var TOK = {
    cidade: C.marca.cidade,
    marca: C.marca.nome,
    produto: C.marca.produto,
    mesAbertura: C.oferta.mesAbertura,
    vagasTotal: C.oferta.vagasTotal,
    precoFundador: C.oferta.precoFundador,
    precoCheio: C.oferta.precoCheio,
    economiaAno: C.oferta.economiaAno,
    difMes: difMes,
    dif5anos: C.t.dif5anos,
    dataCurta: dataCurta,
    dataLonga: dataLonga,
    restam: restam
  };

  function fill(s) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) {
      return (k in TOK) ? TOK[k] : m;
    });
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // *destaque* vira <em> com a cor de acento
  function rich(s) {
    return esc(fill(s)).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }

  // quebra o texto em linhas (pelo |) e envolve cada uma numa máscara.
  // é o efeito de cortina: a linha sobe de dentro de um recorte.
  function linhas(s) {
    return fill(s).split('|').map(function (l, i) {
      return '<span class="mask"><i style="--i:' + i + '">' +
             esc(l).replace(/\*([^*]+)\*/g, '<em>$1</em>') +
             '</i></span>';
    }).join('');
  }
  function get(path) {
    return path.split('.').reduce(function (o, k) {
      return (o == null) ? undefined : o[k];
    }, C);
  }
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* --- tema e acento ------------------------------------------------------ */
  // ?tema=light força o tema claro, útil para conferir os dois modos
  var temaUrl = new URLSearchParams(location.search).get('tema');
  document.documentElement.setAttribute('data-theme', temaUrl || C.marca.tema || 'dark');
  if (C.marca.acento) {
    // o acento da unidade sobrescreve o dourado do sistema
    document.documentElement.style.setProperty('--gold', C.marca.acento);
  }
  document.title = C.marca.produto + ' em ' + C.marca.cidade + ' | ' + C.marca.nome;

  /* --- binding simples ---------------------------------------------------- */
  $$('[data-c]').forEach(function (el) {
    var v = get(el.getAttribute('data-c'));
    if (v !== undefined) el.textContent = fill(v);
  });
  $$('[data-c-html]').forEach(function (el) {
    var v = get(el.getAttribute('data-c-html'));
    if (v !== undefined) el.innerHTML = rich(v);
  });
  // títulos com revelação linha a linha
  $$('[data-c-lines]').forEach(function (el) {
    var v = get(el.getAttribute('data-c-lines'));
    if (v !== undefined) el.innerHTML = linhas(v);
  });
  // títulos fixos no HTML que também ganham a máscara
  $$('[data-mask]').forEach(function (el) {
    var txt = el.getAttribute('data-c') ? el.textContent : el.textContent.trim();
    el.innerHTML = '<span class="mask"><i>' + esc(txt) + '</i></span>';
  });
  $$('[data-c-src]').forEach(function (el) {
    var v = get(el.getAttribute('data-c-src'));
    if (v) el.setAttribute('src', v);
  });
  $$('[data-c-alt]').forEach(function (el) {
    var v = get(el.getAttribute('data-c-alt'));
    if (v) el.setAttribute('alt', fill(v));
  });
  $$('[data-c-href]').forEach(function (el) {
    var v = get(el.getAttribute('data-c-href'));
    if (v) el.setAttribute('href', v);
  });

  /* --- listas e blocos ---------------------------------------------------- */
  var alvo;

  // parágrafos do "o que é"
  alvo = $('[data-list="oque.corpo"]');
  if (alvo) alvo.innerHTML = C.oque.corpo.map(function (p) {
    return '<p>' + esc(fill(p)) + '</p>';
  }).join('');

  // as 8 estações
  alvo = $('[data-rail]');
  if (alvo) alvo.innerHTML = C.estacoes.map(function (e) {
    if (e.img) {
      return '<article class="est has-img" role="listitem">' +
               '<img class="graded" src="' + esc(e.img) + '" alt="" loading="lazy">' +
               '<span class="est-n">' + esc(e.n) + '</span>' +
               '<div class="est-txt"><h3>' + esc(e.nome) + '</h3>' +
               '<p class="spec">' + esc(e.spec) + '</p></div>' +
             '</article>';
    }
    return '<article class="est" role="listitem">' +
             '<span class="est-n">' + esc(e.n) + '</span>' +
             '<h3>' + esc(e.nome) + '</h3>' +
             '<p class="spec">' + esc(e.spec) + '</p>' +
           '</article>';
  }).join('');

  // níveis
  alvo = $('[data-niveis]');
  if (alvo) alvo.innerHTML = C.niveis.map(function (n, i) {
    return '<article class="nivel rv' + (i ? ' rv-d1' : '') + '">' +
             '<span class="tag">' + esc(n.tag) + '</span>' +
             '<h3>' + esc(fill(n.titulo)) + '</h3>' +
             '<ul>' + n.itens.map(function (it) {
               return '<li><i class="ph ph-check" aria-hidden="true"></i><span>' + esc(fill(it)) + '</span></li>';
             }).join('') + '</ul>' +
           '</article>';
  }).join('');

  // bento de diferenciais (4 itens, 4 células)
  alvo = $('[data-bento]');
  if (alvo) {
    var classes = ['cell cell-big', 'cell cell-a', 'cell cell-b', 'cell cell-c'];
    alvo.innerHTML = C.diferenciais.slice(0, 4).map(function (d, i) {
      var ico = '<i class="ph ' + esc(d.icone) + '" aria-hidden="true"></i>';
      var txt = ico + '<h3>' + esc(fill(d.titulo)) + '</h3><p>' + esc(fill(d.corpo)) + '</p>';
      if (i === 0 && d.imagem) {
        return '<article class="' + classes[i] + '">' +
                 '<img class="graded" src="' + esc(d.imagem) + '" alt="' + esc(d.imagemAlt || '') + '" loading="lazy">' +
                 '<div class="cell-txt">' + txt + '</div>' +
               '</article>';
      }
      return '<article class="' + classes[i] + '">' + txt + '</article>';
    }).join('');
  }

  // o que está incluso
  alvo = $('[data-inclui]');
  if (alvo) alvo.innerHTML = C.inclui.map(function (it) {
    return '<div><i class="ph ph-check" aria-hidden="true"></i><span>' + esc(fill(it)) + '</span></div>';
  }).join('');

  // o que acontece depois
  alvo = $('[data-depois]');
  if (alvo) alvo.innerHTML = C.depois.map(function (d, i) {
    return '<div class="depois-item rv' + (i % 2 ? ' rv-d1' : '') + '">' +
             '<h3>' + esc(fill(d.titulo)) + '</h3>' +
             '<p>' + esc(fill(d.corpo)) + '</p>' +
           '</div>';
  }).join('');

  // faq
  alvo = $('[data-faq]');
  if (alvo) alvo.innerHTML = C.faq.map(function (f) {
    return '<details><summary>' + esc(fill(f.q)) + '</summary><p>' + esc(fill(f.a)) + '</p></details>';
  }).join('');

  // marquee: a lista é duplicada para o laço não ter emenda visível
  alvo = $('[data-marquee]');
  if (alvo) {
    var itens = C.marquee || ['Hyrox Training', '8 estações oficiais', 'Turma com horário', 'Academia inclusa'];
    var bloco = '<span>' + itens.map(function (t, i) {
      var txt = esc(fill(t));
      return (i % 2 ? '<b>' + txt + '</b>' : txt) + '<span class="dot"></span>';
    }).join('') + '</span>';
    alvo.innerHTML = bloco + bloco;
  }

  /* --- contador regressivo ------------------------------------------------ */
  var cells   = { d: $$('[data-t="d"]'), h: $$('[data-t="h"]'), m: $$('[data-t="m"]'), s: $$('[data-t="s"]') };
  var compact = $$('[data-timer-compact]');

  function tick() {
    var ms = fim - new Date();
    if (ms <= 0) {
      Object.keys(cells).forEach(function (k) { cells[k].forEach(function (el) { el.textContent = '00'; }); });
      compact.forEach(function (el) { el.textContent = 'Encerrada'; });
      return false;
    }
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
        m = Math.floor(s % 3600 / 60), sec = s % 60;

    cells.d.forEach(function (el) { el.textContent = pad(d); });
    cells.h.forEach(function (el) { el.textContent = pad(h); });
    cells.m.forEach(function (el) { el.textContent = pad(m); });
    cells.s.forEach(function (el) { el.textContent = pad(sec); });
    compact.forEach(function (el) { el.textContent = pad(d) + 'd ' + pad(h) + 'h ' + pad(m) + 'm'; });
    return true;
  }
  if (tick()) {
    var iv = setInterval(function () { if (!tick()) clearInterval(iv); }, 1000);
  }

  /* --- revelações e barras (IntersectionObserver, sem listener de scroll) -- */
  var pct = Math.round(C.oferta.vagasPreenchidas / C.oferta.vagasTotal * 100);

  if ('IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { revObs.observe(el); });

    var barObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.style.width = pct + '%'; barObs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    $$('[data-track]').forEach(function (el) { barObs.observe(el); });

    // números que contam até o valor quando entram na tela
    var leve = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cntObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, alvoN = parseInt(el.getAttribute('data-count'), 10) || 0;
        cntObs.unobserve(el);
        if (leve) { el.textContent = alvoN; return; }
        var t0 = null, dur = 1100;
        (function passo(t) {
          if (t0 === null) t0 = t;
          var p = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(alvoN * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(passo);
        })(performance.now());
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (el) { cntObs.observe(el); });

    var sentinel = $('#nav-sentinel'), nav = $('#nav');
    if (sentinel && nav) {
      new IntersectionObserver(function (e) {
        nav.classList.toggle('is-stuck', !e[0].isIntersecting);
      }, { threshold: 0 }).observe(sentinel);
    }
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('in'); });
    $$('[data-track]').forEach(function (el) { el.style.width = pct + '%'; });
  }

  /* --- formulário ---------------------------------------------------------- */
  var form = $('#form'), card = $('#formCard'), btn = $('#submit');
  if (!form) return;

  var telInput = $('#f-tel');
  telInput.addEventListener('input', function () {
    var v = this.value.replace(/\D/g, '').slice(0, 11);
    this.value = v.length > 10 ? v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
               : v.length > 6  ? v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
               : v.length > 2  ? v.replace(/(\d{2})(\d{0,5})/, '($1) $2')
               : v;
  });

  var regras = {
    nome:  function (v) { return v.trim().length >= 2; },
    tel:   function (v) { return v.replace(/\D/g, '').length >= 10; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
  };

  function valida(nome) {
    var campo = $('[data-field="' + nome + '"]');
    var input = $('input', campo);
    var ok = regras[nome](input.value);
    campo.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  Object.keys(regras).forEach(function (nome) {
    var campo = $('[data-field="' + nome + '"]');
    var input = $('input', campo);
    input.addEventListener('blur', function () { if (input.value) valida(nome); });
    input.addEventListener('input', function () {
      if (campo.classList.contains('invalid')) valida(nome);
    });
  });

  function concluir(dados) {
    var num = C.oferta.vagasPreenchidas + 1;
    $('#doneNum').textContent = num;
    card.classList.add('is-done');
    try { localStorage.setItem('fundador', JSON.stringify({ num: num, nome: dados.nome })); } catch (e) {}
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();

    var ok = Object.keys(regras).map(valida).every(Boolean);
    if (!ok) {
      var primeiro = $('.field.invalid input');
      if (primeiro) primeiro.focus();
      return;
    }

    var dados = {
      nome:  $('#f-nome').value.trim(),
      tel:   $('#f-tel').value.trim(),
      email: $('#f-email').value.trim(),
      nivel: ($('input[name="nivel"]:checked') || {}).value || '',
      unidade: C.marca.nome + ' ' + C.marca.cidade
    };

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Reservando';

    if (C.form.modo === 'endpoint' && C.form.endpoint) {
      fetch(C.form.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        concluir(dados);
      }).catch(function () {
        btn.disabled = false;
        btn.textContent = 'Tentar de novo';
        var aviso = $('#erroEnvio') || document.createElement('p');
        aviso.id = 'erroEnvio';
        aviso.className = 'legal';
        aviso.style.color = '#FF8A73';
        aviso.textContent = 'Não conseguimos enviar agora. Tente de novo ou chame no WhatsApp.';
        form.appendChild(aviso);
      });
      return;
    }

    // modo whatsapp: abre a conversa com a mensagem pronta
    var msg = 'Oi! Quero garantir minha vaga de Fundador no ' + C.marca.produto +
              ' da ' + C.marca.nome + '.' +
              '\n\nNome: ' + dados.nome +
              '\nWhatsApp: ' + dados.tel +
              '\nE-mail: ' + dados.email +
              '\nPonto de partida: ' + dados.nivel;
    window.open(C.t.whatsappUrl + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    setTimeout(function () { concluir(dados); }, 400);
  });
})();
