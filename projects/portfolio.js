// Inline Lucide icons (0.545.0). See LICENSE-lucide.txt.
const paths = {
  'arrow-up-right': '<path d="M7 7h10v10" /><path d="M7 17 17 7" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2" /><path d="M15 7h2a5 5 0 1 1 0 10h-2" /><line x1="8" x2="16" y1="12" y2="12" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
  'table-2': '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />',
  'search': '<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />',
  'circle-check': '<circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />',
  'globe': '<circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" />',
  'panel-left': '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" />',
  'arrow-up': '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />',
  'send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" />',
  'audio-lines': '<path d="M2 10v3" /><path d="M6 6v11" /><path d="M10 3v18" /><path d="M14 8v7" /><path d="M18 5v13" /><path d="M22 10v3" />',
};
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const el = id => document.getElementById(id);
document.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = icon(i.dataset.icon));

const site = 'https://miklitai.github.io/systemanalyst/projects/';
const dialog = el('detail');
const title = document.title;
const filters = ['Все проекты','ИИ-агенты','Автоматизация','CRM и продажи','Аналитика','Инструменты'];
let group = filters[0];
let visible = projects;
let active;
let noticeTimer;

// Illustrations use invented examples; no project API requests or real customer data.
const preview = {
  badge: '<img alt="" src="./slide-05-lapel-wearable-sunset.png"><span class="caption">Концепт устройства</span>',
  pulse: `<div class="panel">
    <div class="strip"><b>${icon('audio-lines')} Pulse</b><span>Редакция</span><span>Источники</span><span>Каналы</span></div>
    <div class="flow"><b>Очередь публикаций</b><span class="flag">3 материала</span></div>
    <div class="item"><i>${icon('globe')}</i><span><b>Как ИИ помогает редактору</b><small>Технологии · 12:40</small></span><em>На проверке</em></div>
    <div class="item"><i>${icon('file-text')}</i><span><b>Обновление API для разработчиков</b><small>Разработка · 11:25</small></span><em>Черновик</em></div>
    <div class="item"><i>${icon('send')}</i><span><b>Новости индустрии за неделю</b><small>Дайджест · 09:30</small></span><em>В канале</em></div>
    </div>`,
  audioaudit: `<div class="panel"><div class="flow"><b>АудиоАУДИТ</b><span class="flag">Воронка звонков</span></div>
    <p>Этапы разговора</p>${['Обращение','Обсуждение условий','Запись на встречу'].map((t,i)=>`<div class="bar"><span>${t}</span><b style="width:${[90,62,36][i]}%">${[40,26,9][i]}</b></div>`).join('')}</div>`,
  sourcedesk: `<div class="panel">
    <div class="strip"><b>${icon('panel-left')} SourceDesk</b><span>Рабочая область</span></div>
    <div class="docs"><div><b>${icon('file-text')} Спецификация.pdf</b><h4>Позиции заказа</h4>Комплекты <mark>12 шт.</mark><hr><hr><hr><hr></div>
    <div><b>${icon('table-2')} Поставка.xlsx</b><h4>Отгрузка</h4><table><tr><td>Комплекты</td><td>10</td></tr><tr><td>Кабели</td><td>12</td></tr></table></div></div></div>`,
  agent: `<div class="panel"><div class="strip"><b>${icon('search')} Agent Number One</b><span>Исследование</span></div>
    <p>Когда начал действовать тариф?</p>
    <div class="item">${icon('circle-check')} Найдены две даты: анонс и запуск</div>
    <div class="item">${icon('globe')} Новость о тарифе <small>05 мая</small></div>
    <div class="item">${icon('file-text')} Условия подключения <small>12 мая</small></div></div>`,
  career: `<div class="panel"><div class="strip"><b>Career CRM</b><span>Рабочая доска</span></div>
    <div class="board">${['Сохранено','Отклики','Интервью'].map((s,i)=>`<div><b>${s}</b><span>${['AI Engineer','Аналитик','Разработчик'][i]}<small>${['Python · LLM','SQL · BI','React · API'][i]}</small></span><span>${['Интегратор','Архитектор','AI Product'][i]}</span></div>`).join('')}</div></div>`
};

function cover(project) {
  return `<div class="art ${project.id}" aria-hidden="true">${preview[project.id]}</div>`;
}

function render() {
  visible = projects.filter(p => group === filters[0] || p.tags.includes(group));
  for (const b of el('filters').children) b.setAttribute('aria-pressed', b.value === group);
  el('grid').replaceChildren();
  el('rows').replaceChildren();
  for (const p of visible) {
    const featured = Object.hasOwn(preview, p.id);
    const link = document.createElement('a');
    link.href = '#' + p.id;
    link.className = featured ? 'feature' : 'line';
    link.innerHTML = `${featured ? cover(p) : ''}
      <div class="name"><h3>${p.name}</h3>${icon('arrow-up-right')}</div>
      <p>${p.intro}</p><small>${p.type}</small>`;
    el(featured ? 'grid' : 'rows').append(link);
  }
  el('more').hidden = !el('rows').children.length;
}

for (const f of filters) {
  const b = document.createElement('button');
  b.value = f;
  b.textContent = f;
  b.onclick = () => { group = f; render(); };
  el('filters').append(b);
}

function show(project) {
  active = project;
  if (!visible.includes(project)) {
    group = filters[0];
    render();
  }
  document.title = project.name + ' | Михаил Лазарев';
  el('position').textContent = (visible.indexOf(project)+1) + ' / ' + visible.length;
  el('content').innerHTML = `
    <small>${project.type}</small>
    <h2 id="project-title">${project.name}</h2>
    <p class="stack">${project.stack}</p>
    <h3>Задача</h3><p>${project.task}</p>
    <h3>Что я сделал</h3><p>${project.work}</p>
    <h3>Результат</h3><p>${project.result}</p>
    ${project.demo ? '<div class="example"><h3>Пример на условных данных</h3><div class="options"></div><p aria-live="polite"></p></div>' : ''}
    <a class="resume" href="https://miklitai.github.io/systemanalyst/#contact" target="_blank" rel="noopener">Обсудить проект ${icon('arrow-up-right')}</a>`;
  if (project.demo) {
    const options = dialog.querySelector('.options');
    for (const [step, text] of project.demo) {
      const b = document.createElement('button');
      b.textContent = step;
      b.onclick = () => {
        for (const choice of options.children) choice.setAttribute('aria-pressed', choice === b);
        options.nextElementSibling.textContent = text;
      };
      options.append(b);
    }
    options.firstElementChild.click();
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('.notice').textContent = '';
}

function route() {
  const project = projects.find(p => p.id === location.hash.slice(1));
  if (project) show(project);
  else if (dialog.open) dialog.close();
}

function move(delta) {
  const index = (visible.indexOf(active) + delta + visible.length) % visible.length;
  history.replaceState(null,'','#' + visible[index].id);
  show(visible[index]);
}
el('next').onclick = () => move(1);
el('prev').onclick = () => move(-1);
el('close').onclick = () => dialog.close();
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.title = title;
  if (location.hash === '#' + active.id) history.replaceState(null,'',location.pathname + location.search);
});
dialog.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') move(e.key === 'ArrowLeft' ? -1 : 1);
});
window.addEventListener('hashchange',route);

async function share(url) {
  try {
    await navigator.clipboard.writeText(url);
    const message = document.querySelector(dialog.open ? 'dialog .notice' : 'body > .notice');
    clearTimeout(noticeTimer);
    document.querySelectorAll('.notice').forEach(n => n.textContent = '');
    message.textContent = 'Ссылка скопирована';
    noticeTimer = setTimeout(() => message.textContent = '', 2200);
  } catch {
    window.prompt('Ссылка для копирования', url);
  }
}
el('share').onclick = () => share(site);
el('copy').onclick = () => share(site + '#' + active.id);
render();
route();
