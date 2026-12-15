# Sample Company website

A responsive, multi-page company website built with plain HTML, CSS and vanilla JavaScript. It has no build step or external dependencies and is ready to upload to Hostinger Premium shared hosting.

## Project files

- `index.html` — homepage and hosting entry point
- `about.html`, `services.html`, `contact.html` — company pages
- `css/style.css` — shared responsive styles
- `js/script.js` — mobile navigation, subtle scroll reveals, current year and enquiry validation/WhatsApp hand-off
- `images/` — local SVG logo and favicon

## Before publishing

This is a sample, so replace the example company name, description, address, email, phone number, social links and page metadata with your company's approved details. In particular:

1. In `js/script.js`, replace `WHATSAPP_PHONE` with the WhatsApp number in international format, digits only (country code included; no `+`, spaces or punctuation). The current `15550100100` is a sample US 555 number, not a live company contact.
2. Update the displayed email, telephone and address in the footer on each page and in `contact.html`; update the corresponding `mailto:` and `tel:` links.
3. Replace the generic LinkedIn and Instagram URLs with the company's profile URLs.
4. Update the brand, page titles, SEO descriptions and any sample copy to match the business.

The contact form validates all five fields in the browser, then opens WhatsApp with a prefilled message for the visitor to review and send. It does **not** send an email or store form submissions. A future PHP endpoint can be added by giving the form an `action` and `method`, and replacing the JavaScript WhatsApp submit handler with the server-backed flow.

## Test locally

You can open `index.html` directly in a browser. For a local web-server test, run this from the project directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Stop the server with `Ctrl+C`.

Test the desktop and mobile layouts, navigation links, contact-form validation, and WhatsApp hand-off. The WhatsApp action requires the visitor's device/browser to support WhatsApp; use your real business number before publishing.

## Upload to Hostinger Premium

1. Keep a backup of this project in your own GitHub repository. Do not put credentials or private contact data in a public repository.
2. In Hostinger hPanel, open **Websites → Manage → File Manager** for the target hosting account and open that website's `public_html` directory. Alternatively, connect with your configured FTP client and open the website's document root.
3. Upload the contents of this project directory—not an enclosing project folder—so `index.html` is directly inside `public_html`. Keep the `css/`, `js/` and `images/` directories alongside it.
4. Visit the website and check each page, form validation, images and links over HTTPS.

This project only contains website files. Development and deployment do not require changes to the Etisalat domain registration, DNS records, nameservers, Hostinger domain settings, or Wix/existing email service. Coordinate any future domain/hosting connection separately with the domain and email administrators, and preserve the existing email-related DNS records.
