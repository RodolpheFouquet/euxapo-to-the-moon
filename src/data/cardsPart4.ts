import { StudyCard } from '../types';

export const CARDS_PART_4: StudyCard[] = [
  // ===========================================================================
  // PILIER 7 : PARTENARIATS, COÉDUCATION, PARCOURS & PROTECTION (14 cartes)
  // ===========================================================================
  {
    id: 'part-01',
    category: 'partenariats-parcours',
    subTheme: 'La Coéducation et la relation École-Familles (Circulaire du 15 octobre 2013)',
    difficulty: 1,
    question: 'Quels sont les grands principes de la « coéducation » posés par la circulaire n° 2013-142 du 15 octobre 2013 (Renforcer la coopération entre les parents et l’école) ?',
    answer: `Issue de la loi de Refondation de l'École du 8 juillet 2013 (Art. L111-4 du Code de l'éducation : *« Les parents d'élèves sont membres de la communauté éducative »*), la **circulaire n° 2013-142 du 15 octobre 2013** structure la coopération École-Familles autour de **3 axes** :
1. **Rendre effectifs les droits d'information, d'expression et de participation des parents** :
   - Création d'un **« Espace des parents »** identifié dans chaque établissement.
   - Information claire, accessible et régulière (éviter le jargon et les sigles scolaires indéchiffrables), horaires de réunion adaptés aux contraintes des familles.
2. **Construire une relation de confiance, notamment avec les parents les plus éloignés de l'institution scolaire** :
   - Ne pas contacter les familles uniquement lorsqu'il y a un problème disciplinaire ou une absence ! Valoriser aussi les progrès et les réussites.
   - Dispositifs **« Ouvrir l'École aux Parents pour la Réussite des Enfants » (OEPRE)** et **« Mallette des parents »** (débats-rencontres en 6e et en 3e sur le sommeil, les écrans, le travail personnel, l'orientation).
3. **Reconnaître la complémentarité des rôles (Coéducation ≠ Confusion des rôles)** :
   - Les parents sont les détenteurs de l'**autorité parentale** (Art. 371-1 du Code civil) ; les personnels de l'Éducation nationale sont les experts pédagogiques et éducatifs du cadre collectif scolaire. La coéducation est une **alliance éducative** respectueuse des compétences de chacun dans l'intérêt supérieur de l'élève.`,
    keywords: ['Circulaire n° 2013-142 du 15 octobre 2013', 'Article L111-4 du Code de l’éducation', 'Espace des parents et Mallette des parents', 'Aller vers les familles éloignées de l’École', 'Alliance éducative et complémentarité des rôles'],
    juryTip: 'Précise toujours au jury que la coéducation ne signifie pas que les parents décident des programmes ni que l’École se substitue à l’autorité parentale : c’est une coopération asymétrique mais complémentaire au service de l’élève.',
    qcm: {
      options: [
        'Reconnaître les parents comme membres à part entière de la communauté éducative (Art. L111-4), installer un Espace parents, utiliser la Mallette des parents et aller vers les familles éloignées de l’école dans une alliance respectueuse des rôles de chacun',
        'Convoquer les parents uniquement lors des conseils de discipline et leur interdire l’accès à l’établissement le reste de l’année',
        'Laisser les associations de parents d’élèves rédiger les sujets d’examen et noter les professeurs',
        'Remplacer tous les entretiens humains avec les familles par des notifications automatiques sur Pronote'
      ],
      correctIndex: 0,
      explanation: 'La circulaire du 15 octobre 2013 et la compétence commune C12 du référentiel de 2013 (« Coopérer avec les parents d’élèves ») engagent le CPE à construire un dialogue bienveillant, explicite et régulier avec toutes les familles.'
    },
    source: {
      title: 'Circulaire n° 2013-142 du 15 octobre 2013 - Renforcer la coopération entre les parents et l’école dans les territoires & Art. L111-4',
      type: 'circulaire',
      summary: 'Texte de référence sur la coéducation, l’Espace parents et la Mallette des parents.',
      url: 'https://www.education.gouv.fr/bo/13/Hebdo38/MENE1324802C.htm'
    }
  },
  {
    id: 'part-02',
    category: 'partenariats-parcours',
    subTheme: 'Exercice de l’autorité parentale et parents séparés',
    difficulty: 2,
    question: 'Quelles sont les obligations juridiques de l’EPLE et du CPE vis-à-vis des parents séparés ou divorcés concernant le suivi scolaire de leur enfant ?',
    answer: `Selon le **Code civil (Articles 372 et 373-2)** et la **brochure ministérielle sur l'exercice de l'autorité parentale en milieu scolaire** :
1. **Principe de coparentalité** :
   - La séparation des parents est sans incidence sur les règles de dévolution de l'**exercice de l'autorité parentale** : sauf décision expresse du **Juge aux Affaires Familiales (JAF)** retirant l'autorité parentale à l'un des parents, **les deux parents exercent conjointement l'autorité parentale**.
2. **Obligation d'égalité d'information des deux parents** :
   - L'établissement (et le CPE) doit transmettre **aux deux parents** l'ensemble des documents relatifs à la scolarité et à la vie scolaire : bulletins, convocations, relevés d'absences, sanctions disciplinaires, propositions d'orientation, informations sur les élections de parents d'élèves.
3. **Distinction entre « Actes usuels » et « Actes importants »** :
   - **Actes usuels** (assiduité quotidienne, justification d'une absence courte, autorisation de sortie scolaire d'une journée sans nuitée, réinscription) : l'accord d'un seul parent suffit, l'autre parent étant légalement **présumé d'accord** vis-à-vis des tiers de bonne foi (sauf désaccord manifeste préalablement notifié par écrit à l'établissement).
   - **Actes importants** (décision d'orientation, redoublement, changement d'établissement, radiation) : nécessitent l'**information et l'accord des deux parents** titulaires de l'autorité parentale.`,
    keywords: ['Exercice conjoint de l’autorité parentale (Art. 372 Code civil)', 'Double envoi obligatoire aux deux parents séparés', 'Distinction Actes usuels vs Actes importants', 'Présomption d’accord pour les actes usuels', 'Respect strict des décisions du JAF'],
    qcm: {
      options: [
        'Sauf retrait de l’autorité parentale par un juge, les deux parents séparés doivent recevoir les mêmes informations (bulletins, absences, discipline) ; pour les actes usuels l’accord d’un parent est présumé engager l’autre, tandis que les actes importants (orientation, radiation) exigent l’accord des deux',
        'En cas de divorce, seul le parent chez qui l’enfant dort la semaine a le droit de recevoir les bulletins et d’être reçu par le CPE',
        'Le CPE peut décider lui-même de retirer l’autorité parentale à un père ou une mère avec qui il est en désaccord',
        'Pour justifier une heure de retard, la signature conjointe légalisée en mairie des deux parents divorcés est exigée par le Code civil'
      ],
      correctIndex: 0,
      explanation: 'Le respect de l’exercice conjoint de l’autorité parentale est une obligation légale stricte en EPLE : les deux parents doivent disposer d’un accès égal au suivi scolaire (identifiants ENT distincts, double envoi des courriers disciplinaires ou d’orientation).'
    },
    source: {
      title: 'Code civil (Articles 371-1 à 373-2-1) & Circulaire relative à l’exercice de l’autorité parentale en milieu scolaire',
      type: 'code',
      summary: 'Cadre juridique de la relation avec les deux parents, des actes usuels et des actes importants.'
    }
  },
  {
    id: 'part-03',
    category: 'partenariats-parcours',
    subTheme: 'Les 4 Parcours Éducatifs (Citoyen, Avenir, PEAC, Santé)',
    difficulty: 1,
    question: 'Quels sont les 4 parcours éducatifs institués par la loi de Refondation de l’École de 2013 (de l’école au lycée) et comment le CPE y contribue-t-il ?',
    answer: `Mis en place entre 2013 et 2016 pour assurer la cohérence et la progressivité des apprentissages transversaux de l'école primaire jusqu'à la terminale, les **4 parcours éducatifs** (Compétence spécifique **C7** du CPE : *« Participer à la construction des parcours des élèves »*) sont :
1. **Le Parcours Citoyen** (*Circulaire n° 2016-092 du 20 juin 2016*) :
   - Articule l'**EMC**, l'**Éducation aux Médias et à l'Information (EMI)**, la **participation des élèves à la vie sociale et démocratique de l'établissement** (délégués, CVC, CVL, MDL/FSE, éco-délégués, ambassadeurs pHARe) et la préparation à la **JDC** (Journée Défense et Citoyenneté / recensement à 16 ans). -> *Pilier majeur du CPE !*
2. **Le Parcours Avenir** (*Arrêté du 1er juillet 2015*) :
   - De la 6e à la terminale, permet à chaque élève de comprendre le monde économique et professionnel, de connaître la diversité des métiers et des formations (stages de 3e et de 2nde, forum des métiers, heures dédiées à l'orientation) et d'élaborer son **projet d'orientation scolaire et professionnelle** (en dépassant les déterminismes sociaux et de genre), avec l'appui du professeur principal, du **PsyEN** et du **CPE**.
3. **Le Parcours Éducatif de Santé (PES)** (*Circulaire n° 2016-008 du 28 janvier 2016*) :
   - Structuré autour de **3 axes** : **l'éducation à la santé** (développement des CPS, alimentation, sommeil, addictions, EVARS), **la prévention** et **la protection de la santé** (climat scolaire bienveillant, ergonomie des locaux, suivi médical), piloté en **CESCE**.
4. **Le Parcours d'Éducation Artistique et Culturelle (PEAC)** (*Arrêté du 1er juillet 2015*) :
   - Repose sur **3 piliers** : **Connaissances** (repères culturels), **Rencontres** (avec des œuvres, des artistes et des lieux culturels, pass Culture) et **Pratiques** (projets artistiques, clubs FSE/MDL, chorale, théâtre).`,
    keywords: ['Compétence spécifique C7 du CPE', '1. Parcours Citoyen (Circulaire du 20 juin 2016)', '2. Parcours Avenir (Arrêté du 1er juillet 2015)', '3. Parcours Éducatif de Santé - PES (Circulaire du 28 janvier 2016)', '4. PEAC (Connaissances, Rencontres, Pratiques)'],
    juryTip: 'Savoir citer les 4 parcours éducatifs avec leurs textes de 2015-2016 et montrer comment le CPE les articule concrètement (notamment le Parcours Citoyen via le CVC/CVL, le PES via le CESCE et le Parcours Avenir en lien avec le PsyEN) est un grand classique des épreuves.',
    qcm: {
      options: [
        '1. Le Parcours Citoyen / 2. Le Parcours Avenir / 3. Le Parcours Éducatif de Santé (PES) / 4. Le Parcours d’Éducation Artistique et Culturelle (PEAC)',
        '1. Le Parcours Sportif / 2. Le Parcours Disciplinaire / 3. Le Parcours Numérique / 4. Le Parcours Financier',
        'Il n’existe que deux parcours éducatifs réservés uniquement aux élèves de SEGPA',
        'Le CPE n’intervient dans aucun des 4 parcours éducatifs qui relèvent exclusivement du professeur documentaliste'
      ],
      correctIndex: 0,
      explanation: 'La compétence spécifique C7 du référentiel métier du 1er juillet 2013 (« Participer à la construction des parcours des élèves ») inscrit directement le CPE au cœur de l’animation et du suivi de ces 4 parcours éducatifs.'
    },
    source: {
      title: 'Arrêtés du 1er juillet 2015 (Parcours Avenir et PEAC) & Circulaires du 28 janvier 2016 (PES) et du 20 juin 2016 (Parcours Citoyen)',
      type: 'circulaire',
      summary: 'Textes fondateurs des 4 parcours éducatifs de l’élève de l’école au lycée.',
      url: 'https://www.education.gouv.fr/bo/16/Hebdo25/MENE1616143C.htm'
    }
  },
  {
    id: 'part-04',
    category: 'partenariats-parcours',
    subTheme: 'Protection de l’enfance : Information Préoccupante (IP) vs Signalement judiciaire (Art. 40 CPP)',
    difficulty: 1,
    question: 'Quelle est la distinction juridique et procédurale exacte entre une « Information Préoccupante » (IP à la CRIP) et un « Signalement judiciaire » (au Procureur de la République - Art. 40 CPP) ?',
    answer: `En vertu de la **loi du 5 mars 2007 réformant la protection de l'enfance** (complétée par la loi du 14 mars 2016 et la loi Taquet du 7 février 2022) et de **l'article 375 du Code civil**, on distingue deux procédures selon le degré de gravité et d'urgence du danger encouru par le mineur :
1. **L'Information Préoccupante (IP) -> Voie administrative (Conseil départemental / CRIP)** :
   - **Quand ?** Lorsqu'un mineur est en **danger ou en risque de danger** (santé, sécurité, moralité compromises, ou conditions d'éducation/développement gravement compromises : négligences lourdes, suspicion de maltraitance, souffrance psychique, absentéisme chronique lié à une carence éducative) nécessitant une **évaluation pluridisciplinaire** sociale et médico-psychologique.
   - **À qui ?** Transmise à la **CRIP** (*Cellule de Recueil, de Traitement et d'Évaluation des Informations Préoccupantes*) du **Conseil départemental** (Président du Conseil départemental / ASE).
   - **Information des parents** : Les parents sont en principe informés de la transmission de l'IP, **sauf si cela est contraire à l'intérêt supérieur de l'enfant**.
2. **Le Signalement judiciaire -> Voie judiciaire directe (Procureur de la République - Art. 40 du Code de procédure pénale)** :
   - **Quand ?** En cas d'**extrême gravité et d'urgence** nécessitant une protection judiciaire immédiate (ordonnance de placement provisoire), ou lorsque l'élève est victime d'un **crime ou d'un délit pénal caractérisé** (violences physiques graves, **violences sexuelles / inceste**, mise en danger imminente) ou lorsque l'informer la famille aggraverait le danger pour l'enfant.
   - **À qui ?** Directement au **Procureur de la République** (Parquet des mineurs du Tribunal judiciaire), avec copie simultanée à la **CRIP** et à la **DSDEN**. **Dans ce cas (notamment violences sexuelles ou intrafamiliales graves), on ne prévient PAS les parents en amont pour protéger l'enfant et ne pas entraver l'enquête pénale !**`,
    keywords: ['Loi du 5 mars 2007 & Article 375 du Code civil', 'Information Préoccupante (IP) -> CRIP du Conseil départemental (Voie administrative)', 'Signalement judiciaire -> Procureur de la République (Art. 40 CPP - Urgence / Crime ou délit)', 'Ne jamais mener d’enquête policière ni prévenir la famille en cas de suspicion d’inceste/violence grave', 'Concertation pluriprofessionnelle (Chef d’établissement, CPE, AS, Infirmier)'],
    juryTip: 'Question éliminatoire à l’oral : si un élève te confie être victime d’abus sexuels ou de violences physiques graves à son domicile, tu n’appelles SURTOUT PAS les parents pour « vérifier » ! Tu recueilles la parole de l’élève sans poser de questions suggestives (mot à mot entre guillemets), tu alertes immédiatement le chef d’établissement et le pôle médico-social (AS/Infirmier/Médecin) pour un signalement immédiat au Procureur de la République (Art. 40 CPP).',
    qcm: {
      options: [
        'L’Information Préoccupante (IP) est adressée à la CRIP du Conseil départemental pour évaluer une situation de danger ou de risque de danger ; le Signalement judiciaire (Art. 40 CPP) est adressé directement au Procureur de la République en cas d’urgence grave, de crime ou de délit (violences graves, abus sexuels) sans prévenir la famille si elle est mise en cause',
        'En cas de révélation d’inceste par une élève, le CPE doit d’abord convoquer les parents dans son bureau pour leur demander si c’est vrai avant d’alerter le chef d’établissement',
        'L’Information Préoccupante est envoyée au maire de la commune et le Signalement est envoyé au président de l’association des parents d’élèves',
        'Le secret professionnel interdit formellement aux personnels de l’Éducation nationale de signaler un enfant battu au Procureur de la République'
      ],
      correctIndex: 0,
      explanation: 'L’article 226-14 du Code pénal lève expressément le secret professionnel pour protéger les mineurs en danger, et l’article 40 du Code de procédure pénale fait obligation à tout fonctionnaire d’aviser sans délai le Procureur de la République de tout crime ou délit dont il acquiert la connaissance.'
    },
    source: {
      title: 'Loi n° 2007-293 du 5 mars 2007 réformant la protection de l’enfance, Art. 375 du Code civil & Art. 40 du Code de procédure pénale',
      type: 'loi',
      summary: 'Cadre légal impératif de la protection de l’enfance en danger (IP à la CRIP vs Signalement au Procureur).',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000823100'
    }
  },
  {
    id: 'part-05',
    category: 'partenariats-parcours',
    subTheme: 'Recueil de la parole d’un élève en danger et numéro 119',
    difficulty: 2,
    question: 'Quelle posture professionnelle le CPE doit-il adopter lorsqu’un élève lui confie une situation de maltraitance, et quel est le numéro national de l’enfance en danger ?',
    answer: `Lorsqu'un élève se confie au CPE sur des faits de maltraitance, de négligence grave ou d'agression :
1. **La posture de recueil de la parole (Écouter sans enquêter)** :
   - **Accueillir avec calme, empathie et bienveillance** : rassurer l'élève (*« Tu as bien fait de m'en parler, tu n'es pas responsable de ce qui t'arrive »*).
   - **Ne jamais mener d'interrogatoire ni poser de questions suggestives ou inductives** (qui pourraient polluer la parole de l'enfant pour l'enquête judiciaire).
   - **Noter fidèlement par écrit les propos exacts de l'élève entre guillemets** (avec la date, l'heure et le contexte de la confidence), en distinguant rigoureusement les **paroles de l'élève**, les **constats factuels** et l'analyse professionnelle.
   - **Ne jamais promettre le secret absolu** : expliquer honnêtement à l'élève que, pour le protéger, le CPE a le devoir de partager cette information uniquement avec les adultes habilités à lui venir en aide (chef d'établissement, AS, infirmier/médecin, justice).
2. **Le numéro national : le 119** (*Allô Enfance en Danger* - SNATED) :
   - Gratuit, confidentiel, joignable **24h/24 et 7j/7**, dont l'affichage est **obligatoire** dans tous les établissements scolaires (Art. L542-3 du Code de l'éducation).`,
    keywords: ['Écouter et recueillir sans enquêter', 'Noter les propos exacts entre guillemets', 'Pas de questions suggestives', 'Ne pas promettre un secret qui empêcherait la protection', 'Numéro 119 (Affichage obligatoire - Art. L542-3)'],
    qcm: {
      options: [
        'Accueillir la parole avec bienveillance sans poser de questions suggestives, noter fidèlement les mots exacts de l’élève entre guillemets, expliquer la nécessité de le protéger sans promettre le secret absolu, et mobiliser le chef d’établissement et le pôle médico-social (le numéro national dédié étant le 119)',
        'Promettre à l’élève qu’on ne dira jamais rien à personne et garder l’information secrète dans un tiroir',
        'Interroger les frères, sœurs et voisins de l’élève pour mener soi-même l’enquête policière avant la gendarmerie',
        'Exiger que l’élève apporte des preuves matérielles avant d’accepter de l’écouter'
      ],
      correctIndex: 0,
      explanation: 'Le rôle du CPE et de l’École n’est pas de vérifier la véracité pénale des faits (c’est la mission des enquêteurs spécialisés et de la justice), mais de recueillir fidèlement la parole de l’enfant et d’alerter immédiatement via l’IP ou le signalement.'
    },
    source: {
      title: 'Code de l’éducation (Articles L542-1 à L542-4) & Vademecum ministériel sur la protection de l’enfance',
      type: 'code',
      summary: 'Règles déontologiques et procédurales du recueil de la parole d’un élève en danger et affichage du 119.'
    }
  },
  {
    id: 'part-06',
    category: 'partenariats-parcours',
    subTheme: 'Partenaires internes : Infirmier(ère), Assistant(e) de Service Social (AS) et Médecin EN',
    difficulty: 2,
    question: 'Quelles sont les missions respectives de l’Infirmier(ère), de l’Assistant(e) de Service Social (AS) et du Médecin de l’Éducation nationale, et quelles sont leurs règles de secret professionnel vis-à-vis du CPE ?',
    answer: `Le CPE travaille au quotidien en étroite complémentarité avec le **pôle médico-social** de l'EPLE (Circulaires de missions du **10 novembre 2015** pour les médecins et infirmiers EN, et du **22 mars 2017** pour les assistants de service social) :
1. **L'Infirmier(ère) de l'Éducation nationale** :
   - Accueil et écoute de tout élève, soins et urgences, dépistages infirmiers (notamment en 6e), suivi des élèves à besoins particuliers (**PAI**), éducation à la santé et à la sexualité (**EVARS** / **CESCE**), repérage du mal-être et des violences.
2. **L'Assistant(e) de Service Social en faveur des élèves (ASS / AS)** :
   - Prévention et protection de l'enfance en danger (évaluation sociale pour les **IP** et signalements), lutte contre l'absentéisme et le décrochage (**GPDS**), accompagnement social et financier des familles (**Fonds Social** collégien/lycéen, bourses), médiation familiale.
3. **Le Médecin de l'Éducation nationale** :
   - Bilans médicaux, validation des **PAP** (troubles des apprentissages) et des **PAI** complexes, avis médical pour la MDPH (**PPS**) et aménagements aux examens, cellule d'écoute de crise.
4. **Le Secret Professionnel par état ou profession (Art. 226-13 du Code pénal)** :
   - Contrairement au CPE (soumis à la *discrétion professionnelle* et au secret fonctionnel), le **médecin, l'infirmier(ère) et l'assistant(e) de service social sont astreints au secret professionnel absolu par profession**. Ils ne peuvent partager avec le CPE et le chef d'établissement que les **éléments strictement utiles et nécessaires** à l'adaptation de la scolarité et à la protection de l'élève, sans dévoiler le diagnostic médical ou les confidences intimes couvertes par le secret.`,
    keywords: ['Circulaire du 10 novembre 2015 (Infirmiers et Médecins EN)', 'Circulaire du 22 mars 2017 (Assistants de service social)', 'Secret professionnel par profession (Art. 226-13 Code pénal)', 'Partage des seuls éléments nécessaires au suivi scolaire', 'Complémentarité au sein du GPDS et du CESCE'],
    juryTip: 'Si à l’oral un sujet met en scène une infirmière ou une assistante sociale qui refuse de révéler au CPE le détail médical ou intime de la confidence d’une élève, réponds que c’est tout à fait normal et légal : elles sont tenues au secret professionnel (Art. 226-13 du Code pénal). Le CPE n’a pas besoin de connaître le secret médical, il a besoin de convenir avec elles des aménagements éducatifs et de vigilance nécessaires pour l’élève.',
    qcm: {
      options: [
        'Les médecins, infirmiers (circulaire 2015) et assistants de service social (circulaire 2017) sont soumis au secret professionnel par état (Art. 226-13 du Code pénal) : ils coopèrent étroitement avec le CPE (GPDS, CESCE, protection de l’enfance) en ne partageant que les éléments nécessaires à l’accompagnement scolaire de l’élève',
        'Le CPE est le supérieur hiérarchique de l’infirmière scolaire et peut exiger de lire le dossier médical confidentiel de chaque élève',
        'L’assistante de service social n’a aucun secret professionnel et doit tout répéter en salle des professeurs',
        'L’infirmière scolaire a uniquement le droit de distribuer des pansements sans jamais participer au CESCE ni au GPDS'
      ],
      correctIndex: 0,
      explanation: 'Respecter le périmètre déontologique et le secret professionnel des personnels médico-sociaux est la condition d’une coopération pluriprofessionnelle sereine et efficace entre le CPE, l’infirmier(ère), l’AS et le médecin scolaire.'
    },
    source: {
      title: 'Circulaires n° 2015-195 et 2015-196 du 10 novembre 2015 (Médecins et Infirmiers EN) & Circulaire n° 2017-055 du 22 mars 2017 (AS)',
      type: 'circulaire',
      summary: 'Définit les missions des personnels médico-sociaux de l’Éducation nationale et leur articulation avec la vie scolaire.',
      url: 'https://www.education.gouv.fr/bo/15/Hebdo42/MENE1525057C.htm'
    }
  },
  {
    id: 'part-07',
    category: 'partenariats-parcours',
    subTheme: 'Le Psychologue de l’Éducation nationale (PsyEN - Décret de 2017) et le CIO',
    difficulty: 2,
    question: 'Quelles sont les missions du Psychologue de l’Éducation nationale (PsyEN, corps unique créé en 2017) dans le second degré et comment collabore-t-il avec le CPE ?',
    answer: `Créé par le **décret n° 2017-120 du 1er février 2017** (et la circulaire de missions du **28 avril 2017**), le corps unique des **Psychologues de l'Éducation nationale (PsyEN)** regroupe deux spécialités :
- *EDO (Éducation, Développement et Apprentissages)* dans le 1er degré (RASED).
- **EDCO (Éducation, Développement et Conseil en Orientation scolaire et professionnelle)** dans le **2nd degré (collèges, lycées) et en CIO** (*Centre d'Information et d'Orientation*), qui remplace les anciens COP (Conseillers d'Orientation-Psychologues).
**Ses 3 grands champs de collaboration avec le CPE** :
1. **L'accompagnement psychologique et le bien-être des adolescents** : entretiens psychologiques, bilans psychométriques (pour dossiers MDPH/PPS ou SEGPA/CDOEA), repérage du mal-être ou du refus scolaire anxieux.
2. **La prévention du décrochage scolaire (au sein du GPDS)** : travail sur l'estime de soi, la remobilisation et le sens donné aux études.
3. **Le conseil en orientation et le Parcours Avenir** : conformément à l'article 4 du décret de 1970 (*« En collaboration avec les personnels enseignants et d'orientation, les CPE contribuent à conseiller les élèves dans le choix de leur projet d'orientation »*), le CPE et le PsyEN travaillent ensemble pour lutter contre l'**orientation subie** et l'autocensure sociale ou genrée.`,
    keywords: ['Décret du 1er février 2017 & Circulaire du 28 avril 2017', 'PsyEN spécialité EDCO (Second degré et CIO)', 'Entretiens et bilans psychologiques', 'Acteur clé du GPDS et de l’ESS', 'Binôme avec le CPE et le PP sur le Parcours Avenir'],
    qcm: {
      options: [
        'Créé par le décret du 1er février 2017 (spécialité EDCO dans le 2nd degré et en CIO), le PsyEN accompagne le développement psychologique des adolescents, réalise des bilans, participe au GPDS et co-construit avec le CPE et les enseignants le Parcours Avenir',
        'Depuis 2017, le PsyEN ne s’occupe plus du tout de psychologie mais uniquement de distribuer des brochures ONISEP au CDI',
        'Le PsyEN a le pouvoir disciplinaire de prononcer des exclusions temporaires à la place du chef d’établissement',
        'Les CIO ont été supprimés par le décret de 2017'
      ],
      correctIndex: 0,
      explanation: 'La création du corps des PsyEN en 2017 (remplaçant les anciens COP dans le second degré) a réaffirmé leur double dimension de psychologue de l’adolescent (développement, souffrance psychique, inclusion, GPDS) et de conseiller en orientation (Parcours Avenir).'
    },
    source: {
      title: 'Décret n° 2017-120 du 1er février 2017 & Circulaire n° 2017-079 du 28 avril 2017 (Missions des PsyEN)',
      type: 'decret',
      summary: 'Statut et missions des Psychologues de l’Éducation nationale (spécialités EDA et EDCO).',
      url: 'https://www.education.gouv.fr/bo/17/Hebdo18/MENH1710240C.htm'
    }
  },
  {
    id: 'part-08',
    category: 'partenariats-parcours',
    subTheme: 'Coopération CPE / Professeur Principal et CPE / Professeur-Documentaliste',
    difficulty: 2,
    question: 'En quoi consistent les deux partenariats pédagogiques majeurs du CPE au quotidien : le binôme avec le Professeur Principal (PP) et le binôme avec le Professeur-Documentaliste ?',
    answer: `1. **Le binôme CPE / Professeur Principal (Circulaire du 10 août 2015 & Rôle du PP)** :
   - C'est le **pivot du suivi individuel et collectif de la classe**.
   - Ils échangent chaque semaine sur le climat de la classe, les élèves fragiles ou absents, co-animent la **formation et l'élection des délégués**, préparent ensemble les **conseils de classe** et les synthèses d'orientation (**Parcours Avenir / Parcoursup**), et mènent souvent en **binôme les entretiens avec les familles** (croisant les regards pédagogique et éducatif).
2. **Le binôme CPE / Professeur-Documentaliste (Circulaire des missions des professeurs-documentalistes n° 2017-051 du 28 mars 2017)** :
   - Le **CDI (Centre de Documentation et d'Information)** est un espace de transition privilégié entre la classe et la vie scolaire.
   - Le CPE et le professeur-documentaliste organisent la **circulation et l'accueil des élèves** entre la salle de permanence et le CDI (continuité éducative, *Devoirs faits*), et co-construisent des projets citoyens majeurs : **Éducation aux Médias et à l'Information (EMI)**, lutte contre les *fake news* et le cyberharcèlement (Semaine de la presse et des médias dans l'École), accompagnement à l'orientation (kiosque ONISEP) et ouverture culturelle (**PEAC**).`,
    keywords: ['Binôme CPE / Professeur Principal (Suivi de classe, conseils de classe, entretiens familles)', 'Binôme CPE / Professeur-Documentaliste (Circulaire du 28 mars 2017)', 'Articulation Permanence / CDI et continuité éducative', 'Co-intervention en EMI (Éducation aux Médias et à l’Information)', 'Ouverture culturelle et citoyenne'],
    qcm: {
      options: [
        'Avec le Professeur Principal, le CPE assure le suivi global de la classe, les entretiens familles et la préparation des conseils de classe ; avec le Professeur-Documentaliste (circulaire 2017), il organise la complémentarité permanence/CDI et co-pilote des projets d’EMI, de citoyenneté et de culture',
        'Le professeur-documentaliste est un AED placé sous l’autorité du CPE pour garder les élèves punis au CDI',
        'Le CPE et le professeur principal ne doivent jamais recevoir une famille ensemble pour ne pas mélanger leurs fonctions',
        'La circulaire du 28 mars 2017 interdit aux élèves en heure de permanence d’accéder au CDI'
      ],
      correctIndex: 0,
      explanation: 'Attention : le CDI ne doit jamais être utilisé par la vie scolaire comme une simple "salle de garderie" ou de délestage disciplinaire, mais faire l’objet d’un protocole d’accueil co-construit entre le CPE et le professeur-documentaliste (circulaire du 28 mars 2017).'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 (CPE) & Circulaire n° 2017-051 du 28 mars 2017 (Professeurs-documentalistes)',
      type: 'circulaire',
      summary: 'Explicite la complémentarité pédagogique et éducative entre le CPE, le professeur principal et le professeur-documentaliste.',
      url: 'https://www.education.gouv.fr/bo/17/Hebdo13/MENE1708402C.htm'
    }
  },
  {
    id: 'part-09',
    category: 'partenariats-parcours',
    subTheme: 'Partenaires institutionnels externes : ASE, PJJ, Forces de sécurité et Justice',
    difficulty: 2,
    question: 'Quels sont les rôles respectifs de l’ASE (Aide Sociale à l’Enfance) et de la PJJ (Protection Judiciaire de la Jeunesse), et comment l’EPLE coopère-t-il avec eux ?',
    answer: `Il est fondamental de distinguer ces deux grands services publics partenaires de l'École :
1. **L'ASE (Aide Sociale à l'Enfance - Service du Conseil départemental)** :
   - Relève du **Département** et intervient exclusivement au titre de la **protection de l'enfance en danger** (protection administrative avec l'accord des parents : **AED** - *Aide Éducative à Domicile*, ou protection judiciaire sur décision du **Juge des Enfants** au titre de l'article 375 du Code civil : **AEMO** - *Action Éducative en Milieu Ouvert* ou placement en foyer/famille d'accueil).
2. **La PJJ (Protection Judiciaire de la Jeunesse - Direction du Ministère de la Justice)** :
   - Relève de l'**État (Ministère de la Justice)** et intervient principalement dans le cadre de la **justice pénale des mineurs** (**Code de la justice pénale des mineurs - CJPM**, entré en vigueur le 30 septembre 2021, qui a remplacé l'ordonnance du 2 février 1945 en consacrant la **primauté de l'éducatif sur le répressif**).
   - Les éducateurs de la PJJ suivent les mineurs ayant commis des infractions (mesures éducatives judiciaires, stages de citoyenneté, dispositifs relais).
3. **Coopération avec le CPE** :
   - Le CPE est l'interlocuteur privilégié des **éducateurs référents (ASE ou PJJ)** pour le suivi de la scolarité, de l'assiduité et de l'insertion des jeunes pris en charge, dans le respect des conventions nationales et de la confidentialité.`,
    keywords: ['ASE (Conseil départemental - Protection de l’enfance en danger : AED, AEMO, placement)', 'PJJ (Ministère de la Justice - Mineurs sous main de justice pénale)', 'Code de la justice pénale des mineurs - CJPM (2021)', 'Primauté de l’éducatif sur le répressif', 'Dialogue entre le CPE et les éducateurs référents'],
    qcm: {
      options: [
        'L’ASE (service du Conseil départemental) assure la protection sociale et administrative/judiciaire des mineurs en danger (AED, AEMO, foyers), tandis que la PJJ (service du ministère de la Justice) assure le suivi éducatif des mineurs auteurs d’infractions dans le cadre du Code de la justice pénale des mineurs (CJPM)',
        'La PJJ dépend du maire de la commune et s’occupe uniquement des inscriptions à la cantine',
        'L’ASE est un service de police chargé d’arrêter les adolescents délinquants à la sortie des lycées',
        'Le Code de la justice pénale des mineurs de 2021 a supprimé toute dimension éducative au profit de la prison systématique dès 10 ans'
      ],
      correctIndex: 0,
      explanation: 'Retiens la distinction institutionnelle : ASE = Conseil départemental (Enfance en danger / Protection civile et administrative) ; PJJ = Ministère de la Justice (Jeunes sous main de justice pénale / CJPM 2021 + co-portage des classes et ateliers relais avec l’Éducation nationale).'
    },
    source: {
      title: 'Code de l’action sociale et des familles (ASE) & Code de la justice pénale des mineurs (CJPM - 30 septembre 2021)',
      type: 'code',
      summary: 'Distingue les missions de l’Aide Sociale à l’Enfance (Département) et de la Protection Judiciaire de la Jeunesse (État/Justice).'
    }
  },
  {
    id: 'part-10',
    category: 'partenariats-parcours',
    subTheme: 'Politiques éducatives territoriales : PEDT, Cités Éducatives et Éducation Populaire',
    difficulty: 2,
    question: 'Que sont les PEDT (Projets Éducatifs Territoriaux), les « Cités éducatives » et les associations complémentaires de l’enseignement public (Éducation populaire) ?',
    answer: `L'EPLE n'est pas un sanctuaire coupé de son environnement : il s'inscrit dans une **continuité éducative territoriale** (Compétence commune **C13** : *« Coopérer avec les partenaires de l'école »*) :
1. **Les PEDT (Projets Éducatifs Territoriaux)** et **Contrats Locaux d'Accompagnement à la Scolarité (CLAS)** :
   - Coordonnent à l'échelle d'une commune/intercommunalité (avec la CAF et l'Éducation nationale) les temps scolaires, périscolaires et extrascolaires pour offrir aux enfants et adolescents un accompagnement culturel, sportif et méthodologique cohérent.
2. **Les « Cités éducatives » (lancées en 2019 dans les Quartiers Prioritaires de la Politique de la Ville - QPV)** :
   - Label d'excellence visant à intensifier la prise en charge éducative des enfants et des jeunes **de 0 à 25 ans, avant, pendant, autour et après le cadre scolaire**.
   - Co-pilotées par une **troïka** : le **Préfet**, le **Recteur/DASEN** et le **Maire** (souvent avec le **Principal de collège chef de file**), autour de 3 objectifs : *Conforter le rôle de l'école*, *Promouvoir la continuité éducative hors l'école* (santé, parentalité, citoyenneté) et *Ouvrir le champ des possibles* (mobilité, orientation, insertion).
3. **Les associations agréées d'Éducation Populaire** (Ligue de l'enseignement, CEMÉA, Francas, Aroéven, Léo Lagrange...) :
   - Partenaires historiques de l'École publique (pour la formation des délégués, la médiation par les pairs, les mesures de responsabilisation, le programme *École ouverte* pendant les vacances).`,
    keywords: ['Compétence commune C13 (Partenaires de l’école)', 'Cités éducatives (0-25 ans en QPV : Préfet, Recteur, Maire)', 'CLAS (Contrats Locaux d’Accompagnement à la Scolarité)', 'Dispositif École ouverte', 'Associations agréées d’Éducation populaire'],
    qcm: {
      options: [
        'Les Cités éducatives (co-pilotées par l’État, l’Éducation nationale et la Ville dans les QPV pour les 0-25 ans), les CLAS/PEDT et les associations agréées d’éducation populaire fédèrent tous les acteurs du territoire autour de la réussite et de l’ouverture culturelle des jeunes',
        'Une Cité éducative est un internat fermé réservé aux élèves exclus des conseils de discipline',
        'Les associations d’éducation populaire (Ligue de l’enseignement, Aroéven, CEMÉA) sont interdites d’intervention dans les EPLE',
        'Le dispositif École ouverte consiste à laisser les bâtiments scolaires ouverts sans aucun adulte pendant l’été'
      ],
      correctIndex: 0,
      explanation: 'Le CPE mobilise ces alliances territoriales (Cités éducatives, CLAS, associations agréées par l’Éducation nationale, dispositif École ouverte pendant les vacances scolaires) pour enrichir le volet éducatif, former les délégués et proposer des lieux d’accueil pour les mesures de responsabilisation.'
    },
    source: {
      title: 'Circulaire du 6 février 2019 relative au déploiement des Cités éducatives & Code de l’éducation (Art. D551-1 - Associations agréées)',
      type: 'circulaire',
      summary: 'Cadre de l’alliance éducative territoriale entre l’École, les collectivités locales et l’éducation populaire.'
    }
  },
  {
    id: 'part-11',
    category: 'partenariats-parcours',
    subTheme: 'Les Fonds Sociaux (Collégien / Lycéen) et la lutte contre la grande pauvreté',
    difficulty: 2,
    question: 'Quels sont les dispositifs d’aide financière et sociale mobilisables en EPLE (Bourses, Fonds social collégien et lycéen, Fonds social pour les cantines) pour garantir l’égalité réelle d’accès à l’éducation ?',
    answer: `Pour qu'aucun élève ne soit exclu de la restauration scolaire, d'une sortie pédagogique ou de ses apprentissages pour des raisons financières (Circulaire n° 2017-122 du 22 août 2017), l'EPLE dispose de :
1. **Les bourses nationales de collège et de lycée** (attribuées sur critères sociaux de ressources et de charges de la famille ; avec un accompagnement proactif des familles dès l'inscription pour lutter contre le **non-recours aux droits**).
2. **Le Fonds social collégien et le Fonds social lycéen (et le Fonds social pour les cantines)** :
   - Crédits d'État versés à l'EPLE permettant d'accorder, à titre individuel et **en toute confidentialité**, une aide exceptionnelle aux familles rencontrant des difficultés financières pour couvrir les dépenses de **demi-pension/internat**, de **fournitures scolaires**, de **vêtements de travail/sport** ou de **sorties et voyages scolaires**.
   - **Procédure** : Le dossier est instruit par **l'Assistant(e) de Service Social (AS)** (en lien avec l'adjoint-gestionnaire et souvent après repérage bienveillant par le **CPE** ou l'infirmier), examiné de manière **strictement anonymisée** par une commission consultative présidée par le chef d'établissement, qui décide de l'attribution de l'aide.`,
    keywords: ['Circulaire n° 2017-122 du 22 août 2017 (Fonds sociaux)', 'Fonds social collégien / lycéen et Fonds social cantines', 'Instruction par l’Assistant(e) de service social (AS)', 'Commission consultative et anonymat strict des dossiers', 'Lutte contre le non-recours aux droits et accès à la demi-pension/voyages'],
    qcm: {
      options: [
        'Les bourses nationales et les Fonds sociaux (collégien, lycéen, cantines) permettent de financer en toute confidentialité (dossiers instruits par l’AS et examinés anonymement en commission) la demi-pension, les fournitures ou les sorties scolaires des élèves de familles en difficulté financière',
        'La liste nominative des élèves qui bénéficient du fonds social doit être affichée publiquement sur le panneau de la vie scolaire',
        'Lorsqu’une famille a des difficultés financières, son enfant est légalement interdit de participer aux sorties scolaires obligatoires',
        'Le fonds social sert à financer la rénovation du bureau du CPE'
      ],
      correctIndex: 0,
      explanation: 'Le CPE est souvent en première ligne (cantine, matériel manquant, inscription à un voyage scolaire) pour repérer avec tact une famille en précarité et l’orienter avec bienveillance vers l’assistant(e) de service social ou l’adjoint-gestionnaire afin d’activer le fonds social dans le respect absolu de la dignité et de l’anonymat.'
    },
    source: {
      title: 'Circulaire n° 2017-122 du 22 août 2017 relative aux fonds sociaux (collégien, lycéen et cantines)',
      type: 'circulaire',
      summary: 'Organise l’attribution confidentielle des aides financières des fonds sociaux en EPLE.',
      url: 'https://www.education.gouv.fr/bo/17/Hebdo29/MENE1724014C.htm'
    }
  },
  {
    id: 'part-12',
    category: 'partenariats-parcours',
    subTheme: 'L’Internat du XXIe siècle et l’Internat d’Excellence',
    difficulty: 2,
    question: 'Quelles sont les missions spécifiques du CPE dans le pilotage et l’animation d’un internat scolaire (Internat du XXIe siècle / Internat d’excellence) ?',
    answer: `L'internat est un **outil puissant de justice sociale, de réussite scolaire et d'émancipation** qui repose sur un **projet pédagogique et éducatif d'internat** intégré au projet d'établissement (Circulaire de 2016 sur la revitalisation de l'internat & Plan **Internats du XXIe siècle / Internats d'excellence** de 2021) :
Le CPE y exerce une responsabilité centrale sur **4 volets** :
1. **La sécurité physique, affective et psychologique des internes** :
   - Formation et encadrement des **AED d'internat** (service de nuit, protocole d'urgence médicale/incendie/PPMS, prévention rigoureuse du bizutage et du harcèlement nocturne ou numérique).
2. **L'accompagnement méthodologique au travail personnel** :
   - Organisation d'**études dirigées et encadrées** le soir (tutorat entre pairs, accès au CDI et aux ressources numériques, lien avec les enseignants).
3. **L'ouverture culturelle, sportive et citoyenne (PEAC, PES, Parcours Citoyen)** :
   - Faire de l'internat un lieu d'épanouissement (clubs, MDL, sorties culturelles, éducation à la santé, sommeil, hygiène de vie) et de démocratie interne (**délégués d'internat / conseil de la vie d'internat**).
4. **Le lien de confiance avec les familles** :
   - Accueil rassurant à la rentrée, communication régulière avec les parents pour que l'éloignement géographique ne distende jamais la coéducation.`,
    keywords: ['Projet pédagogique et éducatif d’internat', 'Internats du XXIe siècle / Internats d’excellence', 'Formation et encadrement des AED de nuit', 'Études accompagnées et ouverture culturelle/sportive', 'Délégués d’internat et bien-être affectif'],
    qcm: {
      options: [
        'Le CPE pilote au quotidien le projet éducatif d’internat : sécurité affective et physique (encadrement des AED de nuit, prévention du harcèlement/bizutage), organisation des études accompagnées, ouverture culturelle/sportive, animation des délégués d’internat et lien étroit avec les familles',
        'L’internat est un simple hôtel sans aucun projet pédagogique ni accompagnement au travail scolaire le soir',
        'Le CPE est légalement obligé de dormir lui-même chaque nuit dans le dortoir à la place des AED',
        'Les élèves internes n’ont pas le droit d’élire des délégués d’internat'
      ],
      correctIndex: 0,
      explanation: 'La circulaire des missions du CPE du 10 août 2015 mentionne explicitement le rôle majeur du CPE dans le fonctionnement, l’animation éducative, l’accompagnement du travail personnel et la qualité de vie au sein de l’internat.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 (CPE) & Vademecum « L’internat d’excellence / Internat du XXIe siècle » (Éduscol)',
      type: 'institutionnel',
      summary: 'Définit les 4 piliers (pédagogique, éducatif/citoyen, culturel/sportif et bien-être) d’un internat de réussite.'
    }
  },
  {
    id: 'part-13',
    category: 'partenariats-parcours',
    subTheme: 'Spécificités du Lycée Professionnel et des PFMP (Stages)',
    difficulty: 2,
    question: 'Quelles sont les spécificités de l’exercice du métier de CPE en Lycée Professionnel (LP), notamment autour des PFMP et de la valorisation de la voie professionnelle ?',
    answer: `En **Lycée Professionnel (LP)** (qui accueille un tiers des lycéens français, souvent issus de milieux populaires ou ayant vécu une orientation subie en fin de 3e), le CPE travaille avec des partenaires et dispositifs spécifiques :
1. **La collaboration avec le DDFPT** (*Directeur Délégué aux Formations Professionnelles et Technologiques*, ex-chef de travaux) et le **RBDE** (*Responsable du Bureau des Entreprises*, créé par la réforme de 2023) :
   - Suivi des élèves avant, pendant et après les **PFMP (Périodes de Formation en Milieu Professionnel)** : veille sur la signature des conventions de stage, suivi de l'assiduité en entreprise, prévention des ruptures de stage et valorisation des compétences professionnelles acquises.
   - Depuis 2023-2024, versement d'une **allocation de stage (gratification par l'État)** aux lycéens professionnels, conditionnée à l'**assiduité** en PFMP (suivie en lien avec la vie scolaire).
2. **La restauration de l'estime de soi et la prévention du décrochage (GPDS / dispositif « Tous droits ouverts » / Parcours différenciés en terminale)** :
   - Accueil et intégration soignés en 2nde Pro et 1re année de CAP, lutte contre le sentiment de relégation (sociologie : **Aziz Jellab**), stages passerelles pour sécuriser les choix de spécialité.
3. **La prévention des risques professionnels et la santé au travail** :
   - Port des **EPI (Équipements de Protection Individuelle)** en atelier inscrit au règlement intérieur (enjeu de sécurité et non de simple discipline).`,
    keywords: ['PFMP (Périodes de Formation en Milieu Professionnel)', 'Collaboration CPE / DDFPT / Bureau des Entreprises (RBDE)', 'Port des EPI (Équipements de Protection Individuelle) en atelier', 'Restauration de l’estime de soi (Aziz Jellab)', 'Lutte contre le décrochage et stages passerelles'],
    qcm: {
      options: [
        'En LP, le CPE coopère étroitement avec le DDFPT et le Bureau des Entreprises (suivi des PFMP), veille au respect de la sécurité en atelier (port des EPI inscrit au RI) et œuvre à restaurer l’estime de soi et la persévérance scolaire d’élèves ayant parfois vécu une orientation subie (travaux d’Aziz Jellab)',
        'Pendant les semaines de PFMP (stages en entreprise), les élèves de lycée professionnel ne sont plus sous statut scolaire',
        'En lycée professionnel, il n’y a ni CVL, ni MDL, ni CESCE',
        'Le DDFPT est le supérieur hiérarchique du CPE en lycée professionnel'
      ],
      correctIndex: 0,
      explanation: 'En lycée professionnel, les élèves en PFMP conservent intégralement leur statut scolaire sous la responsabilité du chef d’établissement. Le travail du CPE sur l’accrochage, l’estime de soi (Aziz Jellab) et la citoyenneté y est particulièrement déterminant.'
    },
    source: {
      title: 'Code de l’éducation (Articles D124-1 et suivants - PFMP) & Aziz Jellab, Sociologie du lycée professionnel',
      type: 'institutionnel',
      summary: 'Éclaire les enjeux éducatifs, réglementaires et sociologiques propres à la voie professionnelle.'
    }
  },
  {
    id: 'part-14',
    category: 'partenariats-parcours',
    subTheme: 'Éducation au Développement Durable (EDD) et Éco-délégués',
    difficulty: 1,
    question: 'Quel est le statut et le rôle des « éco-délégués » (Circulaire du 27 août 2019 et du 24 septembre 2020) et comment le CPE les accompagne-t-il ?',
    answer: `Depuis la **circulaire n° 2019-121 du 27 août 2019** (*Transition écologique*) et la **circulaire du 24 septembre 2020** (*Renforcement de l'éducation au développement durable - Agenda 2030*), **l'élection d'un binôme d'éco-délégués (souvent paritaire fille/garçon) est obligatoire dans chaque classe de collège et de lycée** :
1. **Les 4 missions des éco-délégués** :
   - **Être des ambassadeurs** des bonnes pratiques éco-responsables auprès de leurs camarades (lutte contre le gaspillage alimentaire à la cantine, tri, économies d'énergie, biodiversité).
   - **Porter des projets concrets** au sein du **CVC**, du **CVL** et du **CESCE** (en vue de la **labellisation E3D** - *Établissement en Démarche globale de Développement Durable* - de l'EPLE).
   - **Informer et consulter** leurs camarades sur les enjeux des **17 Objectifs de Développement Durable (ODD)** de l'ONU.
   - **Participer au comité de pilotage E3D / CESCE** avec la direction, l'adjoint-gestionnaire, le référent EDD et le **CPE**.
2. **Rôle du CPE** : Organiser leur élection (en même temps que les délégués de classe lors de la Semaine de la démocratie scolaire), les **former à la conduite de projet** avec le référent EDD et l'adjoint-gestionnaire, et articuler leur action avec le **CVC/CVL** et le **CESCE**.`,
    keywords: ['Circulaire du 27 août 2019 & Circulaire du 24 septembre 2020', 'Élection obligatoire d’éco-délégués dans chaque classe de collège et lycée', 'Labellisation E3D et 17 ODD de l’ONU', 'Articulation avec le CVC/CVL, le CESCE et l’adjoint-gestionnaire', 'Formation à la citoyenneté écologique par le CPE'],
    qcm: {
      options: [
        'Élus obligatoirement dans chaque classe de collège et de lycée (circulaire 2019), les éco-délégués sont formés et accompagnés par le CPE et le référent EDD pour porter des projets de transition écologique au sein du CVC/CVL et du CESCE (démarche E3D)',
        'Les éco-délégués ont pour mission de remplacer les agents d’entretien pour balayer la cour de récréation tous les soirs',
        'L’élection d’éco-délégués n’existe que dans les universités',
        'Les éco-délégués sont désignés d’office parmi les élèves punis en retenue'
      ],
      correctIndex: 0,
      explanation: 'L’engagement des éco-délégués croise directement le Parcours Citoyen, le Domaine 3 et le Domaine 4 du socle commun ainsi que le CESCE : c’est un formidable levier d’engagement concret des élèves animé par le CPE.'
    },
    source: {
      title: 'Circulaire n° 2019-121 du 27 août 2019 & Circulaire du 24 septembre 2020 (Éducation au développement durable et éco-délégués)',
      type: 'circulaire',
      summary: 'Généralise l’élection des éco-délégués en collège et lycée et la démarche de labellisation E3D.',
      url: 'https://www.education.gouv.fr/bo/19/Hebdo31/MENE1924799C.htm'
    }
  }
];
