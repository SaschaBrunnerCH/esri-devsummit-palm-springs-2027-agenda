// Reviewed examples only. Metadata stays in the agenda JSON; the agent creates the user's own schedule.
const roles = [
  { id: 'web', label: 'JavaScript / web', sessions: [
    '1791527375138001tyUY', '1791497849237001oSgh', '1791505315417001OU8O',
    '1791576285125001qzvk', '1791497204225001kTt6', '1791505206407001DTE5', '1791498089270001vw9h',
    '1791497387367001EI1y', '1791497564198001s1xv', '1791495312458001Fgqp', '1791499674464001IiNe',
    '1791508319646001cqX9', '1791504945666001Ji7v',
  ] },
  { id: 'python', label: 'Python / data', sessions: [
    '1791247093149001IOl0', '1791246514567001IN3a',
    '1791571945132001SdqS', '1791528750173001fwfj', '1791571401591001ODQT', '1791571831564001Duz9',
    '1791571480130001S16G', '1791246075633001HwRw', '1791571555730001Pis8', '1791246226965001HMaF',
    '1791526692525001eOog', '1791571629988001JdHW',
  ] },
  { id: 'native', label: 'Native apps', sessions: [
    '1791534516750001HRKF', '1791534703664001noLM', '1791527708762001bLqu',
    '1791534969502001aR5z', '1791535486785001K22D', '1791535657678001hzpN', '1791535750741001MMyL',
    '1791535949980001Jxnb', '1791536698508001rlN9', '1791535847118001Ibs2', '1791536065365001XM5d',
    '1791444026266001uoMm', '1791524938044001Swhv',
  ] },
  { id: 'architect', label: 'GIS architecture', sessions: [
    '1791527842459001rw5D', '1791413348322001XDQu', '1791404960516001ZsKL',
    '1791528541542001v2h1', '1791445797204001EU3Q', '1791575676088001knLV',
    '1791575343906001w9J5', '1791528408968001CHRW', '1791574020658001tEyg', '1791405081234001LevL',
    '1791405286828001fagE', '1791573704833001C33H',
  ] },
  { id: 'devops', label: 'DevOps', sessions: [
    '1791413245739001O5DY', '1791576014624001q5Y6', '1791576133371001cBtI',
    '1791528541542001v2h1', '1791574163930001PJ9U', '1791575139876001j7If',
    '1791574469372001j2Qi', '1791405706935001qSR8', '1791574020658001tEyg', '1791448600573001ZMcl',
    '1791405887764001uqu4', '1791575508059001chuy',
  ] },
  { id: 'ai', label: 'AI', sessions: [
    '1791438993154001GUCd', '1791533907612001L7eo', '1791524851789001UMB6', '1791533765791001d0su', '1791529632900001HcsU',
    '1791437959623001ExDK', '1791573870588001jMbZ', '1791505740673001nmEQ', '1791438868272001jcv1',
    '1791438203458001CZ4z', '1791438604811001NZWO', '1791438403244001b95K', '1791438730522001vLPH',
    '1791438504337001fGkd', '1791532099654001Tjm1',
  ] },
];
const dates = ['2027-03-09', '2027-03-10', '2027-03-11', '2027-03-12'];
const summitCatalog = 'Esri Dev & Tech Summit';
const commonTypes = ['Plenary', 'Keynote', 'Closing Session'];
const exampleTypes = [...commonTypes, 'Technical Session', 'Demo Theater Presentation'];
const formatDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export function renderExamples(agenda) {
  const tabs = document.querySelector('#role-tabs');
  const panel = document.querySelector('#example-output');
  const byId = new Map(agenda.sessions.map(session => [session.id, session]));
  const commonSessions = agenda.sessions.filter(session => commonTypes.includes(session.sessionType)
    && session.catalogs.includes(summitCatalog)).map(session => session.id);
  function show(role) {
    for (const button of tabs.children) {
      const selected = button.id === `role-${role.id}`;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    }
    panel.setAttribute('aria-labelledby', `role-${role.id}`);
    const candidates = [...commonSessions, ...role.sessions].flatMap(id => {
      const session = byId.get(id);
      if (!session || !exampleTypes.includes(session.sessionType) || !session.catalogs.includes(summitCatalog)) return [];
      return session.occurrences.filter(occurrence => dates.includes(occurrence.localStart.date))
        .map(occurrence => ({ session, occurrence }));
    }).sort((a, b) => a.occurrence.startsAt.localeCompare(b.occurrence.startsAt)
      || a.session.title.localeCompare(b.session.title, 'en') || a.session.id.localeCompare(b.session.id));
    const selected = [];
    for (const entry of candidates) {
      if (selected.some(other => other.session.id === entry.session.id ||
        (Date.parse(entry.occurrence.startsAt) < Date.parse(other.occurrence.endsAt)
        && Date.parse(other.occurrence.startsAt) < Date.parse(entry.occurrence.endsAt)))) continue;
      selected.push(entry);
    }
    if (!selected.length) {
      panel.textContent = 'No example sessions are available in this capture.';
      return;
    }
    const table = document.createElement('table');
    table.className = 'example-table';
    const caption = table.createCaption();
    caption.className = 'sr-only';
    caption.textContent = `${role.label}: example sessions for March 9–12, 2027, ${agenda.event.timezone}`;
    const header = table.createTHead().insertRow();
    for (const label of ['Date', 'Time', 'Session', 'Room']) {
      const cell = document.createElement('th'); cell.scope = 'col'; cell.textContent = label; header.append(cell);
    }
    const body = table.createTBody();
    let previousDate;
    for (const { session, occurrence } of selected) {
      const row = body.insertRow();
      if (previousDate !== occurrence.localStart.date) row.className = 'day-start';
      const date = row.insertCell(); date.className = 'date-cell';
      const dateLabel = formatDate.format(new Date(occurrence.localStart.date));
      date.textContent = previousDate === occurrence.localStart.date ? '' : dateLabel;
      if (!date.textContent) date.setAttribute('aria-label', dateLabel);
      const time = row.insertCell(); time.className = 'time-cell'; time.textContent = `${occurrence.localStart.time}–${occurrence.localEnd.time}`;
      const title = row.insertCell();
      const link = document.createElement('a'); link.href = session.url; link.textContent = session.title.trim(); link.target = '_blank'; link.rel = 'noopener'; title.append(link);
      const room = row.insertCell(); room.className = 'room-cell'; room.textContent = occurrence.room?.name ?? 'Not listed';
      previousDate = occurrence.localStart.date;
    }
    panel.replaceChildren(table);
  }
  for (const role of roles) {
    const button = document.createElement('button'); button.type = 'button'; button.id = `role-${role.id}`;
    button.setAttribute('role', 'tab'); button.setAttribute('aria-controls', 'example-output'); button.textContent = role.label;
    button.addEventListener('click', () => show(role)); tabs.append(button);
  }
  tabs.addEventListener('keydown', event => {
    const buttons = [...tabs.children], index = buttons.indexOf(document.activeElement);
    const next = event.key === 'ArrowRight' ? (index + 1) % buttons.length : event.key === 'ArrowLeft' ? (index - 1 + buttons.length) % buttons.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : -1;
    if (next < 0) return;
    event.preventDefault(); buttons[next].focus(); buttons[next].click();
  });
  show(roles[0]);
}
