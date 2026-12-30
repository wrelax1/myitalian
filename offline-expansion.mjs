// MyItalian — original offline sentence families (present tense).
// These generic teaching examples contain no account or progress data.
// Requirements are compared with the vocabulary and grammar imported locally.

const normal = s => String(s ?? '').normalize('NFC').toLocaleLowerCase('it')
 .replace(/[’‘`´]/g, "'").replace(/[.,!?;:…]/g, ' ').replace(/\s+/g, ' ').trim();
const cap = s => s.slice(0,1).toLocaleUpperCase('fr') + s.slice(1);
const split = s => s.split('|').map(x => x.trim());

/* theme | French infinitive with complement | Italian infinitive | learned lemmas */
const actions = [
 ['Santé','appeler le médecin','chiamare il dottore','chiamare|il dottore'],
 ['Santé','aller à la clinique','andare in clinica','la clinica'],
 ['Santé','aider le patient','aiutare il paziente','aiutare|il paziente'],
 ['Santé','acheter un médicament','comprare un farmaco','comprare|il farmaco'],
 ['Santé','aller à la pharmacie','andare in farmacia','la farmacia'],
 ['Santé','traiter la blessure','trattare la ferita','trattare|la ferita'],
 ['Santé','appeler l’infirmier','chiamare l’infermiere','chiamare|l’infermiere'],
 ['Santé','aider le vétérinaire','aiutare il veterinario','aiutare|il veterinario'],
 ['Travail et professions','appeler le client','chiamare il cliente','chiamare|il cliente'],
 ['Travail et professions','organiser le travail','organizzare il lavoro','organizzare|il lavoro'],
 ['Travail et professions','changer la date','cambiare la data','cambiare|la data'],
 ['Travail et professions','préparer l’entretien d’embauche','preparare il colloquio','preparare|il colloquio'],
 ['Travail et professions','chercher un électricien','cercare un elettricista','cercare|l’elettricista'],
 ['Travail et professions','appeler le plombier','chiamare l’idraulico','chiamare|l’idraulico'],
 ['Travail et professions','aider le mécanicien','aiutare il meccanico','aiutare|il meccanico'],
 ['Travail et professions','montrer le dessin à l’architecte','mostrare il disegno all’architetto','mostrare|il disegno|l’architetto'],
 ['Travail et professions','lire les instructions','leggere le istruzioni','leggere|le istruzioni'],
 ['Études et langues','mémoriser le vocabulaire','memorizzare il vocabolario','memorizzare|il vocabolario'],
 ['Études et langues','apprendre l’italien','imparare l’italiano','imparare|l’italiano'],
 ['Études et langues','comprendre la définition','capire la definizione','capire|la definizione'],
 ['Études et langues','répéter l’exemple','ripetere l’esempio','ripetere|l’esempio'],
 ['Études et langues','préparer l’examen','preparare l’esame','preparare|l’esame'],
 ['Études et langues','copier le texte','copiare il testo','copiare|il testo'],
 ['Études et langues','lire le manuel scolaire','leggere il libro di testo','leggere|il libro di testo'],
 ['Études et langues','expliquer la grammaire','spiegare la grammatica','spiegare|la grammatica'],
 ['Études et langues','étudier les mathématiques','studiare la matematica','studiare|la matematica'],
 ['Études et langues','chercher la solution','cercare la soluzione','cercare|la soluzione'],
 ['Technologie','utiliser l’ordinateur','usare il computer','usare|il computer'],
 ['Technologie','nettoyer le clavier','pulire la tastiera','pulire|la tastiera'],
 ['Technologie','charger la batterie','caricare la batteria','caricare|la batteria'],
 ['Technologie','envoyer un e-mail','inviare un’email','inviare|l’email'],
 ['Technologie','télécharger la photo','scaricare la foto','scaricare|la foto'],
 ['Technologie','enregistrer le texte','salvare il testo','salvare|il testo'],
 ['Technologie','changer l’écran','cambiare lo schermo','cambiare|lo schermo'],
 ['Technologie','réparer l’ordinateur portable','riparare il portatile','riparare|il portatile'],
 ['Technologie','chercher les écouteurs','cercare gli auricolari','cercare|gli auricolari'],
 ['Technologie','utiliser la souris','usare il mouse','usare|il mouse'],
 ['Ville et transports','traverser la rue','attraversare la strada','attraversare|la strada'],
 ['Ville et transports','garer la voiture','parcheggiare la macchina','parcheggiare|la macchina'],
 ['Ville et transports','conduire la moto','guidare la moto','guidare|la moto'],
 ['Ville et transports','acheter un billet','comprare un biglietto','comprare|il biglietto'],
 ['Ville et transports','attendre le taxi','aspettare il taxi','aspettare|il taxi'],
 ['Ville et transports','chercher la gare','cercare la stazione','cercare|la stazione'],
 ['Ville et transports','traverser le pont','attraversare il ponte','attraversare|il ponte'],
 ['Ville et transports','regarder la carte du pays','guardare la mappa del paese','la mappa|il paese'],
 ['Ville et transports','réparer le vélo','riparare la bicicletta','riparare|la bicicletta'],
 ['Ville et transports','visiter le centre-ville','visitare il centro','visitare|il centro'],
 ['Voyage','préparer la valise','preparare la valigia','preparare|la valigia'],
 ['Voyage','chercher le passeport','cercare il passaporto','cercare|il passaporto'],
 ['Voyage','changer la réservation','cambiare la prenotazione','cambiare|la prenotazione'],
 ['Voyage','attendre le ferry','aspettare il traghetto','aspettare|il traghetto'],
 ['Voyage','explorer l’île','esplorare l’isola','esplorare|l’isola'],
 ['Voyage','chercher un hôtel','cercare un hotel','cercare|l’hotel'],
 ['Voyage','organiser le voyage','organizzare il viaggio','organizzare|il viaggio'],
 ['Voyage','visiter le château','visitare il castello','visitare|il castello'],
 ['Voyage','chercher l’office du tourisme','cercare l’ufficio turistico','cercare|l’ufficio turistico'],
 ['Voyage','attendre le vol','aspettare il volo','aspettare|il volo'],
 ['Nature et jardin','planter un arbre','piantare un albero','piantare|l’albero'],
 ['Nature et jardin','couper les fleurs','tagliare i fiori','tagliare|il fiore'],
 ['Nature et jardin','explorer la forêt','esplorare la foresta','esplorare|la foresta'],
 ['Nature et jardin','marcher dans la campagne','camminare in campagna','camminare|la campagna'],
 ['Nature et jardin','nager dans le lac','nuotare nel lago','nuotare|il lago'],
 ['Nature et jardin','traverser la rivière','attraversare il fiume','attraversare|il fiume'],
 ['Nature et jardin','dessiner le paysage','disegnare il paesaggio','disegnare|il paesaggio'],
 ['Nature et jardin','planter une rose','piantare una rosa','piantare|la rosa'],
 ['Animaux','chercher le chat','cercare il gatto','cercare|il gatto'],
 ['Animaux','soigner le chien','curare il cane','curare|il cane'],
 ['Animaux','dessiner une tortue','disegnare una tartaruga','disegnare|la tartaruga'],
 ['Animaux','regarder le dauphin dans la mer','guardare il delfino nel mare','il delfino|il mare'],
 ['Animaux','ouvrir la cage','aprire la gabbia','aprire|la gabbia'],
 ['Animaux','regarder l’oiseau dans le jardin','guardare l’uccello in giardino','l’uccello|il giardino'],
 ['Animaux','dessiner une grenouille','disegnare una rana','disegnare|la rana'],
 ['Sport','jouer au tennis','giocare a tennis','giocare|il tennis'],
 ['Sport','jouer au football','giocare a calcio','giocare|il calcio'],
 ['Sport','préparer le sac de sport','preparare il borsone','preparare|il borsone'],
 ['Sport','lancer le ballon','lanciare il pallone','lanciare|il pallone'],
 ['Sport','aider l’équipe','aiutare la squadra','aiutare|la squadra'],
 ['Sport','gagner le championnat','vincere il campionato','vincere|il campionato'],
 ['Sport','préparer la compétition','preparare la competizione','preparare|la competizione'],
 ['Arts et culture','visiter le musée','visitare il museo','visitare|il museo'],
 ['Arts et culture','dessiner un portrait','disegnare un ritratto','disegnare|il ritratto'],
 ['Arts et culture','écouter le chanteur','ascoltare il cantante','ascoltare|il cantante'],
 ['Arts et culture','regarder le tableau au musée','guardare il dipinto al museo','il dipinto|il museo'],
 ['Arts et culture','lire un roman','leggere un romanzo','leggere|il romanzo'],
 ['Arts et culture','lire un poème','leggere una poesia','leggere|la poesia'],
 ['Arts et culture','acheter un pinceau','comprare un pennello','comprare|il pennello'],
 ['Arts et culture','organiser un concert','organizzare un concerto','organizzare|il concerto'],
 ['Loisirs','jouer aux échecs','giocare a scacchi','giocare|gli scacchi'],
 ['Loisirs','jouer aux cartes','giocare a carte','giocare|le carte'],
 ['Loisirs','regarder une comédie au cinéma','guardare una commedia al cinema','la commedia|il cinema'],
 ['Loisirs','collectionner les pièces de monnaie','collezionare le monete','collezionare|la moneta'],
 ['Loisirs','écouter de la musique classique','ascoltare musica classica','ascoltare|la musica|classico'],
 ['Loisirs','acheter un jouet','comprare un giocattolo','comprare|il giocattolo'],
 ['Loisirs','danser au théâtre','ballare a teatro','ballare|il teatro'],
 ['Maison','réparer la lampe','riparare la lampada','riparare|la lampada'],
 ['Maison','nettoyer le sol','pulire il pavimento','pulire|il pavimento'],
 ['Maison','louer un appartement','affittare un appartamento','affittare|l’appartamento'],
 ['Maison','décorer la chambre','decorare la camera','decorare|la camera'],
 ['Maison','ouvrir le placard','aprire l’armadio','aprire|l’armadio'],
 ['Maison','remplir le vase','riempire il vaso','riempire|il vaso'],
 ['Maison','chercher la couverture','cercare la coperta','cercare|la coperta'],
 ['Maison','réparer le toit','riparare il tetto','riparare|il tetto'],
 ['Maison','nettoyer la baignoire','pulire la vasca','pulire|la vasca'],
 ['Maison','construire une étagère','costruire una mensola','costruire|la mensola'],
 ['Alimentation','couper l’oignon','tagliare la cipolla','tagliare|la cipolla'],
 ['Alimentation','râper le fromage','grattugiare il formaggio','grattugiare|il formaggio'],
 ['Alimentation','faire cuire le riz','cuocere il riso','cuocere|il riso'],
 ['Alimentation','ajouter le beurre','aggiungere il burro','aggiungere|il burro'],
 ['Alimentation','mélanger la farine et le lait','mischiare la farina e il latte','mischiare|la farina|il latte'],
 ['Alimentation','goûter la sauce','assaggiare la salsa','assaggiare|la salsa'],
 ['Alimentation','peler la pomme de terre','pelare la patata','pelare|la patata'],
 ['Alimentation','acheter du pain','comprare del pane','comprare|il pane'],
 ['Alimentation','préparer les spaghettis','preparare gli spaghetti','preparare|gli spaghetti'],
 ['Alimentation','commander le dessert','ordinare il dolce','ordinare|il dolce'],
 ['Achats','payer l’addition','pagare il conto','pagare|il conto'],
 ['Achats','essayer le manteau','provare il cappotto','provare|il cappotto'],
 ['Achats','acheter un parapluie','comprare un ombrello','comprare|l’ombrello'],
 ['Achats','chercher le portefeuille','cercare il portafogli','cercare|il portafogli'],
 ['Achats','vendre le vélo','vendere la bicicletta','vendere|la bicicletta'],
 ['Achats','changer la taille','cambiare la taglia','cambiare|la taglia'],
 ['Achats','acheter un chemisier','comprare una camicetta','comprare|la camicetta'],
 ['Achats','essayer les chaussures','provare le scarpe','provare|la scarpa'],
 ['Argent et démarches','chercher la banque','cercare la banca','cercare|la banca'],
 ['Argent et démarches','compter les pièces de monnaie','contare le monete','contare|la moneta'],
 ['Argent et démarches','utiliser la carte de crédit','usare la carta di credito','usare|la carta di credito'],
 ['Argent et démarches','envoyer le colis','inviare il pacco','inviare|il pacco'],
 ['Argent et démarches','acheter un timbre','comprare un francobollo','comprare|il francobollo'],
 ['Argent et démarches','écrire l’adresse','scrivere l’indirizzo','scrivere|l’indirizzo'],
 ['Relations et famille','inviter le voisin','invitare il vicino','invitare|il vicino'],
 ['Relations et famille','aider le grand-père','aiutare il nonno','aiutare|il nonno'],
 ['Relations et famille','accompagner la fille','accompagnare la figlia','accompagnare|la figlia'],
 ['Relations et famille','embrasser le bébé','baciare il bebè','baciare|il bebè'],
 ['Relations et famille','fêter l’anniversaire','festeggiare il compleanno','festeggiare|il compleanno'],
 ['Relations et famille','acheter un cadeau','comprare un regalo','comprare|il regalo'],
 ['Relations et famille','organiser la fête','organizzare la festa','organizzare|la festa'],
 ['Relations et famille','remercier le cousin','ringraziare il cugino','ringraziare|il cugino'],
 ['Communication','décrire le problème','descrivere il problema','descrivere|il problema'],
 ['Communication','envoyer une carte postale','inviare una cartolina','inviare|la cartolina'],
 ['Communication','interviewer le journaliste','intervistare il giornalista','intervistare|il giornalista'],
 ['Communication','écrire le titre','scrivere il titolo','scrivere|il titolo'],
 ['Communication','expliquer le détail','spiegare il dettaglio','spiegare|il dettaglio'],
 ['Communication','commenter l’article','commentare l’articolo','commentare|l’articolo'],
 ['Sciences et recherche','lire la théorie','leggere la teoria','leggere|la teoria'],
 ['Sciences et recherche','préparer l’expérience','preparare l’esperimento','preparare|l’esperimento'],
 ['Sciences et recherche','utiliser le microscope','usare il microscopio','usare|il microscopio'],
 ['Sciences et recherche','expliquer le résultat','spiegare il risultato','spiegare|il risultato'],
 ['Sciences et recherche','dessiner une planète','disegnare un pianeta','disegnare|il pianeta'],
 ['Sciences et recherche','regarder la lune et les étoiles','guardare la luna e le stelle','la luna|la stella'],
 ['Bricolage et matériaux','utiliser le marteau','usare il martello','usare|il martello'],
 ['Bricolage et matériaux','couper la corde','tagliare la corda','tagliare|la corda'],
 ['Bricolage et matériaux','nettoyer l’outil','pulire l’attrezzo','pulire|l’attrezzo'],
 ['Bricolage et matériaux','peindre le mur','dipingere la parete','dipingere|la parete'],
 ['Bricolage et matériaux','couper le tissu','tagliare il tessuto','tagliare|il tessuto'],
 ['Bricolage et matériaux','réparer la machine','riparare la macchina','riparare|la macchina'],
 ['Bricolage et matériaux','utiliser la pelle','usare la pala','usare|la pala'],
 ['Bricolage et matériaux','polir l’argent','lucidare l’argento','lucidare|l’argento'],
 ['Bricolage et matériaux','déplacer le tabouret','spostare lo sgabello','spostare|lo sgabello'],
 ['Droit et société','écouter le témoin','ascoltare il testimone','ascoltare|il testimone'],
 ['Droit et société','appeler l’avocat','chiamare l’avvocato','chiamare|l’avvocato'],
 ['Droit et société','expliquer la loi','spiegare la legge','spiegare|la legge'],
 ['Droit et société','aider la victime','aiutare la vittima','aiutare|la vittima'],
 ['Droit et société','lire la loi','leggere la legge','leggere|la legge'],
];

/* Explicit present forms; no guessed conjugations. */
const forms = [
 ['chiamare','appeler','appelle','appelles','chiamo','chiami'],
 ['aiutare','aider','aide','aides','aiuto','aiuti'],
 ['comprare','acheter','achète','achètes','compro','compri'],
 ['trattare','traiter','traite','traites','tratto','tratti'],
 ['lavare','laver','lave','laves','lavo','lavi'],
 ['organizzare','organiser','organise','organises','organizzo','organizzi'],
 ['cambiare','changer','change','changes','cambio','cambi'],
 ['preparare','préparer','prépare','prépares','preparo','prepari'],
 ['cercare','chercher','cherche','cherches','cerco','cerchi'],
 ['mostrare','montrer','montre','montres','mostro','mostri'],
 ['leggere','lire','lis','lis','leggo','leggi'],
 ['memorizzare','mémoriser','mémorise','mémorises','memorizzo','memorizzi'],
 ['imparare','apprendre','apprends','apprends','imparo','impari'],
 ['capire','comprendre','comprends','comprends','capisco','capisci'],
 ['ripetere','répéter','répète','répètes','ripeto','ripeti'],
 ['copiare','copier','copie','copies','copio','copi'],
 ['spiegare','expliquer','explique','expliques','spiego','spieghi'],
 ['studiare','étudier','étudie','étudies','studio','studi'],
 ['usare','utiliser','utilise','utilises','uso','usi'],
 ['pulire','nettoyer','nettoie','nettoies','pulisco','pulisci'],
 ['caricare','charger','charge','charges','carico','carichi'],
 ['inviare','envoyer','envoie','envoies','invio','invii'],
 ['scaricare','télécharger','télécharge','télécharges','scarico','scarichi'],
 ['salvare','enregistrer','enregistre','enregistres','salvo','salvi'],
 ['riparare','réparer','répare','répares','riparo','ripari'],
 ['attraversare','traverser','traverse','traverses','attraverso','attraversi'],
 ['parcheggiare','garer','gare','gares','parcheggio','parcheggi'],
 ['guidare','conduire','conduis','conduis','guido','guidi'],
 ['aspettare','attendre','attends','attends','aspetto','aspetti'],
 ['visitare','visiter','visite','visites','visito','visiti'],
 ['esplorare','explorer','explore','explores','esploro','esplori'],
 ['piantare','planter','plante','plantes','pianto','pianti'],
 ['tagliare','couper','coupe','coupes','taglio','tagli'],
 ['camminare','marcher','marche','marches','cammino','cammini'],
 ['nuotare','nager','nage','nages','nuoto','nuoti'],
 ['disegnare','dessiner','dessine','dessines','disegno','disegni'],
 ['curare','soigner','soigne','soignes','curo','curi'],
 ['aprire','ouvrir','ouvre','ouvres','apro','apri'],
 ['giocare','jouer','joue','joues','gioco','giochi'],
 ['lanciare','lancer','lance','lances','lancio','lanci'],
 ['vincere','gagner','gagne','gagnes','vinco','vinci'],
 ['ascoltare','écouter','écoute','écoutes','ascolto','ascolti'],
 ['collezionare','collectionner','collectionne','collectionnes','colleziono','collezioni'],
 ['ballare','danser','danse','danses','ballo','balli'],
 ['affittare','louer','loue','loues','affitto','affitti'],
 ['decorare','décorer','décore','décores','decoro','decori'],
 ['riempire','remplir','remplis','remplis','riempio','riempi'],
 ['costruire','construire','construis','construis','costruisco','costruisci'],
 ['grattugiare','râper','râpe','râpes','grattugio','grattugi'],
 ['cuocere','cuire','cuis','cuis','cuocio','cuoci'],
 ['aggiungere','ajouter','ajoute','ajoutes','aggiungo','aggiungi'],
 ['mischiare','mélanger','mélange','mélanges','mischio','mischi'],
 ['assaggiare','goûter','goûte','goûtes','assaggio','assaggi'],
 ['pelare','peler','pèle','pèles','pelo','peli'],
 ['ordinare','commander','commande','commandes','ordino','ordini'],
 ['pagare','payer','paie','paies','pago','paghi'],
 ['provare','essayer','essaie','essaies','provo','provi'],
 ['vendere','vendre','vends','vends','vendo','vendi'],
 ['contare','compter','compte','comptes','conto','conti'],
 ['scrivere','écrire','écris','écris','scrivo','scrivi'],
 ['invitare','inviter','invite','invites','invito','inviti'],
 ['accompagnare','accompagner','accompagne','accompagnes','accompagno','accompagni'],
 ['baciare','embrasser','embrasse','embrasses','bacio','baci'],
 ['festeggiare','fêter','fête','fêtes','festeggio','festeggi'],
 ['ringraziare','remercier','remercie','remercies','ringrazio','ringrazi'],
 ['descrivere','décrire','décris','décris','descrivo','descrivi'],
 ['intervistare','interviewer','interviewe','interviewes','intervisto','intervisti'],
 ['commentare','commenter','commente','commentes','commento','commenti'],
];
const formMap = new Map(forms.map(f=>[f[0],f]));

/* Singular subject | adjective (already inflected in each language) | vocabulary */
const properties = [
 ['Santé','Le patient','Il paziente','malade','malato','il paziente|malato'],
 ['Santé','La patiente','La paziente','malade','malata','il paziente|malato'],
 ['Santé','Le traitement','Il trattamento','urgent','urgente','il trattamento|urgente'],
 ['Santé','La jambe','La gamba','gonflée','gonfia','la gamba|gonfio'],
 ['Santé','Le bras','Il braccio','cassé','rotto','il braccio|rotto'],
 ['Émotions et personnalité','Le garçon','Il ragazzo','fatigué','stanco','il ragazzo|stanco'],
 ['Émotions et personnalité','La fille','La ragazza','inquiète','preoccupata','la ragazza|preoccupato'],
 ['Émotions et personnalité','Le voisin','Il vicino','sympathique','simpatico','il vicino|simpatico'],
 ['Émotions et personnalité','L’étudiant','Lo studente','motivé','motivato','lo studente|motivato'],
 ['Émotions et personnalité','La mère','La madre','heureuse','felice','la madre|felice'],
 ['Émotions et personnalité','Le père','Il padre','nerveux','nervoso','il padre|nervoso'],
 ['Émotions et personnalité','Le professeur','Il professore','ponctuel','puntuale','il professore|puntuale'],
 ['Émotions et personnalité','Le cousin','Il cugino','timide','timido','il cugino|timido'],
 ['Émotions et personnalité','L’ami','L’amico','honnête','onesto','l’amico|onesto'],
 ['Émotions et personnalité','La sœur','La sorella','curieuse','curiosa','la sorella|curioso'],
 ['Émotions et personnalité','Le frère','Il fratello','en colère','arrabbiato','il fratello|arrabbiato'],
 ['Émotions et personnalité','Le retraité','Il pensionato','calme','tranquillo','il pensionato|tranquillo'],
 ['Maison','La fenêtre','La finestra','ouverte','aperta','la finestra|aperto'],
 ['Maison','La porte','La porta','fermée','chiusa','la porta|chiuso'],
 ['Maison','Le tiroir','Il cassetto','vide','vuoto','il cassetto|vuoto'],
 ['Maison','La boîte','La scatola','pleine','piena','la scatola|pieno'],
 ['Maison','Le sol','Il pavimento','sale','sporco','il pavimento|sporco'],
 ['Maison','La cuisine','La cucina','propre','pulita','la cucina|pulito'],
 ['Maison','Le canapé','Il divano','neuf','nuovo','il divano|nuovo'],
 ['Maison','L’armoire','L’armadio','grande','grande','l’armadio|grande'],
 ['Achats','Le manteau','Il cappotto','cher','caro','il cappotto|caro'],
 ['Achats','La veste','La giacca','noire','nera','la giacca|nero'],
 ['Achats','Le pull','Il maglione','rouge','rosso','il maglione|rosso'],
 ['Achats','La jupe','La gonna','courte','corta','la gonna|corto'],
 ['Achats','La chemise','La camicia','blanche','bianca','la camicia|bianco'],
 ['Achats','La robe','Il vestito','longue','lungo','il vestito|lungo'],
 ['Ville et transports','La voiture','La macchina','neuve','nuova','la macchina|nuovo'],
 ['Ville et transports','La rue','La strada','étroite','stretta','la strada|stretto'],
 ['Ville et transports','Le parking','Il parcheggio','plein','pieno','il parcheggio|pieno'],
 ['Ville et transports','Le train','Il treno','plein','pieno','il treno|pieno'],
 ['Ville et transports','Le pont','Il ponte','ancien','antico','il ponte|antico'],
 ['Voyage','La valise','La valigia','pleine','piena','la valigia|pieno'],
 ['Voyage','Le voyage','Il viaggio','long','lungo','il viaggio|lungo'],
 ['Voyage','L’hôtel','L’hotel','cher','caro','l’hotel|caro'],
 ['Nature et jardin','La montagne','La montagna','haute','alta','la montagna|alto'],
 ['Nature et jardin','Le paysage','Il paesaggio','merveilleux','meraviglioso','il paesaggio|meraviglioso'],
 ['Nature et jardin','Le lac','Il lago','grand','grande','il lago|grande'],
 ['Nature et jardin','La rose','La rosa','rouge','rossa','la rosa|rosso'],
 ['Animaux','Le chien','Il cane','docile','docile','il cane|docile'],
 ['Animaux','Le loup','Il lupo','sauvage','selvatico','il lupo|selvatico'],
 ['Animaux','La baleine','La balena','grande','grande','la balena|grande'],
 ['Animaux','L’oiseau','L’uccello','noir','nero','l’uccello|nero'],
 ['Animaux','Le chat','Il gatto','blanc','bianco','il gatto|bianco'],
 ['Animaux','L’ours','L’orso','grand','grande','l’orso|grande'],
 ['Alimentation','Le café','Il caffè','amer','amaro','il caffè|amaro'],
 ['Alimentation','La pomme','La mela','sucrée','dolce','la mela|dolce'],
 ['Alimentation','Le lait','Il latte','frais','fresco','il latte|fresco'],
 ['Alimentation','La soupe','La zuppa','délicieuse','deliziosa','la zuppa|delizioso'],
 ['Alimentation','Le gâteau','La torta','délicieux','deliziosa','la torta|delizioso'],
 ['Technologie','L’écran','Lo schermo','noir','nero','lo schermo|nero'],
 ['Technologie','Le clavier','La tastiera','sale','sporca','la tastiera|sporco'],
 ['Technologie','L’ordinateur','Il computer','neuf','nuovo','il computer|nuovo'],
 ['Travail et professions','Le contrat','Il contratto','important','importante','il contratto|importante'],
 ['Travail et professions','Le travail','Il lavoro','difficile','difficile','il lavoro|difficile'],
 ['Études et langues','L’examen','L’esame','difficile','difficile','l’esame|difficile'],
 ['Études et langues','La définition','La definizione','claire','chiara','la definizione|chiaro'],
 ['Études et langues','L’exemple','L’esempio','facile','facile','l’esempio|facile'],
 ['Arts et culture','Le film','Il film','amusant','divertente','il film|divertente'],
 ['Arts et culture','Le musée','Il museo','célèbre','famoso','il museo|famoso'],
 ['Arts et culture','Le roman','Il romanzo','long','lungo','il romanzo|lungo'],
 ['Sport','Le coureur','Il corridore','fatigué','stanco','il corridore|stanco'],
 ['Sport','La compétition','La competizione','difficile','difficile','la competizione|difficile'],
 ['Sciences et recherche','Le résultat','Il risultato','important','importante','il risultato|importante'],
 ['Sciences et recherche','L’expérience','L’esperimento','compliquée','complicato','l’esperimento|complicato'],
 ['Communication','L’histoire','Il racconto','drôle','divertente','il racconto|divertente'],
 ['Communication','Le message','Il messaggio','clair','chiaro','il messaggio|chiaro'],
];

/* Definite and indefinite subjects, and a specifically inflected location. */
const positions = [
 ['Maison','la lampe','la lampada','une lampe','una lampada','sur la table','sul tavolo','la lampada|il tavolo','Emploi de su : sur une surface'],
 ['Maison','la clé','la chiave','une clé','una chiave','dans le tiroir','nel cassetto','la chiave|il cassetto','Emploi de in : à l\'intérieur'],
 ['Maison','le coussin','il cuscino','un coussin','un cuscino','sur le canapé','sul divano','il cuscino|il divano','Emploi de su : sur une surface'],
 ['Maison','le vase','il vaso','un vase','un vaso','à côté de la fenêtre','accanto alla finestra','il vaso|la finestra','Accanto a'],
 ['Maison','la chaise','la sedia','une chaise','una sedia','à droite de la porte','a destra della porta','la sedia|la porta','A destra di'],
 ['Maison','la couverture','la coperta','une couverture','una coperta','sur le lit','sul letto','la coperta|il letto','Emploi de su : sur une surface'],
 ['Maison','le tapis','il tappeto','un tapis','un tappeto','devant la cheminée','davanti al camino','il tappeto|il camino','Davanti a'],
 ['Maison','la bougie','la candela','une bougie','una candela','sur l’étagère','sulla mensola','la candela|la mensola','Emploi de su : sur une surface'],
 ['Maison','le fauteuil','la poltrona','un fauteuil','una poltrona','à gauche de la table','a sinistra del tavolo','la poltrona|il tavolo','A sinistra di'],
 ['Maison','le réveil','la sveglia','un réveil','una sveglia','à côté du lit','accanto al letto','la sveglia|il letto','Accanto a'],
 ['Ville et transports','le taxi','il taxi','un taxi','un taxi','devant la gare','davanti alla stazione','il taxi|la stazione','Davanti a'],
 ['Ville et transports','le banc','la panchina','un banc','una panchina','près du pont','vicino al ponte','la panchina|il ponte','Vicino a'],
 ['Ville et transports','le kiosque','il chiosco','un kiosque','un chiosco','près du marché','vicino al mercato','il chiosco|il mercato','Vicino a'],
 ['Ville et transports','la boulangerie','il panificio','une boulangerie','un panificio','dans le centre-ville','in centro','il panificio|il centro','Emploi de in : localisation'],
 ['Ville et transports','le parking','il parcheggio','un parking','un parcheggio','près du stade','vicino allo stadio','il parcheggio|lo stadio','Vicino a'],
 ['Voyage','l’hôtel','l’hotel','un hôtel','un hotel','près du port','vicino al porto','l’hotel|il porto','Vicino a'],
 ['Voyage','la valise','la valigia','une valise','una valigia','dans la cabine','nella cabina','la valigia|la cabina','Emploi de in : à l\'intérieur'],
 ['Voyage','le passeport','il passaporto','un passeport','un passaporto','dans le sac à dos','nello zaino','il passaporto|lo zaino','Emploi de in : à l\'intérieur'],
 ['Voyage','le phare','il faro','un phare','un faro','près de la plage','vicino alla spiaggia','il faro|la spiaggia','Vicino a'],
 ['Nature et jardin','la fleur','il fiore','une fleur','un fiore','dans le jardin','in giardino','il fiore|il giardino','Emploi de in : localisation'],
 ['Nature et jardin','l’arbre','l’albero','un arbre','un albero','près de la rivière','vicino al fiume','l’albero|il fiume','Vicino a'],
 ['Nature et jardin','le château','il castello','un château','un castello','sur la colline','sulla collina','il castello|la collina','Emploi de su : sur une surface'],
 ['Animaux','le chat','il gatto','un chat','un gatto','sur le canapé','sul divano','il gatto|il divano','Emploi de su : sur une surface'],
 ['Animaux','l’oiseau','l’uccello','un oiseau','un uccello','dans la cage','nella gabbia','l’uccello|la gabbia','Emploi de in : à l\'intérieur'],
 ['Animaux','le poisson','il pesce','un poisson','un pesce','dans le lac','nel lago','il pesce|il lago','Emploi de in : localisation'],
 ['Animaux','l’écureuil','lo scoiattolo','un écureuil','uno scoiattolo','dans l’arbre','sull’albero','lo scoiattolo|l’albero','Emploi de su : sur une surface'],
 ['Technologie','le clavier','la tastiera','un clavier','una tastiera','sur la table','sul tavolo','la tastiera|il tavolo','Emploi de su : sur une surface'],
 ['Technologie','la batterie','la batteria','une batterie','una batteria','dans la boîte','nella scatola','la batteria|la scatola','Emploi de in : à l\'intérieur'],
 ['Études et langues','le dictionnaire','il dizionario','un dictionnaire','un dizionario','sur la table','sul tavolo','il dizionario|il tavolo','Emploi de su : sur une surface'],
 ['Études et langues','le cahier','il quaderno','un cahier','un quaderno','dans le sac à dos','nello zaino','il quaderno|lo zaino','Emploi de in : à l\'intérieur'],
 ['Études et langues','le compas','il compasso','un compas','un compasso','à côté de la règle','accanto al righello','il compasso|il righello','Accanto a'],
 ['Santé','la pharmacie','la farmacia','une pharmacie','una farmacia','à côté de la clinique','accanto alla clinica','la farmacia|la clinica','Accanto a'],
 ['Santé','le médecin','il dottore','un médecin','un dottore','dans l’hôpital','nell’ospedale','il dottore|l’ospedale','Emploi de in : à l\'intérieur'],
 ['Sport','le ballon','il pallone','un ballon','un pallone','dans le vestiaire','nello spogliatoio','il pallone|lo spogliatoio','Emploi de in : à l\'intérieur'],
 ['Arts et culture','le tableau','il dipinto','un tableau','un dipinto','dans le musée','nel museo','il dipinto|il museo','Emploi de in : à l\'intérieur'],
 ['Arts et culture','le pinceau','il pennello','un pinceau','un pennello','sur le sol','sul pavimento','il pennello|il pavimento','Emploi de su : sur une surface'],
];

/* Individually authored sentences, not mere slot permutations. */
const situations = [
 ['Santé','J’ai mal à la tête et je suis fatigué.','Ho mal di testa e sono stanco.','la testa|stanco','Le verbe avere au presente|Le verbe essere au presente|Emploi de e : relier plusieurs propositions|Male','long'],
 ['Santé','Je me repose à la maison.','Mi riposo a casa.','riposare|la casa','Pronom réfléchi : mi','simple','Riposo a casa.|Io mi riposo a casa.'],
 ['Santé','Elle se lave le visage.','Si lava la faccia.','lavare|la faccia','Pronom réfléchi : si (singulier)','simple','Lei si lava la faccia.'],
 ['Santé','Nous nous reposons après le travail.','Ci riposiamo dopo il lavoro.','riposare|il lavoro','Pronom réfléchi : ci|Emploi de dopo : après','long','Noi ci riposiamo dopo il lavoro.|Riposiamo dopo il lavoro.'],
 ['Santé','Le médecin soigne le patient.','Il dottore cura il paziente.','il dottore|curare|il paziente','Verbes réguliers au presente : verbes en -are','simple'],
 ['Santé','Le patient a de la fièvre.','Il paziente ha la febbre.','il paziente|la febbre','Le verbe avere au presente','simple'],
 ['Santé','Je suis allergique au lait.','Sono allergico al latte.','allergico|il latte','Essere allergico a','simple','Sono allergica al latte.|Io sono allergico al latte.|Io sono allergica al latte.'],
 ['Santé','Le médecin travaille à la clinique.','Il dottore lavora in clinica.','il dottore|lavorare|la clinica','Emploi de in : localisation','simple'],
 ['Santé','Pourquoi le patient est-il à l’hôpital ?','Perché il paziente è all’ospedale?','il paziente|l’ospedale','Mot interrogatif : perché?|Le verbe essere au presente','long','Perché il paziente è in ospedale?'],
 ['Émotions et personnalité','Je suis préoccupé, mais je suis calme.','Sono preoccupato, ma sono tranquillo.','preoccupato|tranquillo','Emploi de ma : proposition de contraste|Le verbe essere au presente','long','Io sono preoccupato, ma sono tranquillo.'],
 ['Émotions et personnalité','Elle sourit parce qu’elle est heureuse.','Sorride perché è felice.','sorridere|felice','Emploi de perché : cause|Le verbe essere au presente','long','Lei sorride perché è felice.'],
 ['Émotions et personnalité','Il pleure parce qu’il est triste.','Piange perché è triste.','piangere|triste','Emploi de perché : cause','long','Lui piange perché è triste.'],
 ['Émotions et personnalité','Je préfère une personne honnête.','Preferisco una persona onesta.','preferire|la persona|onesto','Verbes irréguliers au presente : ajout de -isc-','simple'],
 ['Émotions et personnalité','Le film est amusant, mais je suis fatigué.','Il film è divertente, ma sono stanco.','il film|divertente|stanco','Emploi de ma : proposition de contraste','long'],
 ['Émotions et personnalité','Nous sommes heureux quand nous voyageons.','Siamo felici quando viaggiamo.','felice|viaggiare','Emploi de quando : temps','long','Noi siamo felici quando viaggiamo.'],
 ['Technologie','L’écran du téléphone est noir.','Lo schermo del telefono è nero.','lo schermo|il telefono|nero','Préposition di +il : del','simple'],
 ['Technologie','Je cherche le clavier parce que je dois écrire.','Cerco la tastiera perché devo scrivere.','cercare|la tastiera|scrivere','Emploi de perché : cause|Le verbe dovere au presente','long','Io cerco la tastiera perché devo scrivere.'],
 ['Technologie','Nous utilisons le clavier et la souris.','Usiamo la tastiera e il mouse.','usare|la tastiera|il mouse','Emploi de e : relier plusieurs éléments','simple','Noi usiamo la tastiera e il mouse.'],
 ['Technologie','Mon ordinateur portable est neuf.','Il mio portatile è nuovo.','il portatile|nuovo','Déterminant possessif : mio','simple'],
 ['Technologie','Tu peux lire le texte sur l’écran.','Puoi leggere il testo sullo schermo.','leggere|il testo|lo schermo','Le verbe potere au presente|Préposition su +lo : sullo','long','Tu puoi leggere il testo sullo schermo.'],
 ['Travail et professions','L’architecte dessine une maison.','L’architetto disegna una casa.','l’architetto|disegnare|la casa','Verbes réguliers au presente : verbes en -are','simple'],
 ['Travail et professions','Le mécanicien répare la voiture.','Il meccanico ripara la macchina.','il meccanico|riparare|la macchina','Verbes réguliers au presente : verbes en -are','simple'],
 ['Travail et professions','Le cuisinier travaille au restaurant.','Il cuoco lavora al ristorante.','il cuoco|lavorare|il ristorante','Préposition a +il : al','simple'],
 ['Travail et professions','Je travaille au bureau le matin.','Lavoro in ufficio la mattina.','lavorare|l’ufficio|la mattina','La mattina','long','La mattina lavoro in ufficio.|Io lavoro in ufficio la mattina.'],
 ['Travail et professions','Le client refuse le contrat.','Il cliente rifiuta il contratto.','il cliente|rifiutare|il contratto','Verbes réguliers au presente : verbes en -are','simple'],
 ['Travail et professions','Le facteur apporte le colis.','Il postino porta il pacco.','il postino|il pacco','Emploi de portare : transporter','simple'],
 ['Études et langues','L’étudiant comprend la définition.','Lo studente capisce la definizione.','lo studente|capire|la definizione','Verbes irréguliers au presente : ajout de -isc-','simple'],
 ['Études et langues','Je ne comprends pas cette phrase.','Non capisco questa frase.','capire|la frase','Non|Déterminant démonstratif : questo','simple','Io non capisco questa frase.'],
 ['Études et langues','Pourquoi étudies-tu l’italien ?','Perché studi l’italiano?','studiare|l’italiano','Mot interrogatif : perché?','simple','Perché tu studi l’italiano?'],
 ['Études et langues','Nous lisons le chapitre et nous notons le titre.','Leggiamo il capitolo e annotiamo il titolo.','leggere|il capitolo|annotare|il titolo','Emploi de e : relier plusieurs propositions','long','Noi leggiamo il capitolo e annotiamo il titolo.'],
 ['Études et langues','Le professeur explique la solution à l’étudiant.','Il professore spiega la soluzione allo studente.','il professore|spiegare|la soluzione|lo studente','Emploi de a : destinataire d\'une action','long'],
 ['Ville et transports','Où est la station de métro ?','Dov’è la stazione della metropolitana?','la stazione|la metropolitana','Mot interrogatif : dove?','simple'],
 ['Ville et transports','Je traverse la rue et j’arrive à la gare.','Attraverso la strada e arrivo alla stazione.','attraversare|la strada|la stazione','Emploi de e : relier plusieurs propositions|Emploi de a : destination','long','Io attraverso la strada e arrivo alla stazione.'],
 ['Ville et transports','Le taxi arrive, mais le train part.','Il taxi arriva, ma il treno parte.','il taxi|il treno|partire','Emploi de ma : proposition de contraste','long'],
 ['Ville et transports','Tu vas au travail à vélo.','Vai al lavoro in bicicletta.','il lavoro|la bicicletta','Le verbe andare au presente','long','Tu vai al lavoro in bicicletta.|Vai al lavoro in bici.'],
 ['Voyage','Quand part le ferry ?','Quando parte il traghetto?','partire|il traghetto','Mot interrogatif : quando?','simple'],
 ['Voyage','Nous voyageons en avion en août.','Viaggiamo in aereo ad agosto.','viaggiare|l’aereo|agosto','Emploi de a : mois','long','Ad agosto viaggiamo in aereo.|Noi viaggiamo in aereo ad agosto.'],
 ['Voyage','Je cherche mon passeport.','Cerco il mio passaporto.','cercare|il passaporto','Déterminant possessif : mio','simple','Io cerco il mio passaporto.'],
 ['Voyage','Nous visitons le musée avant de partir.','Visitiamo il museo prima di partire.','visitare|il museo|partire','Emploi de prima di : avant','long','Noi visitiamo il museo prima di partire.'],
 ['Sport','Le capitaine parle à l’équipe.','Il capitano parla alla squadra.','il capitano|parlare|la squadra','Préposition a +la : alla','simple'],
 ['Sport','Je joue au tennis le samedi.','Gioco a tennis il sabato.','giocare|il tennis|il sabato','Giocare a','long','Il sabato gioco a tennis.|Io gioco a tennis il sabato.'],
 ['Sport','Le coureur termine la course.','Il corridore finisce la corsa.','il corridore|finire|la corsa','Verbes irréguliers au presente : ajout de -isc-','simple'],
 ['Sport','Nous nageons en été et nous skions en hiver.','Nuotiamo in estate e sciamo in inverno.','nuotare|l’estate|sciare|l’inverno','Emploi de e : relier plusieurs propositions','long','Noi nuotiamo in estate e sciamo in inverno.|D’estate nuotiamo e d’inverno sciamo.'],
 ['Nature et jardin','La rue est plus large que le pont.','La strada è più larga del ponte.','la strada|largo|il ponte','Più avec des adjectifs|Emploi de di : comparaisons','long'],
 ['Nature et jardin','Je plante des roses au printemps.','Pianto delle rose in primavera.','piantare|la rosa|la primavera','Article partitif : delle','long','Pianto rose in primavera.|In primavera pianto delle rose.'],
 ['Nature et jardin','Il y a des arbres dans la forêt.','Ci sono degli alberi nella foresta.','l’albero|la foresta','Ci sono : existence|Article partitif : degli','simple','Ci sono alberi nella foresta.'],
 ['Nature et jardin','Le jardin est plein de fleurs.','Il giardino è pieno di fiori.','il giardino|pieno|il fiore','Le verbe essere au presente','long'],
 ['Animaux','Le chien court dans le parc.','Il cane corre nel parco.','il cane|correre|il parco','Préposition in +il : nel','simple'],
 ['Animaux','Le chat dort sur le canapé.','Il gatto dorme sul divano.','il gatto|dormire|il divano','Préposition su +il : sul','simple'],
 ['Animaux','Les dauphins nagent dans la mer.','I delfini nuotano nel mare.','il delfino|nuotare|il mare','Article défini : i','simple'],
 ['Animaux','Le vétérinaire soigne le chien.','Il veterinario cura il cane.','il veterinario|curare|il cane','Verbes réguliers au presente : verbes en -are','simple'],
 ['Animaux','L’oiseau a deux ailes.','L’uccello ha due ali.','l’uccello|due|l’ala','Emploi de avere : caractéristiques et composants','simple'],
 ['Animaux','J’aime les chats, mais je préfère les chiens.','Mi piacciono i gatti, ma preferisco i cani.','il gatto|preferire|il cane','Verbe impersonnel : piacere (pluriel)|Emploi de ma : proposition de contraste','long'],
 ['Maison','La table est en bois.','Il tavolo è di legno.','il tavolo|il legno','Emploi de essere di : matière','simple'],
 ['Maison','Je ferme la fenêtre parce qu’il fait froid.','Chiudo la finestra perché fa freddo.','chiudere|la finestra','Emploi de perché : cause|Le verbe fare au presente','long','Io chiudo la finestra perché fa freddo.'],
 ['Maison','Il y a deux chaises dans la chambre.','Ci sono due sedie nella camera.','due|la sedia|la camera','Ci sono : existence','simple','Ci sono due sedie in camera.'],
 ['Maison','La tasse est vide, mais le verre est plein.','La tazza è vuota, ma il bicchiere è pieno.','la tazza|vuoto|il bicchiere|pieno','Emploi de ma : proposition de contraste','long'],
 ['Maison','Le propriétaire loue l’appartement.','Il proprietario affitta l’appartamento.','il proprietario|affittare|l’appartamento','Verbes réguliers au presente : verbes en -are','simple'],
 ['Maison','La table est entre la porte et la fenêtre.','Il tavolo è fra la porta e la finestra.','il tavolo|la porta|la finestra','Emploi de fra... e : entre','long','Il tavolo è tra la porta e la finestra.'],
 ['Achats','Le pantalon est serré.','I pantaloni sono stretti.','i pantaloni|stretto','Le verbe essere au presente|Pluriel des adjectifs en -o et -a','simple'],
 ['Achats','J’ai des chaussures noires.','Ho delle scarpe nere.','la scarpa|nero','Article partitif : delle|Pluriel des adjectifs en -o et -a','simple','Ho scarpe nere.|Io ho delle scarpe nere.'],
 ['Achats','Ces gants sont en cuir.','Questi guanti sono di cuoio.','il guanto|il cuoio','Déterminant démonstratif : questo|Emploi de essere di : matière','long'],
 ['Achats','Ce manteau est plus cher que cette veste.','Questo cappotto è più caro di questa giacca.','il cappotto|caro|la giacca','Déterminant démonstratif : questo|Più avec des adjectifs','long'],
 ['Achats','Je paie avec la carte de crédit.','Pago con la carta di credito.','pagare|la carta di credito','Emploi de con : instruments','simple','Io pago con la carta di credito.'],
 ['Achats','La chemise est en coton.','La camicia è di cotone.','la camicia|il cotone','Emploi de essere di : matière','simple'],
 ['Achats','Le pull est en laine.','Il maglione è di lana.','il maglione|la lana','Emploi de essere di : matière','simple'],
 ['Achats','Tu préfères le rouge ou le noir ?','Preferisci il rosso o il nero?','preferire|rosso|nero','Emploi de o : alternatives','simple','Tu preferisci il rosso o il nero?'],
 ['Alimentation','Je coupe la tomate avec le couteau.','Taglio il pomodoro con il coltello.','tagliare|il pomodoro|il coltello','Emploi de con : instruments','long','Io taglio il pomodoro con il coltello.'],
 ['Alimentation','Le cuisinier ajoute du sel à la soupe.','Il cuoco aggiunge del sale alla zuppa.','il cuoco|aggiungere|il sale|la zuppa','Article partitif : del','long'],
 ['Alimentation','Je bois du thé sans sucre.','Bevo del tè senza zucchero.','bere|il tè|lo zucchero','Emploi de senza : sans','simple','Bevo tè senza zucchero.|Io bevo del tè senza zucchero.'],
 ['Alimentation','Nous préférons le riz aux spaghettis.','Preferiamo il riso agli spaghetti.','preferire|il riso|gli spaghetti','Préposition a +gli : agli','long','Noi preferiamo il riso agli spaghetti.'],
 ['Relations et famille','Ma sœur est plus jeune que mon frère.','Mia sorella è più giovane di mio fratello.','la sorella|giovane|il fratello','Déterminant possessif : mio|Più avec des adjectifs','long'],
 ['Relations et famille','Mon père et ma mère sont à la maison.','Mio padre e mia madre sono a casa.','il padre|la madre|la casa','Déterminant possessif : mio|Le verbe essere au presente','long'],
 ['Relations et famille','Nous célébrons l’anniversaire de notre fils.','Festeggiamo il compleanno di nostro figlio.','festeggiare|il compleanno|il figlio','Déterminant possessif : nostro','long','Noi festeggiamo il compleanno di nostro figlio.'],
 ['Relations et famille','Je donne un cadeau à ma sœur.','Do un regalo a mia sorella.','il regalo|la sorella','Le verbe dare au presente|Déterminant possessif : mio','long','Io do un regalo a mia sorella.'],
 ['Relations et famille','Mon cousin invite ses amis.','Mio cugino invita i suoi amici.','il cugino|invitare|l’amico','Déterminant possessif : mio|Déterminant possessif : suo','long'],
 ['Arts et culture','Le peintre peint un portrait.','Il pittore dipinge un ritratto.','il pittore|dipingere|il ritratto','Verbes réguliers au presente : verbes en -ere','simple'],
 ['Arts et culture','J’aime la musique classique.','Mi piace la musica classica.','la musica|classico','Verbe impersonnel : piacere (singulier)','simple'],
 ['Arts et culture','Le poète écrit un poème.','Il poeta scrive una poesia.','il poeta|scrivere|la poesia','Verbes réguliers au presente : verbes en -ere','simple'],
 ['Arts et culture','Ce film est plus long que la comédie.','Questo film è più lungo della commedia.','il film|lungo|la commedia','Più avec des adjectifs|Déterminant démonstratif : questo','long'],
 ['Loisirs','Les enfants jouent aux cartes.','I bambini giocano a carte.','il bambino|giocare|le carte','Giocare a','simple'],
 ['Loisirs','Nous écoutons le concert ensemble.','Ascoltiamo il concerto insieme.','ascoltare|il concerto','Insieme','simple','Noi ascoltiamo il concerto insieme.'],
 ['Loisirs','J’aime lire un roman avant de dormir.','Mi piace leggere un romanzo prima di dormire.','leggere|il romanzo|dormire','Verbe impersonnel : piacere avec des verbes|Emploi de prima di : avant','long'],
 ['Argent et démarches','Le facteur apporte une lettre.','Il postino porta una lettera.','il postino|la lettera','Emploi de portare : transporter','simple'],
 ['Argent et démarches','L’expéditeur écrit l’adresse sur l’enveloppe.','Il mittente scrive l’indirizzo sulla busta.','il mittente|scrivere|l’indirizzo|la busta','Préposition su +la : sulla','long'],
 ['Argent et démarches','Je paie cinq euros pour le billet.','Pago cinque euro per il biglietto.','pagare|cinque|l’euro|il biglietto','Nombres cardinaux 0–10|Emploi de per : pour','long','Io pago cinque euro per il biglietto.'],
 ['Argent et démarches','Je compte les pièces avant de payer.','Conto le monete prima di pagare.','contare|la moneta|pagare','Emploi de prima di : avant','long','Io conto le monete prima di pagare.'],
 ['Sciences et recherche','Le scientifique utilise le microscope.','Lo scienziato usa il microscopio.','lo scienziato|usare|il microscopio','Verbes réguliers au presente : verbes en -are','simple'],
 ['Sciences et recherche','La théorie est compliquée, mais le résultat est clair.','La teoria è complicata, ma il risultato è chiaro.','la teoria|complicato|il risultato|chiaro','Emploi de ma : proposition de contraste','long'],
 ['Sciences et recherche','Nous découvrons une nouvelle planète.','Scopriamo un nuovo pianeta.','scoprire|nuovo|il pianeta','Genre des adjectifs en -o et -a','simple','Noi scopriamo un nuovo pianeta.'],
 ['Communication','Je reçois une lettre et j’écris une réponse.','Ricevo una lettera e scrivo una risposta.','ricevere|la lettera|scrivere|la risposta','Emploi de e : relier plusieurs propositions','long','Io ricevo una lettera e scrivo una risposta.'],
 ['Communication','Le journaliste informe le lecteur.','Il giornalista informa il lettore.','il giornalista|informare|il lettore','Verbes réguliers au presente : verbes en -are','simple'],
 ['Communication','J’oublie le nom mais je me souviens du visage.','Dimentico il nome, ma ricordo la faccia.','dimenticare|il nome|ricordare|la faccia','Emploi de ma : proposition de contraste','long','Io dimentico il nome, ma ricordo la faccia.'],
 ['Temps et habitudes','Je travaille le lundi et je me repose le dimanche.','Lavoro il lunedì e riposo la domenica.','lavorare|il lunedì|riposare|la domenica','Emploi de l\'article défini au singulier : jours de la semaine','long','Io lavoro il lunedì e riposo la domenica.'],
 ['Temps et habitudes','Je lis un chapitre chaque soir.','Leggo un capitolo ogni sera.','leggere|il capitolo|la sera','Ogni','long','Ogni sera leggo un capitolo.'],
 ['Temps et habitudes','Je ne bois jamais de bière le matin.','Non bevo mai birra la mattina.','bere|la birra|la mattina','Mai|Non','long','La mattina non bevo mai birra.'],
 ['Temps et habitudes','Nous dînons à sept heures.','Ceniamo alle sette.','cenare|sette|l’ora','Emploi de a : temps','simple','Noi ceniamo alle sette.'],
 ['Temps et habitudes','En décembre, nous skions à la montagne.','A dicembre sciamo in montagna.','dicembre|sciare|la montagna','Emploi de a : mois','long','Sciamo in montagna a dicembre.'],
 ['Temps et habitudes','Tu attends cinq minutes ou dix minutes ?','Aspetti cinque minuti o dieci minuti?','aspettare|cinque|dieci|il minuto','Emploi de o : alternatives','long','Tu aspetti cinque minuti o dieci minuti?'],
 ['Temps et habitudes','Je cuisine avant de dîner.','Cucino prima di cenare.','cucinare|cenare','Emploi de prima di : avant','simple','Io cucino prima di cenare.'],
 ['Nombres et mesures','Je veux deux kilos de pommes.','Voglio due chili di mele.','due|il chilo|la mela','Le verbe volere au presente|Nombres cardinaux 2–10 : avec des noms','long','Io voglio due chili di mele.'],
 ['Nombres et mesures','Nous achetons trois litres de lait.','Compriamo tre litri di latte.','comprare|tre|il litro|il latte','Rendre un nom indénombrable dénombrable : les mesures','long','Noi compriamo tre litri di latte.'],
 ['Nombres et mesures','Le client paie vingt euros.','Il cliente paga venti euro.','il cliente|pagare|venti|l’euro','Nombres cardinaux : multiples de dix','simple'],
 ['Nombres et mesures','J’ai quatre heures pour étudier.','Ho quattro ore per studiare.','quattro|l’ora|studiare','Emploi de per : pour|Le verbe avere au presente','long','Io ho quattro ore per studiare.'],
 ['Nombres et mesures','Il y a six verres sur la table.','Ci sono sei bicchieri sul tavolo.','sei|il bicchiere|il tavolo','Ci sono : existence|Préposition su +il : sul','simple'],
 ['Nombres et mesures','Nous marchons trois kilomètres.','Camminiamo per tre chilometri.','camminare|tre|il chilometro','Nombres cardinaux 2–10 : avec des noms','simple','Noi camminiamo per tre chilometri.|Camminiamo tre chilometri.'],
 ['Nombres et mesures','Je coupe la pizza en quatre morceaux.','Taglio la pizza in quattro pezzi.','tagliare|la pizza|quattro|il pezzo','Nombres cardinaux 2–10 : avec des noms','long','Io taglio la pizza in quattro pezzi.'],
 ['Nombres et mesures','L’école est à deux kilomètres de la gare.','La scuola è a due chilometri dalla stazione.','la scuola|due|il chilometro|la stazione','Préposition da +la : dalla|Nombres cardinaux 2–10 : avec des noms','long'],
 ['Nombres et mesures','Il y a cinq livres dans la chambre.','Ci sono cinque libri in camera.','cinque|il libro|la camera','Ci sono : existence','simple','Ci sono cinque libri nella camera.'],
 ['Études et langues','Quel livre lis-tu ?','Che libro leggi?','il libro|leggere','Mot interrogatif : che? avec des noms','simple','Quale libro leggi?'],
 ['Études et langues','Quelle histoire écris-tu ?','Che storia scrivi?','la storia|scrivere','Mot interrogatif : che? avec des noms','simple','Quale storia scrivi?'],
 ['Temps et habitudes','À quelle heure dînes-tu ?','A che ora ceni?','l’ora|cenare','Mot interrogatif : a che ora?','simple','A che ora tu ceni?'],
 ['Sport','À quelle fréquence joues-tu au tennis ?','Quanto spesso giochi a tennis?','giocare|il tennis','Quanto spesso?|Giocare a','long','Quanto spesso tu giochi a tennis?'],
 ['Bricolage et matériaux','Le menuisier utilise le marteau.','Il carpentiere usa il martello.','il carpentiere|usare|il martello','Verbes réguliers au presente : verbes en -are','simple'],
 ['Bricolage et matériaux','Le fil est en argent.','Il filo è d’argento.','il filo|l’argento','Emploi de essere di : matière','simple'],
 ['Bricolage et matériaux','Nous coupons le tissu avec les ciseaux.','Tagliamo il tessuto con le forbici.','tagliare|il tessuto|le forbici','Emploi de con : instruments','long','Noi tagliamo il tessuto con le forbici.'],
 ['Droit et société','Le juge écoute le témoin.','Il giudice ascolta il testimone.','il giudice|ascoltare|il testimone','Verbes réguliers au presente : verbes en -are','simple'],
 ['Droit et société','L’avocat parle avec le client.','L’avvocato parla con il cliente.','l’avvocato|parlare|il cliente','Emploi de con : être avec','simple'],
 ['Droit et société','Le juge explique la loi.','Il giudice spiega la legge.','il giudice|spiegare|la legge','Verbes réguliers au presente : verbes en -are','simple'],
 ['Temps et habitudes','Le matin, je bois un verre de lait.','La mattina bevo un bicchiere di latte.','la mattina|bere|il bicchiere|il latte','La mattina','long','Bevo un bicchiere di latte la mattina.'],
];

export function expandOffline(vocab = null, grammar = null) {
 const known = vocab ? new Set(vocab.words.map(w => normal(w.it))) : null;
 const learned = grammar ? new Set(grammar.concepts.flatMap(c => [c.title,...(c.categories || [])]).map(normal)) : null;
 const exercises = [], seen = new Set();
 const has = list => !known || list.every(w => known.has(normal(w)));
 const studied = list => !learned || list.every(w => learned.has(normal(w)));

 function add(theme, fr, it, targets, concepts, difficulty='long', variants=[], tip='Traduis le sens de la phrase en utilisant les notions étudiées.') {
   const keys = [...new Set(targets)];
   if (keys.length < 2 || !has(keys) || !studied(concepts)) return;
   const key = normal(fr)+'|'+normal(it);
   if (seen.has(key)) return;
   seen.add(key);
   exercises.push({
     id:'offline-ext1:'+key, fr, it,
     variants:[...new Set([it,...variants])], theme, targets:keys,
     difficulty, grammar:'Présent', source:'local', tip
   });
 }

 const modal = [
   ['Je dois','Devo','Io devo','Le verbe dovere au presente','simple'],
   ['Nous voulons','Vogliamo','Noi vogliamo','Le verbe volere au presente','simple'],
   ['Peux-tu','Puoi','Tu puoi','Le verbe potere au presente','long',' ?'],
   ['Ils peuvent','Possono','Loro possono','Le verbe potere au presente','long'],
   ['Pourquoi dois-tu','Perché devi','Perché tu devi','Le verbe dovere au presente','long',' ?'],
   ['Nous essayons de','Cerchiamo di','Noi cerchiamo di','Cercare di','long','.', 'cercare'],
 ];
 for (const [theme, fr, it, keyString] of actions) {
   let keys = split(keyString);
   const extra = [];
   if (it.startsWith('andare ')) extra.push('Le verbe andare au presente');
   if (it.startsWith('guardare ')) extra.push('Emploi de guardare : perception visuelle intentionnelle');
   if (it.startsWith('giocare a ')) extra.push('Giocare a');
   // If an infinitive is not in the lexicon, accept it only if a studied
   // grammar concept explicitly establishes that verb.
   const infinitive=it.split(' ')[0];
   if (!keys.some(k => normal(k)===normal(infinitive)) &&
       !['andare','guardare'].includes(infinitive)) continue;
   for (const [f,i,withSubject,concept,difficulty,end='.',extraKey] of modal) {
     const lead=f.endsWith(' de') && /^[aeiouéèêh]/i.test(fr) ? f.slice(0,-1)+"’" : f+' ';
     add(theme, lead+fr+end, i+' '+it+end.trim(),
       extraKey?[...keys,extraKey]:keys,
       [concept,...extra,...(f.startsWith('Pourquoi')?['Mot interrogatif : perché?']:[])],difficulty,[withSubject+' '+it+end.trim()],
       'Les verbes modaux se combinent avec un infinitif.');
   }

   if (['Loisirs','Sport','Arts et culture','Nature et jardin'].includes(theme) &&
       ['giocare','leggere','ascoltare','ballare','nuotare','camminare','esplorare','disegnare','visitare','piantare','collezionare'].includes(infinitive)) {
     add(theme,'J’aime '+fr+'.','Mi piace '+it+'.',keys,
       ['Verbe impersonnel : piacere avec des verbes',...extra],'simple');
     add(theme,'Nous aimons '+fr+'.','Ci piace '+it+'.',keys,
       ['Verbe impersonnel : piacere avec des verbes',"Pronom complément d'objet indirect : ci",...extra],'long');
   }

   // Generate genuinely different structures using vetted present forms.
   const form=formMap.get(infinitive);
   if (form && fr.startsWith(form[1]+' ')) {
     const [,base,f1,f2,i1,i2]=form;
     const fc=fr.slice(base.length+1), ic=it.slice(infinitive.length+1);
     const vowel=/^[aeiouéèêh]/i.test(f1);
     const subj=vowel?'J’':'Je ';
     const neg=vowel?'Je n’':'Je ne ';
     add(theme,subj+f1+' '+fc+'.',cap(i1)+' '+ic+'.',keys,
       ['Emploi du presente : en ce moment', ...extra],'simple',['Io '+i1+' '+ic+'.']);
     add(theme,neg+f1+' pas '+fc+'.','Non '+i1+' '+ic+'.',keys,
       ['Non',...extra],'long',['Io non '+i1+' '+ic+'.']);
     add(theme,'Est-ce que tu '+f2+' souvent '+fc+' ?',cap(i2)+' spesso '+ic+'?',keys,
       ['Spesso','Questions fermées',...extra],'long',['Tu '+i2+' spesso '+ic+'?',cap(i2)+' '+ic+' spesso?','Tu '+i2+' '+ic+' spesso?']);
     add(theme,'Ce matin, '+subj.toLowerCase()+f1+' '+fc+'.','Stamattina '+i1+' '+ic+'.',keys,
       ['Stamattina',...extra],'long',[cap(i1)+' '+ic+' stamattina.','Io '+i1+' '+ic+' stamattina.','Stamattina io '+i1+' '+ic+'.']);
   }
 }
 for (const [theme,fr,it,af,ai,keyString] of properties) {
   const keys=split(keyString);
   const req=['Le verbe essere au presente'];
   add(theme,fr+' est '+af+'.',it+' è '+ai+'.',keys,req,'simple');
   add(theme,'Est-ce que '+fr.toLowerCase()+' est '+af+' ?',it+' è '+ai+'?',keys,[...req,'Questions fermées'],'long');
   add(theme,fr+' n’est pas '+af+'.',it+' non è '+ai+'.',keys,[...req,'Non'],'long');
   if (!['rotto','aperto','chiuso','pieno','vuoto','nero','bianco','rosso','nuovo'].includes(keys[1]))
     add(theme,fr+' est très '+af+'.',it+' è molto '+ai+'.',keys,[...req,'Molto avec des adjectifs'],'long');
   add(theme,fr+' semble '+af+'.',it+' sembra '+ai+'.',keys,['Emploi de sembrare : avec des adjectifs'],'long');
   if (!['Émotions et personnalité','Santé','Relations et famille'].includes(theme)) {
     const fdet=fr.startsWith('Le ')?'Ce':fr.startsWith('La ')?'Cette':null;
     const idet=it.startsWith('Il ')?['Questo','Quel','Déterminant démonstratif : quel']:
       it.startsWith('Lo ')?['Questo','Quello','Déterminant démonstratif : quello']:
       it.startsWith('La ')?['Questa','Quella','Déterminant démonstratif : quello']:null;
     if (fdet && idet) {
       const fn=fr.slice(3), inn=it.slice(3);
       add(theme,fdet+' '+fn+'-ci est '+af+'.',idet[0]+' '+inn+' è '+ai+'.',keys,
         [...req,'Déterminant démonstratif : questo'],'simple');
       add(theme,fdet+' '+fn+'-là est '+af+'.',idet[1]+' '+inn+' è '+ai+'.',keys,
         [...req,idet[2]],'long');
     }
   }
 }
 for (const [theme,fr,it,uf,ui,pf,pi,keyString,concept] of positions) {
   const keys=split(keyString);
   add(theme,cap(fr)+' est '+pf+'.',cap(it)+' è '+pi+'.',keys,[concept,'Le verbe essere au presente'],'simple');
   add(theme,'Il y a '+uf+' '+pf+'.',"C’è "+ui+' '+pi+'.',keys,[concept,"C'è : existence"],'simple');
   add(theme,'Est-ce que '+fr+' est '+pf+' ?',cap(it)+' è '+pi+'?',keys,[concept,'Le verbe essere au presente','Questions fermées'],'long');
 }
 for (const [theme,fr,it,keys,concepts,difficulty,variants=''] of situations) {
   add(theme,fr,it,split(keys),split(concepts),difficulty,variants?split(variants):[]);
 }
 return exercises;
}
