# Profile README Maker

A small web tool that generates a GitHub profile README from a form: name,
tagline, about text, skill badges, social links, a typing banner, and the
usual GitHub stats cards. Fill it in, watch the preview, then copy or
download the markdown.

Live: https://tunnabri-ops.github.io/profile-readme-maker/

## How to use

GitHub shows a README on your profile when it lives in a special repository
named exactly after your username. To set it up:

1. Open the live page, fill the form, and click **Copy markdown** (or
   **Download README.md**).
2. On GitHub, click the **+** in the top-right corner and choose
   **New repository**.
3. Name the repository exactly your GitHub username — for example
   `janedoe/janedoe`. GitHub will tell you it is a special repository.
   Keep it **Public**.
4. Tick **Add a README file**, then click **Create repository**.
5. Open `README.md` in the new repository and click the pencil icon to edit
   it. Select everything in the editor, delete it, and paste the markdown
   you copied. (If you downloaded the file instead, use **Add file →
   Upload files** and replace the existing `README.md`.)
6. Click **Commit changes**. The default message is fine.
7. Open your profile page (`github.com/your-username`). The README now
   shows at the top.

Not showing? Check that the repository is public, named exactly like your
username (same spelling, no extra words), and that the file is called
`README.md` in the repository root. To update it later, edit that file
again — or regenerate here and paste over it.

## What it generates

- Heading, tagline and about section
- Optional typing banner (readme-typing-svg)
- Skill badges from shields.io for 45 common languages and tools
- Social link badges: GitHub, X, LinkedIn, Dev.to, website, email
- Badge styles: flat, flat-square, plastic, for-the-badge, social
- Layout presets: detailed (headings, banner, stats), minimal (just text
  and badges), colorful (everything centered)
- Optional stats cards: GitHub stats, top languages, contribution streak,
  profile views counter, with 59 card themes to choose from

Everything runs in the browser. Nothing you type is sent anywhere; the
badges and cards are plain image URLs in the generated markdown.

## Limits

- The stats, streak, typing and visitor images come from third-party
  services (github-readme-stats, github-readme-streak-stats,
  readme-typing-svg, komarev). If one of them is down, that image will not
  load in your README. The rest keeps working.
- The preview is an approximation of how GitHub renders the markdown, not
  an exact copy.

## Development

No build step. Open `index.html` through any static server:

```sh
python3 -m http.server
```

Markdown generation lives in `generator.js` and is covered by tests:

```sh
node --test "tests/*.test.mjs"
```

## License

MIT
