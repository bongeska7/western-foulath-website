# Western Foulath for Metals Industries Co., Ltd – Website

Arabic (RTL) company website for **WESTERN FOULATH FOR METALS INDUSTRIES CO., LTD**,
Block 2837, 3rd Industrial City, Jeddah – Saudi Arabia 22771.

Plain static site (HTML / CSS / vanilla JS) with no build step, hosted on GitHub Pages.

## Structure

```
index.html              Page markup
assets/
  css/style.css         Base styles – design tokens at the top, sections in page order
  css/hub.css           Company hub: tab rail, panels, products, forms
  js/main.js            Entry point (ES module) – wires up the modules below
  js/data/products.js   Product catalogue: names, categories, icons (single source)
  js/modules/
    hub.js              Five in-page sections (#about #products #compliance #careers #order)
    basket.js           The visitor's order list, shared by cards and the order form
    catalog.js          Product filter + cards with "add to order"
    order.js            Order form, summary, WhatsApp hand-off
    careers.js          Job application form, WhatsApp hand-off
    forms.js            Shared validation + WhatsApp helper (company number lives here)
    nav.js, carousel.js Mobile menu, partners carousel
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
- **Products:** edit `assets/js/data/products.js` – the cards, filters and order form update together.
- **Sections:** link to `#about`, `#products`, `#compliance`, `#careers` or `#order` from anywhere and that tab opens in place.
- **Forms:** orders and job applications open WhatsApp with a pre-filled message (no server needed). The number is `WHATSAPP_NUMBER` in `forms.js`.
- **Partners carousel:** add or remove `<li>` items inside `.partners__track`. The carousel adapts automatically.
- **Contact details:** the phone and WhatsApp number appear in the contact section, the footer and the floating button. Search for `966559354781` to update all of them.
