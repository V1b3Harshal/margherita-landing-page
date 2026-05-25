# Pizzeria Margherita - landing statica

Sito statico HTML/CSS/JS per Pizzeria Margherita, pizzeria da asporto a Bra. La pagina punta a far chiamare il locale, mostra un estratto reale del menu e valorizza l'identita disegnata della margherita.

## File principali

- `index.html`: landing principale con SEO, Open Graph e dati strutturati.
- `styles.css`: layout responsive, palette, tipografia, animazioni leggere e reduced motion.
- `script.js`: menu mobile, stato apertura e motion reveal.
- `404.html`: pagina errore coerente con il sito.
- `assets/`: immagini reali e PDF menu usati nel sito.
- `design-brief.json`, `creative-brief.md`, `generation-review.md`: documentazione della direzione creativa e verifica finale.

## Come aprire

Il sito non richiede build. Apri `output/index.html` nel browser oppure servi la cartella `output/` con un server statico.

## Decisioni distintive

1. Hero editoriale chiara con foto pizza/margherite, invece di una scheda con telefono e orari.
2. Menu sintetico in pagina piu PDF completo incorporato, per guidare rapidamente alla chiamata.
3. Sezione "Angoli creativi" con foto sovrapposte dei disegni clienti, trasformando una nota del locale in identita visiva.

## Asset e font

Sono usati solo asset forniti per il progetto, copiati in `output/assets`. L'immagine degli orari non e pubblicata: e stata usata solo come fonte per trascrivere gli orari.

Font esterni: Google Fonts CSS API con Fraunces e Nunito Sans. Non sono presenti librerie JavaScript o CSS da CDN.

## Orari e conversione

Orari pubblicati: lunedi chiuso, martedi-domenica 18:00-22:30. La CTA principale usa `tel:+393751477488`.

## Deploy (Cloudflare Pages)

Il progetto è configurato con un sistema di build automatizzato pronto per **Cloudflare Pages** (Free Tier):

1. **Configurazione sul pannello Cloudflare**:
   - **Framework preset**: `None`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment Variables** (Opzionale): Aggiungi `SITE_URL` valorizzato con il tuo dominio reale (es. `https://pizzeriamargherita.it`) per sostituire automaticamente tutti i riferimenti al dominio placeholder in `index.html`, `robots.txt` e `sitemap.xml`. Se non specificato, userà di default `https://margherita-landing-page.pages.dev`.

2. **Sviluppo Locale e Preview**:
   - Compila il sito localmente: `npm run build`
   - Avvia l'emulatore locale di Cloudflare Pages (Wrangler): `npm run preview` (servito su `http://localhost:8788`)

3. **Ottimizzazioni incluse**:
   - `_headers`: Configura automaticamente header di sicurezza di livello enterprise (CSP, XSS Protection, Frameguard) e gestisce la cache a lungo termine degli asset.
   - `_redirects`: Pronto per inserire reindirizzamenti personalizzati.


## Note privacy

Il sito contiene link esterni a Instagram e Facebook e usa Google Fonts. Non include form, analytics, mappe embed o script di tracciamento.
