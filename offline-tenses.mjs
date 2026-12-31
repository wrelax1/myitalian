// MyItalian 1.2 — original, local tense exercises. No user data embedded.
const norm = (s) =>
  String(s ?? "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[.,!?;:…]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const fold = (s) => norm(s).normalize("NFD").replace(/\p{M}/gu, "");
const cap = (s) => s.slice(0, 1).toUpperCase() + s.slice(1);
const list = (s) => (s ? s.split("|") : []);

// Italian infinitive, French past participle, French imperfect stem,
// French future stem, Italian future stem, Italian participle, auxiliary,
// object class (transitive / intransitive).
const verbs = [
  [
    "mangiare",
    "mangé",
    "mange",
    "manger",
    "manger",
    "mangiato",
    "avere",
    "transitive",
  ],
  [
    "comprare",
    "acheté",
    "achet",
    "achèter",
    "comprer",
    "comprato",
    "avere",
    "transitive",
  ],
  [
    "parlare",
    "parlé",
    "parl",
    "parler",
    "parler",
    "parlato",
    "avere",
    "intransitive",
  ],
  [
    "visitare",
    "visité",
    "visit",
    "visiter",
    "visiter",
    "visitato",
    "avere",
    "transitive",
  ],
  [
    "cucinare",
    "cuisiné",
    "cuisin",
    "cuisiner",
    "cuciner",
    "cucinato",
    "avere",
    "transitive",
  ],
  [
    "lavorare",
    "travaillé",
    "travaill",
    "travailler",
    "lavorer",
    "lavorato",
    "avere",
    "intransitive",
  ],
  [
    "studiare",
    "étudié",
    "étudi",
    "étudier",
    "studier",
    "studiato",
    "avere",
    "transitive",
  ],
  [
    "camminare",
    "marché",
    "march",
    "marcher",
    "camminer",
    "camminato",
    "avere",
    "intransitive",
  ],
  [
    "ascoltare",
    "écouté",
    "écout",
    "écouter",
    "ascolter",
    "ascoltato",
    "avere",
    "transitive",
  ],
  ["pagare", "payé", "pay", "paier", "pagher", "pagato", "avere", "transitive"],
  [
    "chiamare",
    "appelé",
    "appel",
    "appeller",
    "chiamer",
    "chiamato",
    "avere",
    "transitive",
  ],
  [
    "usare",
    "utilisé",
    "utilis",
    "utiliser",
    "user",
    "usato",
    "avere",
    "transitive",
  ],
  [
    "ricevere",
    "reçu",
    "recev",
    "recevr",
    "ricever",
    "ricevuto",
    "avere",
    "transitive",
  ],
  [
    "vendere",
    "vendu",
    "vend",
    "vendr",
    "vender",
    "venduto",
    "avere",
    "transitive",
  ],
  [
    "dormire",
    "dormi",
    "dorm",
    "dormir",
    "dormir",
    "dormito",
    "avere",
    "intransitive",
  ],
  [
    "finire",
    "terminé",
    "termin",
    "terminer",
    "finir",
    "finito",
    "avere",
    "transitive",
  ],
  [
    "capire",
    "compris",
    "compren",
    "comprendr",
    "capir",
    "capito",
    "avere",
    "transitive",
  ],
  [
    "partire",
    "parti",
    "part",
    "partir",
    "partir",
    "partito",
    "essere",
    "intransitive",
  ],
  [
    "arrivare",
    "arrivé",
    "arriv",
    "arriver",
    "arriver",
    "arrivato",
    "essere",
    "intransitive",
    "Arrivare in",
  ],
  [
    "andare",
    "allé",
    "all",
    "ir",
    "andr",
    "andato",
    "essere",
    "intransitive",
    "Le verbe andare au presente",
  ],
  [
    "entrare",
    "entré",
    "entr",
    "entrer",
    "entrer",
    "entrato",
    "essere",
    "intransitive",
  ],
  [
    "tornare",
    "rentré",
    "rentr",
    "rentrer",
    "torner",
    "tornato",
    "essere",
    "intransitive",
  ],
  [
    "viaggiare",
    "voyagé",
    "voyage",
    "voyager",
    "viagger",
    "viaggiato",
    "avere",
    "intransitive",
  ],
  ["lavare", "lavé", "lav", "laver", "laver", "lavato", "avere", "transitive"],
  [
    "preparare",
    "préparé",
    "prépar",
    "préparer",
    "preparer",
    "preparato",
    "avere",
    "transitive",
  ],
  [
    "cercare",
    "cherché",
    "cherch",
    "chercher",
    "cercher",
    "cercato",
    "avere",
    "transitive",
  ],
  [
    "aiutare",
    "aidé",
    "aid",
    "aider",
    "aiuter",
    "aiutato",
    "avere",
    "transitive",
  ],
  [
    "riparare",
    "réparé",
    "répar",
    "réparer",
    "riparer",
    "riparato",
    "avere",
    "transitive",
  ],
  [
    "attraversare",
    "traversé",
    "travers",
    "traverser",
    "attraverser",
    "attraversato",
    "avere",
    "transitive",
  ],
  [
    "aspettare",
    "attendu",
    "attend",
    "attendr",
    "aspetter",
    "aspettato",
    "avere",
    "transitive",
  ],
  [
    "abitare",
    "habité",
    "habit",
    "habiter",
    "abiter",
    "abitato",
    "avere",
    "intransitive",
  ],
  [
    "giocare",
    "joué",
    "jou",
    "jouer",
    "giocher",
    "giocato",
    "avere",
    "intransitive",
  ],
  [
    "nuotare",
    "nagé",
    "nage",
    "nager",
    "nuoter",
    "nuotato",
    "avere",
    "intransitive",
  ],
  [
    "ballare",
    "dansé",
    "dans",
    "danser",
    "baller",
    "ballato",
    "avere",
    "intransitive",
  ],
  [
    "imparare",
    "appris",
    "appren",
    "apprendr",
    "imparer",
    "imparato",
    "avere",
    "transitive",
  ],
  [
    "copiare",
    "copié",
    "copi",
    "copier",
    "copier",
    "copiato",
    "avere",
    "transitive",
  ],
  [
    "pulire",
    "nettoyé",
    "nettoy",
    "nettoier",
    "pulir",
    "pulito",
    "avere",
    "transitive",
  ],
  [
    "organizzare",
    "organisé",
    "organis",
    "organiser",
    "organizzer",
    "organizzato",
    "avere",
    "transitive",
  ],
  [
    "inviare",
    "envoyé",
    "envoy",
    "enverr",
    "invier",
    "inviato",
    "avere",
    "transitive",
  ],
  [
    "piantare",
    "planté",
    "plant",
    "planter",
    "pianter",
    "piantato",
    "avere",
    "transitive",
  ],
  [
    "disegnare",
    "dessiné",
    "dessin",
    "dessiner",
    "disegner",
    "disegnato",
    "avere",
    "transitive",
  ],
  [
    "cambiare",
    "changé",
    "change",
    "changer",
    "cambier",
    "cambiato",
    "avere",
    "transitive",
  ],
  [
    "esplorare",
    "exploré",
    "explor",
    "explorer",
    "esplorer",
    "esplorato",
    "avere",
    "transitive",
  ],
  [
    "accettare",
    "accepté",
    "accept",
    "accepter",
    "accetter",
    "accettato",
    "avere",
    "transitive",
  ],
];
const byVerb = new Map(verbs.map((v) => [v[0], v]));

// Theme, verb, French complement, Italian complement, required learned lemmas,
// optional extra grammar title. Each complete action is written explicitly.
const rows = [
  ["Alimentation", "mangiare", "une pomme", "una mela", "la mela"],
  ["Alimentation", "mangiare", "la pizza", "la pizza", "la pizza"],
  ["Alimentation", "mangiare", "une poire", "una pera", "la pera"],
  ["Alimentation", "mangiare", "une pizza", "una pizza", "la pizza"],
  ["Alimentation", "mangiare", "une salade", "un'insalata", "l'insalata"],
  [
    "Alimentation",
    "mangiare",
    "du riz",
    "del riso",
    "il riso",
    "Article partitif : del",
  ],
  ["Alimentation", "cucinare", "le poisson", "il pesce", "il pesce"],
  ["Alimentation", "preparare", "le café", "il caffè", "il caffè"],
  ["Achats", "comprare", "un manteau", "un cappotto", "il cappotto"],
  ["Achats", "comprare", "une veste", "una giacca", "la giacca"],
  ["Achats", "comprare", "une robe", "un vestito", "il vestito"],
  ["Achats", "comprare", "un cadeau", "un regalo", "il regalo"],
  ["Achats", "comprare", "un livre", "un libro", "il libro"],
  ["Achats", "comprare", "un journal", "un giornale", "il giornale"],
  ["Achats", "pagare", "l’addition", "il conto", "il conto"],
  ["Achats", "vendere", "la voiture", "la macchina", "la macchina"],
  ["Achats", "vendere", "la moto", "la moto", "la moto"],
  ["Maison", "lavare", "la tasse", "la tazza", "la tazza"],
  ["Maison", "lavare", "l’assiette", "il piatto", "il piatto"],
  ["Maison", "pulire", "la cuisine", "la cucina", "la cucina"],
  ["Maison", "pulire", "la chambre", "la camera", "la camera"],
  ["Maison", "pulire", "la fenêtre", "la finestra", "la finestra"],
  ["Maison", "riparare", "la porte", "la porta", "la porta"],
  ["Maison", "cercare", "la clé", "la chiave", "la chiave"],
  ["Maison", "abitare", "à la campagne", "in campagna", "la campagna"],
  [
    "Études et langues",
    "studiare",
    "les mathématiques",
    "la matematica",
    "la matematica",
  ],
  ["Études et langues", "studiare", "l’italien", "l'italiano", "l'italiano"],
  ["Études et langues", "imparare", "l’italien", "l'italiano", "l'italiano"],
  ["Études et langues", "preparare", "l’examen", "l'esame", "l'esame"],
  [
    "Études et langues",
    "capire",
    "la définition",
    "la definizione",
    "la definizione",
  ],
  ["Études et langues", "copiare", "le texte", "il testo", "il testo"],
  [
    "Études et langues",
    "studiare",
    "le vocabulaire",
    "il vocabolario",
    "il vocabolario",
  ],
  ["Études et langues", "finire", "l’exercice", "l'esercizio", "l'esercizio"],
  ["Communication", "ricevere", "une lettre", "una lettera", "la lettera"],
  ["Communication", "ricevere", "un message", "un messaggio", "il messaggio"],
  ["Communication", "ricevere", "un colis", "un pacco", "il pacco"],
  ["Communication", "inviare", "un message", "un messaggio", "il messaggio"],
  ["Communication", "inviare", "une lettre", "una lettera", "la lettera"],
  [
    "Communication",
    "parlare",
    "avec le client",
    "con il cliente",
    "il cliente",
  ],
  ["Communication", "parlare", "avec un ami", "con un amico", "l'amico"],
  ["Santé", "chiamare", "le médecin", "il dottore", "il dottore"],
  ["Santé", "aiutare", "le patient", "il paziente", "il paziente"],
  ["Santé", "chiamare", "l’infirmier", "l'infermiere", "l'infermiere"],
  ["Santé", "comprare", "un médicament", "un farmaco", "il farmaco"],
  ["Santé", "andare", "à la pharmacie", "in farmacia", "la farmacia"],
  ["Technologie", "usare", "l’ordinateur", "il computer", "il computer"],
  ["Technologie", "usare", "le téléphone", "il telefono", "il telefono"],
  ["Technologie", "pulire", "le clavier", "la tastiera", "la tastiera"],
  ["Technologie", "inviare", "la photo", "la foto", "la foto"],
  ["Technologie", "riparare", "l’ordinateur", "il computer", "il computer"],
  ["Technologie", "cambiare", "la batterie", "la batteria", "la batteria"],
  ["Ville et transports", "attraversare", "la rue", "la strada", "la strada"],
  ["Ville et transports", "attraversare", "le pont", "il ponte", "il ponte"],
  ["Ville et transports", "aspettare", "le taxi", "il taxi", "il taxi"],
  ["Ville et transports", "aspettare", "le train", "il treno", "il treno"],
  [
    "Ville et transports",
    "riparare",
    "le vélo",
    "la bicicletta",
    "la bicicletta",
  ],
  [
    "Ville et transports",
    "comprare",
    "un billet",
    "un biglietto",
    "il biglietto",
  ],
  ["Voyage", "preparare", "la valise", "la valigia", "la valigia"],
  ["Voyage", "cercare", "le passeport", "il passaporto", "il passaporto"],
  ["Voyage", "visitare", "le centre-ville", "il centro", "il centro"],
  ["Voyage", "visitare", "le musée", "il museo", "il museo"],
  ["Voyage", "viaggiare", "en train", "in treno", "il treno"],
  ["Voyage", "partire", "en train", "in treno", "il treno"],
  ["Voyage", "partire", "pour la montagne", "per la montagna", "la montagna"],
  ["Voyage", "arrivare", "en ville", "in città", "la città"],
  ["Voyage", "andare", "à la mer", "al mare", "il mare"],
  ["Voyage", "andare", "à la montagne", "in montagna", "la montagna"],
  ["Voyage", "tornare", "à la maison", "a casa", "la casa"],
  ["Ville et transports", "entrare", "dans le musée", "nel museo", "il museo"],
  ["Vie quotidienne", "dormire", "", "", ""],
  ["Vie quotidienne", "lavorare", "", "", ""],
  ["Vie quotidienne", "tornare", "à la maison", "a casa", "la casa"],
  ["Vie quotidienne", "preparare", "la valise", "la valigia", "la valigia"],
  ["Loisirs", "ascoltare", "la musique", "la musica", "la musica"],
  ["Loisirs", "ascoltare", "une chanson", "una canzone", "la canzone"],
  ["Loisirs", "visitare", "le musée", "il museo", "il museo"],
  ["Loisirs", "disegnare", "la maison", "la casa", "la casa"],
  ["Loisirs", "ballare", "", "", ""],
  ["Sport", "camminare", "dans le parc", "nel parco", "il parco"],
  ["Sport", "nuotare", "dans la piscine", "in piscina", "la piscina"],
  ["Sport", "giocare", "au tennis", "a tennis", "il tennis", "Giocare a"],
  ["Sport", "giocare", "au football", "a calcio", "il calcio", "Giocare a"],
  ["Nature et jardin", "piantare", "un arbre", "un albero", "l'albero"],
  [
    "Nature et jardin",
    "esplorare",
    "la montagne",
    "la montagna",
    "la montagna",
  ],
  ["Relations et famille", "chiamare", "un ami", "un amico", "l'amico"],
  [
    "Relations et famille",
    "chiamare",
    "le frère",
    "il fratello",
    "il fratello",
  ],
  ["Relations et famille", "aiutare", "la sœur", "la sorella", "la sorella"],
  [
    "Travail et professions",
    "chiamare",
    "le client",
    "il cliente",
    "il cliente",
  ],
  ["Travail et professions", "finire", "le travail", "il lavoro", "il lavoro"],
  [
    "Travail et professions",
    "organizzare",
    "le travail",
    "il lavoro",
    "il lavoro",
  ],
  ["Travail et professions", "accettare", "le prix", "il prezzo", "il prezzo"],
];

// The first two persons are gender-unspecified; explicitly accept both in
// être/essere constructions. 3rd-person subjects are gender-specific.
const subjects = [
  ["Je", "Io", 0, "o", true],
  ["Tu", "Tu", 1, "o", true],
  ["Il", "Lui", 2, "o", false],
  ["Elle", "Lei", 2, "a", false],
  ["Nous", "Noi", 3, "i", true],
  ["Vous", "Voi", 4, "i", true],
  ["Ils", "Loro", 5, "i", false],
  ["Elles", "Loro", 5, "e", false],
];
const fa = ["ai", "as", "a", "avons", "avez", "ont"],
  fe = ["suis", "es", "est", "sommes", "êtes", "sont"];
const ia = ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
  ie = ["sono", "sei", "è", "siamo", "siete", "sono"];
const fim = ["ais", "ais", "ait", "ions", "iez", "aient"],
  fut = ["ai", "as", "a", "ons", "ez", "ont"];
const iem = ["vo", "vi", "va", "vamo", "vate", "vano"],
  iut = ["ò", "ai", "à", "emo", "ete", "anno"];

export const TENSE_LABELS = Object.freeze({
  present: "Présent",
  "passato-prossimo": "Passé composé",
  imperfetto: "Imparfait",
  futuro: "Futur simple",
  mixed: "Temps mélangés",
});
export const exerciseTense = (e) => e?.tense || "present";
export const matchesTense = (e, selection = "present") =>
  selection === "mixed" || exerciseTense(e) === selection;
export function tenseChoices(exercises) {
  const available = new Set(exercises.map(exerciseTense));
  const choices = Object.entries(TENSE_LABELS)
    .filter(([k]) => k !== "mixed")
    .map(([value, label]) => ({
      value,
      label,
      disabled: !available.has(value) && value !== "present",
    }));
  if (available.size > 1)
    choices.push({
      value: "mixed",
      label: TENSE_LABELS.mixed,
      disabled: false,
    });
  return choices;
}
// Match only explicit conjugation lessons, never a reference to a tense in
// an unrelated grammar title. Restrict each regular conjugation class.
function regularClass(titles, tense, ending) {
  return titles.some((t) => {
    if (
      !/\b(?:verbes?|verbi)\b/.test(t) ||
      !/\b(?:reguliers?|regolari)\b/.test(t) ||
      /\birregul|\birregol/.test(t)
    )
      return false;
    if (tense === "imperfetto" && !/\b(?:imperfetto|imparfait)\b/.test(t))
      return false;
    if (
      tense === "futuro" &&
      !/\b(?:futuro semplice|futur simple|futuro)\b/.test(t)
    )
      return false;
    if (tense === "futuro" && /\b(?:anteriore|anterieur)\b/.test(t))
      return false;
    const classes = [...t.matchAll(/(?:-|\ben |\bin )\s*(are|ere|ire)\b/g)].map(
      (m) => m[1],
    );
    return !classes.length || classes.includes(ending);
  });
}

function frenchLine(subject, phrase, negative = false) {
  if (negative) {
    const first = phrase.split(" ")[0],
      rest = phrase.slice(first.length);
    // In the compound past, "pas" follows the auxiliary.
    return (
      subject +
      " " +
      (/^[aeiouéèêh]/i.test(first) ? "n'" : "ne ") +
      first +
      " pas" +
      rest
    );
  }
  return subject === "Je" && /^[aeiouéèêh]/i.test(phrase)
    ? "J'" + phrase
    : subject + " " + phrase;
}
function frenchImperfect(stem, i) {
  // "mangeais" but "mangions"; similarly voyage, nage, change.
  if (/[g]e$/.test(stem) && [3, 4].includes(i)) stem = stem.slice(0, -1);
  return stem + fim[i];
}

export function expandTenses(vocab, grammar) {
  if (!Array.isArray(vocab?.words) || !Array.isArray(grammar?.concepts))
    return [];
  const known = new Set(vocab.words.map((w) => norm(w.it)));
  const rawTitles = grammar.concepts.map((c) => fold(c.title));
  const titles = new Set(rawTitles);
  const studied = (t) => titles.has(fold(t));
  const pcTr = studied(
    "Verbes réguliers au passato prossimo : verbes transitifs",
  );
  const pcIn = studied(
    "Verbes réguliers au passato prossimo : verbes intransitifs",
  );
  const out = [],
    seen = new Set();
  function add(tense, theme, fr, it, variants, targets, difficulty) {
    const key = tense + ":" + norm(fr) + "|" + norm(it);
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      id: "offline-tense1:" + key,
      fr,
      it,
      variants: [...new Set([it, ...variants])],
      theme,
      targets,
      difficulty,
      grammar:
        tense === "passato-prossimo"
          ? "Passato prossimo"
          : tense === "imperfetto"
            ? "Imperfetto"
            : "Futuro semplice",
      tense,
      source: "local",
    });
  }
  for (const [theme, lemma, fc, ic, keys, required] of rows) {
    const v = byVerb.get(lemma);
    if (!v) continue;
    const [, pp, fs, ff, ifs, ip, aux, group, lemmaLesson] = v;
    const targets = [...(known.has(norm(lemma)) ? [lemma] : []), ...list(keys)];
    if (!known.has(norm(lemma)) && !(lemmaLesson && studied(lemmaLesson)))
      continue;
    if (
      !targets.length ||
      !list(keys).every((k) => known.has(norm(k))) ||
      (required && !studied(required))
    )
      continue;
    const ending = lemma.slice(-3);
    const enabled = [];
    if (
      (group === "transitive" ? pcTr : pcIn) &&
      studied("Le verbe " + aux + " au presente")
    )
      enabled.push("passato-prossimo");
    if (regularClass(rawTitles, "imperfetto", ending))
      enabled.push("imperfetto");
    // Andare is irregular in the future; a regular lesson does not unlock it.
    if (lemma !== "andare" && regularClass(rawTitles, "futuro", ending))
      enabled.push("futuro");
    for (const tense of enabled)
      for (const [frSub, itSub, i, gender, ambiguous] of subjects) {
        const compound = tense === "passato-prossimo",
          withEssere = compound && aux === "essere";
        const fForms = [],
          iForms = [];
        if (compound) {
          const fAux = (withEssere ? fe : fa)[i],
            iAux = (withEssere ? ie : ia)[i];
          const genders =
            withEssere && ambiguous
              ? [gender, gender === "o" ? "a" : "e"]
              : [gender];
          for (const g of genders) {
            const frEnd = withEssere
              ? { o: "", a: "e", i: "s", e: "es" }[g]
              : "";
            fForms.push(fAux + " " + pp + frEnd);
            iForms.push(iAux + " " + (withEssere ? ip.slice(0, -1) + g : ip));
          }
        } else if (tense === "imperfetto") {
          fForms.push(frenchImperfect(fs, i));
          iForms.push(lemma.slice(0, -2) + iem[i]);
        } else {
          fForms.push(ff + fut[i]);
          iForms.push(ifs + iut[i]);
        }
        const f0 =
          withEssere && ambiguous
            ? gender === "o"
              ? fForms[0] + "(e)"
              : fForms[0].slice(0, -1) + "(e)s"
            : fForms[0];
        const suffix = frSub === "Vous" ? " (vous pluriel)" : "";
        const append = (s, c) => s + (c ? " " + c : "");
        const fBase = append(frenchLine(frSub, f0), fc);
        const iBases = iForms.map((s) => append(s, ic));
        const forms = (bases) =>
          bases.flatMap((s) => [cap(s) + ".", itSub + " " + s + "."]);
        const tLabel = tense;
        // Plain compound-past, imperfect and future sentences.
        add(
          tLabel,
          theme,
          fBase + suffix + ".",
          cap(iBases[0]) + ".",
          forms(iBases),
          targets,
          "simple",
        );
        const adv = compound
          ? ["Ieri", "Hier", "ieri"]
          : tense === "imperfetto"
            ? ["Spesso", "Souvent", "spesso"]
            : ["Domani", "Demain", "domani"];
        if (studied(adv[0])) {
          const [_, fAdv, iAdv] = adv;
          const f =
            fAdv +
            ", " +
            fBase.slice(0, 1).toLowerCase() +
            fBase.slice(1) +
            suffix +
            ".";
          const reference = cap(iAdv + " " + iBases[0]) + ".";
          const variants = iBases.flatMap((s) => [
            cap(iAdv + " " + s) + ".",
            cap(s + " " + iAdv) + ".",
            itSub + " " + s + " " + iAdv + ".",
            cap(iAdv + " " + itSub.toLowerCase() + " " + s) + ".",
            itSub + " " + iAdv + " " + s + ".",
          ]);
          add(tLabel, theme, f, reference, variants, targets, "long");
        }
        if (compound) {
          const lowerFR = fBase.slice(0, 1).toLowerCase() + fBase.slice(1);

          const seed = Array.from(fBase).reduce(
            (h, ch) => (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0,
            0,
          );

          const timeOptions = [
            ["Stamattina", "Ce matin", "stamattina", true],
            ["L'altro ieri", "Avant-hier", "l'altro ieri", true],
            [
              "Emploi de fa : avec des périodes de temps",
              "Il y a deux jours",
              "due giorni fa",
              known.has(norm("il giorno")),
            ],
            [
              "Emploi de fa : avec des périodes de temps",
              "Il y a une semaine",
              "una settimana fa",
              known.has(norm("la settimana")),
            ],
          ];

          const [lesson, timeFR, timeIT, allowed] =
            timeOptions[seed % timeOptions.length];

          if (allowed && studied(lesson)) {
            const variants = iBases.flatMap((s) => [
              cap(timeIT + " " + s) + ".",
              cap(s + " " + timeIT) + ".",
              itSub + " " + s + " " + timeIT + ".",
              cap(timeIT + " " + itSub + " " + s) + ".",
              itSub + " " + timeIT + " " + s + ".",
            ]);

            add(
              tLabel,
              theme,
              timeFR + ", " + lowerFR + suffix + ".",
              variants[0],
              variants,
              targets,
              "long",
            );
          }

          const questionOptions = [
            ["Questions fermées", "", ""],
            ["Mot interrogatif : quando?", "Quand ", "quando "],
            ["Mot interrogatif : perché?", "Pourquoi ", "perché "],
          ];

          const [questionLesson, questionFR, questionIT] =
            questionOptions[seed % questionOptions.length];

          if (studied(questionLesson)) {
            const prefix = /^[aeiouéèêh]/i.test(lowerFR)
              ? "est-ce qu'"
              : "est-ce que ";

            const variants = iBases.flatMap((s) => [
              cap(questionIT + s) + "?",
              cap(questionIT + itSub + " " + s) + "?",
            ]);

            add(
              tLabel,
              theme,
              cap(questionFR + prefix + lowerFR) + suffix + " ?",
              variants[0],
              variants,
              targets,
              "long",
            );
          }
        }
        if (studied("Non") && !/^(?:un |une |du |de la |des )/i.test(fc)) {
          const f = append(frenchLine(frSub, f0, true), fc) + suffix + ".";
          const neg = iBases.map((s) => "non " + s);
          add(tLabel, theme, f, cap(neg[0]) + ".", forms(neg), targets, "long");
        }
      }
  }
  return out;
}

// DOM integration: keep selections valid when a newly imported lesson,
// difficulty or tense changes which themes are actually available.
export function syncTenseFilters(
  exercises,
  p,
  tense,
  theme,
  difficulty,
  review,
) {
  const choices = tenseChoices(exercises);
  if (!choices.some((c) => c.value === p.tense && !c.disabled))
    p.tense = "present";
  const available = exercises.filter((e) => matchesTense(e, p.tense));
  if (
    p.difficulty !== "mixed" &&
    !available.some((e) => e.difficulty === p.difficulty)
  )
    p.difficulty = "mixed";
  const themes = [
    ...new Set(
      available
        .filter(
          (e) => p.difficulty === "mixed" || e.difficulty === p.difficulty,
        )
        .map((e) => e.theme),
    ),
  ].sort((a, b) => a.localeCompare(b, "fr"));
  if (p.theme !== "all" && !themes.includes(p.theme)) p.theme = "all";
  tense.replaceChildren();
  for (const c of choices) {
    const o = new Option(c.label + (c.disabled ? " (à étudier)" : ""), c.value);
    o.disabled = c.disabled;
    tense.append(o);
  }
  tense.value = p.tense;
  theme.replaceChildren(new Option("Tous les thèmes", "all"));
  for (const t of themes) theme.append(new Option(t, t));
  theme.value = p.theme;
  difficulty.value = p.difficulty;
  review.checked = p.review;
}
