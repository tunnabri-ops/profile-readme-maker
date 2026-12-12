import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReadme, skillBadge, socialBadge, typingBanner, statsCards, escapeMarkdown,
} from '../generator.js';

test('escapes markdown control characters', () => {
  assert.equal(escapeMarkdown('a*b_c [x]'), 'a\\*b\\_c \\[x\\]');
  assert.equal(escapeMarkdown('back\\slash'), 'back\\\\slash');
  assert.equal(escapeMarkdown(''), '');
  assert.equal(escapeMarkdown(null), '');
});

test('skill badge uses shields with the right logo and color', () => {
  const badge = skillBadge('JavaScript');
  assert.match(badge, /^!\[JavaScript\]\(https:\/\/img\.shields\.io\/badge\/JavaScript-F7DF1E\?style=for-the-badge&logo=javascript&logoColor=black\)$/);
  assert.match(skillBadge('C++'), /badge\/C%2B%2B-00599C/);
  assert.equal(skillBadge('NotARealSkill'), null);
});

test('social badges build profile urls and strip @', () => {
  assert.match(socialBadge('github', '@octocat'), /\(https:\/\/github\.com\/octocat\)/);
  assert.match(socialBadge('x', 'someone'), /\(https:\/\/x\.com\/someone\)/);
  assert.match(socialBadge('linkedin', 'jane-doe'), /linkedin\.com\/in\/jane-doe/);
  assert.match(socialBadge('linkedin', 'https://www.linkedin.com/in/jane'), /\(https:\/\/www\.linkedin\.com\/in\/jane\)/);
  assert.match(socialBadge('website', 'example.com'), /\(https:\/\/example\.com\)/);
  assert.match(socialBadge('email', 'a@b.com'), /\(mailto:a@b\.com\)/);
  assert.equal(socialBadge('github', ''), null);
  assert.equal(socialBadge('github', '  '), null);
});

test('typing banner encodes lines', () => {
  const banner = typingBanner('Full-stack developer\nOpen source lover');
  assert.match(banner, /readme-typing-svg\.demolab\.com/);
  assert.match(banner, /lines=Full-stack\+developer;Open\+source\+lover/);
  assert.equal(typingBanner(''), null);
  assert.equal(typingBanner('\n  \n'), null);
});

test('stats cards need a username and respect toggles', () => {
  assert.deepEqual(statsCards('', 'dark'), []);
  const all = statsCards('octocat', 'dark', { stats: true, streak: true, visitors: true });
  assert.equal(all.length, 4);
  assert.match(all[1], /username=octocat&show_icons=true&theme=dark/);
  const none = statsCards('octocat', 'dark', { stats: false, streak: false, visitors: false });
  assert.deepEqual(none, []);
  const badTheme = statsCards('octocat', 'not-a-theme', { stats: true, streak: false });
  assert.match(badTheme[0], /theme=default/);
});

test('buildReadme assembles a full profile', () => {
  const md = buildReadme({
    name: 'Jane Doe',
    tagline: 'Building for the web',
    about: 'I write code and drink coffee.',
    username: 'janedoe',
    typingText: 'Hello world',
    skills: ['JavaScript', 'React', 'Bogus'],
    socials: { github: 'janedoe', x: '', email: 'jane@example.com' },
    theme: 'tokyonight',
    showStats: true,
    showStreak: true,
    showVisitors: true,
  });
  assert.match(md, /^# Hi, I'm Jane Doe/);
  assert.match(md, /### Building for the web/);
  assert.match(md, /readme-typing-svg/);
  assert.match(md, /## Skills/);
  assert.match(md, /badge\/JavaScript-/);
  assert.doesNotMatch(md, /Bogus/);
  assert.match(md, /## Connect with me/);
  assert.match(md, /mailto:jane@example\.com/);
  assert.match(md, /## GitHub stats/);
  assert.match(md, /theme=tokyonight/);
  assert.ok(md.endsWith('\n'));
});

test('buildReadme omits empty sections', () => {
  const md = buildReadme({ name: 'Solo', skills: [], socials: {}, showStats: false, showStreak: false });
  assert.equal(md, "# Hi, I'm Solo\n");
});

test('buildReadme escapes user text in headings', () => {
  const md = buildReadme({ name: 'A *star*', showStats: false, showStreak: false });
  assert.match(md, /# Hi, I'm A \\\*star\\\*/);
});
