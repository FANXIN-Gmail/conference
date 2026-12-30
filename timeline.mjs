const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const color = '#247cba';
const dateValue = date => Date.parse(`${date}T00:00:00Z`);
const todayColor = '#a54c17';
const timeZone = 'Asia/Tokyo';
const tokyoDate = new Intl.DateTimeFormat('sv-SE', { timeZone });
const tokyoTime = new Intl.DateTimeFormat('en-GB', {
  timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

export function deadlineWindow(records, now) {
  const today = tokyoDate.format(now);
  // Clamp the day to the last day of the target month (e.g. Aug 31 → Feb 28).
  const start = new Date(dateValue(today));
  const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 7, 0));
  end.setUTCDate(Math.min(start.getUTCDate(), end.getUTCDate()));
  const endDate = end.toISOString().slice(0, 10);
  const rows = [];
  for (const row of records) {
    const instant = row.deadlineAt === null ? null : new Date(row.deadlineAt);
    if (instant && instant <= now) continue;
    // A date without a published time cannot be converted to JST.
    const displayDate = instant ? tokyoDate.format(instant) : row.date;
    if (displayDate < today || displayDate > endDate) continue;
    const label = instant
      ? `${displayDate} ${tokyoTime.format(instant).replace(/:00$/, '')} JST`
      : `官网 ${displayDate} ${row.timeLabel}`;
    rows.push({ ...row, displayDate, label });
  }
  return { rows, today, endDate };
}

export function renderTimeline(container, rows, selected, { today, endDate }) {
  const records = rows.filter(r => selected.has(r.conference))
    .sort((a, b) => a.displayDate.localeCompare(b.displayDate));
  if (!records.length) {
    container.innerHTML = `<p class="deadline-empty">${selected.size ? '所选会议未来半年暂无已公布的全文截止日期' : '请选择至少一个会议'}</p>`;
    return;
  }

  // Use UTC midnight as a stable coordinate for each displayed calendar day.
  const start = dateValue(today);
  const end = dateValue(endDate);
  const width = 1100, margin = 32, labelHalfWidth = 90;
  const visibleWidth = Math.min(width, container.clientWidth);
  const x = value => margin + (value - start) / (end - start) * (width - 2 * margin);
  const laneEnds = [];
  const points = records.map(record => {
    const actualX = x(dateValue(record.displayDate));
    let labelX = Math.max(labelHalfWidth, Math.min(width - labelHalfWidth, actualX));
    let lane = laneEnds.findIndex(right => labelX - labelHalfWidth > right + 8);
    // Before adding a third row of deadlines, try a short horizontal leader.
    if (lane < 0 && laneEnds.length >= 2) {
      lane = laneEnds.findIndex(right => right + 8 <= actualX && right + 8 + 2 * labelHalfWidth <= visibleWidth);
      if (lane >= 0) labelX = laneEnds[lane] + 8 + labelHalfWidth;
    }
    if (lane < 0) lane = laneEnds.length;
    laneEnds[lane] = labelX + labelHalfWidth;
    return {record, actualX, labelX, lane};
  });

  const laneHeight = 51;
  const axisY = laneHeight * laneEnds.length + 12;
  const parts = [`<svg viewBox="0 0 ${width} ${axisY + 60}" role="group" aria-label="全文投稿截止日期，东京时间 ${today} 至 ${endDate}">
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
  const todayX = x(start);
  const todayLabelX = 76;
  parts.push(`<g role="img" aria-label="今天 ${today}">
    <line x1="${todayX}" x2="${todayX}" y1="${axisY - 9}" y2="${axisY + 18}" stroke="${todayColor}" stroke-width="2" stroke-dasharray="3 3"/>
    <text x="${todayLabelX}" y="${axisY + 49}" text-anchor="middle" fill="${todayColor}" font-size="14" font-weight="600">今天 · ${today}</text>
  </g>`);
  parts.push(`<line x1="${x(end)}" x2="${x(end)}" y1="${axisY - 5}" y2="${axisY + 5}" stroke="#aab7c4" stroke-width="2"/>
      <text x="${x(end)}" y="${axisY + 49}" text-anchor="end" fill="#697787" font-size="14">${endDate}</text>`);
  const entries = [];
  for (const {record, actualX, labelX, lane} of points) {
    const labelY = axisY - 42 - lane * laneHeight;
    const name = escape(`${record.conference} ${record.edition}`);
    const date = escape(record.label);
    parts.push(`<path d="M ${actualX} ${axisY - 5} V ${labelY + 27} H ${labelX}" fill="none" stroke="${color}" opacity=".5"/>`);
    entries.push(`<g class="deadline-entry" role="img" aria-label="${name}，${date}">
      <rect x="${labelX - labelHalfWidth}" y="${labelY - 16}" width="${2 * labelHalfWidth}" height="39" fill="white"/>
      <line class="deadline-marker" x1="${actualX}" x2="${actualX}" y1="${axisY - 5}" y2="${axisY + 5}" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <text x="${labelX}" y="${labelY}" text-anchor="middle" fill="${color}" font-size="15" font-weight="600">${name}</text>
      <text x="${labelX}" y="${labelY + 19}" text-anchor="middle" fill="${color}" font-size="13">${date}</text>
    </g>`);
  }
  parts.push(...entries, '</svg>');
  container.innerHTML = parts.join('');
}
