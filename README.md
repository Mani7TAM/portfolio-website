# Portfolio Website

A clean, minimalistic personal portfolio built with **vanilla HTML, CSS, and JavaScript** — no build tools, no frameworks, no dependencies.

---

## Table of Contents

1. [Folder Structure](#folder-structure)
2. [Getting Started](#getting-started)
3. [Customisation](#customisation)
4. [Connecting the Contact Form](#connecting-the-contact-form)
5. [Performance & Accessibility](#performance--accessibility)
6. [Browser Support](#browser-support)

---

## Folder Structure

```
portfolio-website/
├── css/
│   └── styles.css          # All styles — design tokens, layout, responsive
├── images/                 # Put your own images here
│   ├── profile.jpg         # About-section photo  (400 × 400 recommended)
│   ├── project-1.jpg       # Project screenshot   (600 × 340 / 16:9)
│   ├── project-2.jpg
│   └── project-3.jpg
├── js/
│   └── main.js             # Navigation, scroll-reveal, lazy-load, form validation
├── index.html              # Single-page markup (semantic HTML5)
└── README.md               # This file
```

---

## Getting Started

**No build step required.** The site is static and can be opened directly.

### Option 1 — Local preview

Open `index.html` in any modern browser, or use a lightweight dev server:

```bash
# Using Python (built-in)
python -m http.server 8000

# Using Node's npx
npx serve .

# Using VS Code
# Install the "Live Server" extension, then right-click index.html → Open with Live Server
```

### Option 2 — Deploy

Upload the entire folder to any static host:

| Host              | One-liner / Notes                        |
|-------------------|------------------------------------------|
| **GitHub Pages**  | Push to `main`, enable Pages in settings |
| **Netlify**       | Drag-drop the folder in the dashboard    |
| **Vercel**        | `npx vercel --prod`                      |
| **Cloudflare Pages** | Connect your Git repo                 |

---

## Customisation

### Content

Open `index.html` and search for `[Your Name]` — replace every occurrence with your real name. Update the meta description, hero tagline, about text, skills, projects, and social links.

### Images

Drop your images into `images/` using the filenames referenced in the HTML (`profile.jpg`, `project-1.jpg`, etc.), or update the `data-src` attributes to match your filenames. Recommended formats: **WebP** (smallest) or **JPEG** (widest support). Compress with [Squoosh](https://squoosh.app/) or [TinyPNG](https://tinypng.com/) before committing.

### Colours & Fonts

All design tokens live as CSS custom properties at the top of `css/styles.css`:

```css
:root {
  --clr-bg:          #fafafa;   /* page background */
  --clr-accent:      #2d2d2d;   /* buttons, highlights */
  --clr-text:        #1a1a1a;   /* body text */
  --clr-text-muted:  #555555;   /* secondary text */
  /* … etc. */
}
```

Change these values to re-theme the entire site instantly.

### Adding More Projects

Duplicate one of the `<article class="project-card">` blocks inside the `#projects` section, update the text and image, and the CSS grid will accommodate the new card automatically.

---

## Connecting the Contact Form

The form uses **client-side validation** with a honeypot anti-spam field.  
To receive submissions you need a back-end endpoint. Here are three popular options:

### A) Formspree (no code)

1. Sign up at [formspree.io](https://formspree.io/).
2. Create a form and copy the endpoint URL.
3. In `index.html`, set the form's `action`:
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST" novalidate>
   ```
4. In `js/main.js`, replace the "simulated success" block with a `fetch()` call to the same URL (or let the form submit natively by removing `e.preventDefault()` and the JS handler).

### B) Netlify Forms (no code, if hosted on Netlify)

Add the `netlify` attribute to the `<form>` tag:

```html
<form id="contact-form" name="contact" method="POST" data-netlify="true" novalidate>
```

Netlify will automatically detect and process submissions.

### C) Your Own API

In `js/main.js` inside `handleSubmit()`, there is a commented-out `fetch()` example:

```js
fetch("https://your-api.example.com/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data)
})
.then(function (res) {
  if (!res.ok) throw new Error("Server error");
  showStatus("success", "Message sent! I'll get back to you soon.");
  form.reset();
  clearValidationStates();
})
.catch(function () {
  showStatus("error", "Something went wrong. Please try again.");
});
```

Uncomment it, replace the URL with your endpoint, and remove the simulated-success block below it.

---

## Performance & Accessibility

Techniques used to target **green Lighthouse scores**:

| Technique                    | Where                                  |
|------------------------------|----------------------------------------|
| Semantic HTML5               | `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>` |
| `loading="lazy"` on images   | All `<img>` tags                       |
| JS-powered lazy-load (IO)   | `js/main.js` — `setupLazyImages()`     |
| Preloaded CSS                | `<link rel="preload">` in `<head>`     |
| Deferred JS                  | `<script defer>`                       |
| `aria-*` attributes          | Nav toggle, live regions, labels       |
| Skip-to-content link         | First element in `<body>`              |
| Colour contrast ≥ 4.5:1      | All text/background combos             |
| `prefers-reduced-motion`     | CSS media query disables animations    |
| No render-blocking resources | Stylesheet preloaded; no external fonts loaded synchronously |
| Small asset footprint        | Zero dependencies, inline SVG icons    |

### Running Lighthouse

1. Open the site in Chrome.
2. Press `F12` → **Lighthouse** tab → check *Performance* and *Accessibility* → **Analyze page load**.
3. Target: **90+** on both categories.

---

## Browser Support

Tested and working on the latest stable versions of:

- Google Chrome
- Mozilla Firefox
- Apple Safari
- Microsoft Edge

The site uses only widely supported APIs (`IntersectionObserver`, CSS Grid, Flexbox, `backdrop-filter`). Fallbacks are provided for `IntersectionObserver` (elements shown immediately if unsupported).

---

## License

Feel free to use this template for your own portfolio. Attribution is appreciated but not required.
