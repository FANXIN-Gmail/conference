const dateValue = date => Date.parse(`${date}T00:00:00Z`);

export function deadlineWindow(records, today, now) {
  // Clamp the day to the last day of the target month (e.g. Aug 31 → Feb 28).
  const start = new Date(dateValue(today));
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 7, 0));
  end.setUTCDate(Math.min(start.getUTCDate(), end.getUTCDate()));
  const endDate = end.toISOString().slice(0, 10);
  // Only use the local calendar day when the organizer has not specified a time.
  // An explicit AoE deadline can still be open after local midnight.
  const rows = records.filter(row => row.date <= endDate && (
    row.deadlineAt === null ? row.date >= today : Date.parse(row.deadlineAt) > now.getTime()
  ));
  return { rows, endDate };
}
