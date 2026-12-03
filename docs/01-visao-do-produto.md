# 01 --- Visão do produto

## Nome

**SmartCupom**

Slogan: **Inteligência na descoberta. Precisão na economia.**

## Problema

Ao tentar usar cupons encontrados em grupos de mensagens ou sites de
promoções, o consumidor frequentemente precisa testar códigos
manualmente. Muitos estão expirados, esgotados, sujeitos a limites de
uso ou restritos a produtos, categorias, vendedores, contas ou meios de
pagamento específicos.

## Objetivo

Receber um produto por URL ou descrição, descobrir cupons em fontes
disponíveis e autorizadas, interpretar as regras, avaliar a
compatibilidade e apresentar as oportunidades com maior economia
estimada, indicando claramente as restrições e o nível de evidência.

## Público inicial

Consumidor que compra no Mercado Livre e recebe códigos de desconto em
grupos de mensagens ou consulta agregadores de promoções.

## Proposta de valor

Reduzir o trabalho manual de pesquisa e triagem de cupons, sem criar a
falsa expectativa de que todo cupom encontrado pode ser aplicado a
qualquer conta ou produto.

## Escopo do MVP

1.  Mercado Livre como marketplace prioritário.
2.  Entrada por URL de anúncio ou descrição textual.
3.  Colagem de mensagens de WhatsApp como texto.
4.  Consulta a fontes públicas e integrações autorizadas, começando pela
    avaliação de viabilidade do Pelando.
5.  Extração e normalização de códigos e regras.
6.  Deduplicação de cupons.
7.  Avaliação determinística de elegibilidade.
8.  Cálculo de economia estimada.
9.  Ranking e explicação dos resultados.
10. Histórico básico de pesquisas.

## Fora do escopo inicial

-   Compra automática.
-   Login do usuário no Mercado Livre por meio do SmartCupom.
-   Armazenamento de cookies ou credenciais de marketplace.
-   Bypass de CAPTCHA ou controles antibot.
-   Garantia de cobertura de todos os cupons da internet.
-   Confirmação universal de aplicação de cupons em contas de terceiros.
-   Suporte simultâneo a vários marketplaces antes da estabilização do
    MVP.

## Indicadores de sucesso

-   Percentual de cupons duplicados eliminados.
-   Percentual de cupons com regras extraídas corretamente.
-   Precisão da classificação de elegibilidade em um conjunto de testes
    rotulado.
-   Tempo médio de pesquisa.
-   Percentual de resultados com fonte e horário de verificação.
-   Feedback dos usuários sobre cupons que funcionaram ou falharam.

## Premissas e limitações

Encontrar um código não comprova sua disponibilidade nem sua
elegibilidade. A aplicação pode não conseguir observar limites
individuais, segmentação por conta ou condições que só são avaliadas no
carrinho/checkout. A interface deve distinguir estimativa,
disponibilidade observada e aplicação efetivamente confirmada.
