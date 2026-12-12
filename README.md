# Profile README Maker

A small tool that writes your GitHub profile README for you. Fill in a
form — name, tagline, skills, links — watch the preview, then copy the
markdown into your profile repository.

**Live:** https://tunnabri-ops.github.io/profile-readme-maker/

No account, no build step, nothing uploaded. Everything runs in the
browser; the badges and cards in the output are plain image URLs.

## What it generates

- Heading, tagline and about section
- Optional typing banner (readme-typing-svg)
- Skill badges from shields.io for 45 common languages and tools
- Social link badges: GitHub, X, LinkedIn, Dev.to, website, email
- Five badge styles: flat, flat-square, plastic, for-the-badge, social
- Three layout presets: detailed (headings, banner, stats), minimal
  (just text and badges), colorful (everything centered)
- Optional stats cards: GitHub stats, top languages, contribution
  streak and a profile views counter, with 59 card themes

## Putting it on your profile

GitHub shows a README on your profile when it lives in a special
repository named exactly after your username. To set it up:

1. Open the live page, fill the form, and click **Copy markdown** (or
   **Download README.md**).
2. On GitHub, click the **+** in the top-right corner and choose
   **New repository**.
3. Name the repository exactly your GitHub username — for example
   `janedoe/janedoe`. GitHub will tell you it is a special repository.
   Keep it **Public**.
4. Tick **Add a README file**, then click **Create repository**.
5. Open `README.md` in the new repository and click the pencil icon to
   edit it. Select everything, delete it, and paste the markdown you
   copied. If you downloaded the file instead, use **Add file →
   Upload files** and replace the existing `README.md`.
6. Click **Commit changes**. The default message is fine.
7. Open your profile page (`github.com/your-username`). The README now
   shows at the top.

Not showing? Check that the repository is public, named exactly like
your username (same spelling, no extra words), and that the file is
called `README.md` in the repository root. To update it later, edit
that file again — or regenerate here and paste over it.

## Limits

- The stats, streak, typing and visitor images come from third-party
  services (github-readme-stats, github-readme-streak-stats,
  readme-typing-svg, komarev). If one of them is down, that image will
  not load in your README. The rest keeps working.
- The preview is an approximation of how GitHub renders the markdown,
  not an exact copy.

## Development

Plain HTML, CSS and JavaScript — no dependencies, no build step. Serve
the folder with anything static:

```sh
python3 -m http.server
```

Markdown generation lives in `generator.js` and is covered by tests:

```sh
node --test "tests/*.test.mjs"
```

## License

MIT
