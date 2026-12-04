# Blog posts

Each `.md` file here is a live post at `/blog/<file-name>/`. Drafts live in `content/drafts/`, which git ignores.

## Write on this computer

```bash
npm run blog new "My post title"   # creates content/drafts/my-post-title.md
npm run dev                        # drafts show at http://localhost:3000/blog/
npm run blog publish my-post-title # moves it here with today's date
git add content/blog && git commit -m "Add post" && git push
```

## Write in the browser

On GitHub, open this folder and choose **Add file → Create new file**, name it `my-post-title.md`, and start with:

```
---
title: My post title
description: One sentence for Google and the post list.
date: 2026-12-31
tags: python, machine learning
cover: /images/projects/example.jpg
order: 1
---
```

`cover` and `order` are optional; `order` pins a post near the top of the list (lower first). Dates are not shown on the site, but keep them: Google reads them. Committing to `main` publishes the post. The build stops if the header is incomplete or an
`[ADD: ...]` note is left in the text.

## Cross-post

Wait until the post is live and indexed by Google, then run `npm run blog crosspost my-post-title` and follow the
printed steps. Every copy must have its canonical URL set to the post on this site.
