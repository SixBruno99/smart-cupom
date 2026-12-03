export interface ParsedCoupon {
  code: string;
  discount: string | null;
  minimumPurchase: number | null;
  maxDiscount: number | null;
}

const MAX_MESSAGE_LENGTH = 10_000;
const CODE_PATTERN = /(?:cupom|c[oó]digo|use)\s*(?:[:：\-]|\s)\s*([A-Z0-9][A-Z0-9_-]{3,24})/gi;

export function parseCoupons(text: string): ParsedCoupon[] {
  if (text.length > MAX_MESSAGE_LENGTH) return [];
  const coupons = new Map<string, ParsedCoupon>();
  for (const match of text.matchAll(CODE_PATTERN)) {
    const code = match[1].toUpperCase();
    if (coupons.has(code)) continue;
    const matchIndex = match.index ?? 0;
    const lineEnd = text.indexOf('\n', matchIndex);
    const line = text.slice(text.lastIndexOf('\n', matchIndex) + 1, lineEnd < 0 ? undefined : lineEnd);
    const percent = line.match(/(\d+(?:[,.]\d+)?)\s*%/);
    const fixed = line.match(/R\$\s*(\d+(?:[,.]\d{1,2})?)/i);
    const minimum = line.match(/(?:acima de|mínimo|min\.)\s*R\$\s*(\d+(?:[,.]\d{1,2})?)/i);
    const cap = line.match(/(?:limitado|até|teto)\s*(?:a|de)?\s*R\$\s*(\d+(?:[,.]\d{1,2})?)/i);
    const money = (value: string | undefined): number | null => value ? Number(value.replace('.', '').replace(',', '.')) : null;
    coupons.set(code, {
      code,
      discount: percent ? `${percent[1].replace(',', '.')}%` : fixed ? `R$ ${fixed[1]}` : null,
      minimumPurchase: money(minimum?.[1]),
      maxDiscount: money(cap?.[1]),
    });
  }
  return [...coupons.values()];
}
