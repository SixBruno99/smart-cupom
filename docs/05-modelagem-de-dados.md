# 05 --- Modelagem de dados inicial

A modelagem abaixo é conceitual. Deve ser refinada durante a
implementação e não representa ainda um schema definitivo de banco.

## Product

Representa o produto analisado.

Campos sugeridos: - `id` - `title` - `url` - `source` - `price` -
`currency` - `category` - `seller` - `shippingPrice` - `observedAt`

Preço e frete devem guardar origem e momento da observação.

## Coupon

Representa a definição normalizada do cupom.

Campos sugeridos: - `id` - `code` - `description` - `discountType` -
`discountValue` - `maxDiscount` - `minimumPurchase` - `validFrom` -
`validUntil` - `eligibleCategories` - `eligibleSellers` - `terms` -
`createdAt` - `updatedAt`

Tipos de desconto iniciais: - `PERCENTAGE` - `FIXED` - `FREE_SHIPPING` -
`UNKNOWN`

## CouponOccurrence

Representa uma ocorrência do cupom em uma fonte específica.

Campos sugeridos: - `id` - `couponId` - `sourceId` - `sourceUrl` -
`rawReference` - `observedAt` - `sourcePublishedAt` - `rawPayloadHash`

Evitar armazenar conteúdo bruto que contenha dados pessoais sem
necessidade e justificativa.

## ValidationResult

Representa a avaliação de um cupom para um produto em determinado
contexto.

Campos sugeridos: - `id` - `couponId` - `productId` - `eligibility` -
`verificationLevel` - `estimatedSavings` - `estimatedFinalPrice` -
`reason` - `restrictions` - `checkedAt` - `evidenceReferences`

## Tipos de estado

``` typescript
type EligibilityStatus =
  | 'ELIGIBLE'
  | 'INELIGIBLE'
  | 'UNKNOWN';

type VerificationLevel =
  | 'ESTIMATED'
  | 'AVAILABILITY_CHECKED'
  | 'APPLICATION_CONFIRMED';
```

## Regras de modelagem

-   Um cupom pode ter várias ocorrências em fontes diferentes.
-   Uma ocorrência não é prova de disponibilidade atual.
-   Um resultado de validação está associado a produto, contexto e
    momento.
-   Não persistir credenciais de marketplace.
-   Usar datas em UTC.
-   Guardar a moeda explicitamente.
-   Diferenciar valor observado, valor estimado e valor confirmado.
-   Não guardar dados pessoais de mensagens importadas além do
    estritamente necessário.
