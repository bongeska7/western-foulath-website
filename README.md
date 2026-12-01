# Western Foulath for Metals Industries Co., Ltd – Website

Arabic (RTL) company website for **WESTERN FOULATH FOR METALS INDUSTRIES CO., LTD**,
Block 2837, 3rd Industrial City, Jeddah – Saudi Arabia 22771.

Plain static site (HTML / CSS / vanilla JS) with no build step, hosted on GitHub Pages.

## Structure

```
index.html              Page markup (About Us)
assets/
  css/style.css         All styles – design tokens at the top, sections in page order
  js/main.js            Mobile menu, partners carousel, footer year
  images/
    logo.png            Brand badge (transparent background)
    logo-white.png      White logo for the dark footer
    favicon.png, apple-touch-icon.png
    page-title-bg.jpg, services-bg.jpg, globe-banner.jpg, port-sunset.jpg
    partners/           Logos used in the partners carousel
```

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Editing tips

- **Colors / fonts:** change the variables in `:root` at the top of `assets/css/style.css`.
- **Text:** all content lives in `index.html`, one commented block per section.
- **Partners carousel:** add or remove `<li>` items inside `.partners__track`. The carousel adapts automatically.
- **Contact details:** the phone and WhatsApp number appear in the contact section, the footer and the floating button. Search for `966559354781` to update all of them.
