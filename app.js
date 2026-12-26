import { deadlineWindow } from './timeline.mjs?v=deadlines-only';

const timeline = document.getElementById('deadline-timeline');
const template = document.getElementById('deadline');
const message = document.getElementById('status');
const localDate = new Intl.DateTimeFormat('sv-SE');

function deadlineItem(row) {
  const item = template.content.cloneNode(true);
  item.querySelector('strong').textContent = `${row.conference} ${row.edition}`;
  item.querySelector('time').dateTime = row.deadlineAt ?? row.date;
  item.querySelector('.date').textContent = row.date;
  item.querySelector('.clock').textContent = row.timeLabel;
  return item;
}

async function init() {
  message.textContent = '正在加载截稿日期…';
  const response = await fetch('./data/deadlines.json?v=4', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { records } = await response.json();
  records.sort((a, b) => a.date.localeCompare(b.date));

  let visible;
  function refresh() {
    const now = new Date();
    const { rows } = deadlineWindow(records, localDate.format(now), now);
    if (visible?.length === rows.length && rows.every((row, i) => row === visible[i])) return;
    timeline.replaceChildren(...rows.map(deadlineItem));
    message.textContent = rows.length ? '' : '未来半年暂无已公布的全文截稿日期。';
    visible = rows;
  }

  refresh();
  setInterval(refresh, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
}

init().catch(error => {
  message.textContent = '截稿日期暂时无法加载，请刷新页面。';
  console.error(error);
});
