# 🇮🇹 MyItalian v1.0

Application PWA personnelle pour pratiquer la traduction active du français vers l'italien au présent.
Le code est indépendant de Wlingua. Les fichiers exportés de ton cours sont importés localement dans l'application et ne sont pas publiés.

## 1. Installer sur GitHub Pages

1. Crée un dépôt GitHub, par exemple `myitalian`.
2. Décompresse cette archive. Dépose à la racine du dépôt le **contenu du dossier MyItalian** (et non le dossier parent lui-même).
3. Dans GitHub : **Settings → Pages → Build and deployment → Deploy from a branch**, branche `main`, dossier `/ (root)`.
4. Ouvre l'adresse publiée par GitHub Pages, par exemple `https://TON-COMPTE.github.io/myitalian/`.
5. Dans **Réglages**, importe les fichiers privés `vocabulaire.json` et `grammaire.json` obtenus séparément. Ne les publie pas dans un dépôt public.
6. Sur Android, ouvre le site dans un navigateur compatible, puis installe l'application depuis son menu si l'option est disponible.

Le mode local fonctionne sans aucune clé API. Un hébergement HTTPS ou localhost est nécessaire pour les fonctions PWA. Pour un test local : `python -m http.server 8000 --directory MyItalian`, puis ouvrir http://localhost:8000 (ou lancer le serveur depuis le dossier du projet).

## 2. Entraînement

- Entraînement au présent, une phrase à la fois.
- **Écrire** : saisie clavier, puis Corriger.
- **Parler** : lancer le microphone, vérifier le texte reconnu en italien, puis Corriger. Si le navigateur ne fournit pas la reconnaissance de la parole, utiliser la dictée italienne du clavier.
- Le mode local fournit une comparaison avec des réponses et des variantes prévues, pas une véritable évaluation linguistique de toutes les formulations. Une variante non reconnue peut être marquée correcte par auto-évaluation.
- Le moteur local produit des combinaisons de verbes, compléments, sujets, adverbes, interrogations, négations et possessifs. Avec les données du 29 décembre 2026, 4 058 combinaisons portent sur 101 mots cibles (et les mots grammaticaux autorisés). Il n'exploite donc pas encore toutes les 1 292 paires ; le mode IA peut étendre les sujets et les formulations.
- La reconnaissance vocale dépend du navigateur et peut nécessiter Internet. Elle ne constitue pas une évaluation de l'accent ou de la prononciation. La synthèse vocale lit la solution italienne si elle est disponible.
- Les indicateurs d'assimilation proviennent de la largeur observée des barres dans Wlingua, pas de pourcentages officiels. Les trois classes dans MyItalian sont des regroupements approximatifs propres à l'application.

## 3. Brancher le serveur IA (optionnel)

Une clé OpenAI ne doit **jamais** être intégrée au JavaScript GitHub Pages, ni saisie dans l'application. Le code ci-joint fournit un exemple de serveur **Cloudflare Worker**. Il nécessite ton propre compte Cloudflare, ton projet API OpenAI et une clé créée dans ce projet. Les appels API peuvent être facturés selon le modèle et l'utilisation.

Documentation OpenAI : https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses

1. Prépare le Worker à partir du répertoire `server/` avec Wrangler (ou crée un Worker dans le tableau de bord Cloudflare et colle le contenu de `worker.mjs` comme module).
2. Dans `wrangler.toml`, remplace `ALLOWED_ORIGIN` par l'origine exacte de ton site, par exemple `https://wrelax1.github.io` sans chemin. Pour autoriser aussi un test local, ajoute `,http://localhost:8000`. Ne mets pas une URL de site que tu n'utilises pas.
3. Sélectionne le modèle API dans `OPENAI_MODEL` (défaut : `gpt-4o-mini`). Vérifie sa disponibilité dans ton projet OpenAI.
4. Depuis `server/`, installe Wrangler si nécessaire depuis son registre officiel, puis configure les secrets :
   - `npx wrangler secret put OPENAI_API_KEY` : ta clé OpenAI.
   - `npx wrangler secret put APP_TOKEN` : un code personnel long et aléatoire (au moins 32 octets aléatoires), distinct de la clé OpenAI.
   - `npx wrangler deploy`
5. Dans MyItalian, **Réglages → Correction et génération**, saisis l'URL HTTPS du Worker et le code APP_TOKEN. Clique **Tester** puis **Activer l'IA en ligne** et **Enregistrer**. Le test vérifie l'accès sans interroger le modèle.
6. Le code personnel est conservé uniquement dans la session du navigateur ; saisis-le de nouveau après fermeture de la session.

Le Worker restreint les origines autorisées et vérifie un jeton d'accès avant d'appeler l'API. Ce code est prévu pour un usage individuel : configure un budget et une surveillance dans le projet API, et ajoute une limitation de débit/quotas avant tout usage multi-utilisateur. Ne partage pas le jeton d'accès. Lorsque l'IA est activée, les phrases, tes traductions, un échantillon de vocabulaire et les titres de notions sont envoyés au serveur et à l'API. Le serveur ne conserve pas lui-même un historique. L'API est appelée sans stockage de réponse, ce qui n'est pas une garantie de rétention nulle de l'infrastructure.

L'IA utilise un échantillon de mots appris et est invitée à se limiter à ce vocabulaire et au présent. La conformité des cibles est vérifiée, mais une IA peut produire ponctuellement d'autres mots ou se tromper sur une correction. Le mode local prend le relais si le serveur échoue.

## 4. Actualiser les données

Dans **Réglages**, importe une version actualisée du vocabulaire ou de la grammaire. L'historique est conservé. Sur un nouveau téléphone ou après effacement des données du navigateur, restaure une sauvegarde MyItalian depuis Réglages. Les données locales ne se synchronisent pas automatiquement entre PC et smartphone.

## 5. Tests

`node --test tests/*.test.mjs` depuis la racine du dépôt. Les tests couvrent le moteur, le parcours applicatif dans une simulation DOM et le serveur sans appel payant (réponses IA simulées). L’installation PWA, le micro et l’affichage réel doivent être vérifiés sur le téléphone.
