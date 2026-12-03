# 03 --- Requisitos não funcionais

  -----------------------------------------------------------------------
  Código                  Categoria               Requisito
  ----------------------- ----------------------- -----------------------
  RNF01                   Transporte              Utilizar HTTPS/TLS em
                                                  todas as comunicações
                                                  externas e entre
                                                  componentes quando
                                                  aplicável.

  RNF02                   Arquitetura             O Angular comunica-se
                                                  com o BFF; segredos e
                                                  integrações privadas
                                                  permanecem no servidor.

  RNF03                   SSRF                    Validar esquema,
                                                  domínio, DNS, IP, porta
                                                  e redirecionamentos
                                                  antes de buscar URLs
                                                  fornecidas pelo
                                                  usuário.

  RNF04                   XSS                     Tratar conteúdo externo
                                                  como texto não
                                                  confiável e usar os
                                                  mecanismos seguros do
                                                  Angular.

  RNF05                   Segredos                Manter chaves e tokens
                                                  fora do frontend e do
                                                  controle de versão.

  RNF06                   Acesso                  Aplicar autenticação e
                                                  autorização nas
                                                  funcionalidades que
                                                  armazenam dados por
                                                  usuário.

  RNF07                   Abuso                   Aplicar limites por
                                                  usuário/IP e por
                                                  conector, respeitando
                                                  limites das fontes.

  RNF08                   Resiliência             Usar timeout, retry
                                                  limitado com backoff,
                                                  circuit breaker quando
                                                  adequado e isolamento
                                                  por fonte.

  RNF09                   Privacidade             Minimizar dados
                                                  pessoais, limitar
                                                  retenção e oferecer
                                                  exclusão de histórico.

  RNF10                   Segurança de IA         Mitigar prompt
                                                  injection, validar
                                                  schema e limitar
                                                  contexto e permissões
                                                  do modelo.

  RNF11                   Código                  Utilizar TypeScript
                                                  Strict, lint,
                                                  formatação e convenções
                                                  documentadas.

  RNF12                   Testabilidade           Manter testes
                                                  unitários, integração,
                                                  contrato e ponta a
                                                  ponta proporcionais ao
                                                  risco.

  RNF13                   Observabilidade         Registrar logs
                                                  estruturados, métricas,
                                                  erros e duração das
                                                  consultas sem expor
                                                  dados sensíveis.

  RNF14                   Desempenho              Utilizar cache e
                                                  processamento
                                                  assíncrono quando
                                                  necessário, sem servir
                                                  evidência vencida como
                                                  atual.

  RNF15                   Compatibilidade         Suportar navegadores
                                                  modernos e layouts
                                                  responsivos.

  RNF16                   Manutenibilidade        Isolar conectores,
                                                  documentar contratos e
                                                  manter dependências
                                                  atualizadas.
  -----------------------------------------------------------------------

## Metas iniciais a definir

Os seguintes valores devem ser definidos após medir o protótipo, não
presumidos: - tempo máximo de resposta percebido; - quantidade máxima de
fontes consultadas por pesquisa; - limite de tamanho de texto
importado; - retenção de histórico e cache; - disponibilidade
desejada; - limites de chamadas por usuário e por fonte.

## Observação

Não usar `DomSanitizer` como mecanismo genérico para tornar conteúdo
externo seguro. Evitar APIs de bypass de segurança. O conteúdo colado
deve ser tratado como texto simples; qualquer HTML externo requer
política específica e justificada.
