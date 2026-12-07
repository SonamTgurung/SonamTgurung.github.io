# SonamTgurung.github.io

Personal website of Sonam Tshering Gurung, live at **https://sonamtgurung.github.io**.

## What each file does

```
index.html              All the text: name, About, Research, Experience, Life, Contact
css/style.css           The look: colours, fonts, spacing, layout
js/main.js              Makes the tabs switch sections (rarely needs changing)
images/mountains.svg    The mountain banner picture
images/icons/           The small hobby icons
.nojekyll               Tells GitHub Pages to serve files as they are (leave it)
```

## How to make common changes

All of these are in **index.html**. Search for the section name (for example `RESEARCH`), and follow the `EDIT` and `COPY` comments.

| I want to...                  | Do this |
|-------------------------------|---------|
| Change any text               | Edit the words between the tags, like `<p>your text</p>` |
| Add a research project        | Copy one `<article class="card">…</article>` block and change the title, text and tags |
| Add a job or degree           | Copy one `<li>…</li>` in the timeline. Newest goes at the top |
| Add a skill                   | Copy one `<span class="chip">…</span>` |
| Add a hobby                   | Copy one `<div class="hobby">…</div>` |
| Use a photo                   | Upload it to `images/` (e.g. `images/annapurna.jpg`), then point `src="…"` at it |
| Add a contact link            | Copy one `<a class="link">…</a>` and change `href` and the text |
| Add a new tab                 | Add `<a href="#news">News</a>` to the tab bar and a `<section class="panel" id="tab-news">…</section>` in `<main>` |
| Change a colour               | Edit the colour codes at the top of `css/style.css` (section 1) |

## Editing on GitHub

1. Open the file on github.com and click the pencil icon (Edit).
2. Make your change and click **Commit changes**.
3. The live site updates within 1–2 minutes. Do a hard refresh if you still see the old version.

Tip: keep photos small (under about 500 KB) so the site loads fast.
