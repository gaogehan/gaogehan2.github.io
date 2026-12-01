function add(parent, tag, content) {
  const node = document.createElement(tag);
  if (content) node.innerHTML = content;
  parent.append(node);
  return node;
}

news.forEach((entry, index) => {
  const row = add(document.getElementById(index < 3 ? 'recent' : 'earlier'), 'article');
  add(row, 'small', entry.date);
  add(row, 'div', entry.text);
});
document.getElementById('archive').hidden = news.length <= 3;

document.getElementById('count').textContent = '7 first-author papers';
const venues = new Map();
for (const paper of publications) {
  const venue = paper.conference_short.replace(/\s+\d{4}$/, '');
  venues.set(venue, (venues.get(venue) || 0) + 1);
}
for (const [venue, count] of venues) add(document.getElementById('venues'), 'span', venue + ' × ' + count);
const filters = document.getElementById('filters');
const topics = new Set(publications.map(paper => paper.topic).filter(Boolean));
for (const topic of ['All papers', ...topics]) {
  const button = add(filters, 'button');
  button.textContent = topic;
  button.setAttribute('aria-pressed', String(topic === 'All papers'));
  button.onclick = () => {
    for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
    selectedTopic = topic;
    expanded = false;
    updatePapers();
  };
}
for (const paper of publications) {
  const row = add(document.getElementById('papers'), 'article');
  row.dataset.topic = paper.topic || '';
  if (paper.image) {
    const img = add(row, 'img');
    img.alt = '';
    img.loading = 'lazy';
    img.src = paper.image;
  }
  const body = add(row, 'div');
  add(body, 'small', paper.conference_short);
  add(body, 'h3').textContent = paper.title;
  add(body, 'p', paper.authors);
  add(body, 'p', paper.conference);
  if (paper.notes) add(body, 'p', paper.notes);
  for (const [field, label] of Object.entries({pdf:'PDF',code:'Code',page:'Publication',bibtex:'BibTeX'})) {
    if (paper[field]) add(body, 'a', label + ' ↗').href = paper[field];
  }
}

let selectedTopic = 'All papers';
let expanded = false;
const paperList = document.getElementById('papers');
const toggle = document.createElement('button');
toggle.className = 'paper-toggle';
toggle.setAttribute('aria-controls', 'papers');
paperList.after(toggle);

function updatePapers() {
  let matches = 0;
  const limit = 10;
  for (const row of paperList.children) {
    const match = selectedTopic === 'All papers' || row.dataset.topic === selectedTopic;
    if (match) matches++;
    row.hidden = !match || (!expanded && matches > limit);
  }
  toggle.hidden = matches <= limit;
  toggle.setAttribute('aria-expanded', String(expanded));
  const extra = matches - limit;
  toggle.textContent = expanded ? 'Show fewer papers' : 'Show ' + extra + ' more ' + (extra === 1 ? 'paper' : 'papers');
}
toggle.onclick = () => {
  expanded = !expanded;
  updatePapers();
};
updatePapers();

const travelMap = document.getElementById('travel-map');
const overview = travelMap.getAttribute('viewBox');
const cityPins = [...travelMap.querySelectorAll('circle')];
const cityControls = document.querySelector('.map-controls');
const cityButtons = [...cityControls.querySelectorAll('button')];

cityControls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const pin = cityPins[cityButtons.indexOf(button) - 1];
  const x = Number(pin?.getAttribute('cx'));
  const y = Number(pin?.getAttribute('cy'));
  travelMap.setAttribute('viewBox', pin ? [x - 4, y - 1.49, 8, 2.98].join(' ') : overview);
  travelMap.setAttribute('aria-label', pin ? button.textContent : 'World map of my travel footprints');
  for (const marker of cityPins) {
    marker.setAttribute('r', pin ? (marker === pin ? 0.09 : 0.04) : 1.1);
  }
  if (pin) pin.parentNode.append(pin);
  for (const item of cityButtons) item.setAttribute('aria-pressed', String(item === button));
});

const topNav = document.querySelector('nav');
const sectionLinks = [...topNav.querySelectorAll('div a[href^="#"]')];
function markCurrentSection() {
  const offset = topNav.getBoundingClientRect().bottom + 28;
  const active = sectionLinks.filter(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= offset
  ).pop();
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  for (const link of sectionLinks) {
    if (link === (atBottom ? sectionLinks[sectionLinks.length - 1] : active)) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}
window.addEventListener('scroll', markCurrentSection, {passive:true});
window.addEventListener('resize', markCurrentSection);
markCurrentSection();
