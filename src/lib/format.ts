export const formatNumber = (value: number) => new Intl.NumberFormat('fa-IR').format(value);

export const formatRial = (value: number) => `${formatNumber(value)} ریال`;

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(new Date(value));

export const moneyAmount = (money?: { amount: number } | null) => money?.amount ?? null;

export const mediaUrl = (value?: string | null) => {
  if (!value) return '';
  if (value.startsWith('/')) return value;
  try {
    const url = new URL(value);
    return url.pathname.startsWith('/media/') ? `${url.pathname}${url.search}` : value;
  } catch {
    return value;
  }
};
