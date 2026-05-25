# Pizzeria Margherita 🍕

> An elegant, responsive static landing page for **Pizzeria Margherita** (Bra, Italy), complete with automated domain replacement compile pipelines and high-security enterprise headers.

---

## 🔗 Live Links & Repository

*   **Live Deployment URL:** [https://margherita-landing-page.pages.dev](https://margherita-landing-page.pages.dev)
*   **GitHub Repository:** [https://github.com/V1b3Harshal/margherita-landing-page](https://github.com/V1b3Harshal/margherita-landing-page)

---

## 🎯 Project Overview & Creative Focus

This landing page serves as a custom-tailored online presence for Pizzeria Margherita. Unlike standard templated designs, it celebrates the pizzeria's unique community charm by showcasing a dedicated "Creative Corner" containing customer drawings, highlighting authentic menu sections, and emphasizing instant phone-order call-to-actions.

### Key Visual & UX Design Decisions:
*   **Editorial Hero Area:** Features high-quality images of real margherita pizzas rather than generic schedule cards, highlighting culinary authenticity above the fold.
*   **Real-Time Status Indicator:** Interactive JavaScript calculations that immediately alert visitors if the shop is currently open or closed based on their local time.
*   **Embedded Menu Hub:** Combines a crisp, clean inline menu showcase with a full embedded/downloadable PDF menu for swift mobile customer ordering.
*   **Customer Drawing Grid:** An artistic collage displaying customer-drawn margheritas, creating a strong community brand connection.

---

## 🛠️ Technology Stack & Architecture

*   **Markup:** Semantic **HTML5** layout optimized for SEO (OpenGraph elements, JSON-LD schema, canonical references).
*   **Styling:** Responsive **CSS3** utilizing custom layout grids, variables, elegant font pairings (Fraunces and Nunito Sans), smooth micro-interactions, and media selectors for reduced motion preferences.
*   **Logic:** Native **Vanilla JavaScript** (ES6+) for opening hour calculators, lightweight scroll reveal triggers, and mobile drawer navigations.
*   **Build Pipeline:** Custom Node.js compiler (`build.js`) that automatically injects real production domains (`SITE_URL`) into HTML anchors, `sitemap.xml`, and `robots.txt` during build.
*   **Hosting Configuration:** Optimized Cloudflare Pages rules including:
    *   `_headers`: Enforces strict Content Security Policies (CSP), frameguards, XSS blocks, and high-performance caching.
    *   `_redirects`: Modular route handles.

---

## ⚙️ How to Run & Build

### Local Preview
Open `index.html` directly in your browser or run a lightweight static file server in the project directory.

### Build and Test Locally
1. Install development dependencies:
   ```bash
   npm install
   ```
2. Build the distribution bundle:
   ```bash
   npm run build
   ```
   *This compiles the application and outputs fully prepared assets to the `/dist` directory.*
3. Run the local Wrangler emulator to test headers and redirects:
   ```bash
   npm run preview
   ```

---

## ☁️ Cloudflare Pages Deploy Configuration

*   **Framework preset:** `None`
*   **Build command:** `npm run build`
*   **Build output directory:** `dist`
*   **Environment Variables (Optional):** Define `SITE_URL` (e.g., `https://yourdomain.com`) to automatically rewrite placeholder URLs during compile!
