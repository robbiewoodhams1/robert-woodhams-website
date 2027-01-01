# Robert Woodhams

Personal archive built with Next.js App Router, TypeScript and Tailwind. Pages are generated from local files. No accounts or database are required.

## Local development

Use Node.js 24 and npm. Run `npm ci --legacy-peer-deps` to match the lockfile (the starter's ESLint 10 is newer than some lint plugins' peer ranges), then `npm run dev`. Open http://localhost:3000.

For private previews, stop the usual dev server and run
`PREVIEW_DRAFTS=1 npm run dev -- --hostname 127.0.0.1`.
Open the relevant collection. Drafts are marked and searchable there. Home selections, RSS and the sitemap always use published work only. Restart the server after adding files if the route list is stale.

Edit `content/site.json` for the introduction, biography, archive descriptions and optional HTTPS link to Woodhams Software. The North Downs illustration is AI-generated. Fonts are served locally from Fontsource.

## Local examples

Normal development shows files marked `status: example` in the collections, homepage and RSS feed. These samples illustrate formatting and fictional reading records. Production always excludes them. Run `SHOW_EXAMPLES=0 npm run dev` to see only real content, or put `SHOW_EXAMPLES=0` in .env.local and restart. To remove the samples permanently, delete only the example-*.md files under content.

## Publishing

Copy [the template](examples/template.md) to a collection below. Use a unique lowercase filename with hyphens, such as `content/essays/my-essay.md`. The filename determines the permanent URL, here `/essays/my-essay`. Uncomment only the fields you need. Quote titles containing punctuation. Use YYYY-MM-DD dates.

Keep `status: draft` until ready. Add the body below the second line of three dashes. Preview, then set `status: published` and rebuild. A future date does **not** schedule publication. Keep unpublished material in a private repository. Everything under public is directly accessible, including unlinked images.

- **Essays** go in `content/essays`. Supply title, category, date and body. Use Philosophy, History, Psychology, Economics, Politics, Science, Technology, or Society and Culture. Categories and tags appear as filters automatically. The most recent featured essay leads the home selection, falling back to the newest. Reading time uses approximately 220 words per minute. Related essays share a tag or category or are linked by slug in `related`.
- **Poems** go in `content/literature` with `category: Poetry`, date and title. The .md body is literal verse preserving indentation, newlines and stanza gaps. Add `note` for an introduction.
- **Stories** use the same directory with `category: Short story`, `Prose` or `Literary fragment`, date, title and Markdown body.
- **Books** go in `content/library`. Use title, author, category (subject), optional year, and `reading: To read`, `Reading` or `Read`. Optional fields include started, completed and related (an array of essay slugs). Write observations or a review in the body. Publication status is separate from reading status.
- **Projects** go in `content/projects`. Set title, category and description. Optional fields include stage, technologies (a list), link (an external URL) and a longer body. The woodhams-software slug takes its link from site settings.

For prose use Markdown headings starting at ##, blockquotes, lists, links, tables and footnotes (`[^1]` with a separate `[^1]: Note text` paragraph). Set `toc: true` to list second-level headings. Use the references array for plain citations or a Markdown bibliography for linked sources.

Place licensed images in public/images. Supply alt text with every cover. For inline images use `![Description](/images/file.jpg "Caption and credit")`. For a linked credit, use a trusted .mdx file and the built-in component
`<Plate src="/images/file.jpg" alt="Description" caption="Caption" credit="Creator" source="https://example.org/source" />`.
MDX evaluates JavaScript during rendering. Only use files you trust.

## Verification and deployment

Set `SITE_URL` to the public HTTPS origin in the build environment before deployment. It defaults to http://localhost:3000 for local checks. It controls canonical URLs, Open Graph, article data, robots, sitemap and RSS.

Run `npm run lint`, `npm run build` and `npx tsc --noEmit`. Preview with `npm start`. Check /rss.xml, /sitemap.xml and /robots.txt. Draft URLs should return 404 even if PREVIEW_DRAFTS was set at build time.

Deploy to a Next.js host or a Node server with the same install and build commands. Use `npm start` behind HTTPS on a self-managed server. Rebuild on content changes. Serve the Next application only, never the repository root.
