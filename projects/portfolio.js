// Inline Lucide icons (0.545.0). See LICENSE-lucide.txt.
const paths = {
  'arrow-up-right': '<path d="M7 7h10v10" /><path d="M7 17 17 7" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'x': '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2" /><path d="M15 7h2a5 5 0 1 1 0 10h-2" /><line x1="8" x2="16" y1="12" y2="12" />',
  'arrow-up': '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />',
  'zoom-in': '<circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /><line x1="11" x2="11" y1="8" y2="14" /><line x1="8" x2="14" y1="11" y2="11" />',
  'zoom-out': '<circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /><line x1="8" x2="14" y1="11" y2="11" />',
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

const screenPath = p => `./screens/${p.screen}?v=5`;

function cover(p, featured) {
  const kind = featured ? 'art' : 'thumb';
  const concept = p.cover ? '<span class="caption">Концепт устройства</span>' : '';
  return `<div class="${kind} ${p.id}" aria-hidden="true">
    <img src="${screenPath(p)}" loading="lazy" decoding="async" alt="">${concept}
  </div>`;
}

function render() {
  visible = projects.filter(p => group === filters[0] || p.tags.includes(group));
  for (const b of el('filters').children) b.setAttribute('aria-pressed', b.value === group);
  el('grid').replaceChildren();
  el('rows').replaceChildren();
  for (const p of visible) {
    const featured = Boolean(p.demo);
    const link = document.createElement('a');
    link.href = '#' + p.id;
    link.className = featured ? 'feature' : 'line';
    link.innerHTML = `${cover(p, featured)}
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

function figure(src, caption, source) {
  const credit = source ? ` <a href="${source}" target="_blank" rel="noopener noreferrer">Источник: Битрикс24</a>` : '';
  return `<figure>
    <button class="expand" type="button" aria-label="Увеличить: ${caption}" title="Увеличить снимок">
      <img src="${src}" alt="${caption}">
      <span>${icon('zoom-in')}</span>
    </button>
    <figcaption>${caption}${credit}</figcaption>
  </figure>`;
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
    <p class="summary">${project.intro}</p>
    <p class="stack">${project.stack}</p>
    <div class="shots${project.cover ? ' pair' : ''}">
      ${project.cover ? figure('./' + project.cover, project.coverCaption) : ''}
      ${figure(screenPath(project), project.caption, project.source)}
    </div>
    <h3>Что сделал</h3><p>${project.work}</p>
    <h3>${project.heading}</h3><p>${project.result}</p>
    ${project.demo ? '<div class="example"><h3>Пример на условных данных</h3><div class="options"></div><p aria-live="polite"></p></div>' : ''}
    <a class="resume" href="https://miklitai.github.io/systemanalyst/#contact" target="_blank" rel="noopener">Обсудить проект ${icon('arrow-up-right')}</a>`;
  for (const button of dialog.querySelectorAll('.expand')) {
    button.onclick = () => openScreen(project, button.querySelector('img'));
  }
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

const viewer = el('viewer');
const frame = el('frame');
const full = el('full');

function setZoom(enlarged) {
  const toggle = el('zoom');
  toggle.title = enlarged ? 'Показать целиком' : 'Увеличить';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.innerHTML = icon(enlarged ? 'zoom-out' : 'zoom-in');
  frame.classList.toggle('enlarged', enlarged);
  frame.scrollTo(0, 0);
}

function openScreen(project, image) {
  el('screen-title').textContent = project.name;
  el('screen-caption').textContent = image.alt;
  full.src = image.src;
  full.alt = image.alt;
  setZoom(false);
  viewer.showModal();
}

function toggleZoom() {
  setZoom(!frame.classList.contains('enlarged'));
}
el('zoom').onclick = toggleZoom;
full.onclick = toggleZoom;
el('dismiss').onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };

function route() {
  if (viewer.open) viewer.close();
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
