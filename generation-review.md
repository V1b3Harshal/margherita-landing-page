# Generation review - Pizzeria Margherita

## Controllo finale

**Specificita cliente:** alta. La landing usa nome, categoria, citta, telefono, indirizzo, social, logo, foto reali, PDF menu e la storia degli "angoli creativi" con le margherite disegnate dai clienti.

**Sembra una landing memorabile o una scheda informativa?** Sembra una landing memorabile. La prima schermata non elenca dati operativi: apre con headline, due CTA e immagine prodotto forte. Telefono, orari e indirizzo sono presenti piu sotto, dove servono alla conversione senza appiattire il brand.

**Differenza da layout generico:** buona. Non segue la sequenza meccanica hero/about/menu/gallery/contact; usa hero editoriale, menu reale con PDF, sezione asporto, sezione disegni sovrapposti e contatti finali.

**Uso asset/logo/menu:** corretto. Ogni immagine principale e usata in una sola sezione. Il logo entra in header/footer/manifest. Il PDF menu e copiato e incorporato in anteprima. L'immagine orari non e pubblicata, ma i dati sono stati ricavati: lunedi chiuso, martedi-domenica 18:00-22:30.

**Responsive:** previsto con layout mobile a una colonna, menu mobile accessibile, PDF con fallback link e immagini con proporzioni controllate. Test visuale browser non eseguito per assenza di browser/headless disponibile nel sandbox.

**SEO:** presenti title, meta description, canonical, Open Graph, Twitter card, JSON-LD PizzaRestaurant, manifest, robots e sitemap. Il dominio `pizzeriamargherita-bra.example` e un placeholder tecnico da sostituire in deploy.

**Accessibilita:** struttura semantica, skip link, alt text, focus visibile, aria-label, aria-expanded, aria-live per stato apertura, contrasto alto, reduced motion gestito in CSS e JS.

**Compromessi:** recensioni omesse per mancanza di testi reali; mappa Google non incorporata per assenza URL preciso; menu completo non duplicato in pagina per evitare una landing troppo lunga.

## Verifiche eseguite

- `output/design-brief.json` valido JSON.
- `output/manifest.json` valido JSON.
- `output/sitemap.xml` valido XML.
- `output/script.js` valido alla verifica sintattica Node via stdin.
- Riferimenti asset locali controllati.
- Nessun asset orari copiato nel sito finale.
- Nessun file sorgente o dato interno incluso nel sito finale.
