// Accept US dollar amounts and a single decimal comma from localized keyboards.
// parseFloat silently turned "1,200" into $1 and "12.5.6" into $12.50.
export function parseDollars(input: string): number | null {
  let text = input.trim().replace(/^\$\s*/, '');
  if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(text)) text = text.replaceAll(',', '');
  else text = text.replace(',', '.');
  if (!/^(?:\d+|\d*\.\d{1,2})$/.test(text)) return null;
  const [whole, fraction = ''] = text.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) && cents > 0 ? cents / 100 : null;
}

export function addDollars(a: number, b: number): number {
  return (Math.round(a * 100) + Math.round(b * 100)) / 100;
}
