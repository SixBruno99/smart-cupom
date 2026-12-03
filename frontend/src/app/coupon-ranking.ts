import { ParsedCoupon } from './coupon-parser';

export interface RankedCoupon extends ParsedCoupon {
  estimatedSavings: number | null;
  estimatedFinalPrice: number | null;
  eligibility: 'UNKNOWN';
}

export function rankCoupons(coupons: ParsedCoupon[], productPrice: number | null): RankedCoupon[] {
  return coupons.map((coupon): RankedCoupon => {
    const price = productPrice;
    const percentage = coupon.discount?.match(/^(\d+(?:\.\d+)?)%$/);
    const fixed = coupon.discount?.match(/^R\$\s*(\d+(?:[,.]\d{1,2})?)$/);
    let savings: number | null = null;
    if (price != null && Number.isFinite(price) && price >= 0) {
      if (coupon.minimumPurchase != null && price < coupon.minimumPurchase) savings = 0;
      else if (percentage) savings = price * Number(percentage[1]) / 100;
      else if (fixed) savings = Number(fixed[1].replace(',', '.'));
      if (savings != null && coupon.maxDiscount != null) savings = Math.min(savings, coupon.maxDiscount);
      if (savings != null) savings = Math.round(Math.min(price, Math.max(0, savings)) * 100) / 100;
    }
    return { ...coupon, estimatedSavings: savings, estimatedFinalPrice: savings == null ? null : Math.round((price! - savings) * 100) / 100, eligibility: 'UNKNOWN' };
  }).sort((a, b) => (b.estimatedSavings ?? -1) - (a.estimatedSavings ?? -1));
}
