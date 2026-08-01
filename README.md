# ARTOOLS PEN

Landing page construída com IA para uma caneta fictícia altamente tecnológica: ARTOOLS PEN.

## Dependências

Bibliotecas de animação e a tipografia são carregadas por CDN, declaradas no
`<head>`. Não há instalação nem gerenciador de pacotes.

Se as CDNs estiverem indisponíveis o site continua de pé: existe um caminho
alternativo que mantém todo o conteúdo legível, sem movimento.

## Acessibilidade

. `Prefers-reduced-motion`: cada seção tem um estado estático que entrega o mesmo conteúdo sem movimento.

. As animações mexem apenas em `transform`, `opacity` e `clip-path`.

. Vídeos pausam quando saem da tela.
