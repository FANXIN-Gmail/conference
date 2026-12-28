import { deadlineWindow, renderTimeline } from './timeline.mjs?v=charts-deadlines';

const $ = (id) => document.getElementById(id);
const number = (n) => n.toLocaleString('en-US');
const rate = (row) => 100 * row.accepted / row.submissions;
const percent = (row) => `${rate(row).toFixed(1)}%`;
const escape = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let dataset, deadlines, conferenceFilters, years, selected, focusYear;
const tooltip = $('tooltip');

function hideTooltip() { tooltip.hidden = true; }
function showTooltip(event, row) {
  const note = row.displayNote;
  tooltip.innerHTML = `<strong>${escape(row.conference)} · ${row.year}</strong><em>${percent(row)}</em><br><span>录用 ${number(row.accepted)} 篇 · 投稿 ${number(row.submissions)} 篇</span>${note ? `<br><span>${escape(note)}</span>` : ''}`;
  tooltip.hidden = false;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top;
  tooltip.style.left = `${Math.max(8, Math.min(x + 13, innerWidth - tooltip.offsetWidth - 12))}px`;
  tooltip.style.top = `${Math.max(8, Math.min(y + 13, innerHeight - tooltip.offsetHeight - 12))}px`;
}

function renderChart(id, metric) {
  const isRate = metric === 'rate';
  const compact = innerWidth <= 740;
  const W = compact ? 340 : 560, H = compact ? 300 : 320;
  const left = 50, right = compact ? 113 : 125, top = 20, bottom = 39;
  const plotW = W - left - right, plotH = H - top - bottom;
  const allValues = dataset.records.map(r => isRate ? rate(r) : r.submissions);
  const step = isRate ? 10 : (Math.max(...allValues) > 10000 ? 5000 : 1000);
  const max = Math.ceil(Math.max(...allValues) / step) * step;
  const x = year => left + years.indexOf(year) * plotW / Math.max(1, years.length - 1);
  const y = value => top + plotH - value / max * plotH;
  const parts = [`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${isRate ? '主会长文录用率' : '主会长文投稿量'}趋势，${years[0]}至${years.at(-1)}年。各数据点可用 Tab 键浏览。">`];
  parts.push(`<rect x="${x(focusYear)-14}" y="${top}" width="28" height="${plotH}" rx="4" fill="#f1f4f7"/>`);
  for (let v = 0; v <= max; v += step) {
    parts.push(`<line x1="${left}" y1="${y(v)}" x2="${W-right}" y2="${y(v)}" stroke="#e7ecf1" stroke-dasharray="3 4"/><text class="axis-label" x="${left-10}" y="${y(v)+4}" text-anchor="end">${isRate ? `${v}%` : number(v)}</text>`);
  }
  const shortYear = year => `’${String(year).slice(-2)}`;
  years.forEach(year => {
    const tick = compact && year !== years[0] && year !== years.at(-1) ? shortYear(year) : year;
    parts.push(`<text class="axis-label" x="${x(year)}" y="${H-13}" text-anchor="middle" ${year === focusYear ? 'style="fill:#142537;font-weight:600"' : ''}>${tick}</text>`);
  });
  const labels = [];
  const selectedSeries = dataset.conferences.filter(c => selected.has(c.id));
  selectedSeries.forEach(c => {
    const rows = dataset.records.filter(r => r.conference === c.id).sort((a,b) => a.year-b.year);
    // Break the line across missing editions, but connect consecutive biennial events.
    const editions = c.eventYears ?? years;
    const segments = [];
    rows.forEach((row, i) => {
      if (!i || editions.indexOf(row.year) !== editions.indexOf(rows[i-1].year) + 1) segments.push([]);
      segments.at(-1).push(`${x(row.year)},${y(isRate ? rate(row) : row.submissions)}`);
    });
    for (const segment of segments) {
      if (segment.length < 2) continue;
      parts.push(`<polyline points="${segment.join(' ')}" fill="none" stroke="${c.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
    rows.forEach(r => {
      const label = `${r.conference} ${r.year}，主会长文录用率 ${percent(r)}，录用 ${number(r.accepted)} 篇，投稿 ${number(r.submissions)} 篇。${escape(r.displayNote ?? '')}按回车查看该年度。`;
      parts.push(`<circle class="chart-point" cx="${x(r.year)}" cy="${y(isRate ? rate(r) : r.submissions)}" r="${r.year===focusYear ? 4.8 : 3.6}" fill="white" stroke="${c.color}" stroke-width="2" tabindex="0" role="button" aria-label="${label}" data-conference="${c.id}" data-year="${r.year}"><title>${label}</title></circle>`);
    });
    const last = rows.at(-1);
    if (last) labels.push({c, row:last, actualX:x(last.year), actual:y(isRate ? rate(last) : last.submissions)});
  });
  // Balance the spacing in both directions so crowded labels stay near the data.
  const labelX = W - right + (compact ? 15 : 25);
  labels.sort((a,b)=>a.actual-b.actual);
  labels.forEach((l,i)=>l.labelY=Math.max(l.actual,i ? labels[i-1].labelY+19 : top+3));
  let limit = H - bottom;
  for (let i = labels.length - 1; i >= 0; i--) {
    const l = labels[i];
    l.labelY = Math.min(limit, (l.labelY + Math.min(l.actual, limit)) / 2);
    limit = l.labelY - 19;
  }
  labels.forEach(l=>{
    const label = `${l.c.id} ${shortYear(l.row.year)}`;
    const dash = l.row.year < years.at(-2) ? ' stroke-dasharray="3 4"' : '';
    parts.push(`<path${dash} d="M ${l.actualX+5} ${l.actual} L ${labelX-8} ${l.labelY} L ${labelX-4} ${l.labelY}" fill="none" stroke="${l.c.color}" stroke-width=".8" opacity=".6"/><text class="series-label" x="${labelX}" y="${l.labelY+3}" fill="${l.c.color}">${label} ${isRate ? percent(l.row) : number(l.row.submissions)}</text>`);
  });
  if (!labels.length) {
    const message = selected.size ? '所选会议暂无统计数据' : '请选择至少一个会议';
    parts.push(`<text x="${W/2}" y="${H/2}" text-anchor="middle" font-size="13" fill="#697787">${message}</text>`);
  }
  parts.push('</svg>');
  $(id).innerHTML=parts.join('');
  $(id).querySelectorAll('.chart-point').forEach(point=>{
    const row=dataset.records.find(r=>r.conference===point.dataset.conference && r.year===Number(point.dataset.year));
    point.addEventListener('pointerenter',event=>showTooltip(event,row));
    point.addEventListener('pointermove',event=>showTooltip(event,row));
    point.addEventListener('pointerleave',hideTooltip);
    point.addEventListener('focus',event=>showTooltip(event,row));
    point.addEventListener('blur',hideTooltip);
    point.addEventListener('click',event=>{selectYear(row.year);showTooltip(event,row);});
    point.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selectYear(row.year);$(id).querySelector(`[data-conference="${row.conference}"][data-year="${row.year}"]`)?.focus();hideTooltip();}});
  });
}

function renderFilters() {
  $('filters').innerHTML=conferenceFilters.map(c=>`<button class="filter" type="button" style="--series:${c.color}" aria-pressed="${selected.has(c.id)}" data-id="${escape(c.id)}"><span class="dot"></span>${escape(c.id)}</button>`).join('');
  $('filters').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.id;
    selected.has(id)?selected.delete(id):selected.add(id);
    button.setAttribute('aria-pressed',selected.has(id));
    renderCharts();
  }));
}
function renderCharts(){
  hideTooltip();
  renderChart('rate-chart','rate');
  renderChart('count-chart','submissions');
  renderDeadlines();
}
function renderDeadlines(now = new Date()){
  const today = new Intl.DateTimeFormat('sv-SE').format(now);
  if (!deadlines) return;
  const { rows, endDate } = deadlineWindow(deadlines.records, today, now);
  renderTimeline($('deadline-timeline'), rows, selected, { today, endDate });
}
async function loadDeadlines() {
  try {
    const response = await fetch('./data/deadlines.json?v=4', { cache: 'no-cache' });
    if (!response.ok) throw new Error('无法读取投稿截止日期');
    return await response.json();
  } catch (error) {
    $('deadline-timeline').innerHTML = '<p class="deadline-empty">投稿截止时间轴暂时无法载入，请稍后刷新。</p>';
    console.error(error);
  }
}
function selectYear(year){focusYear=year;renderCharts();}
async function init(){
  try{
    const [response, deadlineData] = await Promise.all([
      fetch('./data/conferences.json', { cache: 'no-cache' }),
      loadDeadlines(),
    ]);
    if(!response.ok)throw new Error('无法读取数据文件');
    deadlines = deadlineData;
    dataset=await response.json();
    years=Array.from({length:dataset.window.end-dataset.window.start+1},(_,i)=>dataset.window.start+i);
    focusYear=years.at(-1);
    const statisticsIds = new Set(dataset.conferences.map(c => c.id));
    const timelineIds = new Set(deadlines?.records.map(row => row.conference));
    const timelineOnly = [...timelineIds]
      .filter(id => !statisticsIds.has(id))
      .map(id => ({ id, color: '#247cba' }));
    conferenceFilters = [...dataset.conferences, ...timelineOnly];
    selected = new Set(conferenceFilters.map(c => c.id));
    $('select-all').addEventListener('click',()=>{selected=new Set(conferenceFilters.map(c=>c.id));renderFilters();renderCharts();});
    $('clear-all').addEventListener('click',()=>{selected.clear();renderFilters();renderCharts();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape')hideTooltip();});
    window.addEventListener('scroll',hideTooltip,{passive:true});
    window.addEventListener('resize',()=>requestAnimationFrame(renderCharts));
    renderFilters();
    $('loading').hidden=true;$('dashboard').hidden=false;
    renderCharts();
    if (deadlines) {
      setInterval(renderDeadlines, 60000);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) renderDeadlines();
      });
    }
  } catch (error) {
    $('loading').textContent = '数据暂时无法载入，请刷新页面。';
    console.error(error);
  }
}
init();
