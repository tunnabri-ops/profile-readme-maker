// Markdown generation for the profile README maker.
// Kept free of DOM code so it can be unit tested in Node.

export const SKILLS = [
  { name: 'JavaScript', logo: 'javascript', color: 'F7DF1E', text: 'black' },
  { name: 'TypeScript', logo: 'typescript', color: '3178C6' },
  { name: 'Python', logo: 'python', color: '3776AB' },
  { name: 'Java', logo: 'openjdk', color: 'ED8B00' },
  { name: 'C', logo: 'c', color: 'A8B9CC', text: 'black' },
  { name: 'C++', logo: 'cplusplus', color: '00599C' },
  { name: 'C#', logo: 'csharp', color: '512BD4' },
  { name: 'Go', logo: 'go', color: '00ADD8' },
  { name: 'Rust', logo: 'rust', color: '000000' },
  { name: 'PHP', logo: 'php', color: '777BB4' },
  { name: 'Ruby', logo: 'ruby', color: 'CC342D' },
  { name: 'Swift', logo: 'swift', color: 'F05138' },
  { name: 'Kotlin', logo: 'kotlin', color: '7F52FF' },
  { name: 'Dart', logo: 'dart', color: '0175C2' },
  { name: 'HTML5', logo: 'html5', color: 'E34F26' },
  { name: 'CSS3', logo: 'css3', color: '1572B6' },
  { name: 'React', logo: 'react', color: '20232A' },
  { name: 'Vue.js', logo: 'vuedotjs', color: '4FC08D' },
  { name: 'Angular', logo: 'angular', color: 'DD0031' },
  { name: 'Next.js', logo: 'nextdotjs', color: '000000' },
  { name: 'Node.js', logo: 'nodedotjs', color: '339933' },
  { name: 'Express', logo: 'express', color: '000000' },
  { name: 'Django', logo: 'django', color: '092E20' },
  { name: 'Flask', logo: 'flask', color: '000000' },
  { name: 'Laravel', logo: 'laravel', color: 'FF2D20' },
  { name: 'Flutter', logo: 'flutter', color: '02569B' },
  { name: 'React Native', logo: 'react', color: '20232A' },
  { name: 'Android', logo: 'android', color: '3DDC84', text: 'black' },
  { name: 'MySQL', logo: 'mysql', color: '4479A1' },
  { name: 'PostgreSQL', logo: 'postgresql', color: '4169E1' },
  { name: 'MongoDB', logo: 'mongodb', color: '47A248' },
  { name: 'Redis', logo: 'redis', color: 'FF4438' },
  { name: 'Firebase', logo: 'firebase', color: 'FFCA28', text: 'black' },
  { name: 'Docker', logo: 'docker', color: '2496ED' },
  { name: 'Kubernetes', logo: 'kubernetes', color: '326CE5' },
  { name: 'Git', logo: 'git', color: 'F05032' },
  { name: 'GitHub', logo: 'github', color: '181717' },
  { name: 'Linux', logo: 'linux', color: 'FCC624', text: 'black' },
  { name: 'AWS', logo: 'amazonaws', color: '232F3E' },
  { name: 'Azure', logo: 'microsoftazure', color: '0078D4' },
  { name: 'Google Cloud', logo: 'googlecloud', color: '4285F4' },
  { name: 'TensorFlow', logo: 'tensorflow', color: 'FF6F00' },
  { name: 'PyTorch', logo: 'pytorch', color: 'EE4C2C' },
  { name: 'Figma', logo: 'figma', color: 'F24E1E' },
  { name: 'VS Code', logo: 'visualstudiocode', color: '007ACC' },
];

// Theme names accepted by github-readme-stats (the streak card service
// shares most of them; an unknown one there just falls back to its default).
export const THEMES = [
  'default', 'dark', 'radical', 'merko', 'gruvbox', 'tokyonight', 'onedark',
  'cobalt', 'synthwave', 'highcontrast', 'dracula', 'algolia', 'bear',
  'darcula', 'nord', 'gotham', 'material-palenight', 'graywhite',
  'ayu-mirage', 'midnight-purple', 'omni', 'react', 'jolly', 'yeblu',
  'blueberry', 'slateorange', 'outrun', 'ocean_dark', 'city_lights',
  'github_dark', 'github_dark_dimmed', 'aura_dark', 'panda', 'cobalt2',
  'rose_pine', 'catppuccin_latte', 'catppuccin_mocha', 'date_night', 'neon',
  'blue_navy', 'calm_pink', 'solarized-dark', 'solarized-light',
  'great-gatsby', 'chartreuse-dark', 'vision-friendly-dark', 'flag-india',
  'maroongold', 'kacho_ga', 'discord_old_blurple', 'noctis_minimus',
  'swift', 'aura', 'apprentice', 'moltack', 'rose', 'holi',
  'ambient_gradient', 'one_dark_pro',
];

// Badge shapes offered by shields.io.
export const BADGE_STYLES = ['flat', 'flat-square', 'plastic', 'for-the-badge', 'social'];

// Layout presets: detailed is the full README, minimal drops the banner,
// stats cards and section headings, colorful centers everything.
export const PRESETS = ['detailed', 'minimal', 'colorful'];

const SOCIALS = [
  { key: 'github', label: 'GitHub', logo: 'github', color: '181717', url: (v) => `https://github.com/${v}` },
  { key: 'x', label: 'X', logo: 'x', color: '000000', url: (v) => `https://x.com/${v}` },
  { key: 'linkedin', label: 'LinkedIn', logo: 'linkedin', color: '0A66C2', url: (v) => (v.startsWith('http') ? v : `https://www.linkedin.com/in/${v}`) },
  { key: 'devto', label: 'Dev.to', logo: 'devdotto', color: '0A0A0A', url: (v) => `https://dev.to/${v}` },
  { key: 'website', label: 'Website', logo: 'googlechrome', color: '4285F4', url: (v) => (v.startsWith('http') ? v : `https://${v}`) },
  { key: 'email', label: 'Email', logo: 'gmail', color: 'EA4335', url: (v) => `mailto:${v}` },
];

export function escapeMarkdown(text) {
  // Escape only what changes meaning inside a heading or paragraph.
  // Periods, dashes and parentheses are fine as-is and look wrong escaped.
  return String(text ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/([`*_[\]|<>])/g, '\\$1')
    .replace(/^(\s*)#/, '$1\\#');
}

function badge(label, color, logo, logoColor = 'white', style = 'for-the-badge') {
  const path = `${encodeURIComponent(label)}-${color}`;
  const shape = BADGE_STYLES.includes(style) ? style : 'for-the-badge';
  const query = `style=${shape}&logo=${logo}&logoColor=${logoColor}`;
  return `https://img.shields.io/badge/${path}?${query}`;
}

export function skillBadge(skill, style) {
  const found = SKILLS.find((s) => s.name === skill);
  if (!found) return null;
  const logoColor = found.text === 'black' ? 'black' : 'white';
  return `![${found.name}](${badge(found.name, found.color, found.logo, logoColor, style)})`;
}

export function socialBadge(key, value, style) {
  const social = SOCIALS.find((s) => s.key === key);
  if (!social || !value) return null;
  const clean = String(value).trim().replace(/^@/, '');
  if (!clean) return null;
  return `[![${social.label}](${badge(social.label, social.color, social.logo, 'white', style)})](${social.url(clean)})`;
}

export function typingBanner(text) {
  const lines = String(text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) return null;
  const encoded = lines.map((line) => encodeURIComponent(line).replace(/%20/g, '+')).join(';');
  return `![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=36BCF7&center=true&vCenter=true&width=600&lines=${encoded})`;
}

export function statsCards(username, theme, { stats = true, streak = true, visitors = false } = {}) {
  const user = String(username ?? '').trim().replace(/^@/, '');
  if (!user) return [];
  const t = THEMES.includes(theme) ? theme : 'default';
  const cards = [];
  if (visitors) {
    cards.push(`![Profile views](https://komarev.com/ghpvc/?username=${encodeURIComponent(user)}&color=blue)`);
  }
  if (stats) {
    cards.push(`![GitHub stats](https://github-readme-stats.vercel.app/api?username=${encodeURIComponent(user)}&show_icons=true&theme=${t})`);
    cards.push(`![Top languages](https://github-readme-stats.vercel.app/api/top-langs/?username=${encodeURIComponent(user)}&layout=compact&theme=${t})`);
  }
  if (streak) {
    cards.push(`![GitHub streak](https://github-readme-streak-stats.herokuapp.com/?user=${encodeURIComponent(user)}&theme=${t})`);
  }
  return cards;
}

export function buildReadme(state) {
  const parts = [];
  const name = String(state.name ?? '').trim();
  const tagline = String(state.tagline ?? '').trim();
  const about = String(state.about ?? '').trim();
  const preset = PRESETS.includes(state.preset) ? state.preset : 'detailed';
  const minimal = preset === 'minimal';

  if (name) parts.push(`# Hi, I'm ${escapeMarkdown(name)}`);
  if (tagline) parts.push(`### ${escapeMarkdown(tagline)}`);

  if (!minimal) {
    const banner = typingBanner(state.typingText);
    if (banner) parts.push(banner);
  }

  if (about) parts.push(escapeMarkdown(about));

  const skills = (state.skills ?? [])
    .map((skill) => skillBadge(skill, state.badgeStyle))
    .filter(Boolean);
  if (skills.length) {
    if (!minimal) parts.push('## Skills');
    parts.push(skills.join(' '));
  }

  const socials = SOCIALS
    .map((s) => socialBadge(s.key, state.socials?.[s.key], state.badgeStyle))
    .filter(Boolean);
  if (socials.length) {
    if (!minimal) parts.push('## Connect with me');
    parts.push(socials.join(' '));
  }

  if (!minimal) {
    const cards = statsCards(state.username, state.theme, {
      stats: state.showStats !== false,
      streak: state.showStreak !== false,
      visitors: state.showVisitors === true,
    });
    if (cards.length) {
      parts.push('## GitHub stats');
      parts.push(cards.join('\n\n'));
    }
  }

  if (preset === 'colorful' && parts.length) {
    // GitHub renders the markdown inside as long as blank lines separate
    // it from the div tags, which the join below provides.
    parts.unshift('<div align="center">');
    parts.push('</div>');
  }

  return parts.join('\n\n') + '\n';
}
