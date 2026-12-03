export type ProductInputResult =
  | { kind: 'invalid'; message: string }
  | { kind: 'description'; value: string }
  | { kind: 'url'; value: string; hostname: string };

const MAX_INPUT_LENGTH = 500;
const ALLOWED_HOST = 'mercadolivre.com.br';

export function validateProductInput(rawValue: string): ProductInputResult {
  const value = rawValue.trim();

  if (!value) {
    return { kind: 'invalid', message: 'Informe um link ou uma descrição do produto.' };
  }
  if (value.length > MAX_INPUT_LENGTH) {
    return { kind: 'invalid', message: 'A entrada deve ter no máximo 500 caracteres.' };
  }

  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(value)) {
    return { kind: 'description', value };
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { kind: 'invalid', message: 'O link informado não é válido.' };
  }

  const hostname = url.hostname.toLowerCase();
  if (url.protocol !== 'https:' || url.username || url.password ||
      !(hostname === ALLOWED_HOST || hostname.endsWith(`.${ALLOWED_HOST}`))) {
    return { kind: 'invalid', message: 'Use um link HTTPS de mercadolivre.com.br.' };
  }

  return { kind: 'url', value: url.toString(), hostname };
}
