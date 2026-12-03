# 06 --- Regras de negócio

## Elegibilidade

  -----------------------------------------------------------------------
  Código                              Regra
  ----------------------------------- -----------------------------------
  RN01                                Cupom com expiração comprovadamente
                                      anterior ao momento da avaliação
                                      deve ser classificado como
                                      expirado/inelegível.

  RN02                                Ausência de data de validade não
                                      significa validade vigente;
                                      classificar como desconhecida.

  RN03                                Duplicatas devem ser consolidadas,
                                      preservando as fontes.

  RN04                                Não afirmar funcionamento sem
                                      evidência suficiente.

  RN05                                Restrições por conta, região, meio
                                      de pagamento ou público devem ser
                                      exibidas quando conhecidas.

  RN06                                Aplicar o teto de desconto quando
                                      houver limite máximo.

  RN07                                Verificar valor mínimo de compra
                                      quando conhecido.

  RN08                                Comparar categorias, produtos e
                                      vendedores elegíveis quando os
                                      dados estiverem disponíveis.

  RN09                                Considerar frete e condições
                                      conhecidas na estimativa de
                                      economia.

  RN10                                Evidências antigas devem ter menor
                                      prioridade e ser identificadas como
                                      antigas.

  RN11                                Resultado estimado não pode ser
                                      apresentado como aplicação
                                      confirmada.

  RN12                                Falha de uma fonte não deve
                                      invalidar resultados de outras
                                      fontes.

  RN13                                Dados ambíguos ou conflitantes
                                      devem resultar em `UNKNOWN` ou
                                      revisão, não em aprovação
                                      automática.

  RN14                                O ranking deve usar economia
                                      líquida estimada comparável e
                                      informar premissas.
  -----------------------------------------------------------------------

## Cálculo de desconto

### Desconto percentual

`desconto = min(preçoElegível × percentual, descontoMáximo)`

Se não houver teto máximo, usar o desconto percentual calculado, sujeito
às demais regras do cupom.

### Desconto fixo

`desconto = valorFixo`

O desconto não pode exceder o valor elegível da compra.

### Preço final estimado

`preçoFinalEstimado = preçoProduto + freteConhecido - descontoEstimado`

O cálculo deve evitar valores negativos e considerar apenas benefícios
que possam ser comparados. Se o frete ou uma condição relevante for
desconhecida, informar a limitação.

## Estados de apresentação

-   `ELIGIBLE`: regras conhecidas são compatíveis com o produto; não
    implica aplicação confirmada.
-   `INELIGIBLE`: existe regra conhecida que impede o uso.
-   `UNKNOWN`: dados insuficientes ou conflitantes.

## Níveis de evidência

-   `ESTIMATED`: inferência a partir das regras e dados encontrados.
-   `AVAILABILITY_CHECKED`: fonte confiável indicou disponibilidade
    recente, sem garantir elegibilidade na conta do usuário.
-   `APPLICATION_CONFIRMED`: desconto efetivamente observado em fluxo
    autorizado e no contexto específico.

## Feedback

Feedback do usuário é uma evidência contextual, não uma verdade
universal. Registrar quando ocorreu, produto/contexto relevante e
resultado informado, evitando dados pessoais desnecessários.
