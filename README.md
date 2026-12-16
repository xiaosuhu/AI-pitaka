# AI Pitaka

Sourced viewpoints on how AI is changing scientific research, organized by the nine stages of the Human-Centered AI-CI Research Lifecycle.

Live site: https://xiaosuhu.github.io/AI-pitaka/

## How it is built

A plain static site with no build step, served by GitHub Pages from the `main` branch root.

- `index.html`: page shell
- `assets/style.css`, `assets/app.js`: styles, routing, animations
- `data/data.js`: all content (lifecycle stages, questions, entries, people)

To preview locally, open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Adding content

- **New entry**: add an object to the `E` array in `data/data.js`. Set `ok:0` until it has been checked against the source; the site then shows an "Unverified" badge. `m:1` marks a milestone.
- **New question**: add a key to `QS` with `short`, `status` (`active` or `upcoming`), `stages`, `title`, `intro`, `open` questions and, once written, a signed `synth`. Upcoming questions show as "Coming soon". Cross-stage editor overviews live in `OVERVIEWS`.

## Contributing

Readers propose questions and suggest sources through GitHub issue forms (`.github/ISSUE_TEMPLATE/`). Proposals carry the `question-proposal` label and form the queue the editor curates.

After adding entries, run `node tools/build-feed.js` to refresh the RSS feed (`feed.xml`).

## License

Code: MIT (see `LICENSE`). Content: CC BY 4.0.

When you change CSS, JS or data, bump the `?v=` value on the three asset links in `index.html` so browsers fetch the new files.
