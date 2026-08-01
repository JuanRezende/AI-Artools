# ARTOOLS PEN

Landing page de página única para a ARTOOLS PEN. Um arquivo HTML autocontido,
sem etapa de build: CSS e JavaScript vivem dentro do próprio `index.html`.

## Como rodar

O site precisa de um servidor HTTP. Abrir por `file://` não funciona, porque a
sequência de quadros do hero é carregada por `fetch` e o navegador bloqueia
essas requisições em origem de arquivo.

```bash
python -m http.server 8000
# http://localhost:8000
```

## Estrutura

```
index.html                  o site inteiro: marcação, estilos e scripts
assets/
  frames/                   192 quadros da sequência do hero (frame_0001..0192)
  media/                    vídeos e pôster usados em produção
design/                     material de referência, NÃO vai para produção
  design-system.html        Aura DS v3, a fonte da identidade visual
  bases/                    build vendorizado que o design system consome
  source/                   masters de onde a mídia de produção é gerada
```

### O que publicar

Publique a **raiz** do projeto. A pasta `design/` existe só para consulta e
pode ficar de fora: nada em `index.html` aponta para ela em tempo de execução.
Se o seu host permitir excluir diretórios do deploy, exclua `design/`.

## Dependências externas

Carregadas por CDN, sem instalação:

| Biblioteca | Versão | Para quê |
|---|---|---|
| GSAP + ScrollTrigger + SplitText | 3.14.2 | animação e scroll dirigido |
| Lenis | 1.3.25 | rolagem suave |
| tsParticles (slim) | 3.x | partículas do hero |
| Inter (Google Fonts) | variável | tipografia |

Se as CDNs estiverem bloqueadas o site continua de pé: há um caminho sem GSAP
que troca a sequência de quadros por um `<video>` em loop e mantém todo o
conteúdo legível.

## Regenerar a mídia

Ambos os comandos partem de `design/source/pen-writing-master.mp4`
(1920×1080, 24 fps, 8 s) e usam `ffmpeg`.

**Quadros do hero.** O `crop` remove uma tarja de codificação no topo e a marca
d'água no rodapé do vídeo original:

```bash
ffmpeg -i design/source/pen-writing-master.mp4 \
       -vf "crop=1920:1004:0:12,fps=24,scale=1440:-2" \
       -q:v 4 assets/frames/frame_%04d.jpg
```

**Loop da última dobra.** O fade de branco nas duas pontas faz o ponto de
repetição cair no branco, e a emenda some numa página clara:

```bash
ffmpeg -ss 0.6 -t 6 -i design/source/pen-writing-master.mp4 \
       -vf "crop=1920:1004:0:12,scale=1280:-2,\
fade=t=in:st=0:d=0.9:color=white,fade=t=out:st=5.1:d=0.9:color=white,format=yuv420p" \
       -an -movflags +faststart -c:v libx264 -preset slow -crf 30 \
       assets/media/pen-closing.mp4
```

## Antes de publicar

### 1. Trocar o domínio (obrigatório)

Leitores de link não resolvem caminho relativo em `og:image` e `og:url`: eles
exigem URL absoluta. Como o projeto não tem etapa de build, o domínio está
escrito literalmente no `<head>`, num único token repetido em quatro linhas
(`canonical`, `og:url`, `og:image`, `twitter:image`).

```bash
sed -i 's|https://SEU-DOMINIO.com|https://seudominio.com.br|g' index.html
```

Sem barra no fim e sem `www` a mais do que o domínio realmente usa: o
`canonical` precisa bater exatamente com a URL que o site serve.

Depois de publicar, force a releitura do cache dos validadores:

- Facebook / WhatsApp — <https://developers.facebook.com/tools/debug/>
- X — <https://cards-dev.twitter.com/validator>
- LinkedIn — <https://www.linkedin.com/post-inspector/>

### 2. Outros pontos

- `contato@artools.pen` é um endereço fictício, usado como espaço reservado.
- O relógio da última dobra conta até o fim do mês corrente. É determinístico e
  igual para todo mundo, então não expira nem reinicia por visitante.

## Cartão de compartilhamento

`assets/media/og-card.jpg` — 1200×630 (1,91:1), 48 KB. É uma peça montada, não
um quadro solto do vídeo: traz a marca, a headline e as três especificações,
para a prévia continuar legível quando o app reduz a imagem a uns 500 px.

Para regerar, o template fica versionado em `design/source/og-card.html`. Ele
puxa a foto de `assets/frames/frame_0001.jpg`, então precisa ser aberto pelo
servidor local. Renderize a viewport em 1200×630 exatos e exporte em JPEG.

## Acessibilidade e desempenho

- `prefers-reduced-motion` é respeitado: cada dobra tem um estado estático que
  entrega o mesmo conteúdo sem movimento.
- As animações mexem só em `transform`, `opacity` e `clip-path`.
- Vídeos pausam quando a dobra sai da tela.
