# SonamTgurung.github.io

Personal website of Sonam Tshering Gurung, live at **https://sonamtgurung.github.io**.

## What each file does

```
index.html              All the text: name, About, Research, Experience, Life, Contact
css/style.css           The look: colours, fonts, spacing, layout
js/main.js              Makes the tabs switch sections (rarely needs changing)
js/river.js             Draws the river down the whole page (rarely needs changing)
images/mountains.svg    The mountain banner picture
images/wave.svg         The wavy water edge under the tab bar
images/life/            The hobby photos on the Life tab
images/icons/           The small hobby icons
.nojekyll               Tells GitHub Pages to serve files as they are (leave it)
```

## Preview and publish

**Preview:** double-click `index.html` to open it in your browser. After editing a file, save it and refresh the page to see the change.

**Publish:** the live site updates automatically from the `main` branch. Commit your changes and push them:

```
git add .
git commit -m "Describe what you changed"
git push
```

The site usually shows the new version within a minute or two. If it doesn't, check the **Actions** tab on GitHub to see whether the deploy finished.

## How to make common changes

All of these are in **index.html**. Search for the section name (for example `RESEARCH`), and follow the `EDIT` and `COPY` comments.

| I want to...                  | Do this |
|-------------------------------|---------|
| Change any text               | Edit the words between the tags, like `<p>your text</p>` |
| Add a research project        | Copy one `<article class="card">…</article>` block and change the title, text and tags |
| Add another project           | Same, but in the "Other projects" list. Change the `<span class="status">` label, e.g. `In progress` or `Published` |
| Add a job or degree           | Copy one `<li>…</li>` in the timeline. Newest goes at the top |
| Add a skill                   | Copy one `<span class="chip">…</span>` |
| Add a hobby                   | Copy one `<div class="hobby">…</div>` |
| Use a photo                   | Upload it to `images/` (e.g. `images/annapurna.jpg`), then point `src="…"` at it |
| Add a contact link            | Copy one `<a class="link">…</a>` and change `href` and the text |
| Add a new tab                 | Add `<a href="#news">News</a>` to the tab bar and a `<section class="panel" id="tab-news">…</section>` in `<main>`. Give it a river label like `<p class="reach">Estuary</p>` above its heading |
| Change a colour               | Edit the colour codes at the top of `css/style.css` (section 1) |


