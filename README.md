# Western Foulath for Metals Industries Co., Ltd – Website

Bilingual company website (Arabic RTL at `/`, English LTR at `/en/`) for **WESTERN FOULATH FOR METALS INDUSTRIES CO., LTD**,
Block 2837, 3rd Industrial City, Jeddah – Saudi Arabia 22771.

Plain static site (HTML / CSS / vanilla JS) with no build step, hosted on GitHub Pages.

## Structure

```
index.html              Arabic page (RTL)
en/index.html           English page (LTR) – same structure, asset paths start with ../
assets/
  css/style.css         Base styles – design tokens at the top, sections in page order
  css/hub.css           Company hub: tab rail, panels, products, forms
  js/main.js            Entry point (ES module) – wires up the modules below
  js/i18n.js            Language helper: L(arabic, english) picks text from <html lang>
  js/data/products.js   Product catalogue in both languages: names, categories, icons, photos
  js/modules/
    hub.js              Five in-page sections (#about #products #compliance #careers #order)
    basket.js           The visitor's order list, shared by cards and the order form
    catalog.js          Product filter + cards with "add to order"
    gallery.js          Product photo lightbox (keyboard + swipe)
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
    products/           Product photos, named <product-id>-01.jpg, -02.jpg …
```

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Editing tips

- **Colors / fonts:** change the variables in `:root` at the top of `assets/css/style.css`.
- **Text:** page content lives in `index.html` (Arabic) and `en/index.html` (English). Change both when editing copy.
- **Language switch:** the bar at the top links the two pages and keeps the open section (e.g. `/#order` ↔ `/en/#order`).
- **Products:** edit `assets/js/data/products.js` – the cards, filters and order form update together. To add photos, drop `<product-id>-01.jpg` etc. into `assets/images/products/` and set `images: photos("<product-id>", count)`.
- **Sections:** link to `#about`, `#products`, `#compliance`, `#careers` or `#order` from anywhere and that tab opens in place.
- **Forms:** orders and job applications open WhatsApp with a pre-filled message (no server needed). The number is `WHATSAPP_NUMBER` in `forms.js`.
- **Partners carousel:** add or remove `<li>` items inside `.partners__track`. The carousel adapts automatically.
- **Contact details:** the phone and WhatsApp number appear in the contact section, the footer and the floating button. Search for `966559354781` to update all of them.
