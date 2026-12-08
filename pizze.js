/*
  CONTENUTI DEL MENU
  ------------------
  Questo è l'unico file da toccare per cambiare pizze, prezzi, orari o numero WhatsApp.
  Il resto del sito (grafica e animazioni) legge tutto da qui.

  - prezzo: numero con il punto (6.5 = 6,50 €)
  - allergeni: chiavi della lista ALLERGENI qui sotto
  - etichette: "vegetariana" e/o "piccante"
  - foto: codice della foto su Unsplash (vedi CREDITI-FOTO.md)
*/

const MENU = {
  info: {
    nome: "Forno Lieve",
    sottotitolo: "Pizzeria napoletana",
    citta: "Catania",
    indirizzo: "Via dei Forni 12, 95100 Catania",
    telefono: "+39 000 000 0000",
    // Numero WhatsApp SENZA + e senza spazi (39 = prefisso Italia).
    // È un numero finto: mettilo vero quando lo usi per un cliente.
    whatsapp: "390000000000",
    orari: [
      ["Lunedì", "Chiuso"],
      ["Martedì – Venerdì", "19:00 – 23:30"],
      ["Sabato e domenica", "12:30 – 15:00 · 19:00 – 24:00"],
    ],
    // Foto della pagina di benvenuto
    fotoBenvenuto: "1651981075280-9a9e01acbff0",
  },

  allergeni: {
    glutine: "Glutine",
    lattosio: "Latte e lattosio",
    uova: "Uova",
    "frutta-guscio": "Frutta a guscio",
    vegetariana: "Vegetariana",
    piccante: "Piccante",
  },

  /*
    INGREDIENTI per il pannello "Modifica"
    - nome: come appare nel pannello e nel messaggio WhatsApp
    - extra: quanto costa metterlo doppio o aggiungerlo (0 = gratis)
    - fisso: true = non si può togliere (senza pomodoro non è più quella pizza)
  */
  ingredienti: {
    pomodoro: { nome: "Pomodoro San Marzano", extra: 0.5, fisso: true },
    fiordilatte: { nome: "Fiordilatte", extra: 1 },
    bufala: { nome: "Mozzarella di bufala", extra: 2.5 },
    provola: { nome: "Provola affumicata", extra: 1.5 },
    gorgonzola: { nome: "Gorgonzola dolce", extra: 1.5 },
    parmigiano: { nome: "Parmigiano Reggiano", extra: 1.5 },
    ricotta: { nome: "Ricotta di pecora", extra: 1.5 },
    burrata: { nome: "Burrata", extra: 3 },
    stracciatella: { nome: "Stracciatella", extra: 2.5 },
    cotto: { nome: "Prosciutto cotto", extra: 1.5 },
    crudo: { nome: "Prosciutto crudo", extra: 2.5 },
    "salame-piccante": { nome: "Salame piccante", extra: 1.5 },
    salsiccia: { nome: "Salsiccia al finocchietto", extra: 2 },
    nduja: { nome: "'Nduja", extra: 1.5 },
    funghi: { nome: "Funghi", extra: 1 },
    carciofi: { nome: "Carciofi", extra: 1 },
    olive: { nome: "Olive", extra: 1 },
    cipolla: { nome: "Cipolla di Tropea", extra: 1 },
    peperoni: { nome: "Peperoni arrostiti", extra: 1 },
    zucchine: { nome: "Zucchine", extra: 1 },
    melanzane: { nome: "Melanzane", extra: 1 },
    spinaci: { nome: "Spinaci", extra: 1 },
    friarielli: { nome: "Friarielli", extra: 1.5 },
    rucola: { nome: "Rucola", extra: 1 },
    pomodorini: { nome: "Pomodorini", extra: 1 },
    pesto: { nome: "Pesto di basilico", extra: 1.5 },
    peperoncino: { nome: "Peperoncino fresco", extra: 0.5 },
    aglio: { nome: "Aglio", extra: 0 },
    basilico: { nome: "Basilico", extra: 0 },
    origano: { nome: "Origano", extra: 0 },
    rosmarino: { nome: "Rosmarino", extra: 0 },
    limone: { nome: "Scorza di limone", extra: 0 },
  },

  categorie: [
    {
      id: "classiche",
      titolo: "Le Classiche",
      sottotitolo: "La tradizione napoletana, impasto a 48 ore.",
      pizze: [
        {
          id: "margherita",
          nome: "Margherita",
          descrizione: "Pomodoro San Marzano, fiordilatte di Agerola, basilico fresco e olio extravergine.",
          prezzo: 6.5,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1595854341625-f33ee10dbf94",
          ingredienti: ["pomodoro", "fiordilatte", "basilico"],
        },
        {
          id: "marinara",
          nome: "Marinara",
          descrizione: "Pomodoro, aglio rosso di Nubia, origano di montagna e olio extravergine. Senza latticini.",
          prezzo: 5.5,
          allergeni: ["glutine"],
          etichette: ["vegetariana"],
          foto: "1590947132387-155cc02f3212",
          ingredienti: ["pomodoro", "aglio", "origano"],
        },
        {
          id: "diavola",
          nome: "Diavola",
          descrizione: "Pomodoro, fiordilatte, salame piccante calabrese e un filo d'olio al peperoncino.",
          prezzo: 8,
          allergeni: ["glutine", "lattosio"],
          etichette: ["piccante"],
          foto: "1692737580547-b45bb4a02356",
          ingredienti: ["pomodoro", "fiordilatte", "salame-piccante"],
        },
        {
          id: "capricciosa",
          nome: "Capricciosa",
          descrizione: "Pomodoro, fiordilatte, prosciutto cotto, funghi champignon, carciofi e olive nere.",
          prezzo: 9,
          allergeni: ["glutine", "lattosio"],
          etichette: [],
          foto: "1604382355076-af4b0eb60143",
          ingredienti: ["pomodoro", "fiordilatte", "cotto", "funghi", "carciofi", "olive"],
        },
        {
          id: "salsiccia-funghi",
          nome: "Salsiccia e funghi",
          descrizione: "Pomodoro, fiordilatte, salsiccia al finocchietto, funghi e olive taggiasche.",
          prezzo: 8.5,
          allergeni: ["glutine", "lattosio"],
          etichette: [],
          foto: "1604382354936-07c5d9983bd3",
          ingredienti: ["pomodoro", "fiordilatte", "salsiccia", "funghi", "olive"],
        },
        {
          id: "tropea",
          nome: "Tropea",
          descrizione: "Pomodoro, fiordilatte, cipolla rossa di Tropea stufata, peperoncino fresco e origano.",
          prezzo: 8,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana", "piccante"],
          foto: "1655673654158-9f7285b7d1ea",
          ingredienti: ["pomodoro", "fiordilatte", "cipolla", "peperoncino", "origano"],
        },
      ],
    },
    {
      id: "bianche",
      titolo: "Le Bianche",
      sottotitolo: "Senza pomodoro, tutta la dolcezza dei latticini.",
      pizze: [
        {
          id: "quattro-formaggi",
          nome: "Quattro formaggi",
          descrizione: "Fiordilatte, gorgonzola dolce, provola affumicata e Parmigiano Reggiano 24 mesi.",
          prezzo: 9,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1627461985459-51600559fffe",
          ingredienti: ["fiordilatte", "gorgonzola", "provola", "parmigiano"],
        },
        {
          id: "pomodorini-rosmarino",
          nome: "Pomodorini e rosmarino",
          descrizione: "Fiordilatte, pomodorini confit, rosmarino e scaglie di sale di Trapani.",
          prezzo: 7.5,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1513104890138-7c749659a591",
          ingredienti: ["fiordilatte", "pomodorini", "rosmarino"],
        },
        {
          id: "verde",
          nome: "Verde",
          descrizione: "Fiordilatte, spinaci saltati, ricotta di pecora e scorza di limone di Siracusa.",
          prezzo: 8.5,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1593560708920-61dd98c46a4e",
          ingredienti: ["fiordilatte", "spinaci", "ricotta", "limone"],
        },
        {
          id: "provola-basilico",
          nome: "Provola e basilico",
          descrizione: "Provola affumicata, fiordilatte, basilico e pepe nero macinato al momento.",
          prezzo: 8,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1669490883041-2d0ac48bc4c8",
          ingredienti: ["provola", "fiordilatte", "basilico"],
        },
      ],
    },
    {
      id: "speciali",
      titolo: "Le Speciali",
      sottotitolo: "Le idee dei nostri pizzaioli. Cambiano con le stagioni.",
      pizze: [
        {
          id: "bufalina",
          nome: "Bufalina",
          descrizione: "Pomodoro San Marzano, mozzarella di bufala campana DOP aggiunta in uscita e basilico.",
          prezzo: 10,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1682264788192-9abdec90c425",
          ingredienti: ["pomodoro", "bufala", "basilico"],
        },
        {
          id: "ortolana",
          nome: "Ortolana",
          descrizione: "Fiordilatte, peperoni arrostiti, zucchine, melanzane e cipolla rossa.",
          prezzo: 9,
          allergeni: ["glutine", "lattosio"],
          etichette: ["vegetariana"],
          foto: "1565299624946-b28f40a0ae38",
          ingredienti: ["fiordilatte", "peperoni", "zucchine", "melanzane", "cipolla"],
        },
        {
          id: "burrata-pesto",
          nome: "Burrata e pesto",
          descrizione: "Pomodoro, burrata pugliese, pesto di basilico con pinoli e pomodorini.",
          prezzo: 11,
          allergeni: ["glutine", "lattosio", "frutta-guscio"],
          etichette: ["vegetariana"],
          foto: "1581873372796-635b67ca2008",
          ingredienti: ["pomodoro", "burrata", "pesto", "pomodorini"],
        },
        {
          id: "nduja-stracciatella",
          nome: "'Nduja e stracciatella",
          descrizione: "Fiordilatte, 'nduja di Spilinga, friarielli e stracciatella a crudo.",
          prezzo: 11,
          allergeni: ["glutine", "lattosio"],
          etichette: ["piccante"],
          foto: "1555072956-7758afb20e8f",
          ingredienti: ["fiordilatte", "nduja", "friarielli", "stracciatella"],
        },
      ],
    },
  ],

  // Pagina senza foto: bevande e dolci
  extra: {
    id: "bevande-dolci",
    titolo: "Da bere e per finire",
    gruppi: [
      {
        titolo: "Bevande",
        voci: [
          { id: "acqua", nome: "Acqua naturale o frizzante", descrizione: "Bottiglia da 50 cl", prezzo: 1.5, allergeni: [] },
          { id: "bibite", nome: "Bibite in lattina", descrizione: "Cola, aranciata, chinotto", prezzo: 2.5, allergeni: [] },
          { id: "birra", nome: "Birra artigianale", descrizione: "Bionda non filtrata, 33 cl", prezzo: 5, allergeni: ["glutine"] },
          { id: "vino", nome: "Calice di Etna Rosso", descrizione: "Nerello Mascalese", prezzo: 5, allergeni: [] },
        ],
      },
      {
        titolo: "Dolci",
        voci: [
          { id: "tiramisu", nome: "Tiramisù della casa", descrizione: "Savoiardi, mascarpone e caffè", prezzo: 5, allergeni: ["glutine", "lattosio", "uova"] },
          { id: "cannolo", nome: "Cannolo siciliano", descrizione: "Ricotta di pecora, riempito al momento", prezzo: 4, allergeni: ["glutine", "lattosio"] },
          { id: "sorbetto", nome: "Sorbetto al limone", descrizione: "Limoni di Siracusa", prezzo: 3.5, allergeni: [] },
        ],
      },
    ],
  },
};
