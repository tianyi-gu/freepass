// Extensions are instructions for the caller, not part of the phone number.
export function dialTarget(raw: string | null | undefined) {
  const parts = raw?.trim().match(/^(\+?[\d() .-]+?)(?:\s*(?:ext(?:ension)?\.?|x|#)\s*(\d+))?$/i);
  if (!parts) return null;
  const number = parts[1].replace(/[() .-]/g, '');
  if (!/^(?:\d{3}|\+?\d{7,15})$/.test(number)) return null;
  return { number, extension: parts[2] || null };
}
