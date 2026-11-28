import { StudyCard } from '../types';

export const CARDS_PART_5: StudyCard[] = [
  // ===========================================================================
  // PILIER 8 : SOCIOLOGIE, HISTOIRE DE L'ÉDUCATION & AUTEURS CLÉS (16 cartes)
  // ===========================================================================
  {
    id: 'soc-01',
    category: 'sociologie-histoire',
    subTheme: 'Les grandes lois scolaires de la IIIe à la Ve République (1881-1975)',
    difficulty: 1,
    question: 'Quelles sont les grandes lois historiques qui ont bâti l’École républicaine et sa massification de 1881 à 1975 (Ferry, Berthoin, Haby) ?',
    answer: `Cette chronologie législative est la colonne vertébrale de toute introduction d'écrit ou d'oral :
1. **Lois Jules Ferry (16 juin 1881 et 28 mars 1882) & Loi Goblet (1886)** :
   - **16 juin 1881** : **Gratuité** absolue de l'enseignement primaire public.
   - **28 mars 1882** : **Obligation d'instruction** (de 6 à 13 ans) et **Laïcité des programmes** (suppression de l'instruction religieuse remplacée par l'instruction morale et civique).
   - **30 octobre 1886 (Loi Goblet)** : **Laïcisation du personnel** enseignant des écoles publiques.
2. **Loi Jean Zay (1936)** : Prolongation de la scolarité obligatoire jusqu'à **14 ans**.
3. **Plan Langevin-Wallon (1947)** : Projet fondateur (non voté mais matrice intellectuelle de toutes les réformes suivantes) prônant la démocratisation, une école unique jusqu'à 18 ans et la justice scolaire (*« tous les enfants ont droit au développement complet de leurs aptitudes »*).
4. **Réforme Berthoin (6 janvier 1959)** : Prolongation de l'instruction obligatoire jusqu'à **16 ans** (applicable à la génération née en 1953, donc effective en 1967).
5. **Réforme Fouchet-Capelle (1963)** : Création des **CES** (Collèges d'Enseignement Secondaire) réunissant sous un même toit plusieurs filières.
6. **Loi René Haby du 11 juillet 1975** : Instaure le **« Collège unique »** en supprimant les filières au collège pour offrir un tronc commun à tous les élèves de la 6e à la 3e (1re massification du second degré).`,
    keywords: ['Lois Jules Ferry (1881 Gratuité / 1882 Obligation 6-13 ans & Laïcité des programmes)', 'Loi Goblet (1886 Laïcité des personnels)', 'Plan Langevin-Wallon (1947)', 'Ordonnance Berthoin (1959 Obligation jusqu’à 16 ans)', 'Loi René Haby du 11 juillet 1975 (Collège unique)'],
    qcm: {
      options: [
        '1881-1882 (Lois Ferry : gratuité, obligation 6-13 ans, laïcité des programmes), 1886 (Loi Goblet : laïcité des personnels), 1959 (Réforme Berthoin : obligation jusqu’à 16 ans) et 11 juillet 1975 (Loi Haby : création du Collège unique)',
        '1881 (Création du Collège unique par Jules Ferry), 1905 (Obligation scolaire jusqu’à 18 ans) et 1975 (Suppression des collèges)',
        'La gratuité de l’école primaire n’a été votée qu’en 1989 par Lionel Jospin',
        'La loi Haby de 1975 a séparé les garçons et les filles dans des collèges distincts'
      ],
      correctIndex: 0,
      explanation: 'Le passage d’une école duale (école primaire du peuple vs petits lycées payants de la bourgeoisie) à une école unifiée s’est opéré par l’ordonnance Berthoin (1959), les CES de 1963 puis la loi Haby du 11 juillet 1975 créant le collège unique.'
    },
    source: {
      title: 'Lois Jules Ferry (1881-1882), Loi Goblet (1886), Ordonnance Berthoin (1959) & Loi Haby n° 75-620 du 11 juillet 1975',
      type: 'loi',
      summary: 'Repères historiques majeurs de la construction de l’École républicaine et du collège unique.'
    }
  },
  {
    id: 'soc-02',
    category: 'sociologie-histoire',
    subTheme: 'Les grandes lois d’orientation contemporaines (1989, 2005, 2013, 2019)',
    difficulty: 1,
    question: 'Quels sont les apports majeurs des 4 grandes lois d’orientation contemporaines de l’Éducation : Loi Jospin (1989), Loi Fillon (2005), Loi Peillon (2013) et Loi Blanquer (2019) ?',
    answer: `Ces 4 lois structurent le Code de l'éducation actuel :
1. **Loi d'orientation sur l'éducation du 10 juillet 1989 (Loi Jospin)** :
   - Place **« l'élève au centre du système éducatif »** (l'élève acteur de son projet).
   - Fixe l'objectif d'amener **80 % d'une classe d'âge au niveau du baccalauréat** et 100 % au minimum au niveau CAP/BEP.
   - Crée le **projet d'établissement**, les cycles pédagogiques, les IUFM, reconnaît les **droits lycéens** (liberté d'expression, réunion, association) et associe les **CPE à l'évaluation et à l'orientation**.
2. **Loi d'orientation et de programme pour l'avenir de l'École du 23 avril 2005 (Loi Fillon)** :
   - Instaure pour la première fois le **Socle commun de connaissances et de compétences** (garantir à tous un bagage commun indispensable), crée le **Conseil pédagogique** (où siège le CPE) et les **PPRE**.
3. **Loi d'orientation et de programmation pour la refondation de l'École de la République du 8 juillet 2013 (Loi Peillon)** :
   - Priorité au primaire, création de l'**EMC**, de la **Charte de la laïcité**, du nouveau **Socle commun (S4C en 5 domaines)**, des **4 Parcours éducatifs**, du **Conseil école-collège**, des **ESPE**, consécration du principe d'**inclusion scolaire** et création du **PAP**.
4. **Loi pour une École de la confiance du 26 juillet 2019 (Loi Blanquer)** :
   - Abaisse l'**instruction obligatoire à 3 ans**, crée l'**obligation de formation de 16 à 18 ans**, transforme les ESPE en **INSPÉ**, affiche les symboles républicains dans chaque salle de classe et crée le devoir d'exemplarité mutuelle.`,
    keywords: ['Loi Jospin du 10 juillet 1989 (Élève au centre, projet d’établissement, droits lycéens, 80% au Bac)', 'Loi Fillon du 23 avril 2005 (Socle commun, Conseil pédagogique, PPRE)', 'Loi Peillon du 8 juillet 2013 (Refondation : Inclusion, S4C, EMC, Charte laïcité, 4 parcours, PAP)', 'Loi Blanquer du 26 juillet 2019 (Instruction dès 3 ans, Obligation de formation 16-18 ans)'],
    qcm: {
      options: [
        '1989 (Jospin : élève au centre, projet d’établissement, droits lycéens), 2005 (Fillon : socle commun, conseil pédagogique, PPRE), 2013 (Peillon : inclusion scolaire, S4C, EMC, Charte de la laïcité, parcours éducatifs, PAP) et 2019 (Blanquer : instruction dès 3 ans et obligation de formation 16-18 ans)',
        '1989 (Création de la MDPH), 2005 (Suppression du baccalauréat), 2013 (Interdiction des CPE en collège) et 2019 (Retour de l’école obligatoire à 14 ans)',
        'C’est la loi de 2019 qui a créé pour la première fois le projet d’établissement et les droits d’expression des lycéens',
        'La loi du 8 juillet 2013 a supprimé le socle commun créé en 2005'
      ],
      correctIndex: 0,
      explanation: 'Connaître l’apport exact de chacune de ces quatre lois d’orientation (1989, 2005, 2013, 2019) permet de situer n’importe quel dispositif éducatif ou citoyen dans son contexte législatif.'
    },
    source: {
      title: 'Lois d’orientation du 10 juillet 1989, du 23 avril 2005, du 8 juillet 2013 et du 26 juillet 2019 (Code de l’éducation)',
      type: 'loi',
      summary: 'Synthèse des 4 grandes lois contemporaines structurant le système éducatif français.'
    }
  },
  {
    id: 'soc-03',
    category: 'sociologie-histoire',
    subTheme: 'Pierre Bourdieu & Jean-Claude Passeron : Reproduction sociale et Capital culturel',
    difficulty: 1,
    question: 'Quelle est la thèse centrale de Pierre Bourdieu et Jean-Claude Passeron dans « Les Héritiers » (1964) et « La Reproduction » (1970), et comment éclaire-t-elle le travail du CPE ?',
    answer: `Dans ***Les Héritiers*** (1964) et ***La Reproduction*** (1970), **Pierre Bourdieu et Jean-Claude Passeron** montrent que l'École, sous couvert de neutralité méritocratique formelle, tend à **reproduire les inégalités sociales** et à légitimer les privilèges sociaux en les transformant en « dons » ou mérites individuels :
1. **Les 3 formes de capital (Économique, Social, Culturel)** :
   - Le **capital culturel** existe sous 3 états : *incorporé* (maîtrise du langage légitime, aisance corporelle, **habitus**), *objectif* (livres, œuvres d'art à la maison) et *institutionnalisé* (diplômes).
2. **La « violence symbolique » et l'« indifférence aux différences »** :
   - La culture scolaire n'est pas socialement neutre : elle est proche de la culture des classes dominantes. En traitant tous les élèves comme s'ils étaient égaux face à des **attendus implicites** (*« l'indifférence aux différences »*), l'École pénalise les élèves de milieux populaires dont l'habitus familial est éloigné des codes scolaires.
3. **Implication directe pour le CPE** :
   - Pour lutter contre cette reproduction, le CPE doit pratiquer une **pédagogie de l'explicitation** : ne jamais considérer que les codes de la vie scolaire, du métier d'élève, de la prise de parole en instance (délégués, conseil de classe) ou de l'orientation (Parcoursup) sont "naturels" ou innés, mais les **enseigner et les expliciter à tous** (notamment via *Devoirs faits*, la formation des délégués et la coéducation avec les familles populaires).`,
    keywords: ['Pierre Bourdieu & Jean-Claude Passeron (Les Héritiers 1964 / La Reproduction 1970)', 'Capital culturel, social et économique', 'Habitus et Violence symbolique', 'Indifférence aux différences', 'Explicitation des codes implicites de l’École par le CPE'],
    juryTip: 'Ne cite jamais Bourdieu uniquement pour dire de façon fataliste que « l’école reproduit les inégalités » : montre toujours comment le CPE utilise cette connaissance sociologique pour **expliciter les implicites** (règles, méthodes de travail, codes d’orientation) aux élèves et familles qui n’ont pas hérité de ces codes !',
    qcm: {
      options: [
        'L’École valorise implicitement le capital culturel et l’habitus des classes favorisées (« indifférence aux différences » et violence symbolique) ; pour y remédier, le CPE doit expliciter les codes scolaires, méthodologiques et citoyens à tous les élèves et à leurs familles',
        'Bourdieu et Passeron démontrent que la réussite scolaire dépend uniquement du patrimoine génétique de l’enfant',
        'Pour Bourdieu, le capital culturel désigne uniquement la somme d’argent placée sur le compte bancaire des parents',
        'La théorie de la reproduction préconise de supprimer l’école obligatoire pour les enfants d’ouvriers'
      ],
      correctIndex: 0,
      explanation: 'Les concepts de capital culturel, d’habitus et d’implicite scolaire de Bourdieu & Passeron sont fondamentaux pour justifier les dispositifs d’équité comme Devoirs faits, l’accompagnement des familles éloignées de l’école et la formation méthodologique des élèves.'
    },
    source: {
      title: 'Pierre Bourdieu & Jean-Claude Passeron, Les Héritiers (1964) et La Reproduction (Éditions de Minuit, 1970)',
      type: 'auteur',
      summary: 'Œuvres fondatrices de la sociologie critique des inégalités scolaires et culturelles.'
    }
  },
  {
    id: 'soc-04',
    category: 'sociologie-histoire',
    subTheme: 'Raymond Boudon : Individualisme méthodologique et Stratégies d’orientation',
    difficulty: 2,
    question: 'Comment le sociologue Raymond Boudon (« L’inégalité des chances », 1973) explique-t-il les inégalités scolaires et d’orientation autrement que Bourdieu ?',
    answer: `Dans ***L'inégalité des chances*** (1973), **Raymond Boudon** s'oppose au déterminisme culturel de Bourdieu en utilisant **l'individualisme méthodologique** :
- Pour Boudon, les inégalités scolaires résultent moins de l'héritage culturel initial que de l'agrégation des **choix rationnels d'orientation** effectués par les familles à chaque **point de bifurcation** du système scolaire (fin de 3e, choix des spécialités, Parcoursup).
- À chaque palier d'orientation, la famille évalue rationnellement un **calcul coûts / avantages / risques** en fonction de sa position sociale :
  - Pour une famille de milieu populaire, viser une filière courte ou professionnelle (CAP, Bac Pro, BTS) représente déjà un maintien ou une promotion sociale avec un risque financier et d'échec limité (**autocensure** face aux filières longues ou sélectives, même à notes égales !).
  - Pour une famille de cadres supérieurs, éviter le déclassement social impose de maintenir l'enfant dans la voie générale longue même si ses résultats scolaires sont moyens.
- **Implication pour le CPE (Parcours Avenir / Orientation)** :
  - Lutter activement contre **l'autocensure sociale, territoriale et de genre** des élèves boursiers ou de milieux populaires (Cordées de la réussite, accompagnement personnalisé des vœux avec le PP et le PsyEN, information rassurante sur les bourses et débouchés).`,
    keywords: ['Raymond Boudon (L’inégalité des chances, 1973)', 'Individualisme méthodologique', 'Points de bifurcation et stratégies d’orientation', 'Calcul rationnel Coûts / Avantages / Risques', 'Lutte contre l’autocensure (Parcours Avenir / Cordées de la réussite)'],
    qcm: {
      options: [
        'Par l’individualisme méthodologique : à chaque palier d’orientation (bifurcation), les familles opèrent un calcul rationnel coûts/avantages/risques selon leur position sociale, ce qui conduit souvent les élèves de milieu populaire à l’autocensure à résultats scolaires égaux',
        'Pour Raymond Boudon, les familles ne font jamais aucun choix rationnel et sont totalement manipulées par la télévision',
        'Boudon affirme qu’il n’existe aucune inégalité d’orientation entre les enfants de cadres et les enfants d’ouvriers en fin de 3e',
        'L’individualisme méthodologique consiste à isoler chaque élève dans un box individuel en salle d’étude'
      ],
      correctIndex: 0,
      explanation: 'Croiser Bourdieu (poids du capital culturel dans les apprentissages) et Boudon (poids du calcul coûts/risques et de l’autocensure aux paliers d’orientation) est la meilleure manière de traiter tout sujet portant sur l’égalité des chances, la méritocratie ou le Parcours Avenir.'
    },
    source: {
      title: 'Raymond Boudon, L’inégalité des chances. La mobilité sociale dans les sociétés industrielles (Armand Colin, 1973)',
      type: 'auteur',
      summary: 'Théorie sociologique des choix rationnels d’orientation et de l’autocensure aux paliers scolaires.'
    }
  },
  {
    id: 'soc-05',
    category: 'sociologie-histoire',
    subTheme: 'François Dubet : Expérience scolaire, Déclin de l’institution et Justice scolaire',
    difficulty: 2,
    question: 'Quels sont les trois grands concepts sociologiques de François Dubet (« Sociologie de l’expérience scolaire » 1996, « Le déclin de l’institution » 2002, « Les places et les chances » 2010) utiles au CPE ?',
    answer: `**François Dubet** est l'un des sociologues les plus mobilisés au concours de CPE à travers **3 ouvrages majeurs** :
1. **La « Sociologie de l'expérience scolaire » (avec Danilo Martuccelli, 1996)** :
   - L'élève n'est plus un simple réceptacle passif des normes scolaires : il doit construire lui-même son expérience en articulant **3 logiques d'action** souvent en tension :
     a) **L'intégration** (appartenir au groupe de pairs et à la communauté scolaire).
     b) **La stratégie** (calculer ses efforts en fonction de l'utilité des notes et des diplômes).
     c) **La subjectivation** (se construire comme un sujet autonome et critique face à la culture adolescente et scolaire).
2. **« Le déclin de l'institution » (2002)** :
   - Passage du « programme institutionnel » traditionnel (où l'autorité du maître ou du surveillant général s'imposait d'emblée comme sacrée par son seul statut) à une modernité où **l'autorité des adultes doit se construire et se légitimer en situation** par la compétence, la justice, l'écoute et la cohérence d'équipe.
3. **« Les places et les chances » (2010)** :
   - Distinction entre **l'égalité des chances** (compétition méritocratique où les vaincus risquent d'être humiliés et jugés responsables de leur échec) et **l'égalité des places** (garantir à tous les élèves, même les plus faibles, un socle commun solide, de la dignité et un bien-être scolaire).`,
    keywords: ['François Dubet', 'Expérience scolaire (Intégration, Stratégie, Subjectivation - 1996)', 'Le déclin de l’institution (2002 - Autorité à légitimer)', 'Les places et les chances (2010 - Égalité des places vs Égalité des chances)', 'Méritocratie et sentiment de justice'],
    juryTip: 'Utilise la triade de l’expérience scolaire de Dubet (Intégration / Stratégie / Subjectivation) pour analyser le comportement d’un adolescent partagé entre la loyauté envers son groupe de pairs (intégration), l’intérêt scolaire (stratégie) et l’affirmation de sa personnalité (subjectivation).',
    qcm: {
      options: [
        '1. L’expérience scolaire articulant Intégration, Stratégie et Subjectivation (1996) / 2. La transformation du programme institutionnel où l’autorité doit être légitimée par la justice et le sens (2002) / 3. La complémentarité entre égalité des chances et égalité des places (2010)',
        'Pour François Dubet, il faut rétablir les châtiments corporels et les blouses grises de 1880 pour restaurer l’autorité sacrée du surveillant général',
        'Dubet affirme que le groupe de pairs n’a aucune influence sur la socialisation des collégiens et des lycéens',
        'L’égalité des places consiste à tirer au sort les notes du baccalauréat'
      ],
      correctIndex: 0,
      explanation: 'Les travaux de François Dubet éclairent directement la mutation du métier de CPE : dans une école massifiée, l’autorité éducative ne repose plus sur la crainte statutaire mais sur la justice scolaire, l’explicitation du sens et l’accompagnement de la subjectivation des adolescents.'
    },
    source: {
      title: 'François Dubet, Sociologie de l’expérience scolaire (1996), Le déclin de l’institution (2002) & Les places et les chances (Seuil, 2010)',
      type: 'auteur',
      summary: 'Trilogie sociologique incontournable sur l’expérience adolescente, l’autorité institutionnelle et la justice scolaire.'
    }
  },
  {
    id: 'soc-06',
    category: 'sociologie-histoire',
    subTheme: 'Eirick Prairat : La Sanction éducative (Les 3 visées et les 4 caractéristiques)',
    difficulty: 1,
    question: 'Comment le philosophe de l’éducation Eirick Prairat (« La sanction en éducation ») définit-il la « sanction éducative » ?',
    answer: `**Eirick Prairat** est LA référence absolue sur toute question touchant à la règle, à l'autorité et à la discipline (ses travaux ont directement inspiré les réformes disciplinaires de 2000, 2011 et la circulaire du 27 mai 2014).
Selon Eirick Prairat, une **sanction éducative** poursuit **3 grandes visées (finalités)** :
1. **Une visée politique (ou juridique)** : **Rappeler la primauté de la loi et de la règle commune** (réaffirmer que la règle transgressée vaut toujours pour tous et protéger le collectif).
2. **Une visée éthique (ou psychologique/morale)** : **Responsabiliser le sujet** en lui imputant les conséquences de ses actes (le reconnaître comme un être libre et capable de répondre de ce qu'il a fait, pour l'aider à grandir).
3. **Une visée cathartique (ou sociale/réparatrice)** : **Enrayer la culpabilité par la réparation** et permettre la **réintégration** de l'élève réconcilié au sein de la communauté scolaire (une fois la sanction accomplie, l'ardoise est effacée, l'élève n'est pas stigmatisé à vie).
Prairat ajoute **4 caractéristiques pratiques** : la sanction éducative porte sur un **acte** (jamais sur la personne), elle est **individuelle**, elle comporte une **dimension réparatrice/socialisante** et elle s'accompagne d'un **travail de parole et d'explicitation** (entretien avec le CPE).`,
    keywords: ['Eirick Prairat (La sanction en éducation)', '1. Visée politique (Rappeler la primauté de la règle)', '2. Visée éthique (Responsabiliser l’élève auteur de ses actes)', '3. Visée réparatrice / réintégratrice (Réparer et réintégrer dans le collectif)', 'Sanctionner un acte et non la personne'],
    juryTip: 'Dans n’importe quel sujet d’écrit ou d’étude de cas comportant un volet disciplinaire, cite Eirick Prairat et ses 3 visées de la sanction éducative (Politique : rappeler la loi / Éthique : responsabiliser l’élève / Réparatrice : permettre la réparation et la réintégration dans le groupe).',
    qcm: {
      options: [
        'Elle articule 3 visées : une visée politique (rappeler la primauté de la règle commune), une visée éthique (responsabiliser l’élève en lui imputant ses actes) et une visée réparatrice/socialisante (permettre la réparation et la réintégration dans la communauté éducative)',
        'Pour Eirick Prairat, la sanction éducative a pour seul but de faire souffrir et d’humilier l’élève coupable pour intimider ses camarades',
        'Prairat soutient que toute sanction ou punition doit être totalement bannie de l’école car elle traumatise l’enfant',
        'Selon Prairat, la sanction collective de toute une classe est la forme la plus juste de sanction éducative'
      ],
      correctIndex: 0,
      explanation: 'La philosophie de la sanction éducative d’Eirick Prairat fonde directement la circulaire n° 2014-059 du 27 mai 2014 et la création de la mesure de responsabilisation : punir n’est ni se venger ni exclure, c’est rappeler la loi, responsabiliser et réintégrer.'
    },
    source: {
      title: 'Eirick Prairat, La sanction en éducation (PUF, Que sais-je ?) & De la déontologie enseignante',
      type: 'auteur',
      summary: 'Référence philosophique majeure ayant inspiré le droit disciplinaire scolaire français.'
    }
  },
  {
    id: 'soc-07',
    category: 'sociologie-histoire',
    subTheme: 'Philippe Meirieu : Postulat d’éducabilité, Pédagogie différenciée et Autonomie',
    difficulty: 1,
    question: 'Quels sont les grands principes pédagogiques de Philippe Meirieu (« Le choix d’éduquer », « Frankenstein pédagogue ») mobilisables par le CPE ?',
    answer: `**Philippe Meirieu** (chercheur en sciences de l'éducation) apporte plusieurs concepts fondamentaux inscrits au cœur des textes officiels :
1. **Le « postulat d'éducabilité »** :
   - Convaincre et agir avec la certitude éthique que **tout enfant, quelles que soient ses difficultés initiales ou son origine sociale, est capable d'apprendre, de progresser et de grandir** (principe repris mot pour mot à **l'article L111-1 du Code de l'éducation** par la loi de 2013 : *« Le service public de l'éducation reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser »*).
2. **Le refus de la fabrication (« Frankenstein pédagogue », 1996)** :
   - Éduquer un élève, ce n'est pas "fabriquer" un objet docile ni dresser un individu, c'est **créer les conditions de sécurité et d'étayage** pour que l'élève ose faire par lui-même (« nul ne peut apprendre à la place d'un autre »).
3. **Le « sursis » et l'apprentissage de la citoyenneté** :
   - L'École est un espace protégé qui impose le **sursis à l'impulsion immédiate** : passer du passage à l'acte (violence, cri) à la **pensée réflexive, au débat argumenté et à la coopération** (conseils coopératifs, formation des délégués par le CPE).`,
    keywords: ['Philippe Meirieu', 'Postulat d’éducabilité (repris à l’Art. L111-1 du Code de l’éducation)', 'Frankenstein pédagogue (Accompagner l’autonomie sans « fabriquer »)', 'L’apprentissage du sursis à l’impulsion (de l’acte à la parole réflexive)', 'Étayage et désétayage progressif'],
    qcm: {
      options: [
        'Le postulat éthique d’éducabilité (tout élève peut apprendre et progresser, Art. L111-1), l’étayage progressif vers l’autonomie et l’apprentissage du « sursis » qui permet à l’élève de substituer la parole et la réflexion à l’impulsion ou la violence',
        'La théorie selon laquelle certains élèves sont inéducables dès la naissance et doivent être écartés de l’école dès la 6e',
        'L’idée que l’éducateur doit façonner l’élève comme une statue d’argile obéissante sans jamais lui laisser d’initiative',
        'La suppression de toute règle collective au profit du laisser-faire total'
      ],
      correctIndex: 0,
      explanation: 'Le postulat d’éducabilité et l’apprentissage du « sursis » (prendre le temps de réfléchir et de verbaliser lors d’un entretien avec le CPE plutôt que de réagir par l’impulsion) sont au cœur de la posture éducative du CPE.'
    },
    source: {
      title: 'Philippe Meirieu, Le choix d’éduquer (1991), Frankenstein pédagogue (1996) & Code de l’éducation (Art. L111-1)',
      type: 'auteur',
      summary: 'Concepts clés de la pédagogie de l’autonomie, de l’étayage et du postulat d’éducabilité.'
    }
  },
  {
    id: 'soc-08',
    category: 'sociologie-histoire',
    subTheme: 'Émile Durkheim & Hannah Arendt : Socialisation méthodique et Autorité éducative',
    difficulty: 2,
    question: 'Comment Émile Durkheim définit-il la « socialisation » par l’éducation (1922) et comment Hannah Arendt distingue-t-elle « l’autorité » du pouvoir ou de la violence (« La crise de la culture », 1961) ?',
    answer: `Ces deux références classiques sont incontournables pour définir **l'éducation**, **la socialisation** et **l'autorité** :
1. **Émile Durkheim (*Éducation et sociologie*, 1922)** :
   - Définition célèbre : *« L'éducation est l'action exercée par les générations adultes sur celles qui ne sont pas encore mûres pour la vie sociale. Elle a pour objet de susciter et de développer chez l'enfant un certain nombre d'états physiques, intellectuels et moraux que réclament de lui et la société politique dans son ensemble et le milieu spécial auquel il est particulièrement destiné. »*
   - Il conclut : **« L'éducation consiste en une socialisation méthodique de la jeune génération. »** Elle développe chez l'élève l'**esprit de discipline** (maîtrise de soi), l'**attachement aux groupes sociaux** et l'**autonomie de la volonté** (comprendre rationnellement le sens de la règle morale et laïque).
2. **Hannah Arendt (*La crise de la culture*, 1961 - « La crise de l'éducation »)** :
   - **L'autorité véritable s'oppose à la fois à la contrainte par la force/violence** (*« là où la force est employée, l'autorité proprement dite a échoué »*) **et à la simple persuasion entre égaux** : l'autorité éducative repose sur une **asymétrie protectrice et temporaire** par laquelle les adultes assument la **responsabilité du monde** et introduisent progressivement l'enfant dans ce monde commun pour qu'il puisse demain le renouveler.`,
    keywords: ['Émile Durkheim (Éducation et sociologie, 1922)', '« Socialisation méthodique de la jeune génération »', 'Esprit de discipline, attachement au groupe, autonomie de la volonté', 'Hannah Arendt (La crise de la culture, 1961)', 'Autorité ≠ Violence / Contrainte et Autorité ≠ Relation symétrique entre copains'],
    juryTip: 'La distinction d’Hannah Arendt est royale pour un CPE : un CPE ou un AED qui crie ou humilie tombe dans l’autoritarisme (aveu de faiblesse de l’autorité), tandis qu’un AED qui veut être le "copain" des élèves abandonne l’asymétrie protectrice de l’adulte !',
    qcm: {
      options: [
        'Pour Durkheim, l’éducation est une « socialisation méthodique de la jeune génération » formant à l’autonomie de la volonté ; pour Hannah Arendt, l’autorité éducative exclut aussi bien la violence/coercition que le copinage symétrique et repose sur la responsabilité des adultes qui accueillent les jeunes dans le monde commun',
        'Pour Hannah Arendt, l’autorité consiste à utiliser la force physique pour soumettre les élèves',
        'Pour Émile Durkheim, l’école ne doit transmettre aucune norme sociale ni aucune règle commune',
        'Hannah Arendt recommande que les adultes traitent les enfants exactement comme des adultes déjà autonomes sans jamais les protéger'
      ],
      correctIndex: 0,
      explanation: 'Croiser Durkheim (socialisation méthodique et compréhension rationnelle de la règle) et Hannah Arendt (autorité éducative distincte de l’autoritarisme comme de la démagogie) permet de définir avec rigueur la posture professionnelle du CPE et des AED.'
    },
    source: {
      title: 'Émile Durkheim, Éducation et sociologie (1922) & Hannah Arendt, La crise de la culture (1961)',
      type: 'auteur',
      summary: 'Fondements sociologiques et philosophiques de la socialisation scolaire et de l’autorité éducative.'
    }
  },
  {
    id: 'soc-09',
    category: 'sociologie-histoire',
    subTheme: 'Bernard Lahire & Élisabeth Bautier / Jean-Yves Rochex : Rapport au savoir et Malentendus sociocognitifs',
    difficulty: 2,
    question: 'Qu’est-ce qu’un « malentendu sociocognitif » (Élisabeth Bautier, Jean-Yves Rochex, Stéphane Bonnéry) et comment Bernard Lahire (« Tableaux de familles », 1995) nuance-t-il l’approche de Bourdieu ?',
    answer: `1. **Les « malentendus sociocognitifs » et le rapport au savoir (Élisabeth Bautier, Jean-Yves Rochex, Bernard Charlot - réseau ESCOL -, Stéphane Bonnéry)** :
   - Beaucoup d'élèves de milieux populaires échouent non pas par refus de l'école, mais parce qu'ils se méprennent sur ce que l'école attend réellement d'eux :
   - Ils confondent **« faire » (s'acquitter mécaniquement d'une tâche, copier proprement, être sage, colorier, remplir une fiche)** et **« apprendre » (comprendre l'enjeu cognitif et conceptuel derrière l'exercice : secondarisation)**.
   - **Rôle du CPE** (dans *Devoirs faits*, le suivi individuel, l'aide méthodologique avec les AED) : aider l'élève à ne pas seulement « avoir fait ses devoirs » pour éviter une punition, mais à comprendre **ce qu'il a appris et comment il l'a appris**.
2. **Bernard Lahire (*Tableaux de familles*, 1995)** :
   - Étudie pourquoi certains enfants de milieux populaires très modestes **réussissent brillamment à l'école** (« réussites paradoxales »).
   - Il montre que le capital économique ne fait pas tout : la présence dans la famille d'un **rapport familier à la culture écrite** (listes, agendas, lecture partagée), d'une **régularité des rythmes de vie** (horaires de sommeil, organisation ordonnée) et d'une **autorité parentale dialoguée** favorise fortement la réussite scolaire.`,
    keywords: ['Élisabeth Bautier, Jean-Yves Rochex, Bernard Charlot (ESCOL) & Stéphane Bonnéry', 'Malentendus sociocognitifs (Confondre « faire la tâche » et « apprendre »)', 'Bernard Lahire (Tableaux de familles, 1995)', 'Importance du rapport à l’écrit et de la régularité des rythmes familiaux', 'Accompagnement méthodologique dans Devoirs faits'],
    qcm: {
      options: [
        'Le malentendu sociocognitif (Bautier, Rochex, Bonnéry) survient lorsqu’un élève croit qu’il suffit d’exécuter matériellement la tâche ou d’être conforme (« faire ») sans percevoir l’enjeu intellectuel (« apprendre ») ; Bernard Lahire montre par ailleurs le rôle décisif du rapport familial à l’écrit et de la régularité des rythmes de vie',
        'Pour Bernard Lahire, aucun enfant de milieu populaire ne peut jamais réussir à l’école',
        'Le malentendu sociocognitif désigne simplement un élève malentendant qui a besoin d’un appareil auditif',
        'Pour Bautier et Rochex, il suffit qu’un élève recopie une page de dictionnaire sans la comprendre pour maîtriser le socle commun'
      ],
      correctIndex: 0,
      explanation: 'Former les AED qui encadrent « Devoirs faits » ou les études à repérer les malentendus sociocognitifs (demander à l’élève d’expliquer avec ses propres mots ce qu’il a compris, et non pas seulement vérifier que l’exercice est recopié) est un excellent exemple concret à donner au jury.'
    },
    source: {
      title: 'Bernard Lahire, Tableaux de familles (1995) & Élisabeth Bautier / Jean-Yves Rochex / Stéphane Bonnéry, Comprendre l’échec scolaire (La Découverte)',
      type: 'auteur',
      summary: 'Analyses sociologiques fines du rapport au savoir, des malentendus sociocognitifs et des socialisations familiales.'
    }
  },
  {
    id: 'soc-10',
    category: 'sociologie-histoire',
    subTheme: 'Pierre Périer & Jean-Paul Payet : Les familles populaires et l’École',
    difficulty: 2,
    question: 'Que montrent les sociologues Pierre Périer (« Des parents invisibles », 2019) et Jean-Paul Payet sur la relation entre l’institution scolaire et les familles populaires ?',
    answer: `Les travaux de **Pierre Périer** (*École et familles populaires : sociologie d'un différend*, 2005 ; *Des parents invisibles*, 2019) et de **Jean-Paul Payet** déconstruisent un préjugé très répandu dans les établissements scolaires : **le mythe des « parents démissionnaires »** :
- **L'absence physique des parents aux réunions ne signifie pas une démission ou un désintérêt pour la scolarité de leur enfant !**
- Ces parents (« invisibles ») éprouvent souvent un **sentiment d'illégitimité culturelle, d'intimidation symbolique ou de honte** face au monde scolaire (souvenirs douloureux de leur propre échec scolaire, barrière de la langue ou du jargon institutionnel, crainte de n'être convoqués par le CPE ou les professeurs que pour entendre un "procès" négatif de leur enfant et de leurs compétences parentales, contraintes d'horaires de travail posté ou précaire).
- **Leviers concrets pour le CPE** :
  - **Désacraliser et sécuriser la rencontre** : accueil chaleureux et respectueux, éviter l'effet "tribunal" (un parent seul face à 6 adultes), utiliser un langage clair, valoriser d'abord les points positifs de l'élève, proposer des horaires souples ou des appels téléphoniques positifs, animer le café des parents / *Mallette des parents*.`,
    keywords: ['Pierre Périer (Des parents invisibles, 2019) & Jean-Paul Payet', 'Déconstruction du mythe des « parents démissionnaires »', 'Sentiment d’illégitimité, d’intimidation symbolique ou crainte du jugement scolaire', 'Éviter l’effet « tribunal » lors des rendez-vous familles', 'Posture d’accueil bienveillant et symétrie d’estime'],
    juryTip: 'Ne prononce JAMAIS l’expression « parents démissionnaires » au concours CPE sans la déconstruire immédiatement grâce à Pierre Périer : parle de « parents éloignés des codes de l’institution scolaire » ou « parents intimidés par la forme scolaire ».',
    qcm: {
      options: [
        'Ils démontrent que les parents qui ne viennent pas aux réunions ne sont pas « démissionnaires » mais souvent intimidés par l’institution scolaire, marqués par un sentiment d’illégitimité ou la crainte d’être jugés ; le CPE doit donc sécuriser l’accueil, éviter l’effet tribunal et construire une relation de confiance',
        'Pierre Périer prouve scientifiquement que les parents de milieu populaire se désintéressent totalement de l’avenir de leurs enfants',
        'Pour faire venir les parents éloignés de l’école, Jean-Paul Payet conseille de les menacer d’une amende dès la rentrée de septembre',
        'Le CPE doit refuser de recevoir les parents qui ne maîtrisent pas le vocabulaire administratif de l’Éducation nationale'
      ],
      correctIndex: 0,
      explanation: 'La référence à Pierre Périer (2005, 2019) est indispensable dans tout sujet sur la coéducation (circulaire du 15 octobre 2013) pour adopter une posture professionnelle empathique, non jugeante et proactive envers toutes les familles.'
    },
    source: {
      title: 'Pierre Périer, École et familles populaires : sociologie d’un différend (PUF, 2005) & Des parents invisibles (PUF, 2019)',
      type: 'auteur',
      summary: 'Sociologie de référence sur les freins symboliques et sociaux dans la relation École-Familles populaires.'
    }
  },
  {
    id: 'soc-11',
    category: 'sociologie-histoire',
    subTheme: 'Philippe Perrenoud & Patrick Rayou : Le « métier d’élève » et la socialisation entre pairs',
    difficulty: 2,
    question: 'Qu’est-ce que le « métier d’élève » (Philippe Perrenoud, 1994) et qu’apportent les travaux de Patrick Rayou et Dominique Pasquier sur la socialisation adolescente entre pairs ?',
    answer: `1. **Le « métier d'élève » (Philippe Perrenoud, *Métier d'élève et sens du travail scolaire*, 1994)** :
   - Devenir élève ne va pas de soi : c'est l'apprentissage d'un véritable « métier » qui comporte un **curriculum formel** (les programmes officiels) et un **curriculum caché** (savoir décoder les attentes implicites de chaque adulte, gérer son temps, prendre la parole à bon escient, "faire bonne figure").
   - Certains élèves maîtrisent les apparences du métier d'élève sans entrer dans le sens des savoirs, tandis que d'autres entrent en conflit avec l'école faute d'en maîtriser les codes implicites.
2. **La socialisation horizontale entre pairs et la culture adolescente (Patrick Rayou, Dominique Pasquier *Cultures lycéennes : la tyrannie de la majorité*, 2005)** :
   - À l'adolescence (collège/lycée), la **socialisation horizontale (par le groupe de pairs et les réseaux sociaux)** concurrence fortement la socialisation verticale (famille et école).
   - Le groupe de pairs offre un soutien identitaire mais peut aussi exercer un **conformisme puissant** (*« la tyrannie de la majorité »* : peur d'être étiqueté "intello" ou "bouffon", codes vestimentaires, virilisme, ostracisme).
   - **Rôle du CPE** : accompagner la construction identitaire de l'élève au sein du collectif pour que le groupe de pairs soit un **levier d'émancipation et de solidarité** (tutorat, CVC/CVL, MDL, ambassadeurs pHARe) et non un lieu de pression conformiste ou de harcèlement.`,
    keywords: ['Philippe Perrenoud (Métier d’élève et curriculum caché, 1994)', 'Patrick Rayou & Dominique Pasquier (Cultures lycéennes : la tyrannie de la majorité, 2005)', 'Socialisation verticale (adultes) vs Socialisation horizontale (groupe de pairs)', 'Pression conformiste du groupe adolescent', 'Canaliser positivement la dynamique des pairs (tutorat, CVC/CVL, pHARe)'],
    qcm: {
      options: [
        'Philippe Perrenoud analyse le « métier d’élève » et son curriculum caché (codes implicites à expliciter) ; Patrick Rayou et Dominique Pasquier montrent le poids de la socialisation horizontale entre pairs (et parfois sa pression conformiste) que le CPE doit accompagner vers la coopération et le respect de chacun',
        'Le « métier d’élève » désigne l’obligation pour les collégiens de travailler en usine 10 heures par semaine',
        'Dominique Pasquier montre que les adolescents d’aujourd’hui ne s’intéressent aucunement à l’opinion de leurs camarades ni aux réseaux sociaux',
        'Le curriculum caché est un coffre-fort secret situé dans le bureau du proviseur'
      ],
      correctIndex: 0,
      explanation: 'Le CPE agit précisément à l’intersection du « métier d’élève » (Perrenoud) et de la « vie juvénile entre pairs » (Rayou, Pasquier) dans tous les espaces de vie scolaire (cour, demi-pension, internat, réseaux sociaux, instances citoyennes).'
    },
    source: {
      title: 'Philippe Perrenoud, Métier d’élève et sens du travail scolaire (ESF, 1994) & Dominique Pasquier, Cultures lycéennes (Autrement, 2005)',
      type: 'auteur',
      summary: 'Références sociologiques sur l’apprentissage des codes scolaires et le poids du groupe de pairs à l’adolescence.'
    }
  },
  {
    id: 'soc-12',
    category: 'sociologie-histoire',
    subTheme: 'Marie Duru-Bellat & Christian Baudelot / Roger Establet : Genre et École',
    difficulty: 2,
    question: 'Quel est le paradoxe sociologique mis en lumière par Marie Duru-Bellat (« L’école des filles ») et Christian Baudelot & Roger Establet (« Allez les filles ! », 1992) sur la réussite scolaire et l’orientation des filles et des garçons ?',
    answer: `Les travaux de **Marie Duru-Bellat** (*L'école des filles : quelle formation pour quels rôles sociaux ?*, 1990/2004 ; *La tyrannie du genre*, 2017) et de **Christian Baudelot & Roger Establet** (*Allez les filles !*, 1992) mettent en évidence un **double paradoxe majeur** :
1. **Une meilleure réussite scolaire globale des filles** :
   - À tous les niveaux (école, DNB au collège, Baccalauréat, enseignement supérieur) et dans toutes les catégories sociales, les filles obtiennent en moyenne de meilleurs résultats scolaires, redoublent moins et décrochent moins que les garçons (qui sont surreprésentés dans les sanctions disciplinaires et le décrochage de type « inadapté » en raison d'une socialisation masculine valorisant parfois la transgression ou le défi à l'autorité : travaux de **Sylvie Ayral**, *La fabrique des garçons : sanctions et genre au collège*, 2011).
2. **Mais une orientation différenciée et une autocensure persistante des filles (« le plafond de verre scolaire »)** :
   - À résultats égaux en mathématiques et en sciences, les filles s'orientent nettement moins que les garçons vers les **filières scientifiques, numériques, industrielles et les CPGE scientifiques**, et s'orientent davantage vers les filières littéraires, tertiaires ou du soin (*care*), moins rémunératrices sur le marché du travail.
- **Rôle du CPE** : déconstruire les stéréotypes de genre dès le collège (**Parcours Avenir**, rencontres avec des femmes scientifiques/ingénieures), interroger l'**usage genré de la cour de récréation** (travaux d'**Édith Maruéjouls** : le terrain de foot central occupé à 80 % par des garçons qui relèguent les filles en périphérie) et veiller à l'équité des sanctions (Sylvie Ayral).`,
    keywords: ['Marie Duru-Bellat (L’école des filles) & Baudelot / Establet (Allez les filles !)', 'Paradoxe : Meilleure réussite scolaire des filles mais orientation stéréotypée / autocensure scientifique', 'Sylvie Ayral (La fabrique des garçons : sanctions et genre au collège, 2011)', 'Édith Maruéjouls (Occupation genrée de la cour de récréation)', 'Action du CPE sur l’orientation, l’aménagement de la cour et l’équité disciplinaire'],
    juryTip: 'Citer **Édith Maruéjouls** (sur l’aménagement égalitaire de la cour de récréation) et **Sylvie Ayral** (*La fabrique des garçons*, sur la surreprésentation des garçons dans les punitions scolaires qui deviennent parfois pour eux des "médailles de virilité") impressionne toujours très favorablement le jury CPE !',
    qcm: {
      options: [
        'Bien que les filles réussissent globalement mieux à l’école que les garçons, elles subissent encore des stéréotypes de genre conduisant à une autocensure dans les filières scientifiques/techniques (Duru-Bellat, Baudelot & Establet), tandis que la socialisation genrée pèse aussi sur l’usage de la cour (Maruéjouls) et les sanctions (Sylvie Ayral)',
        'Les statistiques du ministère montrent que les garçons ont un taux de réussite au baccalauréat supérieur de 25 points à celui des filles',
        'Il n’existe aucune différence d’orientation entre les filles et les garçons dans les spécialités scientifiques et professionnelles',
        'Édith Maruéjouls recommande de séparer la cour de récréation par un mur en béton entre les filles et les garçons'
      ],
      correctIndex: 0,
      explanation: 'Ces quatre références (Marie Duru-Bellat, Baudelot & Establet, Sylvie Ayral sur les sanctions et le genre, Édith Maruéjouls sur la géographie genrée de la cour de récréation) constituent une boîte à outils complète pour traiter l’égalité filles-garçons.'
    },
    source: {
      title: 'Marie Duru-Bellat, L’école des filles (L’Harmattan), Sylvie Ayral, La fabrique des garçons (PUF, 2011) & Travaux d’Édith Maruéjouls',
      type: 'auteur',
      summary: 'Sociologie du genre à l’École : réussite, orientation, sanctions et occupation des espaces scolaires.'
    }
  },
  {
    id: 'soc-13',
    category: 'sociologie-histoire',
    subTheme: 'Pierre Merle & Benjamin Moignard : Sanction, Humiliation scolaire et Exclusions',
    difficulty: 2,
    question: 'Que révèlent les recherches de Pierre Merle (« L’élève humilié ») et de Benjamin Moignard sur les dérives punitives et les exclusions de cours en collège ?',
    answer: `1. **Pierre Merle (*L'élève humilié : l'école, un espace de non-droit ?*, 2005)** :
   - Montre que les pratiques d'humiliation ou de rabaissement public d'un élève (ironie mordante, affichage humiliant des notes, punitions arbitraires ou disproportionnées) produisent **exactement l'inverse de l'effet éducatif recherché** : elles détruisent l'estime de soi, provoquent la révolte ou la résignation anomique (décrochage) et sapent la confiance dans la justice de l'École.
2. **Benjamin Moignard (et Rubi / Carra) sur les exclusions ponctuelles de cours et la « sous-traitance disciplinaire »** :
   - Leurs enquêtes de terrain dans les collèges montrent que **l'exclusion de cours** (qui devrait légalement rester *exceptionnelle* selon la circulaire du 27 mai 2014) devient parfois un mode de régulation routinier concentré sur une petite minorité d'élèves (souvent les mêmes garçons de milieu populaire).
   - **Risque pour le CPE** : si le CPE accepte d'être réduit au rôle de « guichetier de la punition » (logique de *sous-traitance disciplinaire* où l'enseignant délègue la gestion de l'élève difficile à la vie scolaire sans concertation), l'exclusion perd tout sens éducatif et alimente la spirale du décrochage.
   - **Réponse professionnelle du CPE** : analyser les données d'exclusions en **Conseil pédagogique**, accompagner les collègues, privilégier la médiation et la **commission éducative** pour co-construire des réponses pédagogiques et éducatives durables.`,
    keywords: ['Pierre Merle (L’élève humilié, 2005)', 'Benjamin Moignard (Sociologie des exclusions de cours et désordres scolaires)', 'Refus de la « sous-traitance disciplinaire » à la vie scolaire', 'Exclusion ponctuelle de cours = mesure exceptionnelle (Circulaire 2014)', 'Analyse partagée en Conseil pédagogique et Commission éducative'],
    qcm: {
      options: [
        'Pierre Merle montre que l’humiliation scolaire détruit l’autorité et pousse à la révolte ou au décrochage ; Benjamin Moignard alerte sur la banalisation des exclusions de cours et le risque de « sous-traitance disciplinaire » à la vie scolaire, que le CPE doit dépasser par un travail d’équipe en conseil pédagogique et en commission éducative',
        'Benjamin Moignard recommande d’exclure de cours chaque élève au moindre bavardage pour soulager les enseignants',
        'Pierre Merle démontre que l’humiliation publique devant la classe est la méthode la plus efficace pour faire progresser un élève',
        'La circulaire de 2014 oblige le CPE à punir sans jamais discuter avec l’enseignant ni écouter l’élève'
      ],
      correctIndex: 0,
      explanation: 'Mobiliser Benjamin Moignard sur la prévention de la « sous-traitance disciplinaire » entre salle de classe et vie scolaire montre au jury que tu as compris le cœur du positionnement du CPE selon la circulaire du 10 août 2015.'
    },
    source: {
      title: 'Pierre Merle, L’élève humilié (PUF, 2005) & Benjamin Moignard, L’école et la rue : fabriques de délinquance / Recherches sur les exclusions de cours',
      type: 'auteur',
      summary: 'Analyses sociologiques critiques des pratiques punitives, de l’humiliation scolaire et de la gestion des exclusions.'
    }
  },
  {
    id: 'soc-14',
    category: 'sociologie-histoire',
    subTheme: 'Histoire et sociologie spécifique du métier de CPE (Rémy, Tschirhart, Condette, Vitali)',
    difficulty: 3,
    question: 'Quels chercheurs ont spécifiquement étudié l’histoire et la sociologie professionnelle des CPE (Jean-François Condette, Annie Tschirhart, Régis Rémy, Christian Vitali, Cédric Roustand) ?',
    answer: `Pour briller dans une dissertation ou à l'oral sur l'identité professionnelle du CPE, voici les **auteurs spécialistes du métier de CPE** :
1. **Jean-François Condette & Annie Tschirhart (*Quand les « surgés » deviennent des éducateurs*, *Des surveillants généraux aux CPE : histoire d'un héritage*)** :
   - Retracent la longue généalogie historique depuis le **surveillant général de 1847** (figure du contrôle panoptique et du maintien de l'ordre) jusqu'à la mutation humaniste et éducative de **1970-1972** et **1982**, tout en montrant que le CPE contemporain doit sans cesse lutter contre le retour de l'attente purement disciplinaire (« l'ombre portée du Surgé »).
2. **Christian Vitali (*La vie scolaire*, 1997)** :
   - Définit la « vie scolaire » non pas comme un simple bureau administratif, mais comme un **système global d'éducation à la citoyenneté, à l'autonomie et au vivre-ensemble** qui traverse tout l'établissement.
3. **Régis Rémy, Pierre-Alain Filippi & Cédric Roustand (Sociologie du travail réel des CPE)** :
   - Analysent la **tension identitaire du CPE** entre le **« travail prescrit »** (piloter la politique éducative, accompagner les parcours, former à la citoyenneté selon la circulaire de 2015) et le **« travail réel »** souvent menacé par la **dispersion, l'urgence quotidienne et l'absorption par les tâches administratives/disciplinaires** si le CPE ne structure pas un véritable **projet de service de vie scolaire** et ne délègue pas clairement aux AED.`,
    keywords: ['Jean-François Condette & Annie Tschirhart (Histoire : du Surgé de 1847 au CPE)', 'Christian Vitali (La vie scolaire comme espace citoyen global)', 'Régis Rémy & Cédric Roustand (Sociologie du travail réel vs travail prescrit du CPE)', 'Résister à la tyrannie de l’urgence et à « l’ombre du Surgé »', 'Structurer un projet de service vie scolaire'],
    juryTip: 'Citer **Annie Tschirhart** ou **Jean-François Condette** sur « l’héritage du surveillant général » et **Régis Rémy** sur la tension entre « travail prescrit » (circulaire de 2015) et « travail réel » (gestion de l’urgence quotidienne) démontre une culture professionnelle de très haut niveau spécifique au concours CPE.',
    qcm: {
      options: [
        'Annie Tschirhart et Jean-François Condette analysent la mutation historique du Surveillant général (1847) au CPE (1970-2015) ; Christian Vitali et Régis Rémy étudient la vie scolaire et la tension entre le travail éducatif prescrit et le risque d’absorption par l’urgence disciplinaire quotidienne',
        'Aucun historien ni sociologue n’a jamais écrit d’ouvrage sur le métier de CPE en France',
        'Annie Tschirhart démontre que les missions du CPE en 2015 sont strictement identiques à celles du surveillant général de 1847',
        'Christian Vitali définit la vie scolaire uniquement comme un service de comptabilité financière'
      ],
      correctIndex: 0,
      explanation: 'Ces références historiographiques et sociologiques propres au corps des CPE permettent d’analyser avec recul les tensions du métier (ne pas se laisser enfermer dans l’urgence ou le rôle de "pompier disciplinaire" mais piloter son activité).'
    },
    source: {
      title: 'Annie Tschirhart, Des surveillants généraux aux CPE (CRDP), Jean-François Condette, Les personnels d’éducation & Christian Vitali, La vie scolaire (Hachette)',
      type: 'auteur',
      summary: 'Travaux historiques et sociologiques consacrés spécifiquement à l’identité et aux pratiques professionnelles des CPE.'
    }
  },
  {
    id: 'soc-15',
    category: 'sociologie-histoire',
    subTheme: 'Psychologie de l’adolescence et développement moral (Erikson, Piaget, Kohlberg, Rogers)',
    difficulty: 2,
    question: 'Quels repères de psychologie du développement et du jugement moral (Jean Piaget, Lawrence Kohlberg, Erik Erikson, Carl Rogers) éclairent l’accompagnement des adolescents par le CPE ?',
    answer: `1. **Le développement du jugement moral chez l'enfant et l'adolescent (Jean Piaget & Lawrence Kohlberg)** :
   - **Jean Piaget** (*Le jugement moral chez l'enfant*, 1932) montre le passage d'une **morale hétéronome** (obéir à la règle par crainte de la punition de l'adulte) à une **morale autonome** (respecter la règle parce qu'on l'a comprise, discutée et co-construite entre pairs dans un rapport de coopération et de réciprocité).
   - **Lawrence Kohlberg** distingue **3 niveaux de développement moral** :
     a) *Niveau pré-conventionnel* (agir pour éviter la punition ou par intérêt égoïste immédiat).
     b) *Niveau conventionnel* (agir pour être approuvé par son groupe et respecter l'ordre social/légal).
     c) *Niveau post-conventionnel / autonome* (agir selon des principes éthiques universels de justice, de dignité et de droits humains).
2. **La construction identitaire à l'adolescence (Erik Erikson)** :
   - L'adolescence est une période de **remaniement identitaire** (quête d'autonomie, besoin de reconnaissance par les pairs, test des limites du cadre adulte qui doit rester **solide, contenant et bienveillant** : comme le dit le psychanalyste **Donald Winnicott**, *« s'opposer à un cadre qui tient bon permet à l'adolescent de se structurer »*).
3. **L'écoute active (Carl Rogers)** :
   - Posture d'**empathie**, de **congruence** (authenticité) et de **considération positive inconditionnelle** lors des entretiens individuels menés par le CPE.`,
    keywords: ['Jean Piaget (Passage de l’hétéronomie à l’autonomie morale)', 'Lawrence Kohlberg (Stades pré-conventionnel, conventionnel, post-conventionnel)', 'Erik Erikson & Donald Winnicott (Construction identitaire adolescente et cadre contenant)', 'Carl Rogers (Écoute active : empathie, congruence, considération positive)', 'Faire comprendre le sens de la règle plutôt que la seule crainte de la punition'],
    qcm: {
      options: [
        'Piaget et Kohlberg montrent comment l’élève passe d’une obéissance par peur de la punition (hétéronomie / stade pré-conventionnel) à une morale autonome fondée sur la compréhension du sens de la règle et la coopération ; Winnicott et Erikson éclairent le besoin d’un cadre adulte contenant face à la quête identitaire adolescente, et Rogers fonde l’écoute active en entretien',
        'Pour Jean Piaget, un adolescent de 15 ans est incapable de comprendre le sens d’une règle et ne réagit qu’à la peur de la retenue',
        'Donald Winnicott conseille aux adultes de supprimer toute règle et toute limite face aux adolescents pour éviter les conflits',
        'L’écoute active de Carl Rogers consiste à couper la parole à l’élève pour lui faire la morale pendant 30 minutes'
      ],
      correctIndex: 0,
      explanation: 'Tout le travail éducatif du CPE (en entretien individuel, en commission éducative, au CVC/CVL) vise précisément à accompagner l’élève du stade pré-conventionnel (peur de la punition) vers l’autonomie morale et citoyenne (Piaget / Kohlberg).'
    },
    source: {
      title: 'Jean Piaget, Le jugement moral chez l’enfant (1932), Lawrence Kohlberg, Donald Winnicott & Carl Rogers',
      type: 'auteur',
      summary: 'Fondements psychologiques du développement moral, de la crise adolescente et de l’entretien d’aide.'
    }
  },
  {
    id: 'soc-16',
    category: 'sociologie-histoire',
    subTheme: 'Méthodologie des épreuves du Concours CPE (Admissibilité & Admission)',
    difficulty: 1,
    question: 'Quels sont les attendus méthodologiques clés du jury aux épreuves écrites (dissertation & étude de dossier) et orales (entretien sur dossier & mise en situation professionnelle) du concours de CPE ?',
    answer: `Pour réussir les épreuves d'**admissibilité (écrits)** et d'**admission (oraux)** du concours de CPE, les rapports de jury insistent sur **5 réflexes professionnels constants** :
1. **Ne jamais agir en « cow-boy solitaire »** :
   - Toute réponse du CPE s'inscrit **sous l'autorité du chef d'établissement** et dans un **collectif pluriprofessionnel** (équipe de direction, professeurs principaux, enseignants, professeur-documentaliste, PsyEN, infirmier(ère), AS, AED, AESH) ainsi qu'en **coéducation avec les familles**.
2. **Articuler systématiquement le Temps Court (Urgence / Sécurité / Protection) et le Temps Moyen et Long (Éducatif / Prévention / Projet)** :
   - Face à toute situation : **1) Urgence/Court terme** (mettre en sécurité, protéger la victime, recueillir les faits, informer le chef d'établissement, alerter les secours/familles) -> **2) Moyen terme** (entretiens individuels contradictoires ou éducatifs, commission éducative / GPDS / équipe pHARe, sanction éducative ou mesure de responsabilisation) -> **3) Long terme** (actions collectives de prévention en **CESCE**, implication des élèves via le **CVC/CVL**, évaluation dans le volet éducatif du projet d'établissement).
3. **Appuyer chaque proposition sur le cadre réglementaire et institutionnel précis** :
   - Citer la **circulaire du 10 août 2015** (3 domaines), le **référentiel du 1er juillet 2013** (14 compétences communes + 8 spécifiques CPE), le **Code de l'éducation** et les **4 parcours éducatifs**.
4. **Adopter une posture d'« autorité bienveillante et exigeante »** :
   - Refuser aussi bien le laxisme que l'autoritarisme répressif : viser toujours **l'émancipation, la responsabilisation et la réussite de TOUS les élèves** (postulat d'éducabilité).`,
    keywords: ['Travail en équipe pluriprofessionnelle sous l’autorité du chef d’établissement', 'Méthode en 3 temps : Court terme (Sécuriser/Analyser) -> Moyen terme (Accompagner/Réguler) -> Long terme (Prévenir en CESCE/CVC-CVL)', 'Mobilisation systématique de la circulaire du 10 août 2015 et du référentiel de 2013', 'Coéducation avec les familles et implication des élèves', 'Posture d’autorité bienveillante, juste et exigeante'],
    juryTip: 'Pour toute question de mise en situation à l’oral ou d’étude de dossier à l’écrit, structure toujours ton plan d’action en 3 temps : 1) Réponse immédiate (sécurisation, recueil des faits, liaison direction/équipe) ; 2) Traitement et accompagnement individuel à moyen terme (entretien CPE, coéducation famille, GPDS/pHARe/commission éducative/sanction éducative) ; 3) Prévention collective durable à long terme (CESCE, CVC/CVL, EMC, formation des AED, évaluation).',
    qcm: {
      options: [
        'Agir toujours en équipe pluriprofessionnelle sous l’autorité du chef d’établissement, structurer sa réponse en 3 temps (1. Urgence/Sécurisation et diagnostic / 2. Accompagnement individuel et coéducation à moyen terme / 3. Prévention collective durable via le CESCE et le CVC/CVL), et adosser ses choix aux textes officiels (2013, 2015) et à la recherche',
        'Montrer au jury que le CPE règle tous les problèmes tout seul dans son bureau sans jamais déranger le chef d’établissement ni les enseignants',
        'Proposer une exclusion définitive par le conseil de discipline dès la première minute pour chaque situation présentée par le jury',
        'Réciter uniquement des théories sociologiques abstraites sans jamais proposer d’action concrète pour les élèves'
      ],
      correctIndex: 0,
      explanation: 'Cette grille méthodologique en 3 temps (Court terme : protéger et diagnostiquer / Moyen terme : accompagner, réguler avec la famille et l’équipe / Long terme : prévenir collectivement en instances CESCE et CVC/CVL) est la clé de voûte attendue par les rapports de jury du concours national de CPE.'
    },
    source: {
      title: 'Rapports des jurys du concours national de recrutement des CPE (Ministère de l’Éducation nationale - Devenir enseignant)',
      type: 'institutionnel',
      summary: 'Synthèse méthodologique officielle des attendus du jury pour les écrits d’admissibilité et les oraux d’admission.',
      url: 'https://www.devenirenseignant.gouv.fr/les-epreuves-du-concours-externe-de-recrutement-de-conseillers-principaux-d-education-cpe-1046'
    }
  }
];
