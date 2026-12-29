# Consulta Pública – PME 2027–2037 (página estática)

Página da consulta pública servida fora do Google (GitHub Pages ou qualquer hospedagem estática).
Ela fala com o Apps Script só por `fetch`, sem cookies (`credentials: 'omit'`), por isso não
sofre o erro "Não foi possível abrir o arquivo" de quem tem várias contas Google no navegador.

- `index.html`: a página completa (autônoma, um único arquivo).
- `404.html`: redireciona qualquer endereço inexistente para a página principal, mantendo `?m=` e `#m=`.
- API: `https://script.google.com/macros/s/AKfycbzvLbpZQF08SpJO1Glp3V0FMyB0WVIiSp_oGbR_8WYketkoao1LC2HyOgpeU0Ol0PeEKw/exec`
  (definida em `window.API_URL`, no início de `index.html`). Exige o `Code_v3.gs` publicado (com `doPost`).

Link por município: `https://ENDERECO-DO-SITE/?m=2211308` (código IBGE de 7 dígitos). Também aceita `#m=2211308`.

Observação: o `404.html` considera a primeira pasta como base quando o site é de projeto
(`usuario.github.io/repositorio/`). Em domínio próprio ou site de usuário, a base é `/`.
