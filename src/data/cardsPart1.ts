import { StudyCard } from '../types';

export const CARDS_PART_1: StudyCard[] = [
  // ===========================================================================
  // PILIER 1 : IDENTITÉ, MISSIONS & COMPÉTENCES DU CPE (12 cartes)
  // ===========================================================================
  {
    id: 'cpe-01',
    category: 'missions-identite',
    subTheme: 'Circulaire des missions du CPE',
    difficulty: 1,
    question: 'Quels sont les 3 grands domaines de responsabilités du CPE définis par la circulaire n° 2015-139 du 10 août 2015 ?',
    answer: `La circulaire du 10 août 2015 abroge celle de 1982 et structure l'action du CPE autour de **3 domaines complémentaires** :
1. **La politique éducative de l'établissement** : contribution à l'élaboration et au suivi du volet éducatif du projet d'établissement, climat scolaire, citoyenneté, règlement intérieur.
2. **Le suivi individuel et collectif des élèves** : suivi pédagogique et éducatif en lien avec les enseignants, assiduité, lutte contre le décrochage, accompagnement du parcours de l'élève.
3. **L'organisation de la vie scolaire** : animation et encadrement de l'équipe de vie scolaire (AED), organisation des espaces et des temps hors classe, sécurité et continuité éducative.`,
    keywords: ['Circulaire du 10 août 2015', 'Politique éducative', 'Suivi individuel et collectif', 'Organisation de la vie scolaire', 'Continuité éducative'],
    juryTip: 'À l’écrit comme à l’oral, cite toujours l’intitulé exact de ces 3 domaines pour structurer ton analyse du positionnement du CPE.',
    qcm: {
      options: [
        '1. La politique éducative de l’établissement / 2. Le suivi individuel et collectif des élèves / 3. L’organisation de la vie scolaire',
        '1. La sécurité des locaux / 2. L’application des sanctions disciplinaires / 3. La gestion administrative des absences',
        '1. L’animation pédagogique des cours / 2. L’orientation post-bac / 3. La présidence du conseil de discipline',
        '1. Le contrôle des enseignants / 2. La gestion budgétaire de l’EPLE / 3. L’encadrement des AESH uniquement'
      ],
      correctIndex: 0,
      explanation: 'La circulaire n° 2015-139 du 10 août 2015 remplace les 3 domaines de 1982 (fonctionnement de l’établissement, collaboration avec le personnel enseignant, animation éducative) par : 1) Politique éducative de l’établissement, 2) Suivi individuel et collectif des élèves, 3) Organisation de la vie scolaire.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 - Missions des conseillers principaux d’éducation',
      type: 'circulaire',
      summary: 'Texte de référence absolu définissant l’identité professionnelle et les 3 domaines d’action du CPE.',
      url: 'https://www.education.gouv.fr/bo/15/Hebdo31/MENH1517556C.htm'
    }
  },
  {
    id: 'cpe-02',
    category: 'missions-identite',
    subTheme: 'Définition statutaire du CPE',
    difficulty: 1,
    question: 'Comment l’article 4 du décret statutaire n° 70-738 du 12 août 1970 (modifié) définit-il la mission fondamentale des CPE ?',
    answer: `L'article 4 du décret du 12 août 1970 énonce la phrase célèbre à connaître par cœur :
**« Sous l'autorité du chef d'établissement et éventuellement de son adjoint, les conseillers principaux d'éducation exercent leurs responsabilités éducatives dans l'organisation et l'animation de la vie scolaire, organisent le service et contrôlent les activités des personnels chargés des tâches de surveillance. Ils sont associés aux personnels enseignants pour assurer le suivi individuel des élèves et procéder à leur évaluation. En collaboration avec les personnels enseignants et d'orientation, ils contribuent à conseiller les élèves dans le choix de leur projet d'orientation. »**
La circulaire de 2015 résume leur finalité : *« placer les adolescents dans les meilleures conditions de vie individuelle et collective, de réussite scolaire et d'épanouissement personnel »*.`,
    keywords: ['Décret du 12 août 1970', 'Sous l’autorité du chef d’établissement', 'Responsabilités éducatives', 'Suivi individuel et évaluation', 'Meilleures conditions de réussite et d’épanouissement'],
    juryTip: 'Placer la citation exacte « placer les adolescents dans les meilleures conditions de vie individuelle et collective, de réussite scolaire et d’épanouissement personnel » en introduction de dissertation ou d’exposé oral est très valorisé.',
    qcm: {
      options: [
        'Le décret n° 70-738 du 12 août 1970 (modifié en 1989 et 2002)',
        'La loi d’orientation de 1882 dite loi Jules Ferry',
        'Le décret du 30 août 1985 relatif aux EPLE',
        'La loi du 11 février 2005 sur l’égalité des droits et des chances'
      ],
      correctIndex: 0,
      explanation: 'Le corps des CPE a été créé par le décret n° 70-738 du 12 août 1970 relatif au statut particulier des conseillers principaux et conseillers d’éducation (enrichi en 1989 pour intégrer l’évaluation et l’orientation).'
    },
    source: {
      title: 'Décret n° 70-738 du 12 août 1970 relatif au statut particulier des CPE (Article 4)',
      type: 'decret',
      summary: 'Texte fondateur du corps des CPE, définissant leur position hiérarchique et leurs missions statutaires.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000499848'
    }
  },
  {
    id: 'cpe-03',
    category: 'missions-identite',
    subTheme: 'Référentiel de compétences 2013',
    difficulty: 2,
    question: 'Comment s’organise le référentiel des compétences professionnelles des métiers du professorat et de l’éducation (arrêté du 1er juillet 2013) pour le CPE ?',
    answer: `Le référentiel du **1er juillet 2013** distingue deux ensembles pour le CPE :
1. **14 compétences communes à tous les professeurs et personnels d'éducation** (C1 à C14) : faire partager les valeurs de la République (C1), inscrire son action dans le cadre des principes fondamentaux du système éducatif (C2), connaître les élèves (C3), prendre en compte la diversité (C4), accompagner les élèves (C5), agir en éducateur responsable et selon des principes éthiques (C6), maîtriser la langue française (C7), utiliser une langue vivante (C8), intégrer le numérique (C9), coopérer au sein d'une équipe (C10), contribuer à l'action de la communauté éducative (C11), coopérer avec les parents (C12), coopérer avec les partenaires (C13), s'engager dans une démarche de développement professionnel (C14).
2. **8 compétences spécifiques aux CPE** (C1 à C8) :
   - **C1** : Organiser les conditions de vie des élèves dans l'établissement, leur sécurité, la qualité de l'organisation matérielle et la gestion du temps.
   - **C2** : Garantir, en lien avec les autres personnels, le respect des règles de vie et de droit dans l'établissement.
   - **C3** : Impulser et coordonner le volet éducatif du projet d'établissement.
   - **C4** : Assurer la responsabilité de l'organisation et de l'animation de l'équipe de vie scolaire.
   - **C5** : Accompagner le parcours de l'élève sur les plans pédagogique et éducatif.
   - **C6** : Accompagner les élèves, notamment dans leur formation à une citoyenneté participative.
   - **C7** : Participer à la construction des parcours des élèves.
   - **C8** : Travailler dans une équipe pédagogique.`,
    keywords: ['Arrêté du 1er juillet 2013', '14 compétences communes', '8 compétences spécifiques CPE', 'Volet éducatif du projet d’établissement', 'Citoyenneté participative'],
    juryTip: 'Le jury adore demander à l’oral : « Quelle compétence du référentiel de 2013 mobilisez-vous dans cette situation ? » Connais les 8 compétences spécifiques C1 à C8 !',
    qcm: {
      options: [
        '14 compétences communes à tous les professeurs et personnels d’éducation + 8 compétences spécifiques aux CPE',
        '10 compétences communes + 10 compétences disciplinaires',
        '7 compétences de vie scolaire + 5 compétences administratives',
        'Uniquement 8 compétences spécifiques créées en 2015'
      ],
      correctIndex: 0,
      explanation: 'L’arrêté du 1er juillet 2013 fonde une culture commune entre enseignants et CPE grâce aux 14 compétences communes, complétées par 8 compétences propres au métier de CPE.'
    },
    source: {
      title: 'Arrêté du 1er juillet 2013 - Référentiel des compétences professionnelles des métiers du professorat et de l’éducation',
      type: 'institutionnel',
      summary: 'Socle de la culture commune enseignants / CPE et grille d’évaluation du concours.',
      url: 'https://www.education.gouv.fr/bo/13/Hebdo30/MENH1315928A.htm'
    }
  },
  {
    id: 'cpe-04',
    category: 'missions-identite',
    subTheme: 'Histoire du métier de CPE',
    difficulty: 2,
    question: 'Quelles sont les grandes dates historiques du passage du Surveillant Général ("Surgé") au Conseiller Principal d’Éducation (CPE) ?',
    answer: `L'évolution historique marque le passage d'une logique de **contrôle/discipline** à une logique **d'éducation et d'accompagnement** :
- **1847** : Création officielle de la fonction de **Surveillant général** ("Surgé") dans les lycées, chargé du maintien de l'ordre et de la discipline.
- **1965 (Circulaire Fouché)** : Amorçage d'un tournant éducatif (« la discipline n'est plus une fin en soi mais un moyen au service de l'éducation »).
- **Mai 1968** : Remise en cause de l'autoritarisme scolaire ; les surveillants généraux revendiquent un rôle éducatif et d'animation.
- **12 août 1970 (Décret n° 70-738)** : Disparition des surveillants généraux et création des **CE (Conseillers d'Éducation)** en collège et **CPE** en lycée.
- **1972 (1re circulaire des missions)** : Définit l'animation éducative et la sécurité morale et physique.
- **28 octobre 1982 (2e circulaire des missions)** : Structure le métier en 3 domaines (fonctionnement, collaboration avec les enseignants, animation éducative).
- **1989 (Loi Jospin & modification statutaire)** : Le CPE est associé à l'**évaluation** et au **projet d'orientation** des élèves ; extinction progressive des CE au profit d'un corps unique de CPE (catégorie A).
- **10 août 2015 (3e circulaire des missions)** : Consacre le CPE comme concepteur de la politique éducative, acteur du climat scolaire et du suivi des parcours.`,
    keywords: ['1847 Surveillant général', 'Décret du 12 août 1970', 'Circulaire de 1972', 'Circulaire de 1982', 'Circulaire du 10 août 2015'],
    qcm: {
      options: [
        '1847 (Surveillant général) -> 1970 (Création du corps des CE/CPE) -> 1972 / 1982 / 2015 (les 3 circulaires de missions)',
        '1882 (Loi Ferry) -> 1945 (Création des CPE) -> 2005 (Suppression de la vie scolaire)',
        '1905 (Surveillant laïc) -> 1985 (Création du CPE avec l’EPLE) -> 2013 (Première circulaire de missions)',
        '1968 (Création du Surgé) -> 1995 (Création du CPE) -> 2020 (Seule circulaire de missions)'
      ],
      correctIndex: 0,
      explanation: 'Le surveillant général naît en 1847, devient CE/CPE par le décret du 12 août 1970, et ses missions ont été précisées par trois grandes circulaires : 1972, 1982 et le 10 août 2015.'
    },
    source: {
      title: 'Décret n° 70-738 du 12 août 1970 & Circulaires de 1972, 1982 et 2015',
      type: 'institutionnel',
      summary: 'Repères historiques indispensables sur la professionnalisation et la mutation éducative du métier de CPE.'
    }
  },
  {
    id: 'cpe-05',
    category: 'missions-identite',
    subTheme: 'Temps de travail et obligations de service',
    difficulty: 2,
    question: 'Quelles sont les obligations réglementaires de service (temps de travail) d’un CPE à temps plein ?',
    answer: `Selon le décret n° 2000-815 (ARTT) et l'arrêté du 4 septembre 2002 :
- Le temps de travail hebdomadaire du CPE est de **40 heures et 40 minutes** réparties sur **39 semaines** (36 semaines de présence des élèves + 3 semaines hors présence des élèves : 1 semaine après la sortie, 1 semaine avant la rentrée, et jusqu'à 1 semaine pendant les petites vacances).
- Ce service hebdomadaire de 40h40 se décompose en :
  - **35 heures** inscrites dans l'emploi du temps pour l'exercice des missions en établissement.
  - **4 heures** laissées sous la responsabilité du CPE pour l'organisation de ses missions (recherches, préparation, suivi de projets).
  - **1 heure 40** correspondant à un forfait de pause quotidienne de 20 minutes (intégrée au temps de travail lorsque le service est continu d'au moins 6 heures).`,
    keywords: ['35h + 4h + 1h40', '40h40 hebdomadaires', '39 semaines', 'Arrêté du 4 septembre 2002', '3 semaines de permanence'],
    qcm: {
      options: [
        '35h en emploi du temps + 4h laissées à l’initiative du CPE pour l’organisation de ses missions (plus 20 min de pause quotidienne incluse), sur 39 semaines',
        '18h de présence devant élèves comme les professeurs certifiés, sur 36 semaines',
        '45h hebdomadaires imposées par le chef d’établissement sur 42 semaines',
        '32h fixes au bureau de la vie scolaire sans permanence pendant les vacances'
      ],
      correctIndex: 0,
      explanation: 'L’arrêté du 4 septembre 2002 fixe un cycle de 39 semaines (36 semaines scolaires + 3 semaines de permanence administrative) avec 35h inscrites à l’emploi du temps et 4h laissées sous la responsabilité du CPE.'
    },
    source: {
      title: 'Arrêté du 4 septembre 2002 portant application du décret n° 2000-815 aux personnels d’éducation',
      type: 'institutionnel',
      summary: 'Texte réglementant le temps de travail hebdomadaire et annuel des CPE.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000774746'
    }
  },
  {
    id: 'cpe-06',
    category: 'missions-identite',
    subTheme: 'Management de l’équipe de vie scolaire (AED)',
    difficulty: 2,
    question: 'Quel est le statut des Assistants d’Éducation (AED) et quel est le rôle exact du CPE à leur égard ?',
    answer: `1. **Statut des AED** (créés par la loi du 30 avril 2003, décret du 6 juin 2003, et pouvant accéder au **CDI** après 6 ans depuis la loi du 2 mars 2022 et le décret d'août 2022) :
   - Ce sont des agents contractuels de droit public recrutés par le **chef d'établissement** (qui est leur supérieur hiérarchique direct et signataire du contrat).
   - Leur service annuel est de **1 607 heures** sur 39 à 45 semaines (avec un **crédit de 200 heures** annuelles de formation pour un temps plein s'ils poursuivent des études).
2. **Rôle du CPE** (Compétence spécifique C4 du référentiel 2013 & Domaine 3 de la circulaire de 2015) :
   - Le CPE est **chef de service fonctionnel** : il est associé au recrutement, assure leur **formation** à la prise de poste, élabore leurs **emplois du temps**, anime et coordonne l'équipe au quotidien, veille à la cohérence des pratiques éducatives et réalise les bilans d'activité.`,
    keywords: ['Loi du 30 avril 2003', 'Décret du 6 juin 2003', '1607 heures', 'Crédit de 200h de formation', 'Autorité fonctionnelle du CPE'],
    juryTip: 'Attention au piège juridique : le chef d’établissement est l’employeur et supérieur hiérarchique des AED ; le CPE exerce une autorité fonctionnelle d’organisation, d’animation et de contrôle du service.',
    qcm: {
      options: [
        'Le chef d’établissement est leur employeur et supérieur hiérarchique ; le CPE organise, anime, forme et contrôle fonctionnellement leur service',
        'Le CPE est l’employeur légal des AED, signe leurs contrats et peut les licencier seul sans l’accord du chef d’établissement',
        'Les AED dépendent hiérarchiquement du gestionnaire (adjoint gestionnaire) de l’EPLE',
        'Les AED sont des fonctionnaires titulaires gérés directement par le rectorat sans lien avec le CPE'
      ],
      correctIndex: 0,
      explanation: 'Le chef d’établissement recrute et signe le contrat des AED. Le CPE (art. 4 du décret de 1970 et circulaire de 2015) organise le service, anime l’équipe, forme les AED et contrôle leurs activités sous l’autorité du chef d’établissement.'
    },
    source: {
      title: 'Décret n° 2003-484 du 6 juin 2003 fixant les conditions de recrutement et d’emploi des assistants d’éducation',
      type: 'decret',
      summary: 'Cadre statutaire des AED (recrutement, missions, 1607h, crédit d’heures formation, CDI depuis 2022).',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000237943'
    }
  },
  {
    id: 'cpe-07',
    category: 'missions-identite',
    subTheme: 'Positionnement professionnel : la ligne de crête',
    difficulty: 2,
    question: 'Comment définir la posture du CPE au sein de l’EPLE entre l’équipe de direction et l’équipe pédagogique ?',
    answer: `Le CPE occupe une **position charnière** (souvent qualifiée d'interface ou de médiateur institutionnel) :
- **Ni personnel de direction, ni enseignant devant une classe**, le CPE est un **concepteur de son activité** (catégorie A) placé sous l'autorité du chef d'établissement.
- **Membre de l'équipe pédagogique élargie** (Code de l'éducation, art. D332-4) : il travaille en complémentarité avec les professeurs (suivi individuel, conseils de classe, projets communs) sans rapport hiérarchique avec eux.
- **Conseiller technique de la direction** sur le volet éducatif : il participe aux réunions de direction/coordination pour éclairer la politique éducative, le climat scolaire et le suivi des élèves, tout en veillant à ne pas être réduit à un rôle purement disciplinaire ou de "bras armé" répressif.`,
    keywords: ['Position charnière', 'Interface et médiation', 'Concepteur de son activité', 'Complémentarité pédagogique', 'Conseiller technique éducatif'],
    qcm: {
      options: [
        'Le CPE est un personnel d’éducation de catégorie A en position d’interface : sous l’autorité du chef d’établissement, conseiller sur la politique éducative et partenaire à égalité des enseignants',
        'Le CPE fait statutairement partie du corps des personnels de direction (Perdir) et est le supérieur hiérarchique des professeurs principaux',
        'Le CPE est subordonné aux professeurs principaux qui lui dictent les punitions à exécuter',
        'Le CPE est uniquement un personnel administratif chargé de la saisie informatique des absences'
      ],
      correctIndex: 0,
      explanation: 'Le CPE n’est pas un personnel de direction (Perdir) et n’a pas d’autorité hiérarchique sur les enseignants : leur relation repose sur la coopération et la complémentarité pédagogique et éducative.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 & Référentiel de compétences du 1er juillet 2013 (C10, C11, C8 spécifique)',
      type: 'circulaire',
      summary: 'Explicite le rôle de pivot du CPE entre direction, enseignants, élèves et familles.'
    }
  },
  {
    id: 'cpe-08',
    category: 'missions-identite',
    subTheme: 'Déontologie des fonctionnaires',
    difficulty: 2,
    question: 'Quelles sont les principales obligations déontologiques du CPE en tant que fonctionnaire de l’État (Code général de la fonction publique) ?',
    answer: `En vertu du **Code général de la fonction publique (CGFP)** (qui a codifié la loi Le Pors du 13 juillet 1983 et la loi Déontologie du 20 avril 2016), le CPE est soumis à :
1. **L'obligation de dignité, d'impartialité, d'intégrité et de probité** (Art. L121-1).
2. **L'obligation de neutralité et le respect du principe de laïcité** (Art. L121-2) : interdiction absolue de manifester ses opinions religieuses, politiques ou philosophiques dans l'exercice de ses fonctions, et égalité de traitement des usagers.
3. **Le devoir de réserve** (jurisprudentiel) : mesure dans l'expression publique de ses opinions pour ne pas porter atteinte à la considération du service public.
4. **Le secret professionnel et la discrétion professionnelle** (Art. L121-6 et L121-7) : protection des informations confidentielles concernant les élèves et leurs familles (sauf cas de danger / Art. 40 CPP).
5. **L'obligation d'obéissance hiérarchique** (Art. L121-10), sauf si l'ordre donné est manifestement illégal et de nature à compromettre gravement un intérêt public.`,
    keywords: ['Code général de la fonction publique', 'Neutralité et Laïcité', 'Discrétion et secret professionnel', 'Devoir de réserve', 'Obéissance hiérarchique'],
    qcm: {
      options: [
        'Neutralité, laïcité, impartialité, probité, discrétion professionnelle, secret professionnel, devoir de réserve et obéissance hiérarchique',
        'Liberté d’afficher ses convictions politiques et religieuses devant les élèves au nom de la liberté d’expression',
        'Secret médical absolu identique à celui des médecins, interdisant de parler au chef d’établissement',
        'Indépendance totale vis-à-vis du chef d’établissement grâce à la liberté pédagogique'
      ],
      correctIndex: 0,
      explanation: 'Le CPE, fonctionnaire d’État, est tenu aux obligations statutaires du Code général de la fonction publique (neutralité, laïcité, probité, discrétion, obéissance hiérarchique) ainsi qu’au devoir de réserve.'
    },
    source: {
      title: 'Code général de la fonction publique (Articles L121-1 à L121-11) & Loi du 13 juillet 1983 (dite loi Le Pors)',
      type: 'code',
      summary: 'Socle déontologique de tout agent public de l’Éducation nationale.',
      url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000044416551'
    }
  },
  {
    id: 'cpe-09',
    category: 'missions-identite',
    subTheme: 'Projet de vie scolaire et volet éducatif',
    difficulty: 2,
    question: 'Quelle est la différence entre le « volet éducatif du projet d’établissement » et le « projet de service de la vie scolaire » ?',
    answer: `Ces deux outils sont complémentaires mais n'ont pas le même périmètre :
1. **Le volet éducatif du projet d'établissement** (Compétence spécifique C3 du CPE : *« Impulser et coordonner le volet éducatif du projet d'établissement »*) :
   - Il concerne **toute la communauté éducative** (enseignants, CPE, direction, personnels médico-sociaux, parents, élèves).
   - Il fixe les grands axes éducatifs pluriannuels de l'EPLE (climat scolaire, citoyenneté, parcours éducatifs, inclusion, lutte contre le décrochage) et est voté en **Conseil d'Administration (CA)**.
2. **Le projet de vie scolaire (ou projet de service)** :
   - C'est la déclinaison opérationnelle propre à **l'équipe de vie scolaire** (CPE + AED).
   - Il définit l'organisation interne du service, la posture commune des AED, les protocoles de suivi des absences, d'accueil aux grilles, de gestion des permanences et les indicateurs d'évaluation du service.`,
    keywords: ['Volet éducatif du projet d’établissement', 'Compétence C3', 'Projet de service vie scolaire', 'Vote en CA', 'Cohérence d’équipe AED'],
    qcm: {
      options: [
        'Le volet éducatif engage toute la communauté éducative au sein du projet d’établissement voté en CA, tandis que le projet de vie scolaire organise le fonctionnement opérationnel de l’équipe CPE/AED',
        'Ce sont deux expressions strictement synonymes désignant le règlement intérieur',
        'Le volet éducatif ne concerne que les AED, alors que le projet de vie scolaire est rédigé par l’inspecteur d’académie',
        'Le projet de vie scolaire remplace légalement le projet d’établissement dans les collèges REP+'
      ],
      correctIndex: 0,
      explanation: 'Le volet éducatif est une composante du projet d’établissement (Art. L401-1 du Code de l’éducation) engageant tous les acteurs, alors que le projet de vie scolaire structure l’action spécifique du service vie scolaire.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 & Code de l’éducation (Article L401-1)',
      type: 'circulaire',
      summary: 'Articule la contribution du CPE à la politique globale de l’EPLE et l’organisation de son service.'
    }
  },
  {
    id: 'cpe-10',
    category: 'missions-identite',
    subTheme: 'L’entretien individuel mené par le CPE',
    difficulty: 2,
    question: 'Quels sont les principes méthodologiques et éthiques d’un entretien éducatif mené par le CPE avec un élève ?',
    answer: `L'entretien individuel est un **acte professionnel majeur** du CPE (Domaine 2 de la circulaire de 2015). Il repose sur :
1. **Un cadre sécurisant et confidentiel** : accueil dans un lieu garantissant la confidentialité, posture d'**écoute active** (inspiration Carl Rogers : empathie, congruence, considération positive inconditionnelle).
2. **Une visée éducative et responsabilisante (et non un interrogatoire policier)** : amener l'élève à **verbaliser**, à analyser sa situation, à comprendre le sens des règles et à mesurer les conséquences de ses actes (développement de la réflexivité).
3. **La co-construction de solutions** : fixer avec l'élève des objectifs réalistes, expliciter les engagements réciproques et assurer un suivi dans le temps.
4. **La transparence sur les limites du secret** : si l'élève révèle une situation de danger (maltraitance, risque suicidaire, harcèlement), le CPE lui explique avec bienveillance qu'il a le devoir de le protéger en mobilisant les professionnels compétents.`,
    keywords: ['Écoute active', 'Verbalisation et réflexivité', 'Responsabilisation', 'Cadre bienveillant et exigeant', 'Protection en cas de danger'],
    qcm: {
      options: [
        'Pratiquer l’écoute active dans un cadre sécurisant pour favoriser la verbalisation, la prise de recul réflexive et la responsabilisation de l’élève',
        'Mener un interrogatoire rapide dans le couloir devant les autres élèves pour obtenir des aveux immédiats',
        'Se substituer au psychologue clinicien en entreprenant une thérapie psychanalytique avec l’élève',
        'Promettre un secret absolu même si l’élève confie être victime de violences graves à son domicile'
      ],
      correctIndex: 0,
      explanation: 'L’entretien éducatif du CPE vise l’écoute active, la compréhension du sens de la règle et l’accompagnement éducatif, tout en respectant l’obligation légale de protection en cas de danger.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 (Domaine 2 : Suivi individuel et collectif des élèves)',
      type: 'circulaire',
      summary: 'Place l’écoute, le dialogue et le suivi individualisé au cœur de l’accompagnement éducatif du CPE.'
    }
  },
  {
    id: 'cpe-11',
    category: 'missions-identite',
    subTheme: 'Inspection et accompagnement des CPE (PPCR)',
    difficulty: 3,
    question: 'Par quel corps d’inspection les CPE sont-ils évalués et accompagnés, et selon quelles modalités (rendez-vous de carrière) ?',
    answer: `1. **Corps d'inspection** : Les CPE sont inspectés, évalués et formés par les **IA-IPR Établissements et Vie Scolaire (IA-IPR EVS)** (Inspecteurs d'Académie - Inspecteurs Pédagogiques Régionaux spécialité Établissements et Vie Scolaire), en lien avec le **chef d'établissement**.
2. **Modalités d'évaluation (réforme PPCR de 2017)** :
   - L'ancienne note chiffrée a été supprimée au profit de **3 rendez-vous de carrière** (au 6e échelon, au 8e échelon et au 9e échelon de la classe normale pour l'accès à la hors-classe).
   - Le rendez-vous de carrière croise le regard de l'**IA-IPR EVS** (observation en situation professionnelle et entretien) et celui du **chef d'établissement** (entretien professionnel), sur la base de la grille officielle issue du référentiel de compétences du 1er juillet 2013.`,
    keywords: ['IA-IPR Établissements et Vie Scolaire (EVS)', 'Chef d’établissement', 'Rendez-vous de carrière (PPCR)', 'Référentiel de 2013', 'Accompagnement professionnel'],
    qcm: {
      options: [
        'Une double évaluation par l’IA-IPR Établissements et Vie Scolaire (EVS) et le chef d’établissement lors des rendez-vous de carrière',
        'Une évaluation unique réalisée par le professeur principal coordonnateur de niveau',
        'Une inspection annuelle notée sur 20 uniquement par le maire de la commune',
        'Les CPE ne sont soumis à aucune évaluation après leur titularisation'
      ],
      correctIndex: 0,
      explanation: 'Les CPE relèvent d’une double appréciation (IA-IPR Établissements et Vie Scolaire + Chef d’établissement) lors des rendez-vous de carrière institués par le décret du 5 mai 2017 (PPCR).'
    },
    source: {
      title: 'Arrêté du 5 mai 2017 relatif à la mise en œuvre du rendez-vous de carrière des personnels enseignants, d’éducation et psychologues',
      type: 'institutionnel',
      summary: 'Définit les modalités d’accompagnement et d’évaluation des CPE tout au long de leur carrière.',
      url: 'https://www.education.gouv.fr/bo/17/Hebdo20/MENH1713467A.htm'
    }
  },
  {
    id: 'cpe-12',
    category: 'missions-identite',
    subTheme: 'Continuité éducative et temps hors classe',
    difficulty: 2,
    question: 'Qu’appelle-t-on la « continuité éducative » entre le temps de la classe et le temps hors classe, et comment le CPE la fait-il vivre ?',
    answer: `La **continuité éducative** repose sur le principe que **tout temps passé par l'élève dans l'EPLE est un temps d'éducation et d'apprentissage** (il n'y a pas d'un côté la classe où l'on apprend et de l'autre la cour/demi-pension où l'on serait simplement "gardé").
Le CPE la fait vivre en :
1. **Transformant les temps d'étude et de permanence** : aide aux devoirs (dispositif **Devoirs faits**), tutorat entre pairs, coopération avec le professeur-documentaliste au **CDI**.
2. **Investissant la pause méridienne et l'internat** : clubs, foyer socio-éducatif (FSE) ou Maison des lycéens (MDL), activités culturelles et citoyennes.
3. **Assurant la circulation de l'information** entre enseignants et vie scolaire pour qu'un événement survenu en cours ou hors cours soit pris en compte de manière globale et cohérente.`,
    keywords: ['Continuité éducative', 'Temps hors classe', 'Devoirs faits', 'Coopération CPE / Professeur-documentaliste', 'Internat et pause méridienne'],
    qcm: {
      options: [
        'L’articulation cohérente entre les apprentissages en classe et les temps de vie scolaire (permanences, Devoirs faits, CDI, pause méridienne, internat) au service de la réussite de l’élève',
        'Le remplacement systématique des professeurs absents par le CPE pour enseigner les mathématiques ou le français',
        'L’obligation pour les élèves de rester assis en silence pendant la récréation',
        'La surveillance vidéo des élèves sur le trajet entre leur domicile et l’établissement'
      ],
      correctIndex: 0,
      explanation: 'La circulaire du 10 août 2015 insiste sur la complémentarité entre temps scolaire et temps hors classe : le CPE valorise les temps de vie scolaire (études, Devoirs faits, internat, MDL/FSE, CDI) comme de véritables espaces éducatifs.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 & Circulaire sur le programme Devoirs faits',
      type: 'circulaire',
      summary: 'Consacre la valeur éducative et pédagogique des temps et espaces de la vie scolaire.'
    }
  },

  // ===========================================================================
  // PILIER 2 : VALEURS DE LA RÉPUBLIQUE & LAÏCITÉ (12 cartes)
  // ===========================================================================
  {
    id: 'val-01',
    category: 'valeurs-laicite',
    subTheme: 'Loi de 1905 et fondements de la laïcité',
    difficulty: 1,
    question: 'Quels sont les grands principes posés par la loi du 9 décembre 1905 concernant la séparation des Églises et de l’État ?',
    answer: `La **loi du 9 décembre 1905** repose sur deux articles fondamentaux :
- **Article 1er** : *« La République assure la **liberté de conscience**. Elle garantit le **libre exercice des cultes** sous les seules restrictions édictées ci-après dans l'intérêt de l'ordre public. »*
- **Article 2** : *« La République **ne reconnaît, ne salarie ni ne subventionne aucun culte**. »* (Principe de séparation et de neutralité de l'État).
À ces principes s'ajoute l'**égalité de tous les citoyens** devant la loi sans distinction de croyance ou de religion (consacrée par l'article 1er de la Constitution du 4 octobre 1958 : *« La France est une République indivisible, laïque, démocratique et sociale »*).`,
    keywords: ['Loi du 9 décembre 1905', 'Liberté de conscience', 'Libre exercice des cultes', 'Séparation et neutralité de l’État', 'Article 1er de la Constitution de 1958'],
    qcm: {
      options: [
        'La liberté de conscience, la garantie du libre exercice des cultes (sous réserve de l’ordre public) et la neutralité de l’État qui ne reconnaît, ne salarie ni ne subventionne aucun culte',
        'L’interdiction de toute croyance religieuse dans la sphère privée des citoyens français',
        'Le financement par l’État d’une religion officielle majoritaire dans les écoles publiques',
        'L’obligation pour les élèves de déclarer leur religion lors de l’inscription en EPLE'
      ],
      correctIndex: 0,
      explanation: 'Les articles 1 et 2 de la loi du 9 décembre 1905 articulent liberté (liberté de conscience et de culte) et neutralité (séparation des Églises et de l’État).'
    },
    source: {
      title: 'Loi du 9 décembre 1905 concernant la séparation des Églises et de l’État (Articles 1 et 2)',
      type: 'loi',
      summary: 'Texte fondateur de la laïcité républicaine en France.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749'
    }
  },
  {
    id: 'val-02',
    category: 'valeurs-laicite',
    subTheme: 'Loi du 15 mars 2004 sur les signes religieux',
    difficulty: 1,
    question: 'Que dispose exactement la loi du 15 mars 2004 (codifiée à l’article L141-5-1 du Code de l’éducation) et quelle est la procédure en cas d’infraction ?',
    answer: `1. **Le texte légal (Art. L141-5-1 du Code de l'éducation)** :
   *« Dans les écoles, les collèges et les lycées publics, le port de signes ou tenues par lesquels les élèves manifestent **ostensiblement** une appartenance religieuse est interdit. »*
2. **La circulaire d'application du 18 mai 2004** précise :
   - Sont interdits les signes dont le port conduit à se faire immédiatement reconnaître par son appartenance religieuse (voile, kippa, grande croix...), ainsi que les tenues portées par destination religieuse ostensible (ex: abaya / qamis, note de service du 31 août 2023). Les signes discrets restent autorisés.
   - **L'obligation d'une phase de dialogue préalable** : *« Le règlement intérieur rappelle que la mise en œuvre d'une procédure disciplinaire est précédée d'un **dialogue avec l'élève**. »*
   - Pendant la phase de dialogue menée sous l'autorité du chef d'établissement (avec le CPE), l'élève ne va pas en classe mais est accueilli dans l'établissement. Si le refus persiste après le dialogue avec l'élève et sa famille, le chef d'établissement engage une **procédure disciplinaire**.`,
    keywords: ['Loi du 15 mars 2004', 'Article L141-5-1 du Code de l’éducation', 'Signes ou tenues manifestant ostensiblement', 'Phase de dialogue obligatoire', 'Circulaire du 18 mai 2004'],
    juryTip: 'Souligne toujours l’articulation entre fermeté républicaine (la loi ne se négocie pas) et pédagogie de la laïcité (phase de dialogue obligatoire prévue par la loi avant toute procédure disciplinaire).',
    qcm: {
      options: [
        'Elle interdit aux élèves des écoles, collèges et lycées publics le port de signes ou tenues manifestant ostensiblement une appartenance religieuse, et impose une phase de dialogue avant toute procédure disciplinaire',
        'Elle interdit tout signe religieux, même discret, aux parents d’élèves lorsqu’ils viennent chercher leur enfant devant le portail',
        'Elle permet au CPE d’exclure définitivement et immédiatement sur-le-champ un élève sans dialogue ni conseil de discipline',
        'Elle s’applique uniquement aux étudiants des universités publiques'
      ],
      correctIndex: 0,
      explanation: 'La loi n° 2004-228 du 15 mars 2004 (Art. L141-5-1) s’applique aux élèves des écoles, collèges et lycées publics (ainsi qu’aux élèves de BTS/CPGE en lycée public) et impose un dialogue préalable à toute procédure disciplinaire.'
    },
    source: {
      title: 'Loi n° 2004-228 du 15 mars 2004 (Art. L141-5-1 du Code de l’éducation) & Circulaire du 18 mai 2004',
      type: 'loi',
      summary: 'Encadre le port de signes ou tenues manifestant ostensiblement une appartenance religieuse par les élèves.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000417977'
    }
  },
  {
    id: 'val-03',
    category: 'valeurs-laicite',
    subTheme: 'Charte de la laïcité à l’École (2013)',
    difficulty: 1,
    question: 'Qu’est-ce que la Charte de la laïcité à l’École (circulaire du 6 septembre 2013), combien comporte-t-elle d’articles et quels en sont les points clés ?',
    answer: `Présentée par Vincent Peillon par la **circulaire du 6 septembre 2013** (suite à la loi de Refondation de l'École du 8 juillet 2013), la **Charte de la laïcité à l'École** comporte **15 articles** dans un langage accessible à tous :
- **Articles 1 à 5** : La laïcité dans la République (liberté de conscience, égalité, citoyenneté, fraternité).
- **Articles 6 à 15** : La laïcité à l'École :
  - **Art. 6** : La laïcité de l'École offre aux élèves les conditions pour forger leur personnalité, exercer leur **libre arbitre** et les protège de tout **prosélytisme** et de toute pression.
  - **Art. 8** : Garantit la liberté d'expression des élèves dans la limite du respect d'autrui et des valeurs républicaines.
  - **Art. 9** : Implique le rejet de toutes les violences et discriminations, garantit l'**égalité entre les filles et les garçons**.
  - **Art. 11** : Devoir de **stricte neutralité** des personnels.
  - **Art. 12** : **Aucun élève ne peut invoquer une conviction religieuse ou politique pour contester à un enseignant le droit de traiter une question au programme.**
  - **Art. 14** : Rappel de la loi du 15 mars 2004 sur les signes ostensibles.`,
    keywords: ['Charte de la laïcité (6 septembre 2013)', '15 articles', 'Protection contre le prosélytisme (Art. 6)', 'Neutralité des personnels (Art. 11)', 'Non-contestation des enseignements (Art. 12)'],
    qcm: {
      options: [
        'Elle comporte 15 articles expliquant le sens de la laïcité (protection du libre arbitre, neutralité des personnels, interdiction de contester un enseignant au nom d’une croyance, interdiction des signes ostensibles)',
        'Elle comporte 50 articles rédigés en 1905 uniquement destinés aux inspecteurs',
        'Elle autorise les élèves à être dispensés des cours de SVT ou d’EPS si leur religion le demande',
        'Elle impose la neutralité religieuse aux parents d’élèves à l’intérieur de leur domicile'
      ],
      correctIndex: 0,
      explanation: 'La Charte de la laïcité (circulaire du 6 septembre 2013) comprend 15 articles à visée pédagogique et réglementaire, annexée au règlement intérieur et affichée dans chaque établissement.'
    },
    source: {
      title: 'Circulaire n° 2013-144 du 6 septembre 2013 - Charte de la laïcité à l’École',
      type: 'circulaire',
      summary: 'Outil pédagogique majeur d’explicitation de la laïcité en 15 articles pour les élèves et les familles.',
      url: 'https://www.education.gouv.fr/bo/13/Hebdo33/MENE1322761C.htm'
    }
  },
  {
    id: 'val-04',
    category: 'valeurs-laicite',
    subTheme: 'Neutralité : Personnels vs Élèves vs Parents',
    difficulty: 2,
    question: 'Quelle distinction juridique fondamentale faut-il opérer entre les personnels, les élèves et les parents d’élèves au regard de l’obligation de neutralité religieuse ?',
    answer: `Le droit distingue strictement les **agents publics** des **usagers du service public** :
1. **Les personnels de l'Éducation nationale (CPE, enseignants, AED, AESH...)** :
   - En tant qu'agents du service public, ils sont soumis à une **obligation de stricte neutralité** (Avis du Conseil d'État *Demoiselle Marteaux*, 3 mai 2000 & Code général de la fonction publique, art. L121-2). Aucun signe religieux (même discret) ni manifestation de conviction n'est autorisé dans l'exercice des fonctions.
2. **Les élèves (usagers mineurs en formation)** :
   - Ils bénéficient de la liberté de conscience et d'expression, mais sont soumis à la **loi du 15 mars 2004** (Art. L141-5-1) : interdiction des signes ou tenues manifestant **ostensiblement** une appartenance religieuse, interdiction du prosélytisme et obligation d'assiduité à tous les enseignements.
3. **Les parents d'élèves (usagers adultes)** :
   - Lorsqu'ils viennent en réunion, au bureau du CPE ou au Conseil d'Administration, ce sont des **usagers** : ils ne sont **pas soumis à la neutralité des fonctionnaires ni à la loi de 2004** (sauf interdiction de dissimuler son visage dans l'espace public - loi de 2010 - et interdiction de tout acte de prosélytisme ou trouble au fonctionnement du service).
   - *Cas particulier des parents accompagnateurs de sorties scolaires* : selon l'étude du Conseil d'État de 2013 et le Vademecum Laïcité, ils sont des usagers (et non des collaborateurs occasionnels soumis à la neutralité), mais tout comportement prosélyte est proscrit.`,
    keywords: ['Stricte neutralité des agents publics', 'Arrêt Demoiselle Marteaux (2000)', 'Élèves soumis à la loi de 2004', 'Parents usagers du service public', 'Interdiction du prosélytisme'],
    juryTip: 'Question classique d’oral : « Une mère d’élève porte le voile lors d’un rendez-vous dans votre bureau de CPE ou au Conseil d’Administration, que faites-vous ? » Réponse : Vous l’accueillez normalement ! La loi de 2004 concerne les élèves et l’obligation de neutralité concerne les agents publics, pas les parents usagers.',
    qcm: {
      options: [
        'Les personnels sont soumis à une stricte neutralité ; les élèves ne peuvent porter de signes ostensibles (loi de 2004) ; les parents sont des usagers non soumis à la loi de 2004 mais tenus de s’abstenir de tout prosélytisme',
        'La loi du 15 mars 2004 interdit le port du voile ou de la kippa aux parents d’élèves lorsqu’ils entrent dans le bureau du CPE',
        'Les AED et les AESH, étant contractuels, ont le droit de porter des signes religieux ostensibles',
        'Les élèves n’ont aucune liberté de conscience à l’intérieur de l’établissement'
      ],
      correctIndex: 0,
      explanation: 'Seuls les agents publics (titulaires ou contractuels, donc y compris AED et AESH) sont soumis à la stricte neutralité. Les élèves relèvent de l’article L141-5-1 (loi de 2004), et les parents sont des usagers libres de leur tenue religieuse (hors dissimulation du visage et prosélytisme).'
    },
    source: {
      title: 'Avis du Conseil d’État du 3 mai 2000 (Mlle Marteaux) & Vademecum « La laïcité à l’École » (MEN)',
      type: 'institutionnel',
      summary: 'Clarifie les droits et obligations respectifs des agents, des élèves et des parents.'
    }
  },
  {
    id: 'val-05',
    category: 'valeurs-laicite',
    subTheme: 'Procédure face à une atteinte à la laïcité',
    difficulty: 2,
    question: 'Quelle est la conduite à tenir en EPLE face à une atteinte au principe de laïcité (port de signe ostensible, contestation d’enseignement, prosélytisme) ?',
    answer: `Le **Vademecum « La laïcité à l'École »** prescrit une réponse **systématique, graduée, collective et ferme** :
1. **Ne jamais laisser passer ni banaliser** : l'adulte témoin rappelle immédiatement et calmement la règle républicaine et en informe le **CPE et le chef d'établissement** (l'agent ne doit jamais rester isolé).
2. **Prise en charge et phase de dialogue pédagogique** :
   - Entretien avec l'élève (chef d'établissement / CPE / enseignant concerné) pour qualifier les faits, rappeler le sens de la loi (la laïcité protège la liberté de chacun) et demander la mise en conformité.
   - Association rapide des **parents / responsables légaux** pour expliquer le cadre légal et rechercher leur adhésion.
3. **Signalement institutionnel systématique** :
   - Saisie par le chef d'établissement dans l'application nationale **« Faits établissement »**.
   - Sollicitation possible de **l'Équipe Académique Valeurs de la République (EAVR)** en appui.
4. **Suite disciplinaire et/ou judiciaire** :
   - Si l'élève persiste (refus de retirer une tenue ostensible) ou si la gravité des faits l'exige (apologie du terrorisme, menaces, prosélytisme actif) : engagement d'une **procédure disciplinaire** (pouvant aller jusqu'au conseil de discipline) et, en cas d'infraction pénale, **signalement au procureur (Art. 40 CPP)** et protection fonctionnelle des agents.`,
    keywords: ['Vademecum Laïcité', 'Réponse systématique et collective', 'Phase de dialogue', 'Application Faits établissement', 'Équipe Académique Valeurs de la République (EAVR)'],
    qcm: {
      options: [
        'Réagir systématiquement sans isoler l’agent, mener la phase de dialogue avec l’élève et sa famille, signaler dans « Faits établissement », mobiliser si besoin l’EAVR et engager une procédure disciplinaire si nécessaire',
        'Ignorer l’incident pour éviter de faire des vagues et préserver la paix sociale dans l’établissement',
        'Laisser l’enseignant ou l’AED gérer seul la situation sans prévenir le chef d’établissement',
        'Convoquer immédiatement la presse locale avant d’avoir rencontré l’élève et ses parents'
      ],
      correctIndex: 0,
      explanation: 'Le protocole officiel (Vademecum Laïcité) impose de ne jamais laisser un personnel seul, de dialoguer avec fermeté avec l’élève et sa famille, de déclarer systématiquement dans « Faits établissement » et de sanctionner si le refus persiste ou si l’acte est grave.'
    },
    source: {
      title: 'Vademecum « La laïcité à l’École » (Ministère de l’Éducation nationale - Éduscol)',
      type: 'institutionnel',
      summary: 'Guide opérationnel de référence proposant des fiches pratiques juridiques et pédagogiques face aux atteintes à la laïcité.',
      url: 'https://eduscol.education.fr/1618/la-laicite-l-ecole'
    }
  },
  {
    id: 'val-06',
    category: 'valeurs-laicite',
    subTheme: 'Assiduité, fêtes religieuses et demi-pension',
    difficulty: 2,
    question: 'Que prévoit la réglementation concernant les absences pour fêtes religieuses et les menus à la demi-pension au regard de la laïcité ?',
    answer: `Le Vademecum Laïcité et la circulaire du 18 mai 2004 fixent des règles très claires :
1. **Absences pour fêtes religieuses** :
   - L'obligation d'**assiduité** s'impose à tous les élèves (Art. L511-1 du Code de l'éducation). Aucun élève ne peut bénéficier d'une dispense systématique (par exemple tous les vendredis ou tous les samedis).
   - Toutefois, des **autorisations d'absence ponctuelles** sont accordées pour les **grandes fêtes religieuses** dont la liste est publiée chaque année au **Bulletin Officiel (BO)**, à condition que cela soit compatible avec l'accomplissement des tâches inhérentes aux études.
2. **Restauration scolaire (Demi-pension)** :
   - La restauration scolaire est un **service public facultatif**.
   - Les collectivités territoriales (ou l'EPLE) **ne sont jamais tenues** de proposer des menus confessionnels, mais proposent généralement des **menus de substitution** (sans porc ou végétariens) pour permettre à tous les élèves de déjeuner ensemble dans le respect de la convivialité républicaine. Un élève ne peut jamais imposer un interdit alimentaire à ses camarades.`,
    keywords: ['Obligation d’assiduité (Art. L511-1)', 'Liste annuelle des grandes fêtes religieuses au BO', 'Aucune dispense de cours (EPS, SVT...)', 'Service public facultatif de restauration', 'Menus de substitution'],
    qcm: {
      options: [
        'Des autorisations d’absence ponctuelles sont accordées pour les grandes fêtes religieuses figurant sur la liste annuelle publiée au BO, mais aucune dispense systématique d’un jour de la semaine ou d’une discipline n’est légale',
        'Un élève peut être dispensé tous les samedis matins de l’année pour motif religieux',
        'Aucune absence pour fête religieuse, même listée au BO, ne peut jamais être excusée',
        'La loi de 1905 oblige chaque cantine scolaire à servir des repas certifiés casher et halal'
      ],
      correctIndex: 0,
      explanation: 'La circulaire du 18 mai 2004 rappelle que l’institution autorise des absences ponctuelles correspondant aux grandes fêtes religieuses publiées chaque année au BO, sans jamais permettre une dérogation régulière à l’emploi du temps ni à un enseignement.'
    },
    source: {
      title: 'Circulaire du 18 mai 2004 & Vademecum « La laïcité à l’École »',
      type: 'circulaire',
      summary: 'Précise l’articulation entre liberté de culte, obligation d’assiduité et fonctionnement de la restauration scolaire.'
    }
  },
  {
    id: 'val-07',
    category: 'valeurs-laicite',
    subTheme: 'Loi du 24 août 2021 (Principes de la République)',
    difficulty: 3,
    question: 'Quels apports majeurs la loi du 24 août 2021 confortant le respect des principes de la République a-t-elle introduits pour l’École et ses agents ?',
    answer: `La **loi n° 2021-1109 du 24 août 2021** confortant le respect des principes de la République renforce plusieurs dispositifs :
1. **Création du délit d'entrave à la fonction d'enseignant ou de personnel d'éducation** et protection accrue des agents publics contre les menaces, pressions ou divulgations d'informations personnelles sur les réseaux sociaux (suite à l'assassinat de Samuel Paty).
2. **Formation obligatoire à la laïcité** de tous les agents publics (dont les CPE, enseignants, AED, AESH).
3. **Référents laïcité** dans chaque administration et consolidation des **Équipes Académiques Valeurs de la République (EAVR)**.
4. **Encadrement strict de l'instruction en famille (IEF)** (Art. L131-5 du Code de l'éducation) : passage d'un régime de simple déclaration à un régime d'**autorisation préalable** délivrée par le DASEN pour 4 motifs strictement limités (santé/handicap, sport/art intensif, itinérance, situation propre à l'enfant avec projet éducatif contrôlé).`,
    keywords: ['Loi du 24 août 2021', 'Protection des agents publics', 'Formation obligatoire à la laïcité', 'Encadrement de l’Instruction en Famille (IEF)', 'Autorisation préalable du DASEN'],
    qcm: {
      options: [
        'Elle renforce la protection des agents publics face aux pressions, rend obligatoire la formation à la laïcité et soumet l’instruction en famille (IEF) à un régime d’autorisation préalable',
        'Elle abroge la loi du 15 mars 2004 dans les lycées professionnels',
        'Elle supprime l’enseignement moral et civique (EMC) des programmes scolaires',
        'Elle transfère la compétence disciplinaire des EPLE aux mairies'
      ],
      correctIndex: 0,
      explanation: 'La loi du 24 août 2021 renforce la protection fonctionnelle et pénale des personnels de l’Éducation nationale, généralise la formation à la laïcité et encadre l’instruction en famille par une autorisation préalable.'
    },
    source: {
      title: 'Loi n° 2021-1109 du 24 août 2021 confortant le respect des principes de la République',
      type: 'loi',
      summary: 'Renforce la protection des agents du service public éducatif et le contrôle du respect des valeurs républicaines.',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000043964778'
    }
  },
  {
    id: 'val-08',
    category: 'valeurs-laicite',
    subTheme: 'Égalité Filles-Garçons et lutte contre les discriminations',
    difficulty: 2,
    question: 'Quel est le cadre légal de la promotion de l’égalité entre les filles et les garçons et de la lutte contre les discriminations (notamment LGBTphobies) en EPLE ?',
    answer: `1. **Code de l'éducation (Art. L121-1 et L312-17-1)** :
   - Les écoles, collèges et lycées sont chargés de transmettre et de faire acquérir les valeurs d'**égalité et de respect entre les femmes et les hommes**, de lutter contre les préjugés sexistes et les violences sexistes et sexuelles.
2. **Convention interministérielle pour l'égalité entre les filles et les garçons, les femmes et les hommes dans le système éducatif (2019-2024 et suivantes)** :
   - Agir sur le climat scolaire (occupation de l'espace dans la cour de récréation, lutte contre le cybersexisme), déconstruire les stéréotypes dans les choix d'**orientation** (filières scientifiques, technologiques et professionnelles) et former à l'**éducation à la vie affective, relationnelle et à la sexualité (EVARS)** (au moins 3 séances annuelles obligatoires par l'Art. L312-16).
3. **Lutte contre les LGBTphobies (Circulaire du 29 septembre 2021)** :
   - Accompagnement bienveillant des jeunes LGBT+, lutte contre le harcèlement discriminatoire, campagnes « Ici on peut être soi » au sein du **CESCE**.`,
    keywords: ['Articles L121-1 et L312-16 du Code de l’éducation', 'Convention interministérielle égalité filles-garçons', 'Stéréotypes d’orientation', 'EVARS (3 séances annuelles)', 'Circulaire du 29 septembre 2021'],
    qcm: {
      options: [
        'Le Code de l’éducation (Art. L121-1 et L312-16) impose la promotion de l’égalité filles-garçons, la lutte contre les stéréotypes d’orientation et les discriminations, ainsi qu’au moins 3 séances annuelles d’éducation à la sexualité (EVARS)',
        'La mixité scolaire est facultative dans les collèges et lycées publics français depuis 2015',
        'L’éducation à la sexualité est interdite par la loi dans les établissements secondaires',
        'Le CPE n’a aucun rôle à jouer dans l’égalité filles-garçons qui relève exclusivement des cours de biologie'
      ],
      correctIndex: 0,
      explanation: 'L’égalité filles-garçons est une mission légale de l’École (Art. L121-1, Art. 9 de la Charte de la laïcité) que le CPE fait vivre dans les espaces de vie scolaire (cour, internat), au CESCE et dans l’accompagnement de l’orientation.'
    },
    source: {
      title: 'Code de l’éducation (Articles L121-1 et L312-16) & Convention interministérielle pour l’égalité filles-garçons',
      type: 'code',
      summary: 'Cadre législatif de l’égalité femmes-hommes, de la lutte contre les violences sexistes et de l’EVARS.'
    }
  },
  {
    id: 'val-09',
    category: 'valeurs-laicite',
    subTheme: 'Symboles de la République et devise',
    difficulty: 1,
    question: 'Quelles sont les obligations d’affichage des symboles républicains dans les établissements scolaires (Loi Peillon de 2013 et Loi Blanquer de 2019) ?',
    answer: `Le Code de l'éducation impose la visibilité des symboles républicains :
1. **Sur la façade de tous les établissements (Loi du 8 juillet 2013 - Art. L111-1-1)** :
   - La devise de la République (**« Liberté, Égalité, Fraternité »**), le **drapeau tricolore** et le **drapeau européen** sont apposés sur la façade des écoles et établissements d'enseignement du second degré.
   - La **Déclaration des droits de l'homme et du citoyen du 26 août 1789** et la **Charte de la laïcité** sont affichées de manière visible dans les locaux.
2. **Dans chacune des salles de classe (Loi du 26 juillet 2019 pour une École de la confiance - Art. L111-1-2)** :
   - L'emblème national de la République française (drapeau tricolore), le drapeau européen, la devise de la République et les paroles du refrain de l'hymne national (*La Marseillaise*) sont affichés dans chacune des salles de classe des établissements du premier et du second degré.`,
    keywords: ['Article L111-1-1 (Loi du 8 juillet 2013)', 'Article L111-1-2 (Loi du 26 juillet 2019)', 'Liberté, Égalité, Fraternité', 'Charte de la laïcité et DDHC de 1789', 'Affichage dans chaque salle de classe'],
    qcm: {
      options: [
        'Affichage du drapeau français, du drapeau européen et de la devise sur la façade (loi 2013), de la DDHC et de la Charte de la laïcité dans les locaux, et des drapeaux, devise et refrain de La Marseillaise dans chaque salle de classe (loi 2019)',
        'Seul le portrait du chef d’établissement doit obligatoirement être affiché dans les salles de classe',
        'Les symboles républicains sont interdits dans les salles de classe au nom de la neutralité',
        'L’affichage de la Charte de la laïcité est réservé au bureau fermé du proviseur'
      ],
      correctIndex: 0,
      explanation: 'Les lois de 2013 (Art. L111-1-1) et de 2019 (Art. L111-1-2) encadrent l’affichage obligatoire des symboles républicains, de la DDHC et de la Charte de la laïcité en façade, dans les locaux et dans chaque salle de classe.'
    },
    source: {
      title: 'Code de l’éducation - Articles L111-1-1 et L111-1-2 (Lois du 8 juillet 2013 et du 26 juillet 2019)',
      type: 'code',
      summary: 'Obligations légales d’affichage des symboles de la République à l’École.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038828416'
    }
  },
  {
    id: 'val-10',
    category: 'valeurs-laicite',
    subTheme: 'L’Enseignement Moral et Civique (EMC) et le CPE',
    difficulty: 2,
    question: 'Comment le CPE contribue-t-il à l’Enseignement Moral et Civique (EMC) et à l’apprentissage de la citoyenneté en EPLE ?',
    answer: `Créé par la loi de Refondation de 2013 et mis en œuvre en 2015 (actualisé en 2024), l'**EMC** vise à articuler la **sensibilité**, la **règle et le droit**, le **jugement critique** et **l'engagement**.
Le CPE y contribue directement (Compétence C1 commune + Compétence spécifique C6 : *« Accompagner les élèves, notamment dans leur formation à une citoyenneté participative »*) :
1. **Par la co-intervention en classe avec les enseignants** : séances sur la laïcité (Journée nationale de la laïcité du **9 décembre**), les discriminations, le cyberharcèlement, le fonctionnement de la justice scolaire, l'éducation aux médias et à l'information (EMI).
2. **Par la citoyenneté vécue en acte (démocratie scolaire)** :
   - Organisation des élections et formation des **délégués de classe**, des élus du **CVC** (collège) et du **CVL** (lycée), des éco-délégués et des représentants des élèves au **CA** et au **conseil de discipline**.
   - Accompagnement de projets citoyens au sein de la **MDL** ou du **FSE** pour faire passer l'élève d'une citoyenneté théorique à une citoyenneté active et responsable.`,
    keywords: ['Enseignement Moral et Civique (EMC)', 'Compétence spécifique C6', 'Citoyenneté participative', 'Formation des délégués, CVC et CVL', 'Journée de la laïcité (9 décembre)'],
    qcm: {
      options: [
        'En co-intervenant avec les enseignants (laïcité, EMI, droit scolaire) et en faisant vivre la démocratie scolaire par la formation et l’accompagnement des délégués, du CVC/CVL et de la MDL/FSE',
        'En remplaçant définitivement le professeur d’histoire-géographie pour noter les copies du baccalauréat',
        'En désignant lui-même les délégués de classe sans organiser d’élections pour gagner du temps',
        'En limitant l’EMC à la récitation par cœur du règlement intérieur en retenue'
      ],
      correctIndex: 0,
      explanation: 'Le CPE articule l’enseignement théorique (co-animation de séances d’EMC, journée du 9 décembre) et l’expérience pratique de la démocratie scolaire (élections, formation des délégués, animation du CVC/CVL).'
    },
    source: {
      title: 'Arrêté du 1er juillet 2013 (Compétence spécifique C6) & Circulaire n° 2015-139 du 10 août 2015',
      type: 'circulaire',
      summary: 'Fait du CPE un acteur clé de la formation des élèves à une citoyenneté participative et éclairée.'
    }
  },
  {
    id: 'val-11',
    category: 'valeurs-laicite',
    subTheme: 'Liberté d’expression des élèves et Éducation aux Médias (EMI)',
    difficulty: 2,
    question: 'Quels sont les droits et les limites de la liberté d’expression des élèves (droit de publication, réunion, association) en EPLE ?',
    answer: `Reconnu par la **loi d'orientation Jospin du 10 juillet 1989** et le **décret du 18 février 1991** (Art. L511-2 du Code de l'éducation) :
1. **Dans les collèges et les lycées** : les élèves disposent de la **liberté d'information et de la liberté d'expression**, dans le respect du **pluralisme** et du principe de **neutralité**. L'exercice de ces libertés ne peut porter atteinte aux activités d'enseignement, au contenu des programmes et à l'obligation d'assiduité.
2. **Droits spécifiques des lycéens** :
   - **Droit de publication** (journaux lycéens, médias numériques) sans autorisation préalable, mais dans le respect de la loi sur la presse de 1881 (interdiction de la diffamation, de l'injure, de l'atteinte à la vie privée et du prosélytisme). Le chef d'établissement peut suspendre une publication qui contreviendrait à ces règles en en informant le CA.
   - **Droit de réunion** (soumis à autorisation du chef d'établissement hors heures de cours).
   - **Droit d'association** via la **Maison des Lycéens (MDL)** (qui peut être dirigée par des lycéens dès **16 ans** depuis la loi Égalité et Citoyenneté du 27 janvier 2017).`,
    keywords: ['Article L511-2 du Code de l’éducation', 'Décret du 18 février 1991', 'Pluralisme et neutralité', 'Droit de publication, de réunion et d’association', 'Loi du 27 janvier 2017 (pré-majorité associative à 16 ans)'],
    qcm: {
      options: [
        'Les élèves disposent de la liberté d’information et d’expression dans le respect du pluralisme, de la neutralité, de la dignité d’autrui (interdiction de la diffamation/injure) et de l’obligation d’assiduité',
        'Les lycéens ont le droit d’organiser des réunions de partis politiques ou de mouvements religieux dans l’enceinte du lycée',
        'Tout journal lycéen est strictement interdit par le Code de l’éducation',
        'La liberté d’expression autorise un élève à insulter un camarade sur les réseaux sociaux en dehors des heures de cours'
      ],
      correctIndex: 0,
      explanation: 'L’article L511-2 du Code de l’éducation garantit aux élèves la liberté d’information et d’expression dans le respect du pluralisme et de la neutralité, sans jamais permettre le prosélytisme, la diffamation ou le cyberharcèlement.'
    },
    source: {
      title: 'Code de l’éducation (Article L511-2) & Décret n° 91-173 du 18 février 1991 relatif aux droits et obligations des élèves',
      type: 'code',
      summary: 'Définit les droits d’expression, d’information, de publication, de réunion et d’association des élèves.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006525122'
    }
  },
  {
    id: 'val-12',
    category: 'valeurs-laicite',
    subTheme: 'Philosophie républicaine de l’École : Condorcet et Ferdinand Buisson',
    difficulty: 3,
    question: 'Quelle distinction philosophique Condorcet (1792) et Ferdinand Buisson établissent-ils entre « instruire » et « émanciper » au cœur de l’École laïque ?',
    answer: `Cette référence philosophique est essentielle pour les dissertations du concours CPE :
1. **Condorcet (*Rapport sur l'organisation générale de l'instruction publique*, avril 1792)** :
   - L'École publique ne doit enseigner aucun dogme ni catéchisme politique ou religieux : sa mission est de former des **citoyens éclairés par la raison**, capables d'exercer leurs droits par eux-mêmes sans dépendre d'autrui, afin de **rendre réelle l'égalité de droit** proclamée par la loi.
2. **Ferdinand Buisson (*Dictionnaire de pédagogie et d'instruction primaire*, 1887) & Jean Jaurès** :
   - La laïcité scolaire n'est pas une neutralité froide ou indifférente aux valeurs : elle porte une **morale civique commune** fondée sur la dignité de la personne humaine, l'**exercice de l'esprit critique** et le **libre arbitre** (article 6 de la Charte de la laïcité de 2013 : *« La laïcité de l'École offre aux élèves les conditions pour forger leur personnalité, exercer leur libre arbitre et faire l'apprentissage de la citoyenneté »*).`,
    keywords: ['Condorcet (1792)', 'Ferdinand Buisson', 'Émancipation par la raison', 'Esprit critique et libre arbitre', 'Égalité réelle des citoyens'],
    juryTip: 'Mobiliser Condorcet (former un citoyen éclairé capable de penser par lui-même) dans un sujet sur la citoyenneté, l’EMI ou la laïcité apporte une vraie hauteur de vue universitaire à ta copie.',
    qcm: {
      options: [
        'L’École laïque vise l’émancipation de l’élève par les savoirs rationnels, le développement de l’esprit critique et du libre arbitre, à l’abri de tout dogmatisme',
        'Condorcet défendait l’idée que l’instruction publique devait être réservée à une élite aristocratique et confiée au clergé',
        'Ferdinand Buisson préconisait de supprimer toute éducation morale et civique à l’école',
        'L’émancipation républicaine consiste à laisser l’enfant sans aucune règle ni cadre collectif'
      ],
      correctIndex: 0,
      explanation: 'De Condorcet (1792) à Ferdinand Buisson et à l’article 6 de la Charte de la laïcité (2013), l’École républicaine conçoit la laïcité comme la condition de l’émancipation intellectuelle et civique de chaque élève.'
    },
    source: {
      title: 'Condorcet, Rapport sur l’instruction publique (1792) & Charte de la laïcité à l’École (Article 6)',
      type: 'auteur',
      summary: 'Fondement philosophique de l’école républicaine émancipatrice par la raison et l’esprit critique.'
    }
  }
];
