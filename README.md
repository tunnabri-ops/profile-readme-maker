# Profile README Maker

A small web tool that generates a GitHub profile README from a form: name,
tagline, about text, skill badges, social links, a typing banner, and the
usual GitHub stats cards. Fill it in, watch the preview, then copy or
download the markdown.

Live: https://tunnabri-ops.github.io/profile-readme-maker/

## How to use

1. Open the live page and fill the form.
2. Copy the markdown (or download `README.md`).
3. Create a public repository named exactly after your GitHub username
   (for example `janedoe/janedoe`) and put the file in it as `README.md`.
   GitHub shows it on your profile.

## What it generates

- Heading, tagline and about section
- Optional typing banner (readme-typing-svg)
- Skill badges from shields.io for 45 common languages and tools
- Social link badges: GitHub, X, LinkedIn, Dev.to, website, email
- Optional stats cards: GitHub stats, top languages, contribution streak,
  profile views counter, with a choice of card themes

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
