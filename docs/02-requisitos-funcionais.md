# 02 --- Requisitos funcionais

  -----------------------------------------------------------------------
  Código                  Requisito               Descrição
  ----------------------- ----------------------- -----------------------
  RF01                    Entrada de produto      Aceitar URL completa de
                                                  anúncio, link encurtado
                                                  suportado ou descrição
                                                  textual.

  RF02                    Identificação do        Obter título, preço,
                          produto                 categoria, vendedor e
                                                  frete quando
                                                  disponíveis por fontes
                                                  autorizadas.

  RF03                    Importação manual de    Aceitar texto colado
                          cupons                  pelo usuário, inclusive
                                                  mensagens encaminhadas
                                                  de grupos.

  RF04                    Descoberta de cupons    Consultar fontes
                                                  externas por meio de
                                                  conectores permitidos e
                                                  documentados.

  RF05                    Normalização            Padronizar códigos,
                                                  valores, datas,
                                                  restrições e metadados
                                                  de origem.

  RF06                    Deduplicação            Consolidar ocorrências
                                                  do mesmo cupom sem
                                                  perder suas fontes e
                                                  evidências.

  RF07                    Interpretação           Usar IA opcional para
                          inteligente             extrair dados
                                                  estruturados de texto
                                                  informal.

  RF08                    Análise de              Comparar regras
                          elegibilidade           conhecidas do cupom com
                                                  dados do produto.

  RF09                    Verificação de validade Identificar validade
                                                  expirada, desconhecida
                                                  ou vigente conforme
                                                  evidências disponíveis.

  RF10                    Nível de evidência      Classificar o resultado
                                                  como estimado,
                                                  disponibilidade
                                                  verificada ou aplicação
                                                  confirmada.

  RF11                    Cálculo de economia     Calcular desconto
                                                  estimado, preço final e
                                                  frete quando os dados
                                                  forem conhecidos.

  RF12                    Ranking                 Ordenar oportunidades
                                                  pela economia líquida
                                                  estimada, explicitando
                                                  premissas.

  RF13                    Exibição de resultados  Mostrar código,
                                                  benefício, restrições,
                                                  fonte, horário da
                                                  consulta e motivo da
                                                  classificação.

  RF14                    Ações                   Permitir copiar o
                                                  código e abrir o
                                                  anúncio por ação
                                                  explícita do usuário.

  RF15                    Histórico               Permitir consultar
                                                  pesquisas anteriores
                                                  conforme política de
                                                  retenção.

  RF16                    Atualização             Permitir atualizar uma
                                                  pesquisa e reavaliar
                                                  dados disponíveis.

  RF17                    Feedback                Permitir informar que
                                                  um cupom funcionou,
                                                  falhou ou não era
                                                  elegível, registrando
                                                  contexto mínimo.

  RF18                    Falha parcial           Apresentar resultados
                                                  das fontes que
                                                  responderam mesmo
                                                  quando outra fonte
                                                  falhar.
  -----------------------------------------------------------------------

## Requisitos de interface

-   Informar quando a pesquisa está em andamento.
-   Exibir estados vazios, erro, sucesso parcial e indisponibilidade de
    fonte.
-   Não apresentar cupom desconhecido como válido.
-   Mostrar a origem e a idade da evidência.
-   Diferenciar claramente preço observado de preço estimado.
-   Ser utilizável em telas móveis.

## Requisitos para conectores

Cada conector deve: - declarar quais dados fornece; - documentar método
de acesso e permissão de uso; - normalizar sua resposta para um contrato
interno; - respeitar limites e políticas da fonte; - ter timeout e
tratamento de falhas; - fornecer timestamp e referência da origem; - não
bloquear o processamento de outras fontes.
