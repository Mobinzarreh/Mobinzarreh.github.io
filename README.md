# mobinzarreh.com

Personal site of Mobin Zarreh: plain HTML and CSS, no build step, hosted on GitHub Pages.

```
index.html       home: positioning, the three themes, featured projects, highlights
projects.html    projects grouped by theme: optimize · build decision support · collaborative engineering
research.html    themes, publications, work in progress, talks, peer review
news.html        news and media
about.html       bio, education, experience, awards, skills
assets/css/style.css   the whole design: light and neutral, ASU maroon (#8c1d40) as the accent, gold (#ffc627) sparingly
assets/js/main.js      the mobile menu, the footer year, and links to other sites opening in a new tab
assets/img/            headshot, award photo, project images, and share-card.png (the 1200×630 link preview)
assets/Mobin_Zarreh_Resume.pdf  the 2-page resume, opened by the Resume button in the header
sitemap.xml, robots.txt          for search engines
.github/workflows/links.yml      the link check (see below); .lycheeignore lists the sites it skips
```

## Preview locally

```powershell
python -m http.server 8600
```

Then open http://localhost:8600.

## Publish on GitHub Pages

The site lives in the public repository `Mobinzarreh/Mobinzarreh.github.io` and is served at
https://mobinzarreh.com. A push to `main` updates it within a minute or two.

How the custom domain is set up:

1. The `CNAME` file in this folder holds `mobinzarreh.com`. The link previews, the canonical links, `sitemap.xml`
   and `robots.txt` all use `https://mobinzarreh.com`.
2. In the repository's Settings → Pages, the source is the `main` branch, root folder, and the custom domain is
   `mobinzarreh.com`. The domain is also verified in the account's Pages settings, so no other account can use it.
3. DNS at the registrar: four A records for the domain (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153`), a CNAME record for `www` pointing to `mobinzarreh.github.io`, and the
   `_github-pages-challenge-Mobinzarreh` TXT record that keeps the domain verified.
4. "Enforce HTTPS" is on.

## Link check

[lychee](https://github.com/lycheeverse/lychee) checks every link and `#anchor` on the site on each push to `main`,
and again on the 1st of every month. A broken link on a push marks the commit with a red check; the monthly run
opens an issue that lists the broken links. Run it any time from the Actions tab (Check links → Run workflow).
LinkedIn, Google Scholar and DOI links are skipped because those sites block automated checks.

## Before going live

- Every linked repository must be public, or its link hidden. `inventory-health-copilot`,
  `flood-irrigation-strategic-design`, `stratdyn` and `trust-stag-hunt-simulation` are public.
  `digital-twin-scheduling-optimization` is not yet, so its Code link is left off the projects page until it is.
  The LNS project has no code link; its Code line says the code comes with the paper.
- No ASU logos or marks are used, only the colors, so the site never looks like an official ASU page.

## Editing

Each page is self-contained HTML. To add a project, copy an `<article class="project">` block in `projects.html`;
to add a publication, copy an `<li>` in the publications list in `research.html`.
