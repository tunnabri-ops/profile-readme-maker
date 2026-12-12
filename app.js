import { buildReadme, SKILLS, THEMES } from './generator.js';

const form = document.getElementById('form');
const previewEl = document.getElementById('preview');
const markdownEl = document.getElementById('markdown');
const statusEl = document.getElementById('status');
const selectedSkills = new Set();

const skillsEl = document.getElementById('skills');
for (const skill of SKILLS) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = skill.name;
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    if (selectedSkills.has(skill.name)) selectedSkills.delete(skill.name);
    else selectedSkills.add(skill.name);
    const on = selectedSkills.has(skill.name);
    button.classList.toggle('on', on);
    button.setAttribute('aria-pressed', String(on));
    update();
  });
  skillsEl.appendChild(button);
}

const themeEl = document.getElementById('theme');
for (const theme of THEMES) {
  const option = document.createElement('option');
  option.value = theme;
  option.textContent = theme;
  if (theme === 'tokyonight') option.selected = true;
  themeEl.appendChild(option);
}

function readState() {
  const data = new FormData(form);
  const socials = {};
  for (const key of ['github', 'x', 'linkedin', 'devto', 'website', 'email']) {
    socials[key] = data.get(`social-${key}`) ?? '';
  }
  return {
    name: data.get('name') ?? '',
    username: data.get('username') ?? '',
    tagline: data.get('tagline') ?? '',
    about: data.get('about') ?? '',
    typingText: data.get('typingText') ?? '',
    skills: [...selectedSkills],
    socials,
    preset: data.get('preset') ?? 'detailed',
    badgeStyle: data.get('badgeStyle') ?? 'for-the-badge',
    theme: data.get('theme') ?? 'default',
    showStats: data.get('showStats') === 'on',
    showStreak: data.get('showStreak') === 'on',
    showVisitors: data.get('showVisitors') === 'on',
  };
}

// Small renderer for the markdown this tool generates: headings,
// paragraphs, images and linked images. Not a general markdown parser.
function renderPreview(markdown) {
  const html = [];
  for (const block of markdown.trim().split(/\n\n+/)) {
    const line = block.trim();
    if (!line) continue;
    if (line === '<div align="center">') html.push('<div style="text-align:center">');
    else if (line === '</div>') html.push('</div>');
    else if (line.startsWith('# ')) html.push(`<h1>${inline(line.slice(2))}</h1>`);
    else if (line.startsWith('## ')) html.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith('### ')) html.push(`<h3>${inline(line.slice(4))}</h3>`);
    else html.push(`<p>${line.split('\n').map(inline).join('<br>')}</p>`);
  }
  return html.join('\n');
}

function inline(text) {
  return escapeHtml(text)
    .replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)/g, '<a href="$3" target="_blank" rel="noopener"><img alt="$1" src="$2"></a>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')
    .replace(/\\([`*_{}[\]()#+\-.!|<>\\])/g, '$1');
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

let currentMarkdown = '';

const guideRepoEl = document.getElementById('guide-repo');
const skillCountEl = document.getElementById('skill-count');

function update() {
  const state = readState();
  skillCountEl.textContent = selectedSkills.size
    ? `${selectedSkills.size} selected`
    : 'pick the ones you use';
  const username = String(state.username).trim().replace(/^@/, '');
  guideRepoEl.textContent = username ? `${username}/${username}` : 'janedoe/janedoe';
  currentMarkdown = buildReadme(state);
  markdownEl.textContent = currentMarkdown;
  previewEl.innerHTML = currentMarkdown.trim()
    ? renderPreview(currentMarkdown)
    : '<p class="empty">Start filling the form and your README will appear here.</p>';
}

form.addEventListener('input', update);
form.addEventListener('submit', (event) => event.preventDefault());

const tabPreview = document.getElementById('tab-preview');
const tabMarkdown = document.getElementById('tab-markdown');
function showTab(which) {
  const preview = which === 'preview';
  previewEl.hidden = !preview;
  markdownEl.hidden = preview;
  tabPreview.classList.toggle('active', preview);
  tabMarkdown.classList.toggle('active', !preview);
  tabPreview.setAttribute('aria-selected', String(preview));
  tabMarkdown.setAttribute('aria-selected', String(!preview));
}
tabPreview.addEventListener('click', () => showTab('preview'));
tabMarkdown.addEventListener('click', () => showTab('markdown'));

document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentMarkdown);
    statusEl.textContent = 'Markdown copied. Paste it into README.md in your profile repo.';
  } catch {
    statusEl.textContent = 'Copy failed in this browser — switch to the Markdown tab and copy it manually.';
  }
});

document.getElementById('download').addEventListener('click', () => {
  const blob = new Blob([currentMarkdown], { type: 'text/markdown' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'README.md';
  link.click();
  URL.revokeObjectURL(link.href);
  statusEl.textContent = 'README.md downloaded.';
});

update();
