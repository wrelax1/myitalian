import { expandOffline } from "./offline-expansion.mjs";
import { expandTenses } from "./offline-tenses.mjs";
import { expandCoverage } from "./offline-coverage.mjs";
// Original sentences generated from curated, grammatical combinations at the present tense.
const subjects = [
  { fr: "Je", it: "io", i: 0 },
  { fr: "Tu", it: "tu", i: 1 },
  { fr: "Il", it: "lui", i: 2 },
  { fr: "Elle", it: "lei", i: 2 },
  { fr: "Nous", it: "noi", i: 3 },
  { fr: "Vous", it: "voi", i: 4 },
  { fr: "Ils", it: "loro", i: 5 },
];
const V = (lemma, fr, it) => ({ lemma, fr, it });
const verbs = {
  bere: V(
    "bere",
    ["bois", "bois", "boit", "buvons", "buvez", "boivent"],
    ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
  ),
  mangiare: V(
    "mangiare",
    ["mange", "manges", "mange", "mangeons", "mangez", "mangent"],
    ["mangio", "mangi", "mangia", "mangiamo", "mangiate", "mangiano"],
  ),
  comprare: V(
    "comprare",
    ["achète", "achètes", "achète", "achetons", "achetez", "achètent"],
    ["compro", "compri", "compra", "compriamo", "comprate", "comprano"],
  ),
  ordinare: V(
    "ordinare",
    [
      "commande",
      "commandes",
      "commande",
      "commandons",
      "commandez",
      "commandent",
    ],
    ["ordino", "ordini", "ordina", "ordiniamo", "ordinate", "ordinano"],
  ),
  aprire: V(
    "aprire",
    ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"],
    ["apro", "apri", "apre", "apriamo", "aprite", "aprono"],
  ),
  chiudere: V(
    "chiudere",
    ["ferme", "fermes", "ferme", "fermons", "fermez", "ferment"],
    ["chiudo", "chiudi", "chiude", "chiudiamo", "chiudete", "chiudono"],
  ),
  leggere: V(
    "leggere",
    ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
    ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"],
  ),
  scrivere: V(
    "scrivere",
    ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"],
    ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"],
  ),
  visitare: V(
    "visitare",
    ["visite", "visites", "visite", "visitons", "visitez", "visitent"],
    ["visito", "visiti", "visita", "visitiamo", "visitate", "visitano"],
  ),
  parlare: V(
    "parlare",
    ["parle", "parles", "parle", "parlons", "parlez", "parlent"],
    ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"],
  ),
  ascoltare: V(
    "ascoltare",
    ["écoute", "écoutes", "écoute", "écoutons", "écoutez", "écoutent"],
    ["ascolto", "ascolti", "ascolta", "ascoltiamo", "ascoltate", "ascoltano"],
  ),
  preferire: V(
    "preferire",
    ["préfère", "préfères", "préfère", "préférons", "préférez", "préfèrent"],
    [
      "preferisco",
      "preferisci",
      "preferisce",
      "preferiamo",
      "preferite",
      "preferiscono",
    ],
  ),
  andare: V(
    "andare",
    ["vais", "vas", "va", "allons", "allez", "vont"],
    ["vado", "vai", "va", "andiamo", "andate", "vanno"],
  ),
  preparare: V(
    "preparare",
    ["prépare", "prépares", "prépare", "préparons", "préparez", "préparent"],
    ["preparo", "prepari", "prepara", "prepariamo", "preparate", "preparano"],
  ),
  cercare: V(
    "cercare",
    ["cherche", "cherches", "cherche", "cherchons", "cherchez", "cherchent"],
    ["cerco", "cerchi", "cerca", "cerchiamo", "cercate", "cercano"],
  ),
  lavare: V(
    "lavare",
    ["lave", "laves", "lave", "lavons", "lavez", "lavent"],
    ["lavo", "lavi", "lava", "laviamo", "lavate", "lavano"],
  ),
  guardare: V(
    "guardare",
    ["regarde", "regardes", "regarde", "regardons", "regardez", "regardent"],
    ["guardo", "guardi", "guarda", "guardiamo", "guardate", "guardano"],
  ),
  aspettare: V(
    "aspettare",
    ["attends", "attends", "attend", "attendons", "attendez", "attendent"],
    ["aspetto", "aspetti", "aspetta", "aspettiamo", "aspettate", "aspettano"],
  ),
  avere: V(
    "avere",
    ["ai", "as", "a", "avons", "avez", "ont"],
    ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
  ),
  camminare: V(
    "camminare",
    ["marche", "marches", "marche", "marchons", "marchez", "marchent"],
    ["cammino", "cammini", "cammina", "camminiamo", "camminate", "camminano"],
  ),
  lavorare: V(
    "lavorare",
    [
      "travaille",
      "travailles",
      "travaille",
      "travaillons",
      "travaillez",
      "travaillent",
    ],
    ["lavoro", "lavori", "lavora", "lavoriamo", "lavorate", "lavorano"],
  ),
  studiare: V(
    "studiare",
    ["étudie", "étudies", "étudie", "étudions", "étudiez", "étudient"],
    ["studio", "studi", "studia", "studiamo", "studiate", "studiano"],
  ),
  cucinare: V(
    "cucinare",
    ["cuisine", "cuisines", "cuisine", "cuisinons", "cuisinez", "cuisinent"],
    ["cucino", "cucini", "cucina", "cuciniamo", "cucinate", "cucinano"],
  ),
  viaggiare: V(
    "viaggiare",
    ["voyage", "voyages", "voyage", "voyageons", "voyagez", "voyagent"],
    ["viaggio", "viaggi", "viaggia", "viaggiamo", "viaggiate", "viaggiano"],
  ),
  dormire: V(
    "dormire",
    ["dors", "dors", "dort", "dormons", "dormez", "dorment"],
    ["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"],
  ),
};
// [French complement, Italian complement, vocabulary lemmas, alternative Italian complements]
const O = (fr, it, keys, alts = []) => ({ fr, it, keys, alts });
const food = [
  O("une pomme", "una mela", ["la mela"]),
  O("une poire", "una pera", ["la pera"]),
  O("une orange", "un'arancia", ["l'arancia"]),
  O("une pizza", "una pizza", ["la pizza"]),
  O("un sandwich", "un panino", ["il panino"]),
  O("une salade", "un'insalata", ["l'insalata"]),
  O("une soupe", "una zuppa", ["la zuppa"]),
];
const drinks = [
  O("un café", "un caffè", ["il caffè"]),
  O("un cappuccino", "un cappuccino", ["il cappuccino"]),
  O("un thé", "un tè", ["il tè"]),
  O("une bière", "una birra", ["la birra"]),
  O("un jus", "un succo", ["il succo"]),
  O("un verre d'eau", "un bicchiere d'acqua", ["il bicchiere", "l'acqua"]),
  O("un verre de lait", "un bicchiere di latte", ["il bicchiere", "il latte"]),
  O("une limonade", "una limonata", ["la limonata"]),
];
const purchases = [
  ...food,
  ...drinks,
  O("une chemise", "una camicia", ["la camicia"]),
  O("un manteau", "un cappotto", ["il cappotto"]),
  O("un pantalon", "un paio di pantaloni", ["i pantaloni"]),
  O("une veste", "una giacca", ["la giacca"]),
  O("un pull", "un maglione", ["il maglione"]),
  O("un livre", "un libro", ["il libro"]),
  O("un billet", "un biglietto", ["il biglietto"]),
];
const openings = [
  O("la porte", "la porta", ["la porta"]),
  O("la fenêtre", "la finestra", ["la finestra"]),
  O("le tiroir", "il cassetto", ["il cassetto"]),
  O("la boîte", "la scatola", ["la scatola"]),
  O("la valise", "la valigia", ["la valigia"]),
];
const readings = [
  O("un livre", "un libro", ["il libro"]),
  O("le journal", "il giornale", ["il giornale"]),
  O("une lettre", "una lettera", ["la lettera"]),
  O("un article", "un articolo", ["l'articolo"]),
  O("un message", "un messaggio", ["il messaggio"]),
];
const languages = [
  O("italien", "italiano", ["l'italiano"], ["in italiano"]),
  O("allemand", "tedesco", ["il tedesco"], ["in tedesco"]),
  O("russe", "russo", ["il russo"], ["in russo"]),
  O("portugais", "portoghese", ["il portoghese"], ["in portoghese"]),
];
const groups = [
  { theme: "Alimentation", verb: "bere", obj: drinks },
  { theme: "Alimentation", verb: "mangiare", obj: food },
  {
    theme: "Alimentation",
    verb: "ordinare",
    obj: [...food.slice(3), ...drinks.slice(0, 4)],
  },
  {
    theme: "Achats",
    verb: "comprare",
    obj: purchases.filter((x) => x.it !== "un paio di pantaloni"),
  },
  { theme: "Maison", verb: "aprire", obj: openings },
  { theme: "Maison", verb: "chiudere", obj: openings },
  { theme: "Communication", verb: "leggere", obj: readings },
  {
    theme: "Communication",
    verb: "scrivere",
    obj: [
      O("une lettre", "una lettera", ["la lettera"]),
      O("un message", "un messaggio", ["il messaggio"]),
      O("un article", "un articolo", ["l'articolo"]),
    ],
  },
  {
    theme: "Voyage",
    verb: "visitare",
    obj: [
      O("le musée", "il museo", ["il museo"]),
      O("le zoo", "lo zoo", ["lo zoo"]),
      O("le monument", "il monumento", ["il monumento"]),
      O("l'église", "la chiesa", ["la chiesa"]),
    ],
  },
  { theme: "Communication", verb: "parlare", obj: languages },
  {
    theme: "Loisirs",
    verb: "ascoltare",
    obj: [
      O("de la musique", "la musica", ["la musica"], ["musica"]),
      O("la radio", "la radio", ["la radio"]),
      O("une chanson", "una canzone", ["la canzone"]),
    ],
  },
  {
    theme: "Alimentation",
    verb: "preferire",
    obj: [
      O("le café", "il caffè", ["il caffè"]),
      O("le thé", "il tè", ["il tè"]),
      O("la pizza", "la pizza", ["la pizza"]),
      O("la soupe", "la zuppa", ["la zuppa"]),
      O("le lait", "il latte", ["il latte"]),
    ],
  },
  {
    theme: "Voyage",
    verb: "andare",
    grammar: ["Le verbe andare au presente"],
    obj: [
      O("au restaurant", "al ristorante", ["il ristorante"]),
      O("au cinéma", "al cinema", ["il cinema"]),
      O("à l'école", "a scuola", ["la scuola"]),
      O("à la pharmacie", "in farmacia", ["la farmacia"]),
      O("au parc", "al parco", ["il parco"]),
      O("à la bibliothèque", "in biblioteca", ["la biblioteca"]),
      O("au supermarché", "al supermercato", ["il supermercato"]),
      O("à la maison", "a casa", ["la casa"]),
    ],
  },
  {
    theme: "Alimentation",
    verb: "preparare",
    obj: [
      O("une salade", "un'insalata", ["l'insalata"]),
      O("une soupe", "una zuppa", ["la zuppa"]),
      O("une pizza", "una pizza", ["la pizza"]),
    ],
  },
  {
    theme: "Maison",
    verb: "cercare",
    obj: [
      O("la clé", "la chiave", ["la chiave"]),
      O("le téléphone", "il telefono", ["il telefono"]),
      O("la valise", "la valigia", ["la valigia"]),
      O("le livre", "il libro", ["il libro"]),
    ],
  },
  {
    theme: "Maison",
    verb: "lavare",
    obj: [
      O("la voiture", "la macchina", ["la macchina"]),
      O("la chemise", "la camicia", ["la camicia"]),
      O("la tasse", "la tazza", ["la tazza"]),
    ],
  },
  {
    theme: "Loisirs",
    verb: "guardare",
    grammar: ["Verbes - Guardare"],
    obj: [
      O("un film", "un film", ["il film"]),
      O("le monument", "il monumento", ["il monumento"]),
    ],
  },
  {
    theme: "Voyage",
    verb: "aspettare",
    obj: [
      O("le train", "il treno", ["il treno"]),
      O("un ami", "un amico", ["l'amico"]),
    ],
  },
  {
    theme: "Vie quotidienne",
    verb: "avere",
    grammar: ["Le verbe avere au presente"],
    obj: [
      O("un chien", "un cane", ["il cane"]),
      O("un chat", "un gatto", ["il gatto"]),
      O("un frère", "un fratello", ["il fratello"]),
      O("une sœur", "una sorella", ["la sorella"]),
      O("un téléphone", "un telefono", ["il telefono"]),
    ],
  },
  {
    theme: "Vie quotidienne",
    verb: "camminare",
    obj: [
      O("dans le parc", "nel parco", ["il parco"]),
      O("dans la rue", "per strada", ["la strada"], ["sulla strada"]),
    ],
  },
  {
    theme: "Vie quotidienne",
    verb: "lavorare",
    obj: [
      O("à la maison", "a casa", ["la casa"]),
      O("dans un restaurant", "in un ristorante", ["il ristorante"]),
    ],
  },
  {
    theme: "Communication",
    verb: "studiare",
    obj: [
      O("l'italien", "l'italiano", ["l'italiano"], ["italiano"]),
      O("l'allemand", "il tedesco", ["il tedesco"], ["tedesco"]),
    ],
  },
  {
    theme: "Alimentation",
    verb: "cucinare",
    obj: [
      O("une soupe", "una zuppa", ["la zuppa"]),
      O("des épinards", "gli spinaci", ["gli spinaci"], ["degli spinaci"]),
    ],
  },
  {
    theme: "Voyage",
    verb: "viaggiare",
    obj: [O("en train", "in treno", ["il treno"])],
  },
  {
    theme: "Vie quotidienne",
    verb: "dormire",
    obj: [O("dans la chambre", "in camera", ["la camera"], ["nella camera"])],
  },
];
const grammarOptions = [
  { id: "simple", fr: "", it: "", requires: null },
  { id: "oggi", fr: "aujourd'hui", it: "oggi", requires: "Oggi" },
  { id: "spesso", fr: "souvent", it: "spesso", requires: "Spesso" },
  { id: "stasera", fr: "ce soir", it: "stasera", requires: "Stasera" },

  {
    id: "sempre",
    fr: "toujours",
    it: "sempre",
    requires: "Sempre",
    position: "afterVerb",
    extra: true,
  },
  {
    id: "avolte",
    fr: "Parfois",
    it: "A volte",
    requires: "A volte",
    position: "front",
    extra: true,
  },
  {
    id: "qualchevolta",
    fr: "Quelquefois",
    it: "Qualche volta",
    requires: "Qualche volta",
    position: "front",
    extra: true,
  },
  {
    id: "disolito",
    fr: "D'habitude",
    it: "Di solito",
    requires: "Di solito",
    position: "front",
    extra: true,
  },
  {
    id: "ora",
    fr: "Maintenant",
    it: "Ora",
    requires: "Ora",
    position: "front",
    extra: true,
  },
  {
    id: "mattina",
    fr: "Le matin",
    it: "La mattina",
    requires: "La mattina",
    position: "front",
    extra: true,
  },
  {
    id: "pomeriggio",
    fr: "L'après-midi",
    it: "Il pomeriggio",
    requires: "Il pomeriggio",
    position: "front",
    extra: true,
  },
  {
    id: "sera",
    fr: "Le soir",
    it: "La sera",
    requires: "La sera",
    position: "front",
    extra: true,
  },
  {
    id: "stamattina",
    fr: "Ce matin",
    it: "Stamattina",
    requires: "Stamattina",
    position: "front",
    extra: true,
  },
];
export const norm = (s) =>
  String(s ?? "")
    .normalize("NFC")
    .toLocaleLowerCase("it")
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,!?;:…]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const cap = (s) => s[0].toLocaleUpperCase("fr") + s.slice(1);
const frenchSubject = (s, v) =>
  s.fr === "Je" && /^[aeiouéèêh]/i.test(v) ? "J'" + v : s.fr + " " + v;
export function buildExercises(vocab = null, grammar = null) {
  const known = vocab ? new Set(vocab.words.map((w) => norm(w.it))) : null;
  const g = grammar
    ? new Set(
        grammar.concepts.flatMap((c) => [
          norm(c.title),
          ...(c.categories || []).map(norm),
        ]),
      )
    : null;
  // A learned grammar title may establish an otherwise unlisted function verb.
  const hasGrammar = (t) => !g || g.has(norm(t));
  const hasWord = (k) => !known || known.has(norm(k));
  const out = [];
  const seen = new Set();
  for (const group of groups) {
    const verb = verbs[group.verb];
    if (
      !hasWord(verb.lemma) &&
      !(group.grammar || []).some((t) => hasGrammar(t) && g)
    )
      continue;
    for (const [objIndex, o] of group.obj.entries()) {
      if (!o.keys.every(hasWord)) continue;
      for (const s of subjects) {
        const forms = grammarOptions.filter(
          (x) => !x.requires || hasGrammar(x.requires),
        );
        for (const adv of forms) {
          // Avoid unlikely same-day routine combinations for a few activities.
          if (
            adv.id === "stasera" &&
            [
              "studiare",
              "lavorare",
              "visitare",
              "comprare",
              "parlare",
            ].includes(group.verb)
          )
            continue;
          const vfr = verb.fr[s.i],
            vit = verb.it[s.i];
          const subjectFR = frenchSubject(s, vfr);
          const afterVerb = adv.id === "spesso" || adv.position === "afterVerb";
          const front = adv.position === "front";

          const f = front
            ? adv.fr + ", " + subjectFR.toLocaleLowerCase("fr") + " " + o.fr
            : afterVerb
              ? subjectFR + " " + adv.fr + " " + o.fr
              : subjectFR + " " + o.fr + (adv.fr ? " " + adv.fr : "");

          const adverbsIT = [adv.it];

          if (adv.id === "avolte" && hasGrammar("Qualche volta"))
            adverbsIT.push("Qualche volta");

          if (adv.id === "qualchevolta" && hasGrammar("A volte"))
            adverbsIT.push("A volte");

          const variants = [];

          for (const c of [o.it, ...o.alts]) {
            const base = vit + " " + c;

            for (const adverb of adverbsIT) {
              const word = adverb.toLocaleLowerCase("it");

              if (front) {
                variants.push(
                  word + " " + base,
                  word + " " + s.it + " " + base,
                  s.it + " " + word + " " + base,
                  base + " " + word,
                  s.it + " " + base + " " + word,
                  vit + " " + word + " " + c,
                  s.it + " " + vit + " " + word + " " + c,
                );
              } else {
                const italian = afterVerb
                  ? vit + " " + word + " " + c
                  : base + (word ? " " + word : "");

                variants.push(italian, s.it + " " + italian);

                if (word && !afterVerb)
                  variants.push(
                    word + " " + base,
                    word + " " + s.it + " " + base,
                  );
              }
            }
          }

          const ref = cap(variants[0]) + ".";
          const id = [group.theme, group.verb, objIndex, s.it, adv.id].join(
            ":",
          );
          const prompt = cap(f) + (s.it === "voi" ? " (vous pluriel)." : ".");
          const key = norm(prompt) + "|" + norm(ref);
          if (seen.has(key)) continue;
          seen.add(key);
          const baseExercise = {
            id,
            fr: prompt,
            it: ref,
            variants: [...new Set(variants)],
            theme: group.theme,
            targets: [verb.lemma, ...o.keys],
            difficulty: adv.id === "simple" ? "simple" : "long",
            grammar: "Présent",
            source: "local",
            tip: "En italien, le pronom sujet peut généralement être omis. Fais attention à la conjugaison et aux articles.",
          };
          out.push(baseExercise);
          if (adv.id === "simple" && hasGrammar("Questions fermées")) {
            const sub = frenchSubject(s, vfr).toLocaleLowerCase("fr");
            const q =
              (/^[aeiouéèêh]/i.test(sub) ? "Est-ce qu'" : "Est-ce que ") +
              sub +
              " " +
              o.fr +
              (s.it === "voi" ? " (vous pluriel) ?" : " ?");
            const qr = cap(variants[0]) + " ?";
            const qkey = norm(q) + "|" + norm(qr);
            if (!seen.has(qkey)) {
              seen.add(qkey);
              out.push({
                ...baseExercise,
                id: id + ":q",
                fr: q,
                it: qr,
                difficulty: "long",
                tip: "En italien, une question fermée peut conserver l'ordre des mots de la phrase affirmative.",
              });
            }
          }
          if (
            adv.id === "simple" &&
            hasGrammar("Non") &&
            /^(le |la |les |l')/.test(o.fr)
          ) {
            const neg = /^[aeiouéèêh]/i.test(vfr) ? "n'" : "ne ";
            const p =
              s.fr +
              " " +
              neg +
              vfr +
              " pas " +
              o.fr +
              (s.it === "voi" ? " (vous pluriel)." : ".");
            const nv = [
              ...new Set(
                [o.it, ...o.alts].flatMap((c) => [
                  "non " + vit + " " + c,
                  s.it + " non " + vit + " " + c,
                ]),
              ),
            ];
            const nr = cap(nv[0]) + ".",
              nkey = norm(p) + "|" + norm(nr);
            if (!seen.has(nkey)) {
              seen.add(nkey);
              out.push({
                ...baseExercise,
                id: id + ":non",
                fr: p,
                it: nr,
                variants: nv,
                difficulty: "long",
                tip: "La négation simple se forme avec non placé avant le verbe.",
              });
            }
          }
        }
      }
    }
  }
  // Additional constructions: family, possessives and adjective agreement.
  if (
    hasGrammar("Le verbe essere au presente") &&
    hasGrammar("Déterminant possessif : mio")
  ) {
    const family = [
      ["Mon père", "mio padre", "il padre", false],
      ["Mon frère", "mio fratello", "il fratello", false],
      ["Ma mère", "mia madre", "la madre", true],
      ["Ma sœur", "mia sorella", "la sorella", true],
      ["Ma fille", "mia figlia", "la figlia", true],
      ["Mon fils", "mio figlio", "il figlio", false],
    ];
    const adj = [
      ["gentil", "gentille", "gentile", "gentile", "gentile"],
      ["curieux", "curieuse", "curioso", "curiosa", "curioso"],
      ["ponctuel", "ponctuelle", "puntuale", "puntuale", "puntuale"],
      ["sérieux", "sérieuse", "serio", "seria", "serio"],
      ["timide", "timide", "timido", "timida", "timido"],
      ["sympathique", "sympathique", "simpatico", "simpatica", "simpatico"],
    ];
    for (const [f, it, n, fem] of family)
      for (const [am, af, im, ifem, k] of adj) {
        if (!hasWord(n) || !hasWord(k)) continue;
        const ref = cap(it + " è " + (fem ? ifem : im)) + ".";
        out.push({
          id: "famille:" + n + ":" + k,
          fr: f + " est " + (fem ? af : am) + ".",
          it: ref,
          variants: [ref],
          theme: "Vie quotidienne",
          targets: [n, k],
          difficulty: "simple",
          grammar: "Présent",
          source: "local",
          tip: "Avec un membre de la famille au singulier, le possessif s'emploie généralement sans article. Accorde l'adjectif.",
        });
      }
  }
  if (hasGrammar("C'è : existence")) {
    const exist = [
      [
        "un livre sur la table",
        "un libro sul tavolo",
        ["il libro", "il tavolo"],
      ],
      [
        "une chaise dans la chambre",
        "una sedia nella camera",
        ["la sedia", "la camera"],
      ],
      [
        "un verre sur la table",
        "un bicchiere sul tavolo",
        ["il bicchiere", "il tavolo"],
      ],
      [
        "une clé dans le tiroir",
        "una chiave nel cassetto",
        ["la chiave", "il cassetto"],
      ],
    ];
    for (const [fr, it, keys] of exist) {
      if (!keys.every(hasWord)) continue;
      let ref = "C'è " + it + ".";
      out.push({
        id: "exist:" + keys.join(":"),
        fr: "Il y a " + fr + ".",
        it: ref,
        variants: [ref],
        theme: "Maison",
        targets: keys,
        difficulty: "long",
        grammar: "Présent",
        source: "local",
        tip: "C'è exprime l'existence d'une chose au singulier.",
      });
    }
  }
  const extraIds = grammarOptions
    .filter((option) => option.extra)
    .map((option) => option.id);

  const extraIdSet = new Set(extraIds);

  const isExtra = (e) => extraIdSet.has(e.id.split(":").at(-1));
  const original = out.filter((e) => !isExtra(e));
  const extras = out.filter(isExtra);

  const existing = new Set(original.map((e) => norm(e.fr) + "|" + norm(e.it)));

  for (const e of [
    ...expandOffline(vocab, grammar),
    ...expandTenses(vocab, grammar),
  ]) {
    const key = norm(e.fr) + "|" + norm(e.it);

    if (!existing.has(key)) {
      existing.add(key);
      original.push(e);
    }
  }

  const existingPrompts = new Set(original.map((e) => norm(e.fr)));

  for (const e of extras) {
    const parts = e.id.split(":");
    const adverbId = parts.pop();
    const baseId = parts.join(":");

    const hash = Array.from(baseId).reduce(
      (h, ch) => (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0,
      0,
    );

    const start = hash % extraIds.length;

    const selected = [0, 3, 6].map(
      (offset) => extraIds[(start + offset) % extraIds.length],
    );

    if (!selected.includes(adverbId)) continue;

    const prompt = norm(e.fr);
    if (existingPrompts.has(prompt)) continue;

    existingPrompts.add(prompt);
    original.push(e);
  }
  for (const e of expandCoverage(vocab, grammar)) {
    const prompt = norm(e.fr);

    if (existingPrompts.has(prompt)) continue;

    existingPrompts.add(prompt);
    original.push(e);
  }
  return original;
}

function explainLocalDifference(original, correction, exercise, index) {
  const a = norm(original),
    b = norm(correction);
  const words = norm(exercise.it).split(" ");
  const next = words[index + 1] || "";
  const prev = words[index - 1] || "";
  const prefix = (s) => (s.includes("'") ? s.slice(0, s.indexOf("'") + 1) : s);
  const form = prefix(b);

  const articles = ["il", "lo", "la", "l'", "i", "gli", "le"];

  const contracted = {
    in: ["nel", "nello", "nella", "nell'", "nei", "negli", "nelle"],
    a: ["al", "allo", "alla", "all'", "ai", "agli", "alle"],
    di: ["del", "dello", "della", "dell'", "dei", "degli", "delle"],
    da: ["dal", "dallo", "dalla", "dall'", "dai", "dagli", "dalle"],
    su: ["sul", "sullo", "sulla", "sull'", "sui", "sugli", "sulle"],
  };

  for (const [prep, forms] of Object.entries(contracted)) {
    const i = forms.indexOf(form);

    if (
      i >= 0 &&
      (a === prep ||
        a === "—" ||
        forms.includes(prefix(a)) ||
        articles.includes(prefix(a)) ||
        (form.endsWith("'") && a === b.slice(form.length)))
    ) {
      const article = articles[i];
      const noun = form.endsWith("'") ? b.slice(form.length) : next;
      const withArticle = article + (article.endsWith("'") ? "" : " ") + noun;
      const phrase = form.endsWith("'")
        ? b
        : [b, next].filter(Boolean).join(" ");

      return (
        form +
        " = " +
        prep +
        " + " +
        article +
        ". Dans la référence : " +
        withArticle.trim() +
        " → " +
        phrase +
        "." +
        (prep === "in"
          ? " In peut rester seul dans certaines expressions : in treno, in Italia."
          : "")
      );
    }
  }

  const accents = {
    "e|è": "È est une forme du verbe essere. E sans accent signifie « et ».",
    "è|e": "E signifie « et ». È avec accent est une forme du verbe essere.",
    "a|ha":
      "Ha, avec h, est une forme du verbe avere. A sans h est une préposition.",
    "o|ho": "Ho signifie « j'ai ». O sans h signifie « ou ».",
    "ai|hai": "Hai signifie « tu as ». Ai est la contraction de a + i.",
    "anno|hanno": "Hanno signifie « ils/elles ont ». Anno signifie « année ».",
    "si|sì": "Sì, avec accent, signifie « oui ». Si sans accent est un pronom.",
    "da|dà": "Dà signifie « il/elle donne ». Da est une préposition.",
    "comprò|compro":
      "Compro signifie « j'achète ». Comprò signifie « il/elle acheta ».",
    "caminato|camminato":
      "Camminato est le participe passé de camminare : le double m est conservé.",
  };

  if (accents[a + "|" + b]) return accents[a + "|" + b];

  if (exercise.tense === "passato-prossimo") {
    const essere = ["sono", "sei", "è", "siamo", "siete"];
    const avere = ["ho", "hai", "ha", "abbiamo", "avete", "hanno"];

    if (essere.includes(b) && avere.includes(a))
      return "Dans cette phrase, le passato prossimo se forme avec essere. Le participe s'accorde avec le sujet.";

    if (avere.includes(b) && essere.includes(a))
      return "Dans cette phrase, le passato prossimo se forme avec avere. Le participe reste généralement invariable.";

    if (
      essere.includes(prev) &&
      a.slice(0, -1) === b.slice(0, -1) &&
      /[oaei]$/.test(a) &&
      /(?:at|ut|it)[oaie]$/.test(b)
    )
      return (
        "Avec essere, le participe passé s'accorde en genre et en nombre avec le sujet : " +
        a +
        " → " +
        b +
        "."
      );
  }

  const nominal = {
    il: "masculin singulier",
    lo: "masculin singulier, notamment devant z ou s + consonne",
    la: "féminin singulier",
    i: "masculin pluriel",
    gli: "masculin pluriel, notamment devant voyelle",
    le: "féminin pluriel",
    "l'": "singulier devant voyelle",
    un: "masculin singulier",
    uno: "masculin singulier, notamment devant z ou s + consonne",
    una: "féminin singulier",
    "un'": "féminin singulier devant voyelle",
  };

  const noun = form.endsWith("'") ? b.slice(form.length) : next;
  const knownNoun = (exercise.targets || []).some(
    (t) =>
      norm(t)
        .replace(/^(?:il|lo|la|i|gli|le)\s+|^l'/, "")
        .split(" ")[0] === noun,
  );

  if (
    knownNoun &&
    nominal[form] &&
    (nominal[prefix(a)] || a === "—" || a === noun)
  ) {
    return (
      "Dans la référence, " +
      form +
      " est un article " +
      nominal[form] +
      " : " +
      (form.endsWith("'") ? b : b + " " + noun) +
      "."
    );
  }

  const single = (s) => s.replace(/([a-z])\1+/g, "$1");

  if (a !== b && a !== "—" && b !== "—" && single(a) === single(b)) {
    return (
      "Attention aux consonnes simples et doubles : la forme de référence est « " +
      b +
      " ». En italien, une consonne double peut changer le sens du mot."
    );
  }

  return "";
}

export function compareOffline(answer, exercise) {
  const a = norm(answer),
    valid = [exercise.it, ...(exercise.variants || [])].map(norm);
  if (valid.includes(a))
    return {
      verdict: "correct",
      corrected: exercise.it,
      explanation:
        "Traduction reconnue. Les variantes prévues, notamment l’omission du pronom sujet, sont acceptées.",
      errors: [],
    };
  const target = norm(exercise.it).split(" "),
    actual = a.split(" ");
  const n = actual.length,
    m = target.length;
  const dp = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (actual[i - 1] === target[j - 1] ? 0 : 1),
      );
  const diff = [];
  let i = n,
    j = m;
  while (i || j) {
    if (i && j && actual[i - 1] === target[j - 1]) {
      i--;
      j--;
      continue;
    }
    if (i && j && dp[i][j] === dp[i - 1][j - 1] + 1) {
      diff.unshift({
        original: actual[i - 1],
        correction: target[j - 1],
        reason:
          explainLocalDifference(
            actual[i - 1],
            target[j - 1],
            exercise,
            j - 1,
          ) || "Différence avec la réponse de référence.",
      });
      i--;
      j--;
    } else if (j && dp[i][j] === dp[i][j - 1] + 1) {
      diff.unshift({
        original: "—",
        correction: target[j - 1],
        reason:
          explainLocalDifference("—", target[j - 1], exercise, j - 1) ||
          "Mot présent dans la référence.",
      });
      j--;
    } else {
      diff.unshift({
        original: actual[i - 1],
        correction: "—",
        reason: "Mot absent de la référence.",
      });
      i--;
    }
  }
  return {
    verdict: "review",
    corrected: exercise.it,
    explanation:
      "Ta réponse diffère des variantes reconnues hors ligne. Compare-la à la référence : une autre traduction peut aussi être valable.",
    errors: diff.slice(0, 8),
  };
}
const REVIEW_DELAYS = [1, 3, 7, 14, 30, 90];
const DAY_MS = 86400000;

export function foldReviewHistory(
  history = [],
  archive = {},
  now = Date.now(),
) {
  const stepValue = archive?.step;
  let step = Number.isSafeInteger(stepValue) && stepValue >= 0 ? stepValue : 0;
  const cards = Object.create(null);

  for (const [id, c] of Object.entries(archive?.cards || {})) {
    if (
      c &&
      Number.isInteger(c.level) &&
      c.level >= 0 &&
      c.level <= 6 &&
      Number.isFinite(c.due) &&
      Number.isSafeInteger(c.step) &&
      c.step >= 0 &&
      c.step <= step
    ) {
      cards[id] = { level: c.level, due: c.due, step: c.step };
    }
  }

  for (const h of history) {
    step++;
    if (!h || typeof h.id !== "string" || !h.id) continue;

    const old = cards[h.id];
    const stamp = Date.parse(h.time || h.date || "");
    const at = Number.isFinite(stamp) ? Math.min(stamp, now) : now;

    if (h.verdict === "correct") {
      if (old?.level > 0 && at < old.due) {
        cards[h.id] = { ...old, step };
      } else {
        const level = Math.min(6, (old?.level || 0) + 1);
        cards[h.id] = {
          level,
          due: at + REVIEW_DELAYS[level - 1] * DAY_MS,
          step,
        };
      }
    } else {
      cards[h.id] = { level: 0, due: at + DAY_MS, step };
    }
  }

  return { step, cards };
}

export function compactExercises(
  items,
  history = [],
  archive = {},
  now = Date.now(),
) {
  const { cards } = foldReviewHistory(history, archive, now);
  const selected = new Set();
  const buckets = new Map();
  const day = Math.floor(now / 86400000);

  const rank = (id) => {
    let hash = 2166136261;

    for (const c of day + "|" + id)
      hash = Math.imul(hash ^ c.codePointAt(0), 16777619);

    hash ^= hash >>> 16;
    hash = Math.imul(hash, 0x85ebca6b);

    return (hash ^ (hash >>> 13)) >>> 0;
  };

  for (const e of items) {
    if (cards[e.id]) {
      selected.add(e.id);
      continue;
    }

    const key = JSON.stringify([e.theme, e.tense || "present", e.difficulty]);

    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(e);
  }

  for (const candidates of buckets.values()) {
    const covered = new Set();

    candidates.sort((a, b) => rank(a.id) - rank(b.id));

    for (const e of candidates) {
      const targets = [...new Set((e.targets || []).map(norm).filter(Boolean))];

      if (!targets.length) continue;
      if (targets.every((t) => covered.has(t))) continue;

      selected.add(e.id);

      for (const t of targets) covered.add(t);
    }

    if (!candidates.some((e) => selected.has(e.id)))
      selected.add(candidates[0].id);
  }

  return items.filter((e) => selected.has(e.id));
}

export function chooseExercise(
  items,
  history = [],
  mode = "mixed",
  random = Math.random,
  archive = {},
  currentId = null,
  now = Date.now(),
  shown = [],
) {
  if (!items.length) return null;

  const { step, cards } = foldReviewHistory(history, archive, now);
  const other = items.filter((e) => e.id !== currentId);
  const pool = other.length ? other : items;
  const gap = mode === "review" ? 5 : 24;

  const recentAges = new Map();

  const remember = (events) => {
    const last = events.slice(-gap);

    last.forEach((h, i) => {
      const age = last.length - 1 - i;

      for (const key of ["id:" + h.id, "fr:" + norm(h.fr)]) {
        recentAges.set(key, Math.min(recentAges.get(key) ?? Infinity, age));
      }
    });
  };

  remember(history);
  remember(shown);

  const ageOf = (e) =>
    Math.min(
      recentAges.get("id:" + e.id) ?? Infinity,
      recentAges.get("fr:" + norm(e.fr)) ?? Infinity,
    );

  let available = pool.filter((e) => ageOf(e) === Infinity);

  if (!available.length) {
    const oldest = Math.max(...pool.map(ageOf));
    available = pool.filter((e) => ageOf(e) === oldest);
  }

  const errors = available.filter((e) => {
    const c = cards[e.id];
    return c?.level === 0 && (step - c.step >= gap || c.due <= now);
  });

  const reviews = available.filter((e) => {
    const c = cards[e.id];
    return c?.level > 0 && c.due <= now;
  });

  const unreviewed = available.filter((e) => !cards[e.id]);
  const shownIds = new Set(shown.map((h) => h.id));
  const shownPrompts = new Set(shown.map((h) => norm(h.fr)));

  const unseen = unreviewed.filter(
    (e) => !shownIds.has(e.id) && !shownPrompts.has(norm(e.fr)),
  );

  const fresh = unseen.length ? unseen : unreviewed;

  const reviewTurn = mode === "review" || step % 4 === 3;
  const preferFresh =
    fresh.length > 0 && (!reviewTurn || (!errors.length && !reviews.length));

  const choices = preferFresh
    ? fresh
    : errors.length
      ? errors
      : reviews.length
        ? reviews
        : fresh;

  if (!choices.length) {
    return available.reduce((a, b) =>
      (cards[b.id]?.step ?? -1) < (cards[a.id]?.step ?? -1) ? b : a,
    );
  }

  if (preferFresh && mode !== "review") {
    const visits = new Map();
    const recorded = new Set();

    const addVisit = (targets) => {
      for (const word of new Set((targets || []).map(norm).filter(Boolean))) {
        visits.set(word, (visits.get(word) || 0) + 1);
      }
    };

    for (const h of history) {
      recorded.add(h.id);
      addVisit(h.targets);
    }

    for (const e of pool) {
      if (cards[e.id] && !recorded.has(e.id)) addVisit(e.targets);
    }

    const recent = new Set(
      [...history.slice(-5), ...shown.slice(-5)].flatMap((h) =>
        (h.targets || []).map(norm),
      ),
    );

    const previous = items.find((e) => e.id === currentId);
    for (const t of previous?.targets || []) recent.add(norm(t));

    const byWord = new Map();

    for (const e of choices) {
      for (const word of new Set((e.targets || []).map(norm).filter(Boolean))) {
        if (!byWord.has(word)) byWord.set(word, []);
        byWord.get(word).push(e);
      }
    }

    if (byWord.size) {
      const least = Math.min(
        ...Array.from(byWord.keys(), (k) => visits.get(k) || 0),
      );

      let words = Array.from(byWord.keys()).filter(
        (k) => (visits.get(k) || 0) === least,
      );

      const varied = words.filter((k) => !recent.has(k));
      if (varied.length) words = varied;

      const target = words[Math.floor(random() * words.length)];
      const candidates = byWord.get(target);

      const family = (e) =>
        [...new Set((e.targets || []).map(norm))].sort().join("|");

      const familyCounts = new Map();

      for (const e of candidates) {
        const key = family(e);
        familyCounts.set(key, (familyCounts.get(key) || 0) + 1);
      }

      const marker = (e) =>
        norm(e.fr).match(
          /\b(souvent|aujourd'hui|ce soir|ce matin|hier|avant-hier|toujours|parfois|quelquefois|d'habitude|maintenant|le matin|le soir|l'après-midi|il y a deux jours|il y a une semaine)\b/,
        )?.[0] || "";

      const recentMarkers = new Set(
        [...history.slice(-4), ...shown.slice(-4)].map(marker).filter(Boolean),
      );

      if (previous && marker(previous)) recentMarkers.add(marker(previous));

      const weights = candidates.map((e) => {
        const overlap = [...new Set((e.targets || []).map(norm))].filter((k) =>
          recent.has(k),
        ).length;

        const repetition = recentMarkers.has(marker(e)) ? 0.2 : 1;

        return (
          (repetition * Math.pow(0.3, overlap)) / familyCounts.get(family(e))
        );
      });

      let r = random() * weights.reduce((sum, w) => sum + w, 0);

      for (let i = 0; i < candidates.length; i++) {
        r -= weights[i];
        if (r < 0) return candidates[i];
      }

      return candidates.at(-1);
    }
  }

  const by = new Map();

  if (mode === "review") {
  for (const h of history) {
    if (h.verdict === "discovery") continue;
      for (const t of h.targets || []) {
        const k = norm(t);
        by.set(k, (by.get(k) || 0) + (h.verdict === "correct" ? -1 : 2));
      }
    }
  }

  const weights = choices.map(
    (e) =>
      1 +
      (e.targets || []).reduce(
        (sum, t) => sum + Math.max(0, by.get(norm(t)) || 0),
        0,
      ),
  );

  const themePool = typeof choices !== "undefined" ? choices : pool;
  const themeCounts = new Map();

  for (const e of themePool) {
    themeCounts.set(e.theme, (themeCounts.get(e.theme) || 0) + 1);
  }

  for (let i = 0; i < weights.length; i++) {
    weights[i] /= themeCounts.get(themePool[i].theme) || 1;
  }

  let r = random() * weights.reduce((a, b) => a + b, 0);

  for (let i = 0; i < choices.length; i++) {
    r -= weights[i];
    if (r < 0) return choices[i];
  }

  return choices.at(-1);
}
