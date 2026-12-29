# Upgrade pontual da consulta pública PME

## Escopo
A base é o index.html oficial (blob 2bb7422b55108a54222ec6cc3da71f9fed33b429). Mantidos identidade visual, estrutura, calendário, perfis, etapas, API, envio e devolutiva originais. Não há API simulada ou bloqueio de demonstração.
- Mapa em três níveis, com seleção por clique e por listas, contorno municipal sem preenchimento. Malha do Painel Educacional, separada em 27 arquivos de UF (5.570 contornos). O mapa de cada UF é carregado sob demanda e reutilizado.
- Comparativos compactos de IDEB e ICA, em barras, abertos sob demanda. Valores de UF/Brasil são médias de redes municipais com dados disponíveis, não os agregados oficiais. Base existente preservada, sem inventar zeros.
- DF: não possui rede municipal; o plano aplicável é o PDE.
- Respostas permanecem no rascunho local, contatos apenas na sessão, salvamento também ao perder conexão e ocultar/fechar página. Cache do HTML e das malhas visitadas; não intercepta POST nem cacheia respostas de API. Primeira visita requer conexão. Envio offline é impedido e deve ser solicitado novamente pelo usuário quando a conexão retornar. Sem reenvio automático.
- Ajustes de contraste, foco e movimento reduzido somente nos componentes adicionados.

## Validação
Sintaxe dos scripts e 27 arquivos de geometria conferida. Navegação Brasil → Piauí → Valença e barras comparativas verificadas no navegador. Calendário original retornou dados do servidor. Não foram enviadas contribuições de teste à produção.
Ainda necessários: aferição de desempenho em celulares reais, auditoria WCAG completa, teste offline ponta a ponta e validação de respostas com API de homologação. A integração contínua dos indicadores com o Painel Educacional não está configurada.
