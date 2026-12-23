export function isCurrentOrUpcoming(event: { event_date: string; end_date: string | null }, now: number) {
  const start = Date.parse(event.event_date);
  const end = event.end_date ? Date.parse(event.end_date) : NaN;
  return start >= now || end > now;
}
