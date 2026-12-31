# erickato.com

Eric Kato's personal site, built with [Astro](https://astro.build) and hosted on Cloudflare Pages.

- **Work:** experience, SE playbook and blog (`/`, `/blog/`)
- **Play:** golf reviews and dash-cam episodes (`/play/`)

Every push to `main` rebuilds and publishes the site automatically.

## Adding content

All posts, reviews and episodes are Markdown files. Each folder has a `_template.md` to copy.

| What | Folder | Shows up at |
|---|---|---|
| Blog post | `src/content/blog/` | `erickato.com/blog/<file-name>/` |
| Golf review (course, equipment, accessory) | `src/content/golf/` | `erickato.com/golf/<file-name>/` |
| Dash-cam episode | `src/content/drives/` | `erickato.com/drive/<file-name>/` |

### Post from the GitHub website (no tools needed)

1. Open the folder on github.com, open `_template.md`, and copy its contents.
2. Go back to the folder and click **Add file → Create new file**.
3. Name the file, for example `2027-01-my-post-title.md`. Use lowercase words and dashes. The name becomes the web address.
4. Paste the template, fill in the fields between the `---` lines, and write the post below them.
5. Click **Commit changes** and commit to `main`. The site updates in about a minute.

Tips:

- Set `draft: true` to save something without publishing it.
- Quote any value that contains a colon, e.g. `time: "03:15"`.
- Dash-cam videos: upload to YouTube (public or unlisted) and paste the link into `youtube:`. The player shows on the episode page.
- Files marked `sample: true` are placeholders. They show a "Sample" badge and are hidden from search engines. Delete them when you have real content.

### Images and link previews

Every page shares a link preview (the picture LinkedIn, Slack and texts show). Pages without their own image use `public/images/og-default.png`.

To give a post, review or episode its own image:

1. On github.com, open `public/images/blog/` (or `golf/`, `drives/`), click **Add file → Upload files**, and upload the photo. Use lowercase file names with dashes, like `job-search-desk.jpg`. A 1200x630 JPG or PNG works best.
2. In the post's Markdown file, add these lines between the `---` lines:

   ```yaml
   image: "/images/blog/job-search-desk.jpg"
   imageAlt: "A short description of the photo"
   ```

The image appears at the top of the page and in link previews. A full `https://` image link works too. Dash-cam episodes with a YouTube link use the video's thumbnail when no image is set.

LinkedIn caches previews. After changing an image, paste the post's address into https://www.linkedin.com/post-inspector/ to refresh it.

### Edit everything else

- Experience, expertise and SE playbook: `src/pages/index.astro`
- Play page intro: `src/pages/play/index.astro`
- Header, footer, contact details: `src/layouts/Base.astro`
- Colors and fonts: `src/styles/global.css`

## Cloudflare settings

The site runs as a Cloudflare Worker that serves static files. `wrangler.jsonc` tells Cloudflare to serve the `dist` folder that Astro builds.

Workers & Pages → erickato-site → Settings → Build:

- Build command: leave empty (`wrangler.jsonc` runs `npm run build` before each deploy)
- Deploy command: `npx wrangler deploy`
- Root directory: leave empty
- Node version comes from `.node-version` (22)

## Run it on your computer (optional)

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # production build into dist/
```
