import { Component, signal } from '@angular/core';
import { ProductInputResult, validateProductInput } from './product-input';
import { ParsedCoupon, parseCoupons } from './coupon-parser';
import { rankCoupons, RankedCoupon } from './coupon-ranking';
import { clearSearchHistory, readSearchHistory, saveSearchHistory, SearchHistoryEntry } from './search-history';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly productInput = signal('');
  protected readonly result = signal<ProductInputResult | null>(null);
  protected readonly couponText = signal('');
  protected readonly coupons = signal<ParsedCoupon[]>([]);
  protected readonly rankedCoupons = signal<RankedCoupon[]>([]);
  protected readonly productPrice = signal<number | null>(null);
  protected readonly history = signal<SearchHistoryEntry[]>(readSearchHistory(localStorage));
  protected readonly copiedCode = signal<string | null>(null);

  protected updateInput(event: Event): void {
    this.productInput.set((event.target as HTMLInputElement).value);
    this.result.set(null);
  }

  protected submit(): void {
    const result = validateProductInput(this.productInput());
    this.result.set(result);
    if (result.kind !== 'invalid') this.saveHistory(result.kind === 'url' ? result.hostname : 'Descrição informada');
  }

  protected parseCouponText(event: Event): void {
    const text = (event.target as HTMLTextAreaElement).value;
    this.couponText.set(text);
    this.coupons.set(parseCoupons(text));
    this.rankedCoupons.set(rankCoupons(parseCoupons(text), this.productPrice()));
    const submitted = this.result();
    if (submitted?.kind === 'url' || submitted?.kind === 'description') {
      this.saveHistory(submitted.kind === 'url' ? submitted.hostname : 'Descrição informada');
    }
  }

  protected updatePrice(event: Event): void {
    const value = (event.target as HTMLInputElement).valueAsNumber;
    this.productPrice.set(Number.isFinite(value) && value >= 0 ? value : null);
    this.rankedCoupons.set(rankCoupons(this.coupons(), this.productPrice()));
  }

  protected async copyCode(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copiedCode.set(code);
    } catch {
      this.copiedCode.set(null);
    }
  }

  protected clearHistory(): void {
    clearSearchHistory(localStorage);
    this.history.set([]);
  }

  private saveHistory(productLabel: string): void {
    const now = new Date().toISOString();
    const entry: SearchHistoryEntry = {
      id: `${now}-${productLabel}`,
      createdAt: now,
      productLabel,
      couponCodes: this.coupons().map(({ code }) => code),
      source: 'USER_PASTED',
    };
    this.history.set(saveSearchHistory(localStorage, entry));
  }
}
