# admrtin.github.io

Personal academic website, built with [Eleventy](https://www.11ty.dev/) (based on `eleventy-base-blog`) and deployed to GitHub Pages by `.github/workflows/gh-pages.yml` on every push to `main`.

## Develop

```sh
npm install
npm start        # dev server at http://localhost:8080
npm run build    # production build into _site/
```

## Where things live

| What | File |
|---|---|
| Name, positions, description, site URL, CV and headshot paths | `_data/metadata.js` |
| Profile links (home page and footer) | `_data/links.js` |
| News items on the home page | `_data/news.js` |
| Projects page entries | `_data/projects.js` |
| Home / Research / Projects / Notes pages | `content/*.njk` |
| Notes (blog posts) | `content/notes/*.md` |
| Styles (colors, type, layout) | `css/index.css` |
| Layouts | `_includes/layouts/` |

### Common tasks

- **Write a note:** add `content/notes/my-note.md` with `title`, `description`, `date` and optional `tags` front matter. Set `draft: true` to hide it from production builds.
- **Add a CV:** put `cv.pdf` in `public/` and set `cv: "/cv.pdf"` in `_data/metadata.js`. A CV link then appears in the nav and on the home page.
- **Add a headshot:** put the image in `public/img/` and set `headshot: "/img/headshot.jpg"`. It replaces the monogram.
- **Change colors:** edit the `light-dark()` tokens at the top of `css/index.css`. There is one accent color (`--accent`).
- **Font:** Instrument Sans, self-hosted from the `@fontsource-variable/instrument-sans` package (copied to `/fonts/` at build time).
- **Background:** `public/img/roads.svg` is a seamless road-network tile; its strength is the `opacity` on `body::before`.
