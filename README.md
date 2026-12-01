# Prince George Tennis website

A one-page static site for Prince George Tennis (PGT). No build step: plain HTML, CSS and a few lines of JavaScript.

## Layout

    site/                 the website (this folder is what gets published)
      index.html          all content and copy
      css/site.css        design
      js/site.js          WhatsApp order links and the mobile menu
      assets/img/         web-ready images
      assets/fonts/       Bodoni Moda and Archivo, self-hosted
    source/               original material, not published
      logo/ caps/ sets/ tees/ womens/   original photos and mockups
      brief/              the client's brief screenshots and homepage mockup
    .github/workflows/pages.yml         publishes site/ to GitHub Pages on push to main

## Preview locally

    python3 -m http.server 8765 --directory site

Then open http://localhost:8765

## Publish

1. Create an empty repository on GitHub and push this one to it (branch `main`).
2. In the repository settings, under Pages, set the source to "GitHub Actions".
3. Every push to `main` then redeploys the site.

To use a custom domain, add it under Pages in the repository settings and add a `site/CNAME` file containing the domain.

## Common edits

- WhatsApp number: search and replace `wa.me/234743186325` in `site/index.html`, and update the number shown in the contact section.
- Email: search and replace `Osakwe.george@yahoo.com` in `site/index.html`.
- Prices and products: the "PGT Wear" section of `site/index.html`. Each product is one `<a class="tile">` block; its `data-msg` is the WhatsApp message a customer sends when they tap it.
- New product photo: add the original to `source/`, save a web copy (about 1000px wide, JPEG) to `site/assets/img/`, then copy an existing tile.

## Still needed from the client

- Confirmation of the WhatsApp number.
- Social media links (none on the site yet).
- Coaching and tennis photographs, and photos for the foundation.
- A domain name.
- Prices for the Apex dress and the crop top and leggings set.
- Sign-off on the mission, vision, PGT Tennis and foundation wording, which was drafted from the brand story.
