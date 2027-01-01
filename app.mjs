import {
  buildExercises,
  compactExercises,
  compareOffline,
  chooseExercise,
  foldReviewHistory,
  norm,
} from "./engine.mjs";
import {
  TENSE_LABELS,
  exerciseTense,
  matchesTense,
  syncTenseFilters,
} from "./offline-tenses.mjs";
const $ = (id) => document.getElementById(id),
  KEY = "myitalian.v1";
const fresh = () => ({
  schema: 1,
  vocab: null,
  grammar: null,
  history: [],
  preferences: {
    theme: "all",
    tense: "present",
    difficulty: "mixed",
    review: false,
    input: "write",
    ai: false,
    endpoint: "",
  },
});
let state = load(),
  exercises = [],
  current = null,
  lastResult = null,
  busy = false,
  rec = null,
  isListening = false,
  lexLimit = 50,
  toastTimer,
  installPrompt;
function load() {
  try {
    let s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!s || s.schema !== 1) return fresh();
    return {
      ...fresh(),
      ...s,
      preferences: { ...fresh().preferences, ...s.preferences },
      history: Array.isArray(s.history) ? s.history : [],
    };
  } catch {
    return fresh();
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    toast(
      "Impossible d'enregistrer localement : espace de stockage insuffisant.",
    );
    return false;
  }
}
function toast(s) {
  $("toast").textContent = s;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("toast").hidden = true), 4200);
}
function el(tag, text, cl) {
  const n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cl) n.className = cl;
  return n;
}
function clear(node) {
  node.replaceChildren();
}
function getToken() {
  try {
    return sessionStorage.getItem("myitalian.access") || "";
  } catch {
    return "";
  }
}
function setToken(token) {
  try {
    sessionStorage.setItem("myitalian.access", token);
  } catch {}
}
function dateKey(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function ratio(h) {
  return h.length
    ? Math.round(
        (100 * h.filter((x) => x.verdict === "correct").length) / h.length,
      )
    : null;
}
function setText(id, t) {
  $(id).textContent = t;
}
function settingsStatus() {
  const p = state.preferences,
    active = p.ai && p.endpoint && getToken();
  $("connectionStatus").classList.toggle("online", Boolean(active));
  setText("connectionStatus", active ? "IA activée" : "Mode local");
  $("aiEnabled").checked = p.ai;
  $("endpoint").value = p.endpoint;
  $("accessToken").value = getToken();
  setText(
    "profileLabel",
    state.vocab
      ? "Leçon " +
          (state.vocab.lesson || "—") +
          " · " +
          state.vocab.words.length.toLocaleString("fr-CH") +
          " paires"
      : "Mode découverte",
  );
  setText(
    "dataInfo",
    (state.vocab
      ? state.vocab.words.length.toLocaleString("fr-CH") + " paires importées"
      : "Aucun vocabulaire importé") +
      " · " +
      (state.grammar
  ? state.grammar.concepts.length + " notions"
  : "Aucune grammaire importée") +
(state.sharedRevision
  ? " · Révision " + state.sharedRevision
  : ""),
  );
}
function refreshPracticeFilters() {
  syncTenseFilters(
    exercises,
    state.preferences,
    $("tenseSelect"),
    $("themeSelect"),
    $("difficulty"),
    $("reviewMode"),
  );
}
function rebuild() {
  const now = Date.now();

  exercises = compactExercises(
    buildExercises(state.vocab, state.grammar),
    state.history,
    state.reviewArchive,
    now,
  );

  rebuild.poolDay = Math.floor(now / 86400000);
  refreshPracticeFilters();
  const cat = $("catFilter");
  clear(cat);
  cat.append(new Option("Toutes les catégories", ""));
  [...new Set(state.vocab?.words.flatMap((w) => w.categories) || [])]
    .sort((a, b) => a.localeCompare(b, "fr"))
    .forEach((c) => cat.append(new Option(c, c)));
  const importedWords = new Set(
    (state.vocab?.words || []).map((w) => norm(w.it)).filter(Boolean),
  );

  const targetedWords = new Set(
    exercises
      .flatMap((e) => e.targets || [])
      .map(norm)
      .filter((word) => importedWords.has(word)),
  );

  setText(
    "practiceInfo",
    state.vocab
      ? `${targetedWords.size} / ${importedWords.size} mots ciblés · ${exercises.length} phrases actives · Sans IA`
      : "Importe ton vocabulaire dans Réglages.",
  );
  settingsStatus();
  renderLexicon();
  renderStats();
}
function getLocalPool() {
  if (rebuild.poolDay !== Math.floor(Date.now() / 86400000)) {
    rebuild();
  }
  const p = state.preferences;
  return exercises.filter(
    (x) =>
      matchesTense(x, p.tense) &&
      (p.theme === "all" || x.theme === p.theme) &&
      (p.difficulty === "mixed" || x.difficulty === p.difficulty),
  );
}
function setBusy(yes) {
  busy = yes;
  for (const id of [
    "correctButton",
    "skipButton",
    "nextButton",
    "themeSelect",
    "tenseSelect",
    "difficulty",
    "reviewMode",
    "writeMode",
    "speakMode",
    "micButton",
    "selfCorrect",
  ])
    $(id).disabled = yes;
  $("clearButton").disabled = yes || !current || Boolean(lastResult);
  $("clearButton").hidden = Boolean(lastResult);
}
function renderExercise(item) {
  setText(
    "practiceDirection",
    "Français → Italien · " +
      (TENSE_LABELS[item ? exerciseTense(item) : state.preferences.tense] ||
        "Présent"),
  );
  current = item;
  lastResult = null;
  $("answer").value = "";
  $("feedback").hidden = true;
  $("correctButton").hidden = false;
  $("skipButton").hidden = false;
  $("answer").disabled = false;
  setText(
    "prompt",
    item?.fr ||
      "Aucune phrase disponible. Importe le vocabulaire ou change de thème.",
  );
  setText("exerciseTheme", item?.theme || "");
  $("correctButton").disabled = !item;
  $("skipButton").disabled = false;
  setText("voiceStatus", "");
  $("voiceStatus").hidden = true;

  renderExercise.firstPresentation = false;

  if (item?.id) {
    const shown = Array.isArray(state.shown) ? state.shown : [];

    const phraseKey = (fr) =>
      norm(fr) + (String(fr).trim().endsWith("?") ? "?" : "");

    if (!Array.isArray(state.seenPrompts)) {
      state.seenPrompts = [
        ...new Set(
          [...state.history, ...shown]
            .filter((h) => typeof h?.fr === "string")
            .map((h) => phraseKey(h.fr)),
        ),
      ];
    }

    const key = phraseKey(item.fr);
    const known = state.seenPrompts.includes(key);

    renderExercise.firstPresentation =
      !known &&
      !state.history.some((h) => h?.id === item.id) &&
      !shown.some((h) => h?.id === item.id) &&
      !state.reviewArchive?.cards?.[item.id];

    if (!known) state.seenPrompts.push(key);

    state.shown = [
      ...shown,
      {
        id: item.id,
        fr: item.fr,
        targets: item.targets || [],
      },
    ].slice(-128);

    save();
  }
}
function themeWords(theme) {
  const maps = {
    Alimentation: [
      "Alimentation",
      "Boissons",
      "Fruits",
      "Légumes",
      "Plats",
      "Restaurant",
      "Cuisine",
    ],
    Achats: [
      "Shopping",
      "Commerce",
      "Magasins",
      "Vêtements",
      "Accessoires",
      "Supermarché",
    ],
    Maison: ["Maison", "Meubles", "Ménagères", "Salle de bain"],
    Communication: ["Communication", "Langue", "Éducation", "Médias"],
    Voyage: ["Voyage", "Transport", "Tourisme", "Ville", "Navigation"],
    Loisirs: ["Loisirs", "Sport", "Culture", "Cinéma", "Musique"],
    "Vie quotidienne": [
      "Personnes",
      "Famille",
      "Routines",
      "Sommeil",
      "Vie",
      "Relations",
    ],
  };
  let tokens = maps[theme] || [];
  return (state.vocab?.words || []).filter(
    (w) =>
      theme === "all" ||
      w.categories.some((c) => tokens.some((t) => norm(c).includes(norm(t)))),
  );
}
function selectWords() {
  let list = themeWords(state.preferences.theme);
  if (list.length < 10) list = state.vocab?.words || [];
  let weighted = list.map((w) => {
    let bars = (w.assimilation_indicator || [])
      .map((x) => x.bar_width_percent)
      .filter(Number.isFinite);
    let score = bars.length ? Math.min(...bars) : 70;
    let mistakes = state.history.reduce(
      (a, h) =>
        a +
        (h.verdict !== "correct" &&
        h.verdict !== "discovery" &&
        (h.targets || []).map(norm).includes(norm(w.it))
          ? 1
          : 0),
      0,
    );
    return {
      w,
      weight:
        Math.random() *
        (state.preferences.review ? 100 - score + 10 * mistakes : 70),
    };
  });
  return weighted
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 72)
    .map(({ w }) => ({ it: w.it, fr: w.fr }));
}
function grammarForAI() {
  return (state.grammar?.concepts || [])
    .filter(
      (c) =>
        !c.categories.some((k) =>
          /passato|futuro|condizionale|imperfetto/i.test(k),
        ),
    )
    .map((c) => c.title)
    .slice(0, 500);
}
function validEndpoint(input) {
  try {
    const u = new URL(input);
    return (
      u.protocol === "https:" ||
      (u.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(u.hostname))
    );
  } catch {
    return false;
  }
}
async function callAI(body, config = state.preferences, token = getToken()) {
  if (!config.endpoint || !validEndpoint(config.endpoint) || !token)
    throw Error("Serveur ou code d’accès manquant.");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const r = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    let data;
    try {
      data = await r.json();
    } catch {
      throw Error("Le serveur n’a pas renvoyé de JSON.");
    }
    if (!r.ok || data.error)
      throw Error(data.error || "Erreur serveur " + r.status);
    return data;
  } finally {
    clearTimeout(timer);
  }
}
function aiReady() {
  return Boolean(
    state.preferences.ai && state.preferences.endpoint && getToken(),
  );
}
async function nextExercise() {
  if (busy) return;
  stopVoice();
  setBusy(true);
  $("feedback").hidden = true;
  lastResult = null;
  setText("prompt", "Préparation de la phrase…");
  try {
    if (
      aiReady() &&
      state.vocab &&
      state.grammar &&
      state.preferences.tense === "present"
    ) {
      try {
        const words = selectWords();
        if (words.length < 4) throw Error("Vocabulaire insuffisant");
        const data = await callAI({
          action: "generate",
          words,
          grammar: grammarForAI(),
          theme: state.preferences.theme,
          difficulty: state.preferences.difficulty,
          recent: state.history.slice(-8).map((h) => h.fr),
        });
        const known = new Set(state.vocab.words.map((w) => norm(w.it)));
        if (
          typeof data.fr !== "string" ||
          typeof data.it !== "string" ||
          !Array.isArray(data.targets) ||
          !data.targets.length ||
          !data.targets.every((t) => known.has(norm(t)))
        )
          throw Error("Phrase IA non conforme au lexique.");
        current = {
          id: "ai:" + norm(data.fr),
          fr: data.fr,
          it: data.it,
          variants: [],
          targets: data.targets,
          theme: data.theme || "Varié",
          difficulty: data.difficulty === "long" ? "long" : "simple",
          grammar: "Présent",
          source: "ai",
        };
        renderExercise(current);
        return;
      } catch (e) {
        toast("IA indisponible : une phrase locale est proposée. " + e.message);
      }
    }
    let pool = getLocalPool();
    renderExercise(
      chooseExercise(
        pool,
        state.history,
        state.preferences.review ? "review" : "mixed",
        Math.random,
        state.reviewArchive,
        current?.id,
        Date.now(),
        Array.isArray(state.shown) ? state.shown : [],
      ),
    );
  } finally {
    setBusy(false);
    $("correctButton").disabled = !current;
  }
}
async function submitAnswer() {
  if (busy || !current || lastResult) return;
  stopVoice();
  const answer = $("answer").value.trim();
  setBusy(true);
  let result;
  try {
    if (!answer) {
      const discovery = renderExercise.firstPresentation;

      result = {
        verdict: discovery ? "discovery" : "incorrect",
        corrected: current.it,
        explanation: discovery
          ? "Première découverte de cette phrase. Aucune pénalité. Tu pourras la retravailler plus tard."
          : "Tu n'as pas proposé de traduction. Cette non-réponse est comptée comme une erreur.",
        errors: [],
        method: "local",
      };
    } else if (aiReady()) {
      try {
        result = await callAI({
          action: "correct",
          fr: current.fr,
          reference: current.it,
          answer,
          targets: current.targets,
        });
        if (
          !["correct", "minor", "incorrect"].includes(result.verdict) ||
          typeof result.corrected !== "string" ||
          typeof result.explanation !== "string" ||
          !Array.isArray(result.errors)
        )
          throw Error("Réponse IA incomplète");
        result.method = "ai";
      } catch (e) {
        toast("IA indisponible : comparaison locale. " + e.message);
        result = { ...compareOffline(answer, current), method: "local" };
      }
    } else result = { ...compareOffline(answer, current), method: "local" };
    const record = {
      id: current.id,
      fr: current.fr,
      it: result.corrected,
      answer,
      targets: current.targets,
      verdict: result.verdict,
      method: result.method,
      time: new Date().toISOString(),
      date: dateKey(),
      mode: state.preferences.input,
    };
    state.history.push(record);
    if (state.history.length > 2500) {
      state.reviewArchive = foldReviewHistory(
        state.history.slice(0, -2500),
        state.reviewArchive,
      );
      state.history = state.history.slice(-2500);
    }
    save();
    lastResult = { ...result, record };
    renderFeedback(result);
    renderStats();
  } finally {
    setBusy(false);
    $("correctButton").hidden = true;
    $("skipButton").hidden = true;
    $("answer").disabled = true;
  }
}
function renderFeedback(result) {
  const good = result.verdict === "correct",
    local = result.method === "local";
  $("feedback").classList.toggle("good", good);
  $("feedback").hidden = false;
  setText(
    "verdict",
    good
      ? "✓ Correct !"
      : result.verdict === "discovery"
        ? "Découverte"
        : result.verdict === "minor"
          ? "Presque correct"
          : result.verdict === "incorrect"
            ? "À corriger"
            : "À comparer",
  );
  setText("solution", result.corrected);
  setText(
    "explanation",
    result.explanation + (local ? " (comparaison locale)" : ""),
  );
  const errors = $("errorList");
  clear(errors);
  for (const err of (result.errors || []).slice(0, 12)) {
    const box = el("div", null, "error-item");
    const line = el("div");
    line.append(
      el("del", String(err.original ?? "—")),
      document.createTextNode(" → "),
      el("strong", String(err.correction ?? "—")),
    );
    box.append(line, el("p", String(err.reason ?? "")));
    errors.append(box);
  }
  $("selfCorrect").hidden = !(local && !good && lastResult?.record?.answer);
  $("listenButton").hidden = !("speechSynthesis" in window);
  $("feedback").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function renderStats() {
  const hist = state.history.filter((h) => h.verdict !== "discovery"),
    today = hist.filter((h) => h.date === dateKey()),
    acc = ratio(hist),
    a = ratio(today);
  let streak = 0;
  for (let i = hist.length - 1; i >= 0 && hist[i].verdict === "correct"; i--)
    streak++;
  setText("todayAttempts", today.length);
  setText("todaySuccess", a === null ? "—" : a + " %");
  setText("streak", streak);
  setText("totalAttempts", hist.length);
  setText("totalAccuracy", acc === null ? "—" : acc + " %");
  setText("totalReview", hist.filter((h) => h.verdict !== "correct").length);
  $("accuracyFill").style.width = (acc || 0) + "%";
  const weak = new Map();
  for (const h of hist) {
    for (const t of h.targets || []) {
      let k = norm(t),
        r = weak.get(k) || { it: t, score: 0 };
      r.score += h.verdict === "correct" ? -1 : 2;
      weak.set(k, r);
    }
  }
  const words = [...weak.values()]
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
  clear($("weakList"));
  if (!words.length)
    $("weakList").append(
      el("p", "Aucun mot à revoir pour le moment.", "empty"),
    );
  for (const w of words) {
    let row = el("div", null, "listrow");
    row.append(el("strong", w.it), el("span", "À réviser", "tag"));
    $("weakList").append(row);
  }
  clear($("historyList"));

  if (!state.history.length)
    $("historyList").append(
      el("p", "Tes résultats apparaîtront ici.", "empty"),
    );

  for (const h of state.history.slice(-15).reverse()) {
    const row = el("div", null, "listrow");
    const left = el("div");

    left.append(
      el("strong", h.fr),
      el(
        "p",
        h.answer ||
          (h.verdict === "discovery" ? "Solution consultée" : "Aucune réponse"),
      ),
      el("small", "Référence : " + h.it),
    );

    row.append(
      left,
      el(
        "span",
        h.verdict === "correct"
          ? "Correct"
          : h.verdict === "discovery"
            ? "Découverte"
            : "À revoir",
        h.verdict === "correct" ? "tag good" : "tag",
      ),
    );

    $("historyList").append(row);
  }
}
function renderLexicon() {
  let words = state.vocab?.words || [],
    q = norm($("lexSearch").value),
    category = $("catFilter").value,
    level = $("levelFilter").value;
  setText(
    "lexSummary",
    state.vocab
      ? words.length.toLocaleString("fr-CH") + " paires étudiées"
      : "Importe ton vocabulaire dans Réglages",
  );
  words = words.filter((w) => {
    let vals = (w.assimilation_indicator || [])
        .map((x) => x.bar_width_percent)
        .filter(Number.isFinite),
      r = vals.length ? Math.min(...vals) : null;
    return (
      (!q || norm(w.it + " " + w.fr).includes(q)) &&
      (!category || w.categories.includes(category)) &&
      (!level ||
        (r != null &&
          (level === "low"
            ? r <= 48
            : level === "mid"
              ? r > 48 && r <= 77
              : r > 77)))
    );
  });
  setText(
    "lexCount",
    words.length +
      " résultat" +
      (words.length !== 1 ? "s" : "") +
      (words.length > lexLimit ? " · " + lexLimit + " affichés" : ""),
  );
  clear($("lexList"));
  if (!words.length) $("lexList").append(el("p", "Aucun mot trouvé.", "empty"));
  for (const w of words.slice(0, lexLimit)) {
    const row = el("div", null, "listrow");
    const left = el("div");
    left.append(
      el("strong", w.it),
      el("p", w.fr),
      el("small", w.categories.join(" · ")),
    );
    row.append(left);
    let vals = (w.assimilation_indicator || [])
      .map((x) => x.bar_width_percent)
      .filter(Number.isFinite);
    if (vals.length) {
      const bar = el("div", null, "assimilation"),
        fill = el("i");
      fill.style.width = Math.min(...vals) + "%";
      bar.append(fill);
      bar.title = "Indicateur graphique observé : " + Math.min(...vals) + " %";
      row.append(bar);
    }
    $("lexList").append(row);
  }
  $("lexMore").hidden = words.length <= lexLimit;
}
function nav(screen) {
  for (const node of document.querySelectorAll(".screen"))
    node.hidden = node.id !== screen;
  for (const b of document.querySelectorAll(".nav-item")) {
    const active = b.dataset.screen === screen;
    b.classList.toggle("active", active);
    b.setAttribute("aria-current", active ? "page" : "false");
  }
  if (screen === "stats") renderStats();
  if (screen === "lexicon") renderLexicon();
  if (screen === "settings") settingsStatus();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function setInputMode(mode) {
  state.preferences.input = mode;
  save();
  $("writeMode").setAttribute("aria-pressed", String(mode === "write"));
  $("speakMode").setAttribute("aria-pressed", String(mode === "speak"));
  $("micButton").hidden = mode !== "speak";
  $("voiceStatus").hidden = mode !== "speak";
  if (mode === "speak") {
    setText(
      "voiceStatus",
      window.SpeechRecognition || window.webkitSpeechRecognition
        ? "Dicte ta phrase en italien, puis vérifie le texte avant correction."
        : "Reconnaissance du navigateur indisponible. Tu peux utiliser la dictée italienne de ton clavier.",
    );
  } else stopVoice();
}
function clearVoiceChoices() {
  const menu = $("voiceAlternatives");
  menu.replaceChildren();
  menu.hidden = true;
}

function voiceTranscripts(results, prefix) {
  let choices = [{ text: prefix, rank: 0 }];

  for (const result of Array.from(results)) {
    const next = [];

    for (const choice of choices) {
      for (let j = 0; j < Math.min(result.length, 5); j++) {
        const word = result[j]?.transcript?.trim();
        if (word)
          next.push({
            text: [choice.text, word].filter(Boolean).join(" "),
            rank: choice.rank + j,
          });
      }
    }

    if (next.length) {
      const seen = new Set();
      choices = next
        .sort((a, b) => a.rank - b.rank)
        .filter((c) => {
          const key = norm(c.text);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, 5);
    }
  }

  return choices.map((c) => c.text).filter(Boolean);
}

$("voiceAlternatives").addEventListener("change", () => {
  const menu = $("voiceAlternatives");
  if (menu.value) $("answer").value = menu.value;
  menu.value = "";
  setText("voiceStatus", "Vérifie la transcription puis appuie sur Corriger.");
});

$("answer").addEventListener("input", clearVoiceChoices);

function stopVoice() {
  const active = rec;
  rec = null;
  try {
    active?.abort();
  } catch {}
  isListening = false;
  $("micButton").classList.remove("recording");
  setText("micButton", "● Démarrer le micro");
  $("voiceStatus").hidden = true;
  clearVoiceChoices();
}

function voice() {
  if (busy || lastResult || !current) return;

  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!Recognition) {
    toast(
      "Utilise la dictée italienne du clavier : reconnaissance non prise en charge.",
    );
    return;
  }

  if (rec) {
    try {
      rec.stop();
    } catch {
      stopVoice();
    }
    return;
  }

  clearVoiceChoices();
  const prefix = $("answer").value.trim();
  let choices = [];

  try {
    const recognition = new Recognition();
    rec = recognition;
    recognition.lang = "it-IT";
    recognition.maxAlternatives = 5;
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      if (rec !== recognition) return;
      isListening = true;
      $("micButton").classList.add("recording");
      setText("micButton", "■ Arrêter le micro");
      $("voiceStatus").hidden = false;
      setText("voiceStatus", "Écoute en italien…");
    };

    recognition.onresult = (e) => {
      if (rec !== recognition) return;
      choices = voiceTranscripts(e.results, prefix);
      if (choices.length) $("answer").value = choices[0];
    };

    recognition.onerror = (e) => {
      if (rec !== recognition) return;
      stopVoice();
      $("voiceStatus").hidden = false;
      setText(
        "voiceStatus",
        "Reconnaissance vocale : " +
          e.error +
          ". Tu peux corriger ou écrire le texte.",
      );
    };

    recognition.onend = () => {
      if (rec !== recognition) return;
      rec = null;
      isListening = false;
      $("micButton").classList.remove("recording");
      setText("micButton", "● Démarrer le micro");
      $("voiceStatus").hidden = false;

      if (choices.length > 1) {
        const menu = $("voiceAlternatives");
        menu.append(new Option("Choisir la transcription…", ""));
        for (const text of choices) menu.append(new Option(text, text));
        menu.value = "";
        menu.hidden = false;
        setText(
          "voiceStatus",
          "Plusieurs transcriptions possibles. Choisis ou modifie le texte.",
        );
      } else {
        setText(
          "voiceStatus",
          "Vérifie la transcription puis appuie sur Corriger.",
        );
      }
    };

    recognition.start();
  } catch {
    stopVoice();
    toast("Impossible de démarrer le micro.");
  }
}
function getItalianVoice() {
  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find((v) => v.lang.toLowerCase() === "it-it") ||
    voices.find((v) => /^it(?:[-_]|$)/i.test(v.lang))
  );
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

async function speakResult() {
  if (!lastResult || !("speechSynthesis" in window) || speakResult.loading)
    return;

  const result = lastResult;
  const synth = window.speechSynthesis;
  let voice = getItalianVoice();

  if (!voice) {
    const button = $("listenButton");
    const label = button.textContent;

    speakResult.loading = true;
    button.disabled = true;
    button.textContent = "Chargement…";

    try {
      for (let i = 0; i < 30 && !voice; i++) {
        await new Promise((resolve) => setTimeout(resolve, 100));

        if (lastResult !== result || $("practice").hidden) return;

        voice = getItalianVoice();
      }
    } finally {
      speakResult.loading = false;
      button.disabled = false;
      button.textContent = label;
    }
  }

  if (lastResult !== result || $("practice").hidden) return;

  if (!voice) {
    toast("Aucune voix italienne disponible.");
    return;
  }

  synth.cancel();

  const u = new SpeechSynthesisUtterance(result.corrected);

  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.88;

  synth.speak(u);
}
function validateVocab(d) {
  if (
    !d ||
    !Array.isArray(d.words) ||
    !d.words.length ||
    d.words.length > 15000
  )
    throw Error("Fichier de vocabulaire invalide.");
  return {
    schema_version: 1,
    source: String(d.source || "Import"),
    snapshot_date: String(d.snapshot_date || ""),
    lesson: Number(d.lesson) || 0,
    words: d.words.map((w) => {
      if (
        typeof w.it !== "string" ||
        typeof w.fr !== "string" ||
        !w.it.trim() ||
        !w.fr.trim() ||
        w.it.length > 250 ||
        w.fr.length > 500
      )
        throw Error("Entrée de vocabulaire invalide");
      return {
        it: w.it.trim(),
        fr: w.fr.trim(),
        categories: Array.isArray(w.categories)
          ? w.categories.filter((x) => typeof x === "string").slice(0, 20)
          : [],
        assimilation_indicator: Array.isArray(w.assimilation_indicator)
          ? w.assimilation_indicator
              .filter(
                (x) =>
                  x &&
                  typeof x.category === "string" &&
                  Number.isFinite(x.bar_width_percent) &&
                  x.bar_width_percent >= 0 &&
                  x.bar_width_percent <= 100,
              )
              .slice(0, 30)
          : [],
      };
    }),
  };
}
function validateGrammar(d) {
  if (
    !d ||
    !Array.isArray(d.concepts) ||
    !d.concepts.length ||
    d.concepts.length > 5000
  )
    throw Error("Fichier de grammaire invalide.");
  return {
    schema_version: 1,
    source: String(d.source || "Import"),
    snapshot_date: String(d.snapshot_date || ""),
    lesson: Number(d.lesson) || 0,
    concepts: d.concepts.map((c) => {
      if (
        typeof c.title !== "string" ||
        !c.title.trim() ||
        c.title.length > 800
      )
        throw Error("Notion grammaticale invalide");
      return {
        title: c.title.trim(),
        categories: Array.isArray(c.categories)
          ? c.categories.filter((x) => typeof x === "string").slice(0, 30)
          : [],
      };
    }),
  };
}

async function syncSharedData() {
  const originalState = state;
  const oldVocab = state.vocab;
  const oldGrammar = state.grammar;
  const oldRevision = state.sharedRevision;
  const controller = new AbortController();

  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const read = async (name) => {
      const response = await fetch("./" + name, {
        cache: "no-store",
        signal: controller.signal,
      });

      if (!response.ok) throw Error("Données partagées indisponibles.");

      return response.json();
    };

    const [rawVocab, rawGrammar] = await Promise.all([
      read("vocabulaire.json"),
      read("grammaire.json"),
    ]);

    const revision = rawVocab.shared_revision;

    if (
      !Number.isSafeInteger(revision) ||
      revision < 1 ||
      rawGrammar.shared_revision !== revision
    )
      return false;

    if (
      revision < (oldRevision || 0) ||
      (revision === oldRevision && oldVocab && oldGrammar)
    )
      return false;

    const vocab = validateVocab(rawVocab);
    const grammar = validateGrammar(rawGrammar);

    if (vocab.lesson !== grammar.lesson) return false;

    const newerLocal = (local, remote) =>
      local &&
      (local.lesson > remote.lesson ||
        (local.lesson === remote.lesson &&
          local.snapshot_date &&
          remote.snapshot_date &&
          local.snapshot_date > remote.snapshot_date));

    if (
      newerLocal(oldVocab, vocab) ||
      newerLocal(oldGrammar, grammar)
    )
      return false;

    if (
      state !== originalState ||
      state.vocab !== oldVocab ||
      state.grammar !== oldGrammar ||
      state.sharedRevision !== oldRevision
    )
      return false;

    const pairKey = (w) => JSON.stringify([norm(w.it), norm(w.fr)]);

    const personalBars = new Map(
      (oldVocab?.words || []).map((w) => [
        pairKey(w),
        w.assimilation_indicator || [],
      ]),
    );

    for (const w of vocab.words) {
      w.assimilation_indicator = personalBars.get(pairKey(w)) || [];
    }

    state.vocab = vocab;
    state.grammar = grammar;
    state.sharedRevision = revision;

    if (!save()) {
      state.vocab = oldVocab;
      state.grammar = oldGrammar;
      state.sharedRevision = oldRevision;
      return false;
    }

    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function readJSON(file) {
  if (!file) return null;
  if (file.size > 8 * 1024 * 1024) throw Error("Fichier trop volumineux.");
  return JSON.parse(await file.text());
}
async function importData(type, file) {
  try {
    const raw = await readJSON(file);
    if (!raw) return;
    const data = type === "vocab" ? validateVocab(raw) : validateGrammar(raw);
    let old = state[type];
    state[type] = data;
    if (!save()) {
      state[type] = old;
      return;
    }
    rebuild();
    await nextExercise();
    toast(
      type === "vocab"
        ? "Vocabulaire importé : " + data.words.length + " paires."
        : "Grammaire importée : " + data.concepts.length + " notions.",
    );
  } catch (e) {
    toast(e.message || "Impossible de lire le fichier.");
  } finally {
    $(type === "vocab" ? "vocabFile" : "grammarFile").value = "";
  }
}
function exportBackup() {
  let snapshot = {
    ...state,
    preferences: { ...state.preferences, ai: false, endpoint: "" },
  };
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
    type: "application/json",
  });
  let a = el("a");
  let url = URL.createObjectURL(blob);
  a.href = url;
  a.download = "MyItalian-sauvegarde-" + dateKey() + ".json";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function restoreBackup(file) {
  try {
    const raw = await readJSON(file);
    if (!raw) return;
    if (raw.schema !== 1 || !Array.isArray(raw.history))
      throw Error("Sauvegarde MyItalian non valide.");
    const candidate = fresh();
    candidate.vocab = raw.vocab ? validateVocab(raw.vocab) : null;
    candidate.grammar = raw.grammar ? validateGrammar(raw.grammar) : null;
    candidate.history = raw.history
      .filter(
        (h) =>
          h &&
          typeof h.fr === "string" &&
          typeof h.answer === "string" &&
          typeof h.it === "string" &&
          typeof h.id === "string" &&
          ["correct", "review", "minor", "incorrect", "discovery"].includes(
            h.verdict,
          ),
      )
      .slice(-2500)
      .map((h) => ({
        ...h,
        targets: Array.isArray(h.targets)
          ? h.targets.filter((t) => typeof t === "string")
          : [],
      }));
    candidate.reviewArchive = foldReviewHistory([], raw.reviewArchive);

    candidate.sharedRevision =
      Number.isSafeInteger(raw.sharedRevision) &&
      raw.sharedRevision > 0
        ? raw.sharedRevision
        : 0;

    if (Array.isArray(raw.seenPrompts)) {
      candidate.seenPrompts = [
        ...new Set(
          raw.seenPrompts.filter((p) => typeof p === "string" && p.trim()),
        ),
      ];
    }

    candidate.shown = (Array.isArray(raw.shown) ? raw.shown : [])
      .filter((h) => typeof h?.id === "string" && typeof h?.fr === "string")
      .slice(-128)
      .map((h) => ({
        id: h.id,
        fr: h.fr,
        targets: Array.isArray(h.targets)
          ? h.targets.filter((t) => typeof t === "string")
          : [],
      }));

    if (
      !confirm(
        "Remplacer le vocabulaire, la grammaire et les résultats locaux par cette sauvegarde ?",
      )
    )
      return;
    let old = state;
    state = candidate;
    if (!save()) {
      state = old;
      return;
    }
    rebuild();
    await nextExercise();
    toast("Sauvegarde restaurée.");
  } catch (e) {
    toast(e.message);
  } finally {
    $("backupFile").value = "";
  }
}
function configFromForm() {
  return { ai: $("aiEnabled").checked, endpoint: $("endpoint").value.trim() };
}
function saveConfig() {
  const p = configFromForm(),
    token = $("accessToken").value.trim();
  if (p.ai && (!validEndpoint(p.endpoint) || !token)) {
    setText(
      "aiMessage",
      "Renseigne une adresse HTTPS et le code personnel du serveur.",
    );
    return;
  }
  state.preferences = { ...state.preferences, ...p };
  setToken(token);
  save();
  settingsStatus();
  setText(
    "aiMessage",
    p.ai
      ? "Configuration enregistrée. Teste le serveur avant de commencer."
      : "Mode local activé.",
  );
}
async function testConfig() {
  let p = configFromForm(),
    token = $("accessToken").value.trim();
  $("testAI").disabled = true;
  setText("aiMessage", "Vérification…");
  try {
    let r = await callAI({ action: "status" }, p, token);
    setText(
      "aiMessage",
      r.ok
        ? "Serveur accessible. Aucune requête IA facturée."
        : "Réponse inattendue.",
    );
  } catch (e) {
    setText("aiMessage", "Échec : " + e.message);
  } finally {
    $("testAI").disabled = false;
  }
}
document
  .querySelectorAll(".nav-item")
  .forEach((b) => b.addEventListener("click", () => nav(b.dataset.screen)));
for (const [id, key] of [
  ["tenseSelect", "tense"],
  ["themeSelect", "theme"],
  ["difficulty", "difficulty"],
  ["reviewMode", "review"],
])
  $(id).addEventListener("change", () => {
    state.preferences[key] =
      $(id).type === "checkbox" ? $(id).checked : $(id).value;
    refreshPracticeFilters();
    save();
    nextExercise();
  });
$("writeMode").addEventListener("click", () => setInputMode("write"));
$("speakMode").addEventListener("click", () => setInputMode("speak"));
$("micButton").addEventListener("click", voice);
$("correctButton").addEventListener("click", submitAnswer);
$("clearButton").addEventListener("click", () => {
  if (busy || lastResult || !current) return;
  stopVoice();
  $("answer").value = "";
  if (state.preferences.input === "write") $("answer").focus();
});
$("skipButton").addEventListener("click", nextExercise);
$("nextButton").addEventListener("click", nextExercise);
$("listenButton").addEventListener("click", speakResult);
$("answer").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    submitAnswer();
  }
});
document.addEventListener("keydown", async (e) => {
  if (
    e.key !== "Enter" ||
    e.shiftKey ||
    e.isComposing ||
    e.defaultPrevented ||
    e.repeat ||
    busy ||
    !lastResult ||
    $("practice").hidden
  )
    return;

  e.preventDefault();
  await nextExercise();
  $("answer").focus();
});

$("selfCorrect").addEventListener("click", () => {
  if (!lastResult || lastResult.method !== "local" || !lastResult.record.answer)
    return;
  lastResult.record.verdict = "correct";
  lastResult.record.selfAssessed = true;
  save();
  lastResult.verdict = "correct";
  lastResult.explanation =
    "Variante marquée correcte par toi (auto-évaluation).";
  lastResult.errors = [];
  renderFeedback(lastResult);
  renderStats();
});
for (const id of ["lexSearch", "catFilter", "levelFilter"])
  $(id).addEventListener(id === "lexSearch" ? "input" : "change", () => {
    lexLimit = 50;
    renderLexicon();
  });
$("lexMore").addEventListener("click", () => {
  lexLimit += 50;
  renderLexicon();
});
$("vocabFile").addEventListener("change", (e) =>
  importData("vocab", e.target.files[0]),
);
$("grammarFile").addEventListener("change", (e) =>
  importData("grammar", e.target.files[0]),
);
$("backupFile").addEventListener("change", (e) =>
  restoreBackup(e.target.files[0]),
);
$("exportBackup").addEventListener("click", exportBackup);
$("saveAI").addEventListener("click", saveConfig);
$("testAI").addEventListener("click", testConfig);
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  $("installButton").hidden = false;
});
$("installButton").addEventListener("click", async () => {
  if (installPrompt) {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    $("installButton").hidden = true;
  }
});
async function startApp() {
  setBusy(true);
  setText("prompt", "Chargement des données…");

  let updated = false;

  try {
    updated = await syncSharedData();
    rebuild();
    setInputMode(state.preferences.input);
  } finally {
    setBusy(false);
  }

  await nextExercise();

  if (updated) {
    toast("Vocabulaire et grammaire actualisés.");
  }
}

startApp();
if ("serviceWorker" in navigator && location.protocol !== "file:")
  navigator.serviceWorker.register("./sw.js").catch(() => {});
