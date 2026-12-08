# Menu-libro · Forno Lieve

Menu digitale per una pizzeria (inventata) che si sfoglia come un libro vero.
Progetto portfolio: HTML, CSS e JavaScript puri, **nessuna libreria e nessuna installazione**.

## Come provarlo
**Online:** https://nicoluccioct.github.io/menu-pizzeria/ (pubblicato con GitHub Pages: ogni `git push` aggiorna il sito in 1-2 minuti).
Il QR code che porta qui è in `volantino/qr-menu.png` (cartella tenuta solo sul Mac, non su GitHub).

**Sul tuo computer:** Dalla cartella `~/Progetti/Siti/menu libro per device` (nel Terminale: `cd ~/Progetti/Siti/"menu libro per device"`):

```bash
python3 -m http.server 8766
```

Poi apri http://localhost:8766 nel browser. Serve internet per caratteri e foto.

## Cosa fa
- **Copertina che si apre** e pagine che girano in 3D, con un'ombra che si muove durante il giro.
- **Computer:** libro aperto a due pagine. **Telefono:** una pagina alla volta (sotto i 760 px di larghezza).
- Si sfoglia con: clic sulla pagina, frecce sotto il libro, frecce della tastiera, swipe col dito.
- **Indice cliccabile:** salta alla sezione girando tutte le pagine in mezzo.
- **Allergeni e caratteristiche** (vegetariana, piccante) con icone e legenda.
- **Ordine su WhatsApp:** il pulsante + aggiunge al carrello, il pannello mostra il totale
  e apre WhatsApp con il messaggio già scritto. Il carrello resta salvato se ricarichi la pagina.
- **Pizze personalizzabili:** il pulsante "Modifica" apre il pannello "Personalizza". Per ogni ingrediente
  si sceglie `Senza` · `Normale` · `Doppio`, e si possono aggiungere ingredienti che la pizza non ha.
  Il prezzo si aggiorna subito; togliere non abbassa il prezzo, doppio e aggiunte costano il loro extra.
  Nel carrello ogni versione è una riga a parte e su WhatsApp arriva, per esempio:
  `• 1× Capricciosa: senza funghi, olive in più (10,00 €)`.
- **Accessibilità:** chi ha attivato "Riduci movimento" vede le pagine cambiare senza animazione;
  le pagine nascoste non si raggiungono col tasto Tab; gli screen reader sentono "Pagine 3–4 di 10".

## Su quali dispositivi
| Dispositivo | Come si vede |
|---|---|
| Telefono in verticale | Una pagina alla volta |
| Telefono in orizzontale | Pagine leggibili (misurate sulla larghezza): si scorre in giù per leggerle |
| Tablet in verticale (iPad) | Una pagina grande, con le proporzioni di un libro |
| Tablet in orizzontale, computer | Libro aperto a due pagine (fino a 560 px a pagina sugli schermi grandi) |

Provato su 12 misure, da 320×568 (iPhone SE) a 2560×1440: nessuna pagina ha testo tagliato.
In più, una **"rete di sicurezza"** in `script.js` (`fitPages`) controlla ogni pagina e, se il testo
esce dal bordo, riduce un po' il carattere solo lì. Funziona anche su schermi che non ho provato.

## I file
| File | Cosa contiene |
|---|---|
| `pizze.js` | **Tutti i contenuti**: pizze, prezzi, allergeni, orari, numero WhatsApp, ingredienti e prezzi delle aggiunte. È l'unico file da toccare per cambiare il menu. |
| `index.html` | Lo scheletro della pagina, le icone, il pannello dell'ordine. |
| `style.css` | Grafica, effetto 3D, versione telefono. |
| `script.js` | Crea le pagine leggendo `pizze.js`, gestisce lo sfoglio e l'ordine. |
| `CREDITI-FOTO.md` | Da dove vengono le foto. |
| `plan.md` | Il piano scritto prima di iniziare. |

## Come funziona l'effetto libro (in breve)
Ogni **foglio** è un elemento con due facce: davanti e dietro.
- `transform-origin: left center` → il foglio gira intorno al bordo sinistro (la costola).
- `rotateY(-180deg)` → lo porta dalla pagina destra a quella sinistra.
- `backface-visibility: hidden` → di ogni faccia si vede solo il lato giusto.
- `perspective` sul libro → dà profondità, altrimenti il foglio sembrerebbe solo restringersi.
- Lo `z-index` (chi sta sopra) cambia mentre il foglio gira, così non passa "sotto" gli altri.

## Cosa ho imparato / scelte fatte
- **Contenuti separati dalla grafica** (`pizze.js`): come nei siti veri, chi cambia un prezzo non rischia di rompere il layout.
- **Unità `cqi` (container query)**: i testi si ridimensionano in base alla *pagina*, non allo schermo, così il libro resta proporzionato a ogni misura.
- **`<dialog>` nativo** per il pannello dell'ordine: il browser gestisce da solo il tasto Esc, il focus e lo sfondo bloccato.
- **Carrello con "chiave"**: ogni riga è identificata da pizza + modifiche (es. `capricciosa|funghi:senza,olive:doppio`),
  così due Capricciose uguali si sommano e una diversa resta separata.
- **Veri radio button** per Senza/Normale/Doppio, solo ridisegnati col CSS: funzionano anche con tastiera e screen reader senza codice in più.
- **`inert`** sulle pagine non visibili: non si possono cliccare né raggiungere con la tastiera.

## Da cambiare per un cliente vero
1. In `pizze.js`: nome, indirizzo, orari, **numero WhatsApp** (ora è finto: `390000000000`), pizze e prezzi.
2. Le foto: meglio quelle vere del locale.
3. Togliere la scritta "Progetto dimostrativo" dal retro (in `script.js`, funzione `renderBack`).
