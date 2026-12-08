# Piano: Menu-libro per pizzeria (progetto portfolio)

## Le tue scelte
- **Animazione:** pagine 3D realistiche (copertina che si apre, pagine che girano con ombra)
- **Stile:** moderno e minimal
- **Extra:** icone allergeni/piccante, indice cliccabile, ordine su WhatsApp, foto delle pizze
- **Contenuti:** pizzeria inventata, solo per portfolio

## Dove lo metto
Nuova cartella: `~/Progetti/Siti/menu-libro-pizzeria/`
(poi aggiorno `~/Progetti/PROGETTI.md` con il nuovo progetto e come aprirlo)

## File che creo
| File | A cosa serve |
|---|---|
| `index.html` | La struttura: copertina, indice, pagine delle pizze, retro |
| `style.css` | L'aspetto: colori, caratteri, e l'effetto 3D delle pagine |
| `script.js` | Il comportamento: girare le pagine, indice, carrello WhatsApp |
| `pizze.js` | L'elenco delle pizze (nome, descrizione, prezzo, allergeni, foto) separato dal resto |
| `README.md` | Cosa fa il progetto e cosa ho imparato (utile per il portfolio) |

**Perché separo `pizze.js`?** Così per cambiare una pizza o un prezzo tocchi un solo file
semplice, senza rischiare di rompere la grafica. È lo stesso principio dei siti veri:
i *dati* (il contenuto) stanno separati dalla *presentazione* (la grafica).

## Passi
1. **Contenuti:** invento il nome della pizzeria (es. "Forno Lieve") e 14 pizze in 4 categorie:
   Classiche, Bianche, Speciali, Bevande e dolci. Ogni pizza: descrizione breve, prezzo,
   allergeni (glutine, lattosio, ecc.), etichette (vegetariana, piccante).
2. **Struttura del libro:** copertina → indice → una pagina per categoria (o due se serve) → retro con
   orari, indirizzo e pulsante WhatsApp.
3. **Effetto 3D:** uso solo CSS e JavaScript, senza librerie esterne.
   - *Perché niente librerie?* Impari come funziona davvero (`perspective`, `rotateY`,
     `transform-origin`) e il sito resta leggerissimo.
   - Le pagine si girano con: clic sul bordo, frecce della tastiera, swipe col dito sul telefono.
4. **Telefono vs computer:** sul computer il libro è aperto a due pagine affiancate; sul telefono
   mostra una pagina alla volta (un libro a due pagine sarebbe troppo piccolo da leggere).
5. **Indice cliccabile:** ogni categoria porta direttamente alla sua pagina con l'animazione.
6. **Allergeni:** piccole icone accanto a ogni pizza + legenda in fondo all'indice.
7. **WhatsApp:** pulsante "+" su ogni pizza per aggiungerla a un piccolo ordine; il pulsante
   "Ordina su WhatsApp" apre la chat con il messaggio già scritto (es. "2x Margherita, 1x Diavola").
   Il numero sarà finto (lo cambi tu in un punto solo).
8. **Foto:** foto gratuite e con licenza libera da Unsplash, caricate tramite link.
   Nota: richiedono internet; se un'immagine non carica, si vede un riquadro colorato al suo posto.
9. **Accessibilità:** chi ha attivato "riduci movimento" nel sistema vede un cambio pagina
   semplice invece dell'animazione 3D; tutti i pulsanti si usano anche da tastiera.
10. **Verifica:** apro il menu nel browser integrato, controllo che le pagine girino, che l'indice
    e WhatsApp funzionino, e lo provo anche in formato telefono. Ti dico cosa ho controllato e cosa no.

## Cosa NON faccio (per ora)
- Pubblicarlo online (si può fare dopo, se vuoi)
- Pagamenti o ordini veri: WhatsApp apre solo un messaggio già scritto

---

# Fase 2: personalizzare le pizze (togliere o raddoppiare ingredienti)

## Esempio da coprire
"Capricciosa **senza funghi** e con **olive in più**": nel messaggio WhatsApp deve arrivare così:
`• 1× Capricciosa: senza funghi, olive in più (10,00 €)`

## Come funziona per chi usa il menu
1. Accanto al pulsante **+** di ogni pizza compare un pulsante piccolo **"Modifica"**.
   - **+** continua ad aggiungere la pizza così com'è (veloce, per chi non vuole cambiare nulla).
   - **Modifica** apre un pannello "Personalizza la Capricciosa".
2. Nel pannello, per **ogni ingrediente della pizza** ci sono tre scelte:
   `Senza` · `Normale` · `Doppio (+1,00 €)`
3. Sotto c'è **"Aggiungi un ingrediente"**: gli ingredienti che la pizza non ha
   (es. rucola, crudo, 'nduja), ognuno con il suo prezzo.
4. Il prezzo si aggiorna subito. Il pulsante in fondo dice: **"Aggiungi all'ordine · 10,00 €"**.
5. Nel carrello la pizza modificata è una **riga a parte**, con le modifiche scritte sotto il nome
   (una Capricciosa normale e una senza funghi restano due righe diverse).

## Regole sui prezzi (le decidi tu, queste sono le mie proposte)
- Togliere un ingrediente **non** abbassa il prezzo (si fa così in quasi tutte le pizzerie).
- Doppio o ingrediente aggiunto: da +0,50 € a +2,50 € in base all'ingrediente
  (es. olive +1,00 €, bufala +2,50 €). I prezzi stanno in `pizze.js`, quindi li cambi in un punto solo.
- Pomodoro e impasto non si possono togliere sulle pizze rosse (altrimenti non è più quella pizza);
  si può chiedere tutto il resto.

## File che cambio
| File | Cosa cambia |
|---|---|
| `pizze.js` | Nuova lista **INGREDIENTI** (nome + prezzo del "doppio"). Ogni pizza dice quali ingredienti ha. |
| `index.html` | Un secondo `<dialog>` per il pannello "Personalizza". |
| `script.js` | Pulsante "Modifica", calcolo del prezzo, carrello che distingue le pizze modificate, testo WhatsApp con le modifiche. |
| `style.css` | Grafica del pannello (computer: a destra, telefono: dal basso, come quello dell'ordine). |
| `README.md` | Spiego la nuova funzione. |

**Perché un pannello e non le opzioni dentro la pagina del libro?** Le pagine hanno spazio per
3 pizze: se ci metto anche le scelte degli ingredienti diventano illeggibili, soprattutto sul telefono.

## Verifica
Nel browser provo: Capricciosa senza funghi + olive doppie → prezzo giusto, riga separata nel carrello,
messaggio WhatsApp corretto; poi lo stesso sul telefono.

---

# Fase 3: ottimizzare per tutti i dispositivi

## Cosa ho trovato provando 10 misure di schermo
| Dispositivo | Problema |
|---|---|
| iPhone SE e telefoni piccoli (320–375 px) | La pagina "Bevande e dolci" esce dal bordo di 20–35 px |
| Telefono in orizzontale (667×375, 844×390) | Pagine minuscole, testo tagliato in tutte le pagine: **inutilizzabile** |
| iPad in verticale (768×1024) | Due pagine piccole (testo 11,9 px) e tanto spazio vuoto |
| Schermi grandi (1920 px e oltre) | Il libro resta piccolo in mezzo allo schermo |
| iPhone grandi, iPad orizzontale, portatili | Già a posto |

## Cosa cambio
1. **Telefono in orizzontale:** il libro non viene più rimpicciolito per stare nell'altezza dello schermo
   (che è bassissima). Le pagine prendono la misura giusta in larghezza e si **scorre in giù** per leggerle,
   come una pagina web normale. Sui telefoni larghi (es. 844 px) resta il libro a due pagine.
2. **iPad e tablet in verticale:** una pagina alla volta, grande (circa 620×900 px), con testo più grosso.
   In orizzontale resta il libro aperto a due pagine.
3. **Schermi grandi:** il libro può crescere fino a 560 px a pagina (ora 470) e il testo cresce con lui.
4. **"Rete di sicurezza" per il testo:** dopo aver disegnato le pagine, un piccolo script controlla
   se in qualche pagina il testo esce dal bordo e in quel caso riduce un po' il carattere solo in quella pagina.
   Così nessun dispositivo, anche uno che non ho provato, vede testo tagliato.
   Sulle pagine basse riduco anche gli spazi tra le righe di bevande e dolci.
5. **Dettagli da telefono:**
   - toccare velocemente il "+" più volte non fa più partire lo zoom del browser (`touch-action: manipulation`);
   - gli effetti "al passaggio del mouse" valgono solo dove c'è un mouse (su telefono restavano "accesi" dopo il tocco);
   - su iPhone con la tacca, in orizzontale, i contenuti non finiscono sotto la tacca (`safe-area`).

## File che cambio
| File | Cosa cambia |
|---|---|
| `style.css` | Misure del libro per telefono orizzontale, tablet e schermi grandi; effetti mouse solo con mouse |
| `script.js` | Quando usare una pagina o due; la "rete di sicurezza" per il testo |
| `index.html` | Una riga del `<meta viewport>` per le tacche degli iPhone |
| `README.md` | Spiego le misure supportate |

## Verifica
Ripeto il controllo automatico ("nessuna pagina esce dal bordo") sulle stesse 10 misure,
più screenshot di telefono orizzontale, iPad verticale e schermo grande, e la prova dei pannelli Modifica e Ordine.

---

# Piano: menu online su GitHub Pages + QR code nel volantino

## Perché
Un QR code è solo un link disegnato. Per funzionare sul telefono dei clienti il menu deve avere
un indirizzo pubblico, e ora è solo sul Mac (`localhost`). GitHub Pages pubblica gratis siti
fatti di soli HTML/CSS/JS, come questo.

## Passi
1. **Firma dei commit:** git non ha nome ed email impostati. Li imposto *solo per questo progetto*
   con l'email "anonima" di GitHub (`nicoluccioct@users.noreply.github.com`), così la tua email
   vera non finisce online dentro la cronologia.
2. **Primo commit** di tutti i file del progetto (`.claude/` resta escluso come già previsto da `.gitignore`).
3. **Creo il repository pubblico** `menu-pizzeria` sul tuo account GitHub (`nicoluccioct`) e ci carico i file.
   Deve essere pubblico: GitHub Pages gratis funziona solo così. Chiunque potrà vedere il codice
   (va bene per un portfolio).
4. **Attivo GitHub Pages** sul ramo `main`. Indirizzo finale:
   **https://nicoluccioct.github.io/menu-pizzeria/** (online dopo 1-2 minuti).
5. **Controllo** che il link si apra e che il menu funzioni (pagine, foto, ordine).
6. **QR code:** installo la libreria Python `qrcode` (piccola, serve solo a disegnare QR) e creo:
   - `qr-menu.png` → il QR da solo, da usare dove vuoi (cartellini al tavolo, stampa);
   - `volantino-con-qr.png` → il volantino con il QR in basso a destra sostituito da quello vero.
7. **Verifico il QR** rileggendolo con un programma, per essere sicuro che porti al link giusto.
8. Aggiorno `README.md` (link online) e `~/Progetti/PROGETTI.md`.

## Cosa NON cambio
- Il numero WhatsApp del menu resta finto (`390000000000`) e la scritta "Progetto dimostrativo"
  resta: è una **demo** da far vedere alle pizzerie, come dice il volantino.
  Se vuoi che gli ordini di prova arrivino al tuo WhatsApp (373 548 6078), dimmelo e lo cambio.
- I due QR piccoli dentro il disegno (sul telefono e sul cartellino) restano finti: sono decorazione.
