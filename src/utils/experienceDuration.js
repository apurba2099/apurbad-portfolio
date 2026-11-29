const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Parses an ISO-like date string ("YYYY-MM" or "YYYY-MM-DD") into { year, month }
 * where month is 0-indexed (0 = Jan, 11 = Dec), avoiding timezone drift.
 */
function parseYearMonth(dateStr) {
  const [yearStr, monthStr] = dateStr.split("-");
  return {
    year: Number(yearStr),
    month: Number(monthStr) - 1,
  };
}

function toMonthIndex({ year, month }) {
  return year * 12 + month;
}

function getCurrentYearMonth(now = new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
  };
}

/**
 * Formats a total month count into LinkedIn-style duration text:
 * e.g. 3 -> "3 mos", 1 -> "1 mo", 12 -> "1 yr", 14 -> "1 yr 2 mos".
 */
export function formatDurationMonths(totalMonths) {
  const safeMonths = Math.max(1, totalMonths);
  const years = Math.floor(safeMonths / 12);
  const months = safeMonths % 12;

  const parts = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }
  return parts.join(" ");
}

/**
 * Formats a single position's date range and inclusive month duration.
 * Example: "Sep 2026 – Present · 3 mos" or "Jun 2026 – Aug 2026 · 3 mos".
 */
export function formatPositionTimeline(startDate, endDate = null, now = new Date()) {
  const start = parseYearMonth(startDate);
  const end = endDate ? parseYearMonth(endDate) : getCurrentYearMonth(now);

  const inclusiveMonths = Math.max(
    1,
    toMonthIndex(end) - toMonthIndex(start) + 1
  );

  const startLabel = `${MONTH_NAMES[start.month]} ${start.year}`;
  const endLabel = endDate
    ? `${MONTH_NAMES[end.month]} ${end.year}`
    : "Present";

  return `${startLabel} – ${endLabel} · ${formatDurationMonths(inclusiveMonths)}`;
}

/**
 * Calculates total company tenure by merging overlapping or contiguous
 * [startMonth, endMonth] intervals across all positions at that company.
 */
export function formatCompanyTotalDuration(positions, now = new Date()) {
  if (!positions || positions.length === 0) return "";

  const currentYM = getCurrentYearMonth(now);

  const intervals = positions
    .map((pos) => {
      const start = toMonthIndex(parseYearMonth(pos.startDate));
      const end = toMonthIndex(
        pos.endDate ? parseYearMonth(pos.endDate) : currentYM
      );
      return [start, Math.max(start, end)];
    })
    .sort((a, b) => a[0] - b[0]);

  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = merged[merged.length - 1];
    // Merge overlapping or contiguous (adjacent month) intervals
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  const totalMonths = merged.reduce(
    (sum, [start, end]) => sum + (end - start + 1),
    0
  );

  return formatDurationMonths(totalMonths);
}
