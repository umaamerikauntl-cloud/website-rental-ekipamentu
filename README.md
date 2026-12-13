# website-rental-ekipamentu

Single-page landing site for a car rental business in Timor-Leste. Plain HTML, CSS and JavaScript, no build step.

## Run it

Open `index.html` in a browser.

## Files

- `index.html`: page markup and inline SVG icons and car drawings
- `css/style.css`: styles and responsive layout
- `js/main.js`: car list, filters, booking form, menu and language switcher
- `js/i18n.js`: page text in English, Tetum and Bahasa Indonesia

## Edit content

- Cars and daily prices: the `CARS` list at the top of `js/main.js`
- WhatsApp number for booking requests: `WHATSAPP_NUMBER` in `js/main.js`
- Business name, phone, email and address: `index.html`
- Translations: `js/i18n.js`. Each piece of text has a key; `index.html` points to it with `data-i18n`. The chosen language is saved in the browser.

The business name, contact details, stats and prices are placeholders.
