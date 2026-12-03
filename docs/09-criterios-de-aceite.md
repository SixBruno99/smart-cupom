# 09 --- Critérios de aceite do MVP

  -----------------------------------------------------------------------
  Cenário                             Resultado esperado
  ----------------------------------- -----------------------------------
  URL suportada e válida              Produto identificado com fonte e
                                      timestamp.

  URL com domínio não permitido       Requisição bloqueada com erro
                                      seguro.

  URL com destino privado ou          Requisição bloqueada.
  redirecionamento indevido           

  Texto de WhatsApp válido            Códigos e regras possíveis
                                      extraídos.

  Texto sem cupom identificável       Mensagem de nenhum cupom
                                      identificado.

  Mesmo cupom em duas fontes          Uma definição normalizada com duas
                                      ocorrências.

  Cupom comprovadamente expirado      Marcado como expirado/inelegível.

  Cupom sem data conhecida            Validade desconhecida, sem
                                      aprovação automática.

  Cupom com valor mínimo              Comparação com o valor elegível do
                                      produto.

  Cupom percentual com teto           Cálculo respeita o desconto máximo.

  Fonte externa indisponível          Outras fontes continuam sendo
                                      processadas.

  IA indisponível                     Parser determinístico e motor de
                                      regras continuam disponíveis.

  IA retorna schema inválido          Resposta rejeitada ou enviada para
                                      tratamento seguro.

  Dois cupons elegíveis               Ranking pela economia estimada
                                      comparável.

  Aplicação não confirmada            Interface informa que o resultado é
                                      estimado ou disponibilidade
                                      observada.

  Usuário atualiza a pesquisa         Evidências são consultadas
                                      novamente e timestamps atualizados.

  Usuário consulta histórico          Apenas seus próprios registros são
                                      apresentados.
  -----------------------------------------------------------------------

## Definition of Done

-   Critérios de aceite atendidos.
-   Testes relevantes executados e aprovados.
-   Lint e build executados.
-   Nenhum segredo incluído no código.
-   Revisão das fronteiras arquiteturais.
-   Documentação atualizada.
-   Limitações conhecidas registradas.
