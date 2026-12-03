export type EligibilityStatus = 'ELIGIBLE' | 'INELIGIBLE' | 'UNKNOWN';
export type DiscountType = 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING' | 'UNKNOWN';

export interface CouponTerms {
  discountType: DiscountType;
  discountValue: number | null;
  maxDiscount?: number | null;
  minimumPurchase?: number | null;
  validUntil?: string | null;
}

export interface EligibilityInput {
  productPrice: number | null;
  coupon: CouponTerms;
  evaluatedAt: string;
}

export interface EligibilityResult {
  status: EligibilityStatus;
  evidence: 'ESTIMATED';
  estimatedSavings: number | null;
  estimatedFinalPrice: number | null;
  reason: string;
}

export function evaluateCoupon({ productPrice, coupon, evaluatedAt }: EligibilityInput): EligibilityResult {
  const unknown = (reason: string): EligibilityResult => ({
    status: 'UNKNOWN', evidence: 'ESTIMATED', estimatedSavings: null,
    estimatedFinalPrice: null, reason,
  });
  const now = Date.parse(evaluatedAt);
  if (!Number.isFinite(now)) return unknown('Momento da avaliação inválido.');

  if (coupon.validUntil) {
    const expiry = Date.parse(coupon.validUntil);
    if (!Number.isFinite(expiry)) return unknown('Data de validade inválida.');
    if (expiry < now) return { status: 'INELIGIBLE', evidence: 'ESTIMATED', estimatedSavings: 0, estimatedFinalPrice: productPrice, reason: 'Cupom expirado.' };
  } else {
    return unknown('Validade do cupom desconhecida.');
  }

  if (!Number.isFinite(productPrice) || productPrice === null || productPrice < 0) return unknown('Preço do produto desconhecido ou inválido.');
  if (coupon.minimumPurchase != null && (!Number.isFinite(coupon.minimumPurchase) || coupon.minimumPurchase < 0)) return unknown('Valor mínimo inválido.');
  if (coupon.minimumPurchase != null && productPrice < coupon.minimumPurchase) {
    return { status: 'INELIGIBLE', evidence: 'ESTIMATED', estimatedSavings: 0, estimatedFinalPrice: productPrice, reason: 'Produto abaixo do valor mínimo.' };
  }
  if (coupon.discountType !== 'PERCENTAGE' && coupon.discountType !== 'FIXED') return unknown('Tipo de desconto não suportado para cálculo.');
  if (!Number.isFinite(coupon.discountValue) || coupon.discountValue === null || coupon.discountValue <= 0) return unknown('Valor do desconto inválido ou desconhecido.');
  if (coupon.maxDiscount != null && (!Number.isFinite(coupon.maxDiscount) || coupon.maxDiscount < 0)) return unknown('Teto de desconto inválido.');

  const rawSavings = coupon.discountType === 'PERCENTAGE'
    ? productPrice * coupon.discountValue / 100
    : coupon.discountValue;
  const cappedSavings = coupon.maxDiscount == null ? rawSavings : Math.min(rawSavings, coupon.maxDiscount);
  const savings = Math.min(productPrice, cappedSavings);
  const roundedSavings = Math.round((savings + Number.EPSILON) * 100) / 100;
  return {
    status: 'ELIGIBLE', evidence: 'ESTIMATED', estimatedSavings: roundedSavings,
    estimatedFinalPrice: Math.round((productPrice - roundedSavings + Number.EPSILON) * 100) / 100,
    reason: 'Regras conhecidas compatíveis; aplicação não confirmada.',
  };
}
