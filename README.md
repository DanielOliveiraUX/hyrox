# Landing LifeFit Hyrox Studio

Página de pré-lançamento com oferta única e urgência dupla (contador + vagas).
HTML, CSS e JS puros. Sem build, sem Node, sem dependência de framework.

## Ver no navegador

Dois cliques em `index.html`. Funciona direto do disco.

Se preferir servidor local (recomendado para testar como vai ficar publicado):

```
cd site
python -m http.server 8777
```

e abra `http://127.0.0.1:8777`.

## Como criar a página de outra academia

Toda a página é dirigida por um arquivo de configuração. Você nunca precisa
mexer em HTML, CSS ou JS para abrir uma unidade nova.

1. Duplique `assets/config/_modelo.js` com o nome da unidade, por exemplo
   `assets/config/lifefit-centro.js`
2. Preencha os campos
3. Abra `index.html?u=lifefit-centro`

Para que uma unidade seja a padrão (sem `?u=` na URL), troque o nome em
`index.html`, no bloco de script do `<head>`.

### Tokens dentro dos textos

Qualquer texto do config aceita estas chaves, que são trocadas sozinhas:

```
{cidade} {marca} {produto} {mesAbertura} {vagasTotal} {restam}
{precoFundador} {precoCheio} {economiaAno} {difMes} {dif5anos}
{dataCurta} {dataLonga}
```

No título do hero existem dois extras: `*texto*` pinta com a cor de acento e
`|` força quebra de linha. Mantenha o título em no máximo duas linhas.

### Identidade por unidade

`marca.acento` troca a cor de destaque da página inteira (botões, números,
barras, ícones). É um campo só. `marca.tema` aceita `dark`, `light` ou `auto`
(`auto` segue a preferência do sistema de quem visita).

## O que precisa ser ligado antes de publicar

| O quê | Onde | Observação |
|---|---|---|
| Data de encerramento | `oferta.encerraEm` | alimenta o contador regressivo |
| Vagas preenchidas | `oferta.vagasPreenchidas` | hoje é um número fixo, veja abaixo |
| Destino do formulário | `form.modo` | `whatsapp` já funciona sem backend |

### O contador de vagas

Hoje o número vem do config, ou seja, é manual. Isso funciona para começar,
mas o ideal é que ele reflita os cadastros de verdade. Duas formas:

- **Manual**: você edita `vagasPreenchidas` quando quiser e publica de novo.
- **Automático**: aponte `form.modo` para `endpoint`, salve os cadastros num
  backend e sirva esse número junto. O campo é lido num lugar só, então a troca
  é pequena.

Um aviso que vale repetir: o contador precisa ser real. Número que não anda, ou
prazo que é prorrogado, é percebido rápido e derruba a confiança na oferta
inteira, que é justamente o que faz essa página funcionar.

### O formulário

- `modo: 'whatsapp'` abre a conversa com a mensagem já escrita. Funciona sem
  nenhum servidor, e é o jeito mais rápido de colocar no ar.
- `modo: 'endpoint'` envia um POST em JSON para a URL de `form.endpoint`, com
  os campos `nome`, `tel`, `email`, `nivel` e `unidade`. Serve para Formspree,
  Google Apps Script, n8n, Supabase ou qualquer rota própria.

## Estrutura

```
site/
  index.html              estrutura das seções
  assets/css/style.css    sistema visual (tokens no topo do arquivo)
  assets/js/app.js        contador, revelações, formulário
  assets/config/
    lifefit-hyrox.js      a unidade de exemplo
    _modelo.js            modelo em branco para duplicar
  assets/img/             imagens
  __preview.html          arquivo de teste, pode apagar
```

## O sistema visual

A base tipográfica e cromática veio do sistema do Crown Clube Fla, que é a
melhor referência brasileira de Hyrox hoje.

| | Valor |
|---|---|
| Display | Sofia Sans Semi Condensed 900, caixa alta, `line-height .88` |
| Corpo | Sofia Sans |
| H1 | `clamp(42px, 6.2vw, 88px)` |
| Base | Preto quente `#13110E`, creme `#FAF3E1` |
| Acento | Dourado `#F5BA63`, bronze `#C3904E` |
| Easing | `cubic-bezier(.22, 1, .36, 1)` |
| Container | 1240px, goteira `clamp(18px, 4vw, 40px)` |

O preto quente importa: preto frio deixa a página com cara de template de
tecnologia, o quente puxa para clube e arena.

### Efeitos

- **Revelação por máscara** nas headlines. Cada linha sobe de dentro de um
  recorte, escalonada. É o efeito assinatura do sistema.
- **Zoom lento** nas fotos quando entram na tela, sempre em `transform`.
- **Contagem crescente** nos números da faixa.
- **Brilho que atravessa** os botões no hover.
- **Marquee** entre o hero e os números, um só na página inteira.
- **Grão** fixo por cima de tudo, em elemento fixo que não rola.
- **Barra de progresso** da rolagem no topo, via `animation-timeline: scroll()`.

### Regras que não se quebram

- **Um acento só** na página inteira. Dois acentos deixam de ser acento.
- **Uma regra de forma**: botões em pílula, cards 22px, inputs 12px.
- **Tema travado**: a página é escura por inteiro, nenhuma seção inverte.
  O modo claro existe completo e pode ser testado com `?tema=light`.
- **Imagens passam por um grau comum** (`.graded`). As fotos vêm de fontes
  diferentes e sem isso a página parece uma colagem.
- **Animação só com IntersectionObserver**, nunca escutando o scroll, e tudo
  desliga em `prefers-reduced-motion`.
- **Zero travessões** no texto visível.

## Pendências de conteúdo

As imagens atuais são do site da Perform Better e servem como referência
enquanto o estúdio não tem foto própria. São de marca registrada, então troque
por fotos reais da obra e do estúdio antes de publicar o anúncio pago.

Os textos em `lifefit-hyrox.js` marcados com `DEMO` também precisam dos dados
de verdade: cidade, endereço, WhatsApp, data de encerramento e os dois valores.
