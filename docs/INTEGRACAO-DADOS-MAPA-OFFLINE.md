# Melhoria de dados, mapa e continuidade offline

## Fonte e escopo
- O snapshot educacional já presente na consulta foi preservado: 5.571 registros territoriais, 5.569 com valor de matrícula de 2026 (incluindo zeros quando explicitamente existentes).
- A base do Painel Educacional consultada em 29/12/2026 é anterior em parte dos indicadores 2026; não substituir dados mais recentes por estimativas anteriores.
- A comparação de IDEB/ICA usa médias das redes municipais com dado, não a estatística oficial agregada de UF/Brasil; a UI identifica essa diferença.
- Brasília não tem rede municipal. O plano aplicável é o PDE; a interface de participação municipal não deve ser usada para coletar contribuições distritais.
- Limites: malha compacta geo-emb do Painel Educacional, SHA do index da origem e514267d4f27ec21a7dc1c69ea342463133bd115. Os 27 estados foram incorporados; os 5.570 contornos são separados por prefixo IBGE em geo/UF.json. Nenhum contato, segredo, documento privado ou base escolar foi copiado. O território sem contorno na base original usa fallback estadual com aviso.
- Para atualização continuada de indicadores: gerar exportação compacta contendo apenas indicadores públicos e ano/fonte, em ambiente autorizado; revisar com os dados atuais e publicar uma versão validada, sem expor credencial do repositório de origem. A CI automática de integração entre repositórios ainda não foi configurada.

## Offline
- Rascunhos sem nome/e-mail/WhatsApp persistem em localStorage; contatos apenas na sessão.
- Service worker faz cache da página estática e dos arquivos de geometria visitados; não intercepta POST nem cacheia respostas da API.
- A primeira visita deve ser online e o navegador deve permitir armazenamento.
- Se o usuário explicitamente solicitar envio enquanto offline, a aba pode tentar o envio uma vez ao reconectar; não há reenvio automático depois de timeouts ambíguos. Se a aba foi fechada, reabrir, preencher contatos e autorizar envio. Não gerar protocolo local.
- O servidor externo precisa garantir idempotência da chave e confirmar WhatsApp antes de validar o fluxo em produção.

## Teste de homologação (sem envio de dados reais)
1. Abrir a versão de testes em servidor HTTPS; conferir mapa em 360, 390, 768 e 1366px.
2. Selecionar Valença, Campo Grande do Piauí, São Paulo, Brasília e município sem malha; testar Brasil/Estado/Município e movimento reduzido.
3. Conferir as médias municipais 2025 e a não incidência de rede municipal no DF.
4. Em ambiente de teste com API simulada, preencher um objetivo, desligar conexão, recarregar página após ativação do service worker, conferir respostas/etapa; reabrir aba e verificar solicitação de contato.
5. Testar armazenamento bloqueado, conexão restabelecida, rejeição de API, timeout e confirmação real com protocolo; nunca transmitir contribuições fictícias à produção.
6. Validar com leitores de tela e testes mobile reais. Não publicar até homologação.
