import { evaluateCoupon, EligibilityInput } from './coupon-eligibility';

const base: EligibilityInput = {
  productPrice: 200,
  evaluatedAt: '2026-12-03T12:00:00.000Z',
  coupon: { discountType: 'PERCENTAGE', discountValue: 20, maxDiscount: 30, validUntil: '2026-12-31T23:59:59.000Z' },
};

describe('evaluateCoupon', () => {
  it('applies percentage discount ceiling and estimates final price', () => {
    expect(evaluateCoupon(base)).toMatchObject({ status: 'ELIGIBLE', evidence: 'ESTIMATED', estimatedSavings: 30, estimatedFinalPrice: 170 });
  });
  it('marks an expired coupon ineligible', () => {
    expect(evaluateCoupon({ ...base, coupon: { ...base.coupon, validUntil: '2026-12-02T00:00:00Z' } }).status).toBe('INELIGIBLE');
  });
  it('keeps unknown expiry as unknown', () => {
    expect(evaluateCoupon({ ...base, coupon: { ...base.coupon, validUntil: null } }).status).toBe('UNKNOWN');
  });
  it('checks minimum purchase and unknown product price', () => {
    expect(evaluateCoupon({ ...base, productPrice: 50, coupon: { ...base.coupon, minimumPurchase: 100 } }).status).toBe('INELIGIBLE');
    expect(evaluateCoupon({ ...base, productPrice: null }).status).toBe('UNKNOWN');
  });
  it('caps a fixed discount at product price', () => {
    expect(evaluateCoupon({ ...base, productPrice: 25, coupon: { ...base.coupon, discountType: 'FIXED', discountValue: 50, maxDiscount: null } })).toMatchObject({ estimatedSavings: 25, estimatedFinalPrice: 0 });
  });
  it('returns unknown for unsupported discount types and invalid values', () => {
    expect(evaluateCoupon({ ...base, coupon: { ...base.coupon, discountType: 'FREE_SHIPPING' } }).status).toBe('UNKNOWN');
    expect(evaluateCoupon({ ...base, coupon: { ...base.coupon, discountValue: Number.NaN } }).status).toBe('UNKNOWN');
  });
});
