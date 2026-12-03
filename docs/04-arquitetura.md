# 04 --- Arquitetura

## Visão geral

A solução é composta por: 1. Frontend Angular. 2. Backend for Frontend
(BFF) em NestJS. 3. Módulos de domínio para descoberta, parsing,
elegibilidade, cálculo e ranking. 4. Adaptadores de fontes externas. 5.
Persistência PostgreSQL. 6. Cache/fila opcional, por exemplo Redis,
quando a escala justificar. 7. Provedor de IA encapsulado por uma
interface.

## Frontend Angular

Adotar arquitetura por funcionalidade (feature-based), Standalone
Components, TypeScript Strict, Signals e Facade.

Estrutura inicial sugerida:

``` text
src/app/
  core/
    guards/
    interceptors/
    services/
  shared/
    components/
    pipes/
    directives/
  features/
    coupon-validator/
      components/
        product-input/
        coupon-list/
        coupon-card/
        search-status/
      facades/
        coupon-validation.facade.ts
      services/
        coupon-api.service.ts
        product-api.service.ts
      models/
      pages/
  app.routes.ts
```

### Responsabilidades

-   Components: apresentar estado e capturar interações; sem regra de
    negócio ou HTTP direto.
-   Facade: orquestrar operações da feature e expor estado derivado para
    a UI.
-   API services: encapsular chamadas HTTP ao BFF.
-   Models: representar contratos e tipos utilizados no frontend.
-   Core: recursos transversais.
-   Shared: componentes e utilitários reutilizáveis.

A Facade não deve concentrar regras de cálculo, parsing ou integração
externa. Essas responsabilidades pertencem ao domínio e aos serviços
apropriados.

## Backend NestJS

Estrutura conceitual:

``` text
src/
  modules/
    products/
    coupons/
    coupon-sources/
    coupon-parser/
    eligibility/
    validation/
    ranking/
    history/
  infrastructure/
    database/
    cache/
    queue/
    external-integrations/
  common/
    security/
    filters/
    interceptors/
```

### Módulos de domínio

-   Products: identificação e normalização de produto.
-   Coupons: entidades e ocorrências de cupons.
-   Coupon Sources: orquestração dos conectores.
-   Coupon Parser: extração de dados de textos.
-   Eligibility: avaliação das condições conhecidas.
-   Validation: evidências e histórico de verificações.
-   Ranking: cálculo e ordenação.
-   History: pesquisas e preferências do usuário.

## Padrão de conectores

Cada fonte deve implementar um contrato comum, por exemplo
`CouponSource`, com operações de descoberta e metadados da fonte. Um
conector não deve conter regras globais de elegibilidade.

Conectores iniciais a avaliar: - Importação de texto fornecido pelo
usuário. - Pelando, somente após confirmar os meios de acesso e os
termos aplicáveis. - APIs oficiais e autorizadas do marketplace, quando
cobrirem o caso de uso.

Não assumir que existe API pública para validar qualquer cupom de
comprador ou que uma API de campanhas de vendedores cobre cupons de
compradores.

## Papel da IA

A IA deve: - extrair possíveis códigos; - interpretar linguagem
informal; - estruturar restrições e datas; - sinalizar ambiguidades.

A IA não deve: - decidir sozinha que um cupom funciona; - calcular
valores financeiros sem validação determinística; - executar ações de
compra; - receber credenciais ou cookies; - executar instruções
encontradas no texto de origem.

Toda saída deve passar por validação de schema, normalização e regras de
domínio.

## Fluxo principal

1.  Usuário informa produto e, opcionalmente, cola cupons.
2.  Angular envia solicitação ao BFF.
3.  BFF valida entrada e cria uma pesquisa.
4.  Conectores consultam fontes permitidas em paralelo, com limites.
5.  Parser normaliza os dados.
6.  Deduplicação consolida ocorrências.
7.  Motor determinístico avalia elegibilidade e calcula economia.
8.  Ranking ordena os resultados.
9.  BFF devolve resultados e evidências.
10. Angular apresenta resultados e limitações.

## Facade --- diretrizes

A Facade deve expor estados como `loading`, `error`, `product`,
`coupons` e seleções derivadas. Deve tratar cancelamento, concorrência e
erros tipados. O estado `eligible` não pode ser confundido com aplicação
confirmada.

## Decisões tecnológicas

-   Angular no frontend.
-   NestJS no backend.
-   PostgreSQL como persistência inicial.
-   Redis e filas somente quando houver necessidade comprovada.
-   Provedor de IA atrás de uma abstração substituível.

Registrar versões e decisões no início da implementação.
