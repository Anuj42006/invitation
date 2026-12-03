/**
 * Formats an ISO date string explicitly in the configured wedding timezone
 * so guests across different regions see accurate local ceremony dates & times.
 */
export function formatInTimezone(dateISO, timeZone = 'Asia/Kolkata') {
  if (!dateISO) return { isValid: false, dateText: '', timeText: '', fullText: '' };

  const date = new Date(dateISO);
  if (Number.isNaN(date.getTime())) {
    return { isValid: false, dateText: '', timeText: '', fullText: '' };
  }

  try {
    const dateText = new Intl.DateTimeFormat('en-IN', {
      timeZone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);

    const shortDateText = new Intl.DateTimeFormat('en-IN', {
      timeZone,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);

    const timeText = new Intl.DateTimeFormat('en-IN', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);

    return {
      isValid: true,
      dateText,
      shortDateText,
      timeText,
      fullText: `${dateText} · ${timeText}`,
    };
  } catch {
    return { isValid: false, dateText: '', timeText: '', fullText: '' };
  }
}
