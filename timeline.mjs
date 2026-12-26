const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COLORS = { closed:'#6f7882', ongoing:'#187358', upcoming:'#247cba' };
const dateValue = date => Date.parse(`${date}T00:00:00Z`);
const todayColor = '#a54c17';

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

export function renderTimeline(container, rows, selected, { today, endDate, label, empty, formatDate, getStatus }) {
  const records = rows.filter(r => selected.has(r.conference))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!records.length) {
    container.innerHTML = `<p class="deadline-empty">${selected.size ? escape(empty) : '请选择至少一个会议'}</p>`;
    return;
  }

  // Plot the dates on the official calendar, independently of the viewer’s time zone.
  const todayValue = dateValue(today);
  const dates = [todayValue, ...records.map(record => dateValue(record.date))];
  const first = new Date(Math.min(...dates));
  const last = new Date(Math.max(...dates));
  const start = endDate ? todayValue : Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1);
  const end = endDate ? dateValue(endDate) : Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 1, 1);
  const width = 1100, margin = 32, labelHalfWidth = endDate ? 90 : 98;
  const visibleWidth = Math.min(width, container.clientWidth);
  const x = value => margin + (value - start) / (end - start) * (width - 2 * margin);
  const laneEnds = [];
  const points = records.map(record => {
    const actualX = x(Math.max(start, dateValue(record.date)));
    let labelX = Math.max(labelHalfWidth, Math.min(width - labelHalfWidth, actualX));
    let lane = laneEnds.findIndex(right => labelX - labelHalfWidth > right + 8);
    // Before adding a third row of deadlines, try a short horizontal leader.
    if (endDate && lane < 0 && laneEnds.length >= 2) {
      lane = laneEnds.findIndex(right => right + 8 <= actualX && right + 8 + 2 * labelHalfWidth <= visibleWidth);
      if (lane >= 0) labelX = laneEnds[lane] + 8 + labelHalfWidth;
    }
    if (lane < 0) lane = laneEnds.length;
    laneEnds[lane] = labelX + labelHalfWidth;
    return {record, actualX, labelX, lane};
  });

  const laneHeight = 51;
  const axisY = laneHeight * laneEnds.length + 12;
  const parts = [`<svg viewBox="0 0 ${width} ${axisY + 60}" role="group" aria-label="${escape(label)}">
    <line x1="${margin}" x2="${width - margin}" y1="${axisY}" y2="${axisY}" stroke="#dce3ea" stroke-width="2"/>`];
  const month = new Date(start);
  if (month.getUTCDate() !== 1) month.setUTCMonth(month.getUTCMonth() + 1, 1);
  for (; month.getTime() < end; month.setUTCMonth(month.getUTCMonth() + 1)) {
    const position = x(month.getTime());
    const label = month.getTime() === start || month.getUTCMonth() === 0
      ? `${month.getUTCFullYear()}.${String(month.getUTCMonth() + 1).padStart(2, '0')}`
      : String(month.getUTCMonth() + 1).padStart(2, '0');
    parts.push(`<line x1="${position}" x2="${position}" y1="${axisY + 7}" y2="${axisY + 12}" stroke="#dce3ea"/>
      <text class="axis-label" x="${position}" y="${axisY + 29}" text-anchor="middle">${label}</text>`);
  }
  const todayX = x(todayValue);
  const todayLabelX = Math.max(76, Math.min(width - 76, todayX));
  parts.push(`<g role="img" aria-label="今天 ${today}">
    <line x1="${todayX}" x2="${todayX}" y1="${axisY - 9}" y2="${axisY + 18}" stroke="${todayColor}" stroke-width="2" stroke-dasharray="3 3"/>
    <text x="${todayLabelX}" y="${axisY + 49}" text-anchor="middle" fill="${todayColor}" font-size="14" font-weight="600">今天 · ${today}</text>
  </g>`);
  if (endDate) {
    parts.push(`<line x1="${x(end)}" x2="${x(end)}" y1="${axisY - 5}" y2="${axisY + 5}" stroke="#aab7c4" stroke-width="2"/>
      <text x="${x(end)}" y="${axisY + 49}" text-anchor="end" fill="#697787" font-size="14">${endDate}</text>`);
  }
  const links = [];
  for (const {record, actualX, labelX, lane} of points) {
    const [state, statusLabel] = getStatus(record);
    const color = COLORS[state];
    const labelY = axisY - 42 - lane * laneHeight;
    const name = escape(`${record.conference} ${record.edition}`);
    const date = escape(formatDate(record));
    parts.push(`<path d="M ${actualX} ${axisY - 5} V ${labelY + 27} H ${labelX}" fill="none" stroke="${color}" opacity=".5"/>`);
    links.push(`<a class="deadline-link ${state}" href="${escape(record.source)}" target="_blank" rel="noopener noreferrer"
        aria-label="${name}，${date}，${statusLabel}">
      <rect x="${labelX - labelHalfWidth}" y="${labelY - 16}" width="${2 * labelHalfWidth}" height="39" fill="white"/>
      <line class="deadline-marker" x1="${actualX}" x2="${actualX}" y1="${axisY - 5}" y2="${axisY + 5}" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <text x="${labelX}" y="${labelY}" text-anchor="middle" fill="${color}" font-size="15" font-weight="600">${name}</text>
      <text x="${labelX}" y="${labelY + 19}" text-anchor="middle" fill="${color}" font-size="13">${date}</text>
    </a>`);
  }
  parts.push(...links, '</svg>');
  const firstRender = !container.querySelector('svg');
  container.innerHTML = parts.join('');
  if (firstRender && container.scrollWidth > container.clientWidth) {
    container.scrollLeft = todayX * container.scrollWidth / width - container.clientWidth / 2;
  }
}
