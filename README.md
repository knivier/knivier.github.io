# Knivier Web

## A note on AI assistance

As of December 18, 2026, I’ll maintain this personal portfolio with substantial help from AI. I check everything on the site against my own words and project records for accuracy. I take responsibility for any errors or misinformation.

My projects change often enough that updating this site by hand every week is no longer practical. I’m a full-time student and work part-time at a startup and a research lab.

This maintenance approach applies only to my portfolio website. I may use AI to help write code for my other personal projects, but most of that code is human-written unless I indicate otherwise.

## A simple web portfolio that works

Welcome to the `readme.md` of my portfolio website!

### How the site evolved

I previously used a template design, however as I continued to build upon it, it got too complex. Loading times were
often significant and this made me refactor the entire website.

The new website is (in my opinion) much more beautiful, faster and represents my work much better. All rights reserved;
see licensing info more more details.

10/25 Release Note Improvements

- Manually built frameworks in HTML, CSS and JS with no images
- Lightning fast responsiveness
- Smooth scrolling for a more *smooth* experience
- Faster GitHub redirect; 1.5sec instead of 3sec
- Manually adjusted animations to make it easy to run from potato to super computers
- More personalized adjustments and achievements deck
- CL that shows who I am
- Project history pane has hidden backlinks to all the projects
- Front page shows "Contact Me" (brings to improved Contact Pane) and my GitHub (redirect: see github.html out of src

Update 2:
Hello all! This is the updated version of my website which includes a lot more information. This is pretty much the HQ
of all my projects.

How is this site categorized?
Well...

- Main Page: This is index.html and is the "root" for all my projects to stem out to.
- Activerse: 2D Java game engine pages — `activerseinfo.html` (home), `actversions.html` (version log),
  `ActiWiki/` (wiki), and `Activerse/` (published JavaDoc API). Current release: **v1.4.2**.
- The [Popcorn site](popcorn.html) includes a beginner overview, an interactive kernel map and a source explorer.
- Troll Game: This is on trollgameinfo.html and may be taken down and moved to a different website; troll game has been
  discontinued
- [Graduation countdown](countdown.html) tracks Michigan semesters and the Class of 2030. Update the term dates in `src/assets/data/countdown.js` when U-M publishes new calendars.


## Updating Popcorn

| Change | Where to edit |
| --- | --- |
| Release, navigation and GitHub links | [popcorn-site-config.js](src/assets/data/popcorn-site-config.js) |
| What works today | Add or edit a title, summary and detail in [popcorn-landing-data.js](src/assets/data/popcorn-landing-data.js). |
| Introduction and project story | [popcorn.html](popcorn.html) and [aboutpopcorn.html](aboutpopcorn.html) |
| Startup steps and diagrams | [popcorn-map.js](src/assets/data/popcorn-map.js) and [popcorn-kernel.html](popcorn-kernel.html) |
| Roadmap and manual checkoffs | [popcorn-roadmap.js](src/assets/data/popcorn-roadmap.js) stores dates, history and task completion. |
| Upcoming release | Edit the section with `id="coming"` in [popcorn.html](popcorn.html). |
| Historical source snapshot | [popcorn-source-catalog.js](src/assets/data/popcorn-source-catalog.js) |

For a release, change `version` in the site config and check the capability descriptions and kernel map against the release notes. The code explorer shows a separate snapshot. Update its `meta.version` only when its files and connections match that release.


On [the roadmap](popcorn-roadmap.html), choose **Track locally** to check off tasks. These edits stay in the browser. To publish, export the checklist, use it to replace `src/assets/data/popcorn-roadmap.js`, update the month in `updated`, and commit the changes. Keep each task ID stable and unique. The first stage with unfinished tasks is marked in progress.

## Site Recall

[Site Recall](recall.html) archives the portfolio, Popcorn and Activerse landing pages. Use [Popcorn Recall](recall.html#popcorn) or [Activerse Recall](recall.html#activerse) to open a project directly. To add a design, run **git log --follow --oneline -- index.html** with the relevant filename and add a chronological entry to the corresponding list in **EDITIONS** in [tools/build_recall.py](tools/build_recall.py). Use **native** for the current layout. Review the archived text and assets for private details before publishing.

Run **python3 tools/build_recall.py** from a full clone and commit the updated script, **src/assets/data/recall.js** and generated pages in **src/assets/recall/**. The index stores only metadata. Each preview is a standalone, unlisted HTML document with embedded images. On phones and touch devices the first preview requires a tap. The static site needs no GitHub token or build step. Each version opens in a sandbox with scripts disabled. The earliest menus are stacked below the header, and [local CSS](tools/recall-utilities.css) approximates historical CDN styles.
