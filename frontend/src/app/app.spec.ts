import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { validateProductInput } from './product-input';
import { parseCoupons } from './coupon-parser';
import { rankCoupons } from './coupon-ranking';
import { clearSearchHistory, readSearchHistory, saveSearchHistory } from './search-history';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the product input', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Inteligência na descoberta');
    expect(compiled.querySelector('input#product')).toBeTruthy();
  });
});

describe('validateProductInput', () => {
  it('rejects an empty value', () => expect(validateProductInput(' ').kind).toBe('invalid'));
  it('accepts a product description', () => expect(validateProductInput('fone bluetooth').kind).toBe('description'));
  it('accepts HTTPS Mercado Livre URLs and subdomains', () => {
    expect(validateProductInput('https://produto.mercadolivre.com.br/MLB-123').kind).toBe('url');
  });
  it('rejects unsupported domains, HTTP, and embedded credentials', () => {
    expect(validateProductInput('https://mercadolivre.com.br.exemplo.org/item').kind).toBe('invalid');
    expect(validateProductInput('http://mercadolivre.com.br/item').kind).toBe('invalid');
    expect(validateProductInput('https://user:pass@mercadolivre.com.br/item').kind).toBe('invalid');
  });
  it('rejects malformed URLs and oversized input', () => {
    expect(validateProductInput('https://%').kind).toBe('invalid');
    expect(validateProductInput('a'.repeat(501)).kind).toBe('invalid');
  });
});

describe('parseCoupons', () => {
  it('extracts and normalizes codes, discounts, minimums and caps', () => {
    expect(parseCoupons('Cupom: economize20 — 20% acima de R$ 100, limitado a R$ 30')).toEqual([
      { code: 'ECONOMIZE20', discount: '20%', minimumPurchase: 100, maxDiscount: 30 },
    ]);
  });
  it('deduplicates codes and ignores text without a recognized code', () => {
    expect(parseCoupons('Use ABC123\nCupom: abc123\nOferta imperdível')).toHaveLength(1);
    expect(parseCoupons('Oferta imperdível')).toEqual([]);
  });
  it('rejects messages above the size limit', () => expect(parseCoupons('x'.repeat(10001))).toEqual([]));
});

describe('rankCoupons', () => {
  it('ranks coupons by capped estimated savings and keeps eligibility unknown', () => {
    const parsed = parseCoupons('Cupom: SAVE10 10%\nCupom: SAVE20 20% limitado a R$ 15');
    expect(rankCoupons(parsed, 100).map((coupon) => coupon.code)).toEqual(['SAVE20', 'SAVE10']);
    expect(rankCoupons(parsed, 100)[0]).toMatchObject({ estimatedSavings: 15, estimatedFinalPrice: 85, eligibility: 'UNKNOWN' });
  });
  it('leaves estimates unavailable without a product price', () => {
    expect(rankCoupons(parseCoupons('Use SAVE10 10%'), null)[0].estimatedSavings).toBeNull();
  });
});

describe('search history', () => {
  it('stores structured metadata and can clear it', () => {
    const entry = { id: 'one', createdAt: '2026-12-03T12:00:00.000Z', productLabel: 'Descrição informada', couponCodes: ['SAVE10'], source: 'USER_PASTED' as const };
    saveSearchHistory(localStorage, entry);
    expect(readSearchHistory(localStorage)).toEqual([entry]);
    clearSearchHistory(localStorage);
    expect(readSearchHistory(localStorage)).toEqual([]);
  });
});
