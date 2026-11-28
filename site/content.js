// Tout le contenu de marque du site. Pour adapter le site à un client, on ne modifie que ce fichier et les photos.
// Établissement FICTIF : site de démonstration. Aucun prix chiffré (« Frais de scolarité sur demande »).
window.SITE = {
  nom: 'Les Cauris',
  nomComplet: 'Groupe Scolaire Les Cauris',
  type: 'Groupe scolaire',
  quartier: 'Angré, Cocody',
  ville: 'Abidjan',
  adresse: 'Rue des Fromagers, Angré 8e tranche, Cocody — Abidjan',
  whatsapp: '2250700000000',          // format international, sans espace ni +
  telephone: '07 00 00 00 00',
  email: 'contact@lescauris-demo.ci',
  secretariat: 'Secrétariat : lundi au vendredi, 7 h 30 – 17 h · samedi, 8 h – 12 h',
  annee: '2027-2028',
  badgeDemo: 'Site de démonstration',

  nav: [
    { label: "L'école", href: '#reponse' },
    { label: 'Cycles', href: '#cycles' },
    { label: 'Classes', href: '#classes' },
    { label: 'Calendrier', href: '#calendrier' },
    { label: 'Vie scolaire', href: '#vie' },
    { label: 'Contact', href: '#inscription' }
  ],
  navCta: 'Inscription',

  hero: {
    pastille: 'Inscriptions 2027-2028 ouvertes',
    titre: ['Apprendre.', 'Grandir.', 'Réussir.'],
    sousTitre: 'À Angré, une école qui suit chaque enfant de la petite section à la 3e.',
    cta: 'Inscrire mon enfant',
    cta2: "Visiter l'école",
    puces: ['Maternelle', 'Primaire', 'Collège'],
    defiler: 'Découvrir'
  },

  confiance: {
    phrase: 'Plus de 1 200 familles nous confient leurs enfants depuis 2011',
    matieres: ['Français', 'Mathématiques', 'Anglais dès la PS', 'Sciences', 'Informatique', 'Arts plastiques', 'Sport', 'Musique', 'Robotique', 'Lecture']
  },

  temoignage: {
    citation: "Mon fils est arrivé en CE1 en lisant à peine. Un an plus tard, il dévore les livres de la bibliothèque. Ici, les maîtres connaissent chaque enfant par son prénom, et on sait chaque semaine où il en est.",
    auteur: 'Mariam K.',
    role: "maman d'un élève de CM1"
  },

  problemes: {
    titre: ['Choisir une école', 'ne devrait pas être un pari'],
    cartes: [
      { titre: 'Classes surchargées', texte: "À 50 par classe, votre enfant devient un numéro. Les plus discrets décrochent sans que personne ne le voie.", anim: 'classe', couleur: 'peche' },
      { titre: 'Suivi flou', texte: "On découvre les difficultés au bulletin, trois mois trop tard. Entre-temps, rien n'a été rattrapé.", anim: 'suivi', couleur: 'ciel' },
      { titre: 'Journées trop longues', texte: "Embouteillages, repas improvisés, attente devant le portail : la fatigue finit par peser sur les notes.", anim: 'journee', couleur: 'lilas' }
    ]
  },

  reponse: {
    kicker: 'NOTRE RÉPONSE',
    titre: ['Une école à taille humaine,', 'organisée pour les familles'],
    tuiles: [
      { id: 'effectif', titre: '25 élèves maximum par classe', texte: "Chaque enseignant connaît le rythme de chaque enfant. Les élèves en difficulté ont du soutien deux fois par semaine.", chiffre: '25', legende: 'élèves max.' },
      { id: 'carnet', titre: 'Le carnet de liaison sur WhatsApp', texte: "Devoirs, absences, notes et petites victoires : vous êtes informés chaque semaine, sans attendre le bulletin.", groupe: 'CM1 B', statut: 'en ligne' },
      { id: 'car', titre: 'Cantine et car de ramassage', texte: "Repas chauds préparés sur place et 4 circuits de ramassage, matin et soir.", arrets: ['Angré', 'Riviera', 'Deux-Plateaux', 'Palmeraie'] },
      { id: 'activites', titre: 'Anglais, robotique et sport', texte: "Anglais dès la petite section, club de robotique au collège, natation et football chaque semaine." }
    ],
    messages: [
      { de: 'ecole', texte: 'Bonjour ! Awa a eu 17/20 en dictée aujourd’hui 🎉' },
      { de: 'parent', texte: 'Merci beaucoup, elle va être fière !' },
      { de: 'ecole', texte: 'Rappel : sortie au musée vendredi, prévoir une casquette.' }
    ]
  },

  cycles: {
    kicker: 'NOS CYCLES',
    titre: ['De la petite section', 'au BEPC, un même fil'],
    liste: [
      {
        id: 'maternelle', nom: 'Maternelle', niveaux: 'PS · MS · GS — de 3 à 5 ans', photo: 'images/cycle-maternelle.jpg',
        texte: "Des classes lumineuses, des coins de jeu et d'éveil, une ATSEM par classe. On apprend à vivre ensemble, à parler, à manipuler… et déjà quelques mots d'anglais.",
        points: ['Éveil, motricité, pré-lecture', 'Anglais par le jeu, 3 fois par semaine', 'Sieste et goûter encadrés'],
        carte: { type: 'journee', titre: "Une journée en moyenne section", etiquette: "Aujourd'hui", lignes: [['7 h 30', 'Accueil en musique'], ['8 h 30', 'Langage et comptines'], ['10 h 00', 'Récréation'], ['10 h 30', 'Atelier peinture'], ['12 h 00', 'Déjeuner, puis sieste'], ['14 h 30', 'English time'], ['16 h 30', 'Sortie ou garderie']] }
      },
      {
        id: 'primaire', nom: 'Primaire', niveaux: 'CP1 · CP2 · CE1 · CE2 · CM1 · CM2 — de 6 à 11 ans', photo: 'images/cycle-primaire.jpg',
        texte: "Lire, écrire, compter avec méthode. Une évaluation chaque semaine, des cours de soutien gratuits et une préparation sérieuse au CEPE et à l'entrée en 6e.",
        points: ['Soutien deux fois par semaine', 'Bibliothèque et heure du conte', 'Préparation au CEPE dès le CM1'],
        carte: { type: 'bulletin', titre: 'Bulletin — CM1', etiquette: 'Trimestre 1', lignes: [['Français', 15.5], ['Mathématiques', 17], ['Sciences', 14.5], ['Anglais', 16], ['Histoire-géo', 15]], moyenne: 15.6 }
      },
      {
        id: 'college', nom: 'Collège', niveaux: '6e · 5e · 4e · 3e — de 11 à 15 ans', photo: 'images/cycle-college.jpg',
        texte: "Des professeurs par matière, un laboratoire de sciences, une salle informatique et des devoirs surveillés jusqu'à 18 h. Objectif : le BEPC et une seconde choisie.",
        points: ['Laboratoire et salle informatique', 'Devoirs surveillés jusqu’à 18 h', 'Club de robotique et de débat'],
        carte: { type: 'resultats', titre: 'Nos résultats', etiquette: 'Session 2026', chiffre: 97, legende: "d'admis au BEPC", detail: '58 candidats · 21 mentions' }
      }
    ],
    bouton: 'Demander le programme'
  },

  classes: {
    kicker: 'RENTRÉE 2027-2028',
    titre: ['Classes et', 'places disponibles'],
    intro: 'Les places sont attribuées dans l’ordre des dossiers complets. Réservez une place, nous vous rappelons sous 24 h.',
    filtres: [
      { id: 'tout', label: 'Tout' },
      { id: 'maternelle', label: 'Maternelle' },
      { id: 'primaire', label: 'Primaire' },
      { id: 'college', label: 'Collège' }
    ],
    frais: 'Frais de scolarité sur demande',
    bouton: 'Réserver une place',
    complet: "Liste d'attente",
    liste: [
      { cycle: 'maternelle', nom: 'Petite section', court: 'PS', age: '3 ans', places: 6, total: 25, horaires: '7 h 30 – 12 h · garderie l’après-midi' },
      { cycle: 'maternelle', nom: 'Moyenne section', court: 'MS', age: '4 ans', places: 3, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'maternelle', nom: 'Grande section', court: 'GS', age: '5 ans', places: 2, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours préparatoire 1', court: 'CP1', age: '6 ans', places: 8, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours préparatoire 2', court: 'CP2', age: '7 ans', places: 0, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours élémentaire 1', court: 'CE1', age: '8 ans', places: 4, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours élémentaire 2', court: 'CE2', age: '9 ans', places: 1, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours moyen 1', court: 'CM1', age: '10 ans', places: 5, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'primaire', nom: 'Cours moyen 2', court: 'CM2', age: '11 ans', places: 2, total: 25, horaires: '7 h 30 – 16 h 30' },
      { cycle: 'college', nom: 'Sixième', court: '6e', age: '11-12 ans', places: 9, total: 25, horaires: '7 h 30 – 17 h · étude jusqu’à 18 h' },
      { cycle: 'college', nom: 'Cinquième', court: '5e', age: '12-13 ans', places: 3, total: 25, horaires: '7 h 30 – 17 h · étude jusqu’à 18 h' },
      { cycle: 'college', nom: 'Quatrième', court: '4e', age: '13-14 ans', places: 0, total: 25, horaires: '7 h 30 – 17 h · étude jusqu’à 18 h' },
      { cycle: 'college', nom: 'Troisième', court: '3e', age: '14-15 ans', places: 2, total: 25, horaires: '7 h 30 – 17 h · étude jusqu’à 18 h' }
    ]
  },

  calendrier: {
    kicker: "L'ANNÉE AUX CAURIS",
    titre: ['Les dates', 'à ne pas manquer'],
    moisDepart: '2026-12',     // premier mois affiché (AAAA-MM)
    types: [
      { id: 'tout', label: 'Tout' },
      { id: 'inscriptions', label: 'Inscriptions', couleur: '#FFB46B' },
      { id: 'portes', label: 'Portes ouvertes', couleur: '#7CC4A4' },
      { id: 'examens', label: 'Examens', couleur: '#8FA8FF' },
      { id: 'vacances', label: 'Vacances', couleur: '#F2C94C' },
      { id: 'evenements', label: 'Événements', couleur: '#E58BB4' }
    ],
    rappel: 'Me le rappeler sur WhatsApp',
    evenements: [
      { date: '2026-12-05', type: 'portes', titre: 'Journée portes ouvertes', detail: 'Visite des classes, rencontre avec les enseignants · 9 h – 13 h' },
      { date: '2026-12-12', type: 'evenements', titre: 'Kermesse de Noël', detail: 'Stands des classes, spectacle de la maternelle · dès 15 h' },
      { date: '2026-12-16', type: 'evenements', titre: 'Remise des bulletins', detail: '1er trimestre · rencontres parents-enseignants' },
      { date: '2026-12-19', fin: '2027-01-04', type: 'vacances', titre: 'Vacances de Noël', detail: 'Reprise des cours le lundi 4 janvier' },
      { date: '2027-01-16', type: 'inscriptions', titre: "Tests d'admission — session 1", detail: 'Du CP1 à la 3e · sur rendez-vous' },
      { date: '2027-01-30', type: 'evenements', titre: 'Carnaval des Cauris', detail: 'Défilé costumé dans le quartier' },
      { date: '2027-02-06', type: 'portes', titre: 'Journée portes ouvertes', detail: 'Ateliers découverte pour les enfants · 9 h – 13 h' },
      { date: '2027-02-15', fin: '2027-02-17', type: 'examens', titre: 'BEPC blanc', detail: 'Classes de 3e · conditions réelles d’examen' },
      { date: '2027-02-24', type: 'examens', titre: 'CEPE blanc', detail: 'Classes de CM2' },
      { date: '2027-03-13', type: 'evenements', titre: 'Journée des sciences', detail: 'Expériences présentées par les collégiens' },
      { date: '2027-03-27', fin: '2027-04-05', type: 'vacances', titre: 'Congés de Pâques', detail: 'Reprise le mardi 6 avril' },
      { date: '2027-04-17', type: 'inscriptions', titre: "Tests d'admission — session 2", detail: 'Du CP1 à la 3e · sur rendez-vous' },
      { date: '2027-05-08', type: 'evenements', titre: 'Journée sportive', detail: 'Tournois inter-classes, course relais' },
      { date: '2027-05-29', type: 'inscriptions', titre: 'Date limite des dossiers', detail: 'Pour la rentrée 2027-2028' },
      { date: '2027-06-26', type: 'evenements', titre: "Fête de fin d'année", detail: 'Remise des prix et spectacle' },
      { date: '2027-09-13', type: 'evenements', titre: 'Rentrée des classes', detail: 'Année 2027-2028 · accueil des parents en PS' }
    ]
  },

  chiffres: [
    { valeur: 15, suffixe: ' ans', legende: "d'existence à Angré" },
    { valeur: 97, suffixe: ' %', legende: "d'admis au BEPC 2026" },
    { valeur: 25, suffixe: '', legende: 'élèves maximum par classe' },
    { valeur: 32, suffixe: '', legende: 'enseignants diplômés' }
  ],
  chiffresNote: 'Chiffres fictifs — établissement de démonstration',

  vie: {
    kicker: 'VIE SCOLAIRE',
    titre: ['Un campus pensé', 'pour bien apprendre'],
    photos: [
      { src: 'images/vie-classe.jpg', legende: 'Salles de classe ventilées', taille: 'large' },
      { src: 'images/vie-bibliotheque.jpg', legende: 'Bibliothèque de 4 000 livres', taille: 'haute' },
      { src: 'images/vie-labo.jpg', legende: 'Laboratoire de sciences' },
      { src: 'images/vie-cour.jpg', legende: 'Sorties pédagogiques' },
      { src: 'images/vie-informatique.jpg', legende: 'Salle informatique' },
      { src: 'images/vie-cantine.jpg', legende: 'Cantine : repas cuisinés sur place' },
      { src: 'images/vie-sport.jpg', legende: 'Terrain de sport', taille: 'large' },
      { src: 'images/vie-jeux.jpg', legende: "Coin d'éveil en maternelle" },
      { src: 'images/detail-peinture.jpg', legende: "Ateliers d'arts plastiques" }
    ]
  },

  avis: {
    kicker: 'AVIS DES PARENTS',
    note: '4,9',
    noteSur: 'sur 5 · 186 avis de parents (fictifs)',
    liste: [
      { texte: "Les petits effectifs changent tout. Ma fille, très timide, prend enfin la parole en classe.", auteur: 'Aminata D.', role: 'maman en CE2' },
      { texte: "Le car passe à 6 h 50 devant chez nous à la Riviera. Fini les embouteillages du matin.", auteur: 'Serge K.', role: 'papa en 5e et en CP2' },
      { texte: "Les messages chaque vendredi sur WhatsApp : on sait exactement quoi revoir le week-end.", auteur: 'Fatou B.', role: 'maman en CM2' },
      { texte: "Mon fils a eu son BEPC avec mention. Les devoirs surveillés jusqu'à 18 h ont beaucoup aidé.", auteur: 'Yao A.', role: 'papa d’un ancien élève de 3e' },
      { texte: "Une maternelle propre, colorée, avec des maîtresses patientes. Mon fils pleure… quand il faut rentrer !", auteur: 'Christelle N.', role: 'maman en MS' }
    ]
  },

  inscription: {
    kicker: 'INSCRIPTION',
    titre: ['Inscrire votre enfant', 'en 4 étapes'],
    etapes: [
      { titre: "Visite de l'école", texte: 'Sur rendez-vous ou lors d’une journée portes ouvertes.' },
      { titre: 'Dépôt du dossier', texte: 'Extrait de naissance, derniers bulletins, 2 photos, carnet de vaccination.' },
      { titre: "Test d'admission", texte: 'Du CP1 à la 3e : français et mathématiques, 1 h 30.' },
      { titre: 'Confirmation', texte: 'Réponse sous 72 h et réservation de la place.' }
    ],
    form: {
      titre: 'Demande d’inscription',
      parent: 'Nom du parent',
      enfant: "Prénom de l'enfant",
      classe: 'Classe souhaitée',
      message: 'Message (facultatif)',
      bouton: 'Envoyer sur WhatsApp',
      note: 'Votre demande s’ouvre dans WhatsApp, prête à envoyer.'
    }
  },

  faq: {
    kicker: 'QUESTIONS FRÉQUENTES',
    titre: ['Vos questions,', 'nos réponses'],
    autre: 'Une autre question ? Le secrétariat vous répond sur WhatsApp, du lundi au samedi.',
    bouton: 'Poser ma question',
    liste: [
      { q: 'À partir de quel âge mon enfant peut-il entrer en petite section ?', r: "Dès 3 ans révolus au 31 décembre de l'année de la rentrée. Une adaptation progressive est proposée la première semaine." },
      { q: "Quels documents faut-il pour le dossier d'inscription ?", r: "Un extrait d'acte de naissance, les deux derniers bulletins, deux photos d'identité, le carnet de vaccination et, pour le collège, le certificat de sortie de l'école précédente." },
      { q: "Comment se passe le test d'admission ?", r: "Du CP1 à la 3e, un test de français et de mathématiques d'1 h 30, suivi d'un court entretien avec l'enfant et ses parents. Il sert à bien placer l'enfant, pas à l'écarter." },
      { q: 'Proposez-vous le transport et la cantine ?', r: "Oui : 4 circuits de car (Angré, Riviera, Deux-Plateaux, Palmeraie) et une cantine qui cuisine sur place chaque jour. Les deux sont facultatifs." },
      { q: 'Quels sont les moyens de paiement ?', r: "Mobile Money, virement bancaire ou espèces au secrétariat. La scolarité peut être réglée en trois versements. Les frais sont communiqués sur demande." },
      { q: 'Y a-t-il des activités après les cours ?', r: "Oui : football, natation, danse, robotique, échecs et club de lecture, de 16 h 30 à 18 h selon les jours." }
    ]
  },

  final: {
    titre: ['Une place pour votre enfant', 'à la rentrée ?'],
    texte: 'Les classes de 25 se remplissent vite. Écrivez-nous, nous vous répondons dans l’heure.',
    bouton: 'Inscrire mon enfant',
    photos: ['images/detail-pomme.jpg', 'images/detail-sac-orange.jpg', 'images/detail-crayons.jpg', 'images/detail-lettres.jpg']
  },

  footer: {
    phrase: 'Une école à taille humaine, au cœur d’Angré.',
    colonnes: [
      { titre: "L'école", liens: [['Notre réponse', '#reponse'], ['Vie scolaire', '#vie'], ['Avis des parents', '#avis']] },
      { titre: 'Cycles', liens: [['Maternelle', '#cycles'], ['Primaire', '#cycles'], ['Collège', '#cycles']] },
      { titre: 'Infos pratiques', liens: [['Classes et places', '#classes'], ['Calendrier', '#calendrier'], ['Questions fréquentes', '#faq']] }
    ],
    mention: 'Site de démonstration — établissement fictif. Photos : Unsplash.'
  },

  whatsappMessages: {
    general: "Bonjour, je souhaite des informations sur l'inscription aux Cauris.",
    visite: "Bonjour, je souhaite visiter l'école Les Cauris. Quels sont vos créneaux ?",
    programme: 'Bonjour, pouvez-vous m’envoyer le programme du cycle : ',
    place: 'Bonjour, je souhaite réserver une place en ',
    attente: "Bonjour, je souhaite inscrire mon enfant sur la liste d'attente en ",
    inscription: 'Bonjour, je souhaite inscrire mon enfant aux Cauris.',
    rappel: 'Bonjour, pouvez-vous me rappeler cette date : '
  }
};
