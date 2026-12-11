# Zoya Rahman · Research Website

**Live site:** [zoyanashita.github.io/portfolio](https://zoyanashita.github.io/portfolio/)

This is my academic research website. I'm an undergraduate researcher at the University of Maryland, completing a B.S. in Computer Science (Data Science concentration) and a B.A. in Immersive Media Design.
My research is at the intersection of HCI and computer vision, on 3D capture and rendering systems that adapt to human perception.

The site follows the conventions of academic and lab pages: a short bio, dated news, publications,
research, teaching and service, honors, and projects, with a section menu that follows you as you scroll.

> My professional website (design work, leadership, and art):
> [zoyanashita.github.io](https://zoyanashita.github.io).

## What's on the site

| Section | Contents |
| --- | --- |
| About | Bio, research vision, advisors, research interests |
| News | Dated updates, newest first, with older items in a dropdown |
| Publications | Papers with authors, venues, awards, and short summaries |
| Research | Current and past research positions and projects |
| Teaching & Service | Teaching, advising, and student leadership |
| Honors & Presentations | Awards, talks and posters, exhibitions |
| Projects | Selected technical and interactive projects |
| Creative Work (`creative.html`) | Filterable gallery of art, TouchDesigner pieces, and graphics |

## Built with

- HTML, CSS, and vanilla JavaScript. No frameworks or build step.
- Fluid layout with CSS Grid and `clamp()`, so it resizes to any screen. On phones the section menu
  becomes a scrolling top bar.
- A native `<dialog>` lightbox for images, videos, and YouTube embeds.
- Fonts: [Gloock](https://fonts.google.com/specimen/Gloock) and
  [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk) via Google Fonts.
- Hosted on GitHub Pages.

## File structure

```
portfolio/
├── index.html          # main research page
├── creative.html       # creative work gallery
└── assets/
    ├── css/style.css   # all styles (colors are CSS variables at the top)
    ├── js/script.js    # lightbox, gallery filters, section highlighting
    ├── images/         # photos and figures
    └── touchdesigner/  # video clips
```

## Running it locally

Open `index.html` in a browser, or use a local server (for example, the VS Code Live Server extension)
so the videos and lightbox behave the same as on GitHub Pages.

## Updating content

- **News:** add a new `<li>` at the top of the news list. Keep about seven visible and move older items
  into the "Older news" dropdown.
- **Publications:** each paper is one `<li class="pub">`. A comment above the section shows how to add
  PDF, code, or slides links, and how to swap the venue tile for a figure.
- **Section menu:** if you add a section, add a matching link in `<nav class="page-nav">` on both pages.

## License

The code is free to reference. All written content, images, videos, and artwork are © Zoya Rahman
and may not be reused without permission.