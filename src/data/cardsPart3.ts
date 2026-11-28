import { StudyCard } from '../types';

export const CARDS_PART_3: StudyCard[] = [
  // ===========================================================================
  // PILIER 5 : ÉCOLE INCLUSIVE & BESOINS ÉDUCATIFS PARTICULIERS (12 cartes)
  // ===========================================================================
  {
    id: 'incl-01',
    category: 'ecole-inclusive',
    subTheme: 'Loi du 11 février 2005 et Loi du 8 juillet 2013',
    difficulty: 1,
    question: 'Quels sont les apports fondamentaux de la loi du 11 février 2005 et de la loi du 8 juillet 2013 concernant la scolarisation des élèves en situation de handicap (passage de l’intégration à l’inclusion) ?',
    answer: `1. **La loi n° 2005-102 du 11 février 2005** (*pour l'égalité des droits et des chances, la participation et la citoyenneté des personnes handicapées* - Art. L112-1 du Code de l'éducation) :
   - Donne pour la première fois une **définition légale du handicap** (altération substantielle, durable ou définitive d'une ou plusieurs fonctions physiques, sensorielles, mentales, cognitives ou psychiques...).
   - Pose le **droit pour tout enfant ou adolescent en situation de handicap d'être inscrit dans l'établissement scolaire ordinaire le plus proche de son domicile**, qui constitue son **établissement de référence**.
   - Crée la **MDPH** (Maison Départementale des Personnes Handicapées), la **CDAPH** (qui prend les décisions d'orientation et d'attribution d'aide humaine/matérielle), le **PPS** (Projet Personnalisé de Scolarisation) et l'**enseignant référent (ERSEH)**.
2. **La loi du 8 juillet 2013 (Refondation de l'École - Art. L111-1)** :
   - Inscrit pour la première fois le terme d'**« inclusion scolaire »** dans le Code de l'éducation : *« Le service public de l'éducation reconnaît que tous les enfants partagent la capacité d'apprendre et de progresser. Il veille à l'**inclusion scolaire de tous les enfants, sans aucune distinction**. »*
   - **Différence Intégration vs Inclusion** : dans l'*intégration*, c'était à l'élève de s'adapter à la norme de l'école ordinaire ; dans l'*inclusion*, c'est **l'École qui adapte son environnement, son organisation et sa pédagogie** à la diversité des besoins de chaque élève.`,
    keywords: ['Loi du 11 février 2005 (Art. L112-1)', 'Établissement de référence', 'MDPH, CDAPH et PPS', 'Loi du 8 juillet 2013 (Inclusion scolaire - Art. L111-1)', 'Passage de l’intégration à l’inclusion'],
    juryTip: 'Expliquer clairement la différence conceptuelle entre intégration (l’élève doit s’adapter au système) et inclusion (le système scolaire s’adapte aux besoins de chaque élève pour lever les obstacles à l’accessibilité) fait toujours mouche auprès du jury.',
    qcm: {
      options: [
        'La loi du 11 février 2005 garantit le droit à l’inscription dans l’établissement ordinaire de référence, crée la MDPH et le PPS ; la loi du 8 juillet 2013 consacre le principe d’inclusion scolaire (c’est à l’École de s’adapter à l’élève)',
        'La loi de 2005 interdit aux élèves handicapés d’être scolarisés dans les collèges et lycées publics ordinaires',
        'L’inclusion signifie que l’élève à besoins particuliers doit se débrouiller sans aucun aménagement pour prouver qu’il est comme les autres',
        'C’est le CPE qui décide seul de la reconnaissance officielle du handicap d’un élève à la place de la MDPH'
      ],
      correctIndex: 0,
      explanation: 'Les lois de 2005 (Art. L112-1) et de 2013 (Art. L111-1) consacrent le paradigme inclusif : tout élève a sa place de droit à l’école ordinaire, qui doit rendre accessibles ses locaux, ses temps de vie scolaire et ses apprentissages.'
    },
    source: {
      title: 'Loi n° 2005-102 du 11 février 2005 & Loi n° 2013-595 du 8 juillet 2013 (Articles L111-1 et L112-1 du Code de l’éducation)',
      type: 'loi',
      summary: 'Textes législatifs fondateurs du droit à la scolarisation et de l’École inclusive en France.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000809647'
    }
  },
  {
    id: 'incl-02',
    category: 'ecole-inclusive',
    subTheme: 'Les 4 grands plans d’accompagnement : PPS, PAP, PAI, PPRE',
    difficulty: 1,
    question: 'Comment distinguer sans jamais les confondre les 4 dispositifs d’accompagnement d’un élève à besoins éducatifs particuliers : PPS, PAP, PAI et PPRE ?',
    answer: `Ce tableau comparatif est **incontournable** au concours CPE :
1. **PPS (Projet Personnalisé de Scolarisation - Loi de 2005)** :
   - **Pour qui ?** Élève en **situation de handicap reconnue par la MDPH**.
   - **Qui décide / pilote ?** Saisine par la famille -> élaboré par l'équipe pluridisciplinaire de la **MDPH** et validé par la **CDAPH**. Suivi en établissement par l'**ESS** (Équipe de Suivi de la Scolarisation) animée par l'**Enseignant Référent (ERSEH)**. Peut attribuer un **AESH**, du matériel pédagogique adapté ou une orientation **ULIS**.
2. **PAP (Plan d'Accompagnement Personnalisé - Loi de 2013, Circulaire de janvier 2015)** :
   - **Pour qui ?** Élève présentant des difficultés scolaires durables ayant pour origine un ou plusieurs **troubles des apprentissages** (*troubles « dys »* : dyslexie, dyspraxie, dyscalculie, TDA/H...) sans reconnaissance de handicap MDPH.
   - **Qui décide ?** Sur constat du médecin de l'Éducation nationale (après avis médical) et accord de la famille (pas de dossier MDPH, pas d'AESH, mais aménagements pédagogiques et aux examens).
3. **PAI (Projet d'Accueil Individualisé - Circulaire du 10 février 2021)** :
   - **Pour qui ?** Élève atteint de **pathologie chronique**, d'allergie, d'intolérance alimentaire, d'asthme, de diabète... (sans impact direct sur la capacité cognitive d'apprentissage).
   - **Qui décide ?** À la demande de la famille/élève majeur, établi par le chef d'établissement avec le **médecin scolaire / infirmier(ère)** à partir de l'ordonnance du médecin traitant/spécialiste (protocole d'urgence, traitement, régime à la cantine).
4. **PPRE (Programme Personnalisé de Réussite Éducative - Loi Fillon de 2005)** :
   - **Pour qui ?** Élève rencontrant des **difficultés scolaires ponctuelles ou un risque de non-maîtrise du socle commun** (ou élèves allophones EANA, élèves à haut potentiel EHP).
   - **Qui décide ?** L'équipe pédagogique de l'établissement et le chef d'établissement en dialogue avec la famille (contrat pédagogique court et révisable en interne, sans avis médical ni MDPH).`,
    keywords: ['PPS (Handicap / MDPH / CDAPH / ESS / AESH)', 'PAP (Troubles des apprentissages « Dys » / Médecin EN)', 'PAI (Maladie chronique, allergie, protocole de soins)', 'PPRE (Difficultés scolaires dans la maîtrise du socle commun)', 'Besoins Éducatifs Particuliers (BEP)'],
    juryTip: 'Retiens la clé de tri instantanée : Handicap reconnu MDPH (et besoin d’AESH/ULIS) = PPS | Troubles « Dys » / TDAH sans MDPH = PAP | Maladie chronique / Allergie / Protocole médical = PAI | Difficulté purement pédagogique sur le socle commun = PPRE.',
    qcm: {
      options: [
        'PPS = Handicap reconnu par la MDPH/CDAPH (avec ESS et possible AESH/ULIS) ; PAP = Troubles durables des apprentissages (« Dys ») sur avis du médecin EN ; PAI = Pathologie chronique ou allergie (protocole de soins/urgence) ; PPRE = Difficultés pédagogiques dans l’acquisition du socle commun',
        'PAP = Handicap moteur lourd nécessitant la MDPH ; PPS = Allergie aux arachides à la cantine ; PAI = Remédiation en mathématiques',
        'Le PPRE nécessite une décision de la MDPH et l’attribution obligatoire d’un AESH à temps plein',
        'Le PAI est réservé aux élèves exclus définitivement par le conseil de discipline'
      ],
      correctIndex: 0,
      explanation: 'La maîtrise exacte de la distinction entre PPS (MDPH/Handicap), PAP (Troubles des apprentissages/Médecin EN), PAI (Pathologie chronique/Infirmerie) et PPRE (Difficultés scolaires/Équipe pédagogique) est l’un des attendus les plus fréquents des jurys de CPE.'
    },
    source: {
      title: 'Code de l’éducation (Art. L112-2 PPS, Art. D311-12 PPRE, Art. D311-13 PAP) & Circulaire du 10 février 2021 (PAI)',
      type: 'code',
      summary: 'Synthèse réglementaire des 4 plans d’accompagnement de l’École inclusive.'
    }
  },
  {
    id: 'incl-03',
    category: 'ecole-inclusive',
    subTheme: 'L’ESS (Équipe de Suivi de la Scolarisation) et le GEVA-Sco',
    difficulty: 2,
    question: 'Qu’est-ce que l’ESS (Équipe de Suivi de la Scolarisation), qui la réunit, qu’est-ce que le GEVA-Sco et quel est le rôle du CPE lors d’une ESS ?',
    answer: `1. **L'ESS (Équipe de Suivi de la Scolarisation - Art. L112-2-1 du Code de l'éducation)** :
   - Réunie et animée au moins **une fois par an** par l'**Enseignant Référent pour la Scolarisation des Élèves Handicapés (ERSEH)**, elle comprend obligatoirement les **parents de l'élève** (et l'élève), les enseignants (professeur principal, coordonnateur ULIS), l'**AESH**, le **CPE**, le PsyEN, les personnels médico-sociaux et les professionnels de soins (SESSAD, orthophoniste...).
   - Sa mission est d'assurer le suivi de la mise en œuvre du **PPS** et de proposer à la MDPH les ajustements nécessaires.
2. **Le GEVA-Sco** (*Guide d'Évaluation des besoins de compensation en matière de Scolarisation*) :
   - C'est le document national officiel rempli lors de l'ESS (première demande ou réexamen) et transmis à la MDPH pour évaluer l'autonomie et les besoins de l'élève dans le cadre scolaire.
3. **L'apport spécifique du CPE en ESS** :
   - Le CPE renseigne les rubriques essentielles liées à la **vie quotidienne et sociale dans l'établissement** : autonomie dans les déplacements et aux intercours, prise des repas à la demi-pension, socialisation avec les pairs en récréation, gestion des émotions hors classe, assiduité, ponctualité et articulation avec l'équipe d'AED et l'AESH.`,
    keywords: ['ESS (Équipe de Suivi de la Scolarisation)', 'Enseignant Référent (ERSEH)', 'GEVA-Sco', 'Suivi et réévaluation du PPS', 'Regard du CPE sur l’autonomie et la socialisation hors classe'],
    qcm: {
      options: [
        'Réunie au moins une fois par an par l’Enseignant Référent (ERSEH) avec la famille et l’équipe éducative, l’ESS évalue la mise en œuvre du PPS via le GEVA-Sco ; le CPE y apporte son expertise sur la socialisation, l’autonomie hors classe, la demi-pension et l’assiduité',
        'L’ESS est présidée par le CPE qui a le pouvoir d’attribuer directement une allocation financière AEEH aux parents',
        'Les parents d’élèves n’ont pas le droit d’assister à l’ESS',
        'Le GEVA-Sco est un bulletin disciplinaire destiné au procureur de la République'
      ],
      correctIndex: 0,
      explanation: 'L’ESS (Art. L112-2-1) est animée par l’enseignant référent de scolarisation (ERSEH) avec la famille. La présence ou la contribution du CPE est précieuse pour renseigner le GEVA-Sco sur tous les temps de vie scolaire (demi-pension, récréation, relations aux pairs, autonomie).'
    },
    source: {
      title: 'Code de l’éducation - Article L112-2-1 & Arrêté du 6 février 2015 relatif au GEVA-Sco',
      type: 'code',
      summary: 'Définit les missions de l’Équipe de Suivi de la Scolarisation et l’outil national GEVA-Sco.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006524388'
    }
  },
  {
    id: 'incl-04',
    category: 'ecole-inclusive',
    subTheme: 'Les AESH, les PIAL et les PAS',
    difficulty: 2,
    question: 'Quelles sont les missions des AESH (Accompagnants des Élèves en Situation de Handicap), comment s’organisent-ils (PIAL / PAS) et quelle est leur relation avec le CPE ?',
    answer: `1. **Missions des AESH (Circulaire n° 2017-084 du 3 mai 2017)** :
   - Accompagner l'élève (aide humaine **individuelle** ou **mutualisée** notifiée par la CDAPH) dans **trois domaines** :
     a) Les actes de la **vie quotidienne** (déplacements, installation matérielle, repas à la cantine, hygiène).
     b) L'accès aux **activités d'apprentissage** (reformulation des consignes, prise de notes, manipulation sous la responsabilité pédagogique de l'enseignant).
     c) Les activités de la **vie sociale et relationnelle** (intégration dans le groupe de pairs en récréation, sorties scolaires, clubs).
   - **Objectif final** : développer l'**autonomie** de l'élève (et non faire à sa place ni l'isoler de ses camarades).
2. **Organisation en PIAL (Pôles Inclusifs d'Accompagnement Localisés - Circulaire de juin 2019) et évolution vers les PAS (Pôles d'Appui à la Scolarité - 2024-2026)** :
   - Mutualisation et coordination souple des moyens d'accompagnement humain et pédagogique à l'échelle d'un établissement ou d'un réseau d'écoles/collège/lycée.
   - Depuis la loi du 27 mai 2024, l'État prend également en charge la rémunération des AESH sur le temps de la **pause méridienne**.
3. **Lien avec le CPE** : Le CPE (souvent associé à la coordination du PIAL/PAS en EPLE) facilite l'accueil et l'intégration des AESH dans la communauté éducative, organise la continuité de l'accompagnement sur les temps hors classe (intercours, demi-pension, études) en complémentarité avec les AED.`,
    keywords: ['AESH (Aide individuelle ou mutualisée)', 'Circulaire du 3 mai 2017 (Vie quotidienne, Apprentissages, Vie sociale)', 'Développement de l’autonomie', 'PIAL et PAS (Pôles d’Appui à la Scolarité)', 'Continuité sur la pause méridienne (Loi du 27 mai 2024)'],
    qcm: {
      options: [
        'Les AESH accompagnent les élèves (sur notification CDAPH, au sein des PIAL/PAS) dans les actes de la vie quotidienne, les apprentissages et la vie sociale pour favoriser leur autonomie ; le CPE veille à leur intégration et à la continuité sur les temps hors classe',
        'Les AESH font partie de l’équipe des AED chargés de surveiller seuls la cour de récréation et de faire l’appel en permanence',
        'Les AESH ont pour mission de remplacer les professeurs absents pour corriger les devoirs de toute la classe',
        'Les AESH ne peuvent jamais accompagner un élève à la demi-pension ou en récréation'
      ],
      correctIndex: 0,
      explanation: 'Attention à ne jamais confondre AED et AESH ! Un AESH ne peut pas être affecté à des tâches générales de surveillance de vie scolaire (cour, portail) à la place d’un AED : sa mission est dédiée à l’accompagnement des élèves en situation de handicap.'
    },
    source: {
      title: 'Circulaire n° 2017-084 du 3 mai 2017 (Missions des AESH), Circulaire n° 2019-088 du 5 juin 2019 (PIAL) & Loi du 27 mai 2024',
      type: 'circulaire',
      summary: 'Cadre de référence des missions des AESH et de l’organisation de l’accompagnement humain en EPLE.',
      url: 'https://www.education.gouv.fr/bo/17/Hebdo18/MENE1712614C.htm'
    }
  },
  {
    id: 'incl-05',
    category: 'ecole-inclusive',
    subTheme: 'Dispositif ULIS vs Section SEGPA',
    difficulty: 2,
    question: 'Quelle est la différence fondamentale entre un dispositif ULIS et une section SEGPA au collège (ou ULIS en lycée) ?',
    answer: `Il ne faut jamais confondre **ULIS** (qui relève du **handicap / MDPH**) et **SEGPA** (qui relève de la **grande difficulté scolaire / CDOEA**) :
1. **L'ULIS (Unité Localisée pour l'Inclusion Scolaire - Circulaire n° 2015-129 du 21 août 2015)** :
   - **Attention au vocabulaire : une ULIS n'est PAS une « classe » fermée, c'est un DISPOSITIF ouvert** au service de la scolarisation d'élèves en situation de **handicap** (orientés sur notification de la **CDAPH / MDPH** dans le cadre d'un **PPS**).
   - Chaque élève du dispositif ULIS est **inscrit dans une classe ordinaire de référence** correspondant à son âge : il alterne des temps d'inclusion dans sa classe de référence et des temps de regroupement pédagogique adapté avec le **coordonnateur ULIS** (enseignant spécialisé CAPPEI).
2. **La SEGPA (Section d'Enseignement Général et Professionnel Adapté - Circulaire n° 2015-176 du 28 octobre 2015)** :
   - Accueille des collégiens (de la 6e à la 3e) présentant des **difficultés scolaires graves et persistantes** auxquelles n'ont pas pu remédier les actions de prévention, d'aide et de soutien.
   - L'orientation en SEGPA (pré-orientation en 6e, orientation en fin de 6e avec accord de la famille) relève de la **CDOEA** (Commission Départementale d'Orientation vers les Enseignements Adaptés du second degré, sous l'autorité du DASEN) et **non** de la MDPH (même si certains élèves de SEGPA peuvent par ailleurs avoir un PPS).
   - Elle vise l'acquisition du socle commun, prépare au CFG/DNB Pro et intègre la découverte de champs professionnels en atelier dès la 4e/3e.`,
    keywords: ['ULIS = Dispositif (et non classe) pour élèves en situation de handicap (CDAPH/MDPH)', 'Circulaire du 21 août 2015 (ULIS)', 'Inscription dans une classe ordinaire de référence', 'SEGPA = Difficultés scolaires graves et durables (CDOEA / DASEN)', 'Circulaire du 28 octobre 2015 (SEGPA)'],
    juryTip: 'Ne dis jamais « la classe ULIS » devant un jury ! Dis toujours « le dispositif ULIS » : depuis la circulaire du 21 août 2015, chaque élève bénéficiant du dispositif ULIS est avant tout un élève inscrit dans sa classe ordinaire de référence.',
    qcm: {
      options: [
        'L’ULIS est un dispositif ouvert (sur notification MDPH/CDAPH pour handicap) dont chaque élève est inscrit dans une classe ordinaire de référence ; la SEGPA accueille (sur avis de la CDOEA/DASEN) des collégiens présentant des difficultés scolaires graves et persistantes',
        'La SEGPA est réservée aux élèves handicapés moteurs orientés par la MDPH, tandis que l’ULIS est une classe de retenue disciplinaire',
        'Les élèves du dispositif ULIS n’ont jamais le droit d’aller dans une classe ordinaire ni de participer au CVC',
        'C’est le CPE qui décide seul d’inscrire un élève en SEGPA ou en ULIS'
      ],
      correctIndex: 0,
      explanation: 'Les deux circulaires de 2015 (21 août 2015 pour l’ULIS, 28 octobre 2015 pour la SEGPA) insistent sur l’inclusion pleine et entière de ces élèves dans la vie du collège (projets communs, demi-pension, CVC, FSE, UNSS), à laquelle le CPE doit particulièrement veiller pour éviter toute stigmatisation.'
    },
    source: {
      title: 'Circulaire n° 2015-129 du 21 août 2015 (Dispositifs ULIS) & Circulaire n° 2015-176 du 28 octobre 2015 (SEGPA)',
      type: 'circulaire',
      summary: 'Textes de référence définissant le fonctionnement inclusif des dispositifs ULIS et des sections SEGPA.',
      url: 'https://www.education.gouv.fr/bo/15/Hebdo31/MENE1517517C.htm'
    }
  },
  {
    id: 'incl-06',
    category: 'ecole-inclusive',
    subTheme: 'Élèves Allophones Nouvellement Arrivés (EANA) et UPE2A',
    difficulty: 2,
    question: 'Comment est organisée la scolarisation des Élèves Allophones Nouvellement Arrivés (EANA - Circulaire du 2 octobre 2012) et quel est le rôle du CPE ?',
    answer: `1. **Principe de droit commun (Circulaire n° 2012-141 du 2 octobre 2012)** :
   - L'obligation d'instruction s'applique à **tous les enfants résidant sur le territoire français**, quelle que soit leur nationalité ou la situation administrative de leurs parents (Convention Internationale des Droits de l'Enfant - CIDE).
2. **Parcours d'accueil et UPE2A** (*Unité Pédagogique pour Élèves Allophones Arrivants*) :
   - **Évaluation initiale** des acquis scolaires (en langue d'origine et en français) par le **CASNAV** (Centre Académique pour la Scolarisation des enfants allophones Nouvellement Arrivés et des enfants issus de familles itinérantes et de voyageurs).
   - **Double inscription obligatoire** : tout élève allophone est **inscrit dans une classe ordinaire correspondant à son âge** (pas plus de 2 ans d'écart) et bénéficie en parallèle d'un enseignement intensif du **FLS (Français Langue Seconde)** au sein du dispositif ouvert **UPE2A** (au moins 9h en collège / 12h possibles).
3. **Rôle du CPE** :
   - Soigner l'**accueil de l'élève et de sa famille** (mobilisation d'outils de traduction, livret d'accueil multilingue produit par Eduscol, dispositif *Ouvrir l'École aux Parents pour la Réussite des Enfants - OEPRE*).
   - Favoriser l'**inclusion sociale et citoyenne** hors classe (binôme/tutorat avec un élève ambassadeur, participation à l'UNSS, aux clubs, au FSE/MDL) pour éviter l'entre-soi et accélérer la maîtrise de la langue par les interactions entre pairs.`,
    keywords: ['Circulaire n° 2012-141 du 2 octobre 2012', 'EANA et dispositif UPE2A', 'CASNAV (Évaluation initiale)', 'Inscription dans une classe ordinaire de référence', 'Dispositif OEPRE et inclusion sociale par les pairs'],
    qcm: {
      options: [
        'Après évaluation par le CASNAV, l’élève allophone (EANA) est inscrit dans une classe ordinaire de sa classe d’âge tout en suivant un enseignement intensif de Français Langue Seconde en dispositif UPE2A ; le CPE veille à l’accueil de la famille et à son inclusion sociale hors classe',
        'Les élèves allophones restent enfermés toute l’année dans une salle UPE2A séparée sans jamais suivre aucun cours avec les classes ordinaires',
        'Un collège public peut refuser d’inscrire un enfant étranger si ses parents ne parlent pas couramment français',
        'Le dispositif UPE2A relève d’une décision médicale de la MDPH'
      ],
      correctIndex: 0,
      explanation: 'Comme pour l’ULIS, l’UPE2A n’est pas une classe fermée mais un dispositif pédagogique ouvert : l’élève est inscrit dans une classe ordinaire (où il suit immédiatement les cours où la barrière de la langue est moindre : EPS, arts, mathématiques, langues vivantes) et son inclusion dans la vie scolaire est essentielle.'
    },
    source: {
      title: 'Circulaire n° 2012-141 du 2 octobre 2012 relative à l’organisation de la scolarité des élèves allophones nouvellement arrivés',
      type: 'circulaire',
      summary: 'Organise l’accueil, l’évaluation par le CASNAV et l’inclusion des EANA via les UPE2A.',
      url: 'https://www.education.gouv.fr/bo/12/Hebdo37/MENE1234231C.htm'
    }
  },
  {
    id: 'incl-07',
    category: 'ecole-inclusive',
    subTheme: 'Rôle spécifique du CPE dans l’École inclusive',
    difficulty: 2,
    question: 'Quels sont les leviers concrets d’action du CPE au quotidien pour faire vivre l’École inclusive au sein de l’EPLE ?',
    answer: `Le CPE est un **acteur pivot de l'inclusion scolaire** (Compétences communes C4 « Prendre en compte la diversité des élèves » et C5, Circulaire du 10 août 2015) sur **4 plans** :
1. **L'accessibilité et l'adaptation des temps et espaces hors classe** :
   - Sécuriser et adapter les flux d'intercours, le passage prioritaire ou apaisé à la demi-pension, la mise à disposition d'un espace calme de décompression (pour élèves avec TSA - Troubles du Spectre de l'Autisme - ou grande fatigabilité).
2. **La coordination et la formation des acteurs de vie scolaire** :
   - Sensibiliser les **AED** aux besoins éducatifs particuliers (éviter les malentendus comportementaux face à un élève TDA/H ou TSA) et articuler leur action avec les **AESH** et le coordonnateur **ULIS / SEGPA / UPE2A**.
3. **L'équité dans l'application du règlement intérieur et de la sanction** :
   - Appliquer le principe d'**individualisation** en tenant compte du handicap ou du trouble de l'élève en lien avec l'équipe médico-sociale et l'ESS.
4. **La lutte contre les préjugés et la participation citoyenne** :
   - Sensibiliser tous les élèves au respect des différences (prévention du harcèlement envers les élèves à BEP, qui sont statistiquement plus exposés) et encourager l'élection d'élèves d'ULIS/SEGPA/UPE2A comme délégués ou membres du CVC/CVL.`,
    keywords: ['Compétence C4 (Diversité des élèves)', 'Accessibilité des temps hors classe et espaces calmes', 'Sensibilisation des AED et coordination avec les AESH', 'Individualisation de la règle et prévention du harcèlement', 'Participation citoyenne au CVC/CVL'],
    qcm: {
      options: [
        'Adapter les temps et espaces hors classe (demi-pension, espace calme), former les AED aux BEP, coordonner avec les AESH/ULIS/infirmerie, prévenir le harcèlement discriminatoire et favoriser l’engagement citoyen de tous les élèves au CVC/CVL',
        'Dispenser systématiquement tous les élèves à besoins éducatifs particuliers de respecter le règlement intérieur',
        'Laisser la question de l’inclusion au seul coordonnateur ULIS car elle ne concerne que la salle de classe',
        'Regrouper tous les élèves handicapés dans une cour de récréation séparée du reste des élèves'
      ],
      correctIndex: 0,
      explanation: 'L’inclusion ne s’arrête pas à la porte de la salle de classe : la récréation, la demi-pension, les études, l’internat et les instances citoyennes (CVC/CVL) sont souvent les lieux où se joue réellement le sentiment d’appartenance de l’élève à besoins particuliers.'
    },
    source: {
      title: 'Circulaire n° 2015-139 du 10 août 2015 & Circulaire de rentrée « Pour une École inclusive » (n° 2019-088 du 5 juin 2019)',
      type: 'circulaire',
      summary: 'Place le CPE au cœur de l’accueil, du suivi et de l’inclusion sociale des élèves à besoins éducatifs particuliers.'
    }
  },
  {
    id: 'incl-08',
    category: 'ecole-inclusive',
    subTheme: 'Aménagements aux examens et continuité pédagogique (SAPAD / CNED)',
    difficulty: 2,
    question: 'Quels dispositifs permettent de garantir la continuité pédagogique d’un élève empêché pour raison de santé (SAPAD / APADHE) et l’équité lors des examens (DNB, Bac) ?',
    answer: `1. **La continuité pédagogique pour les élèves malades ou accidentés (SAPAD / APADHE - Circulaire du 3 août 2020)** :
   - Lorsqu'un élève ne peut pas fréquenter l'établissement pendant une durée supérieure à **2 ou 3 semaines** (hospitalisation, convalescence à domicile, phobie scolaire sévère médicalement attestée), le chef d'établissement et le CPE mobilisent le **SAPAD** (*Service d'Assistance Pédagogique À Domicile*, devenu **APADHE** - *Accompagnement Pédagogique À Domicile, à l'Hôpital ou à l'École*).
   - Ce service départemental gratuit organise l'intervention d'enseignants (prioritairement ceux de la classe de l'élève) à domicile ou à l'hôpital et maintient le **lien social avec la classe** (rôle essentiel du CPE et du professeur principal pour préparer le retour progressif).
2. **Les aménagements des conditions d'examen (DNB, Baccalauréat, CAP - Décret et circulaire de décembre 2020)** :
   - Les élèves bénéficiant d'un **PPS, d'un PAP ou d'un PAI** peuvent obtenir des aménagements aux examens (tiers-temps majoré, assistance d'un secrétaire/scripteur, matériel informatique, pauses, salle à effectif réduit) selon une **procédure simplifiée** en cohérence avec les aménagements mis en place durant l'année scolaire.`,
    keywords: ['SAPAD / APADHE (Circulaire du 3 août 2020)', 'Continuité pédagogique et maintien du lien social', 'Préparation du retour en établissement', 'Aménagements d’examens (Tiers-temps, matériel, secrétaire)', 'Cohérence avec le PPS, PAP ou PAI'],
    qcm: {
      options: [
        'L’APADHE (ex-SAPAD) assure gratuitement un accompagnement pédagogique à domicile ou à l’hôpital et maintient le lien avec l’EPLE pour les élèves durablement empêchés pour raison de santé ; les PPS/PAP/PAI ouvrent droit à des aménagements aux examens',
        'Un élève hospitalisé plus de trois semaines est automatiquement radié des listes de l’établissement',
        'Le SAPAD/APADHE est une entreprise privée payante à la charge intégrale des familles',
        'Un élève qui bénéficie d’un PAP toute l’année n’a droit à aucun aménagement le jour du Brevet ou du Baccalauréat'
      ],
      correctIndex: 0,
      explanation: 'La circulaire du 3 août 2020 relative à l’APADHE (ex-SAPAD) permet à tout élève dont la scolarité est interrompue pour raison médicale de conserver ses apprentissages et son lien d’appartenance à sa classe avec l’appui du CPE et du médecin scolaire.'
    },
    source: {
      title: 'Circulaire du 3 août 2020 (APADHE / ex-SAPAD) & Circulaire du 8 décembre 2020 (Aménagements d’examens)',
      type: 'circulaire',
      summary: 'Garantit le droit à la continuité pédagogique et à l’égalité des chances aux examens nationaux.',
      url: 'https://www.education.gouv.fr/bo/20/Hebdo32/MENE2020703C.htm'
    }
  },
  {
    id: 'incl-09',
    category: 'ecole-inclusive',
    subTheme: 'L’Éducation Prioritaire (REP et REP+) et l’équité scolaire',
    difficulty: 2,
    question: 'Quels sont les principes de l’Éducation Prioritaire (refondée en 2014 : REP et REP+) et comment le référentiel de l’éducation prioritaire guide-t-il l’action du CPE ?',
    answer: `1. **Objectif de l'Éducation Prioritaire (créée en 1981 par Alain Savary sous le nom de ZEP, refondée en 2014 en REP et REP+)** :
   - Corriger l'impact des **inégalités sociales et économiques** sur la réussite scolaire (*« donner plus à ceux qui ont moins »* selon une logique d'**équité** et de justice corrective) pour ramener à moins de 10 % l'écart de réussite avec les autres établissements.
2. **Le Référentiel de l'Éducation Prioritaire (2014) comporte 6 priorités** directement utiles au CPE :
   1) Garantir l'acquisition du « Lire, écrire, parler ».
   2) **Conforter une école bienveillante et exigeante** (climat scolaire, explicitation des attendus, suivi de l'assiduité, valorisation des réussites, dispositif *Devoirs faits*).
   3) **Mettre en place une école qui coopère utilement avec les parents et les partenaires** (Espace parents, coéducation, Cités éducatives).
   4) **Favoriser le travail collectif de l'équipe éducative** (heures de concertation pondérées en REP+).
   5) **Accueillir, accompagner, soutenir et former les personnels** (notamment formation des AED par le CPE).
   6) **Renforcer le pilotage et l'animation des réseaux** (liaison école-collège-lycée).`,
    keywords: ['Éducation Prioritaire (ZEP 1981 -> REP / REP+ 2014)', 'Principe d’équité (« donner plus à ceux qui ont moins »)', 'Référentiel de l’Éducation Prioritaire (6 priorités)', 'École bienveillante et exigeante', 'Coopération avec les parents et Cités éducatives'],
    qcm: {
      options: [
        'Elle vise à réduire l’impact des inégalités sociales sur la réussite scolaire selon un principe d’équité, en s’appuyant sur les 6 axes du référentiel de l’éducation prioritaire (école bienveillante et exigeante, travail collectif, alliance avec les parents et partenaires...)',
        'Dans les collèges REP+, les programmes nationaux et le socle commun sont abaissés de moitié pour faciliter les notes',
        'Le dispositif REP/REP+ a été supprimé en 2015',
        'En éducation prioritaire, le CPE est dispensé de suivre l’absentéisme car les familles sont éloignées de l’école'
      ],
      correctIndex: 0,
      explanation: 'Le référentiel de l’éducation prioritaire (2014) insiste sur le couple « bienveillance et exigence » : il ne s’agit jamais de baisser le niveau d’exigence pour les élèves de milieu populaire, mais d’expliciter les codes scolaires et de renforcer l’accompagnement (Devoirs faits, coéducation, climat scolaire).'
    },
    source: {
      title: 'Circulaire n° 2014-077 du 4 juin 2014 - Refondation de l’éducation prioritaire & Référentiel de l’éducation prioritaire',
      type: 'circulaire',
      summary: 'Cadre de référence pédagogique et éducatif des réseaux REP et REP+.',
      url: 'https://www.education.gouv.fr/bo/14/Hebdo23/MENE1412782C.htm'
    }
  },
  {
    id: 'incl-10',
    category: 'ecole-inclusive',
    subTheme: 'Refus scolaire anxieux (« phobie scolaire ») et santé mentale',
    difficulty: 2,
    question: 'Comment le CPE doit-il analyser et accompagner une situation de « refus scolaire anxieux » (souvent appelé phobie scolaire) ?',
    answer: `Le **refus scolaire anxieux** se distingue radicalement de l'« école buissonnière » : l'élève voudrait aller en cours (et ses parents sont informés de sa présence au domicile), mais il est submergé par une **angoisse panique somatisée** (maux de ventre, crises d'angoisse, vertiges) au moment de franchir le seuil de l'établissement.
**Protocole d'action pluriprofessionnel pour le CPE** :
1. **Éviter deux écueils majeurs** :
   - Ne pas traiter le refus anxieux par la sanction disciplinaire répressive (qui aggrave la phobie).
   - Ne pas laisser s'installer une **rupture totale et prolongée avec l'établissement** (plus l'évitement dure sans lien, plus le retour devient difficile).
2. **Mobiliser immédiatement le pôle médico-social et psychologique** (Infirmier(ère), **Médecin de l'Éducation nationale**, **PsyEN**, AS) avec la famille pour rechercher les causes (vérifier systématiquement s'il n'y a pas une situation de **harcèlement** sous-jacente ou une pression scolaire excessive).
3. **Mettre en place un protocole de retour progressif et sécurisé** (dans le cadre d'un **PAI** ou d'un **PAP/PPS** avec le médecin scolaire, voire **APADHE/SAPAD** transitoire) : emploi du temps aménagé à la carte, lieu refuge identifié (vie scolaire, CDI, infirmerie), référent adulte de confiance.`,
    keywords: ['Refus scolaire anxieux ≠ École buissonnière', 'Vérifier l’absence de harcèlement sous-jacent', 'Travail pluriprofessionnel (Médecin EN, Infirmier, PsyEN)', 'Maintien du lien et retour progressif aménagé (PAI / APADHE)', 'Lieu refuge et adulte référent'],
    qcm: {
      options: [
        'Distinguer le refus scolaire anxieux de l’absentéisme volontaire, vérifier l’absence de harcèlement, mobiliser le médecin scolaire/infirmier/PsyEN et co-construire avec la famille un maintien du lien et un retour progressif aménagé (PAI/APADHE)',
        'Convoquer immédiatement le conseil de discipline pour exclure l’élève anxieux',
        'Conseiller aux parents de déscolariser définitivement leur enfant sans aucun suivi médical ni pédagogique',
        'Forcer physiquement l’élève en pleine crise de panique à rester devant le tableau'
      ],
      correctIndex: 0,
      explanation: 'Face au refus scolaire anxieux, le CPE travaille en étroite synergie avec l’infirmier(ère), le médecin scolaire, le PsyEN et le professeur principal pour maintenir le fil avec l’école et aménager un retour progressif et rassurant.'
    },
    source: {
      title: 'Vademecum « Promouvoir la santé mentale et le bien-être des élèves » (MEN / Éduscol) & Circulaire PAI du 10 février 2021',
      type: 'institutionnel',
      summary: 'Repères cliniques et éducatifs pour accompagner les élèves en souffrance psychique ou refus scolaire anxieux.'
    }
  },
  {
    id: 'incl-11',
    category: 'ecole-inclusive',
    subTheme: 'Conception Universelle des Apprentissages (CUA) et accessibilité',
    difficulty: 3,
    question: 'Qu’est-ce que la « Conception Universelle des Apprentissages » (CUA) et comment ce concept s’applique-t-il aussi à la vie scolaire ?',
    answer: `Issue de l'architecture (design universel) et transposée à l'éducation (CAST / Serge Thomazet / Éduscol), la **Conception Universelle des Apprentissages (CUA)** repose sur un principe fort :
- Au lieu de concevoir un cadre standard rigide puis d'ajouter après coup des "béquilles" individuelles pour certains élèves stigmatisés, il s'agit de **concevoir dès le départ des environnements, des supports et des règles accessibles à la plus grande diversité possible d'élèves**.
- **Ce qui est indispensable pour les élèves à besoins éducatifs particuliers est bénéfique pour TOUS les élèves.**
- **Application concrète en vie scolaire par le CPE** :
  - Des consignes et règles de vie explicites, visuelles et lisibles (pictogrammes, police adaptée aux dyslexiques dans le carnet de correspondance et les affichages).
  - Des rituels prévisibles et sécurisants aux intercours et à la demi-pension (indispensables pour un élève autiste, apaisants pour tous).
  - Une offre plurielle d'espaces sur la pause méridienne (espace calme de lecture, espace de jeux coopératifs, espace sportif).`,
    keywords: ['Conception Universelle des Apprentissages (CUA)', 'Serge Thomazet / Éduscol', 'Accessibilité universelle dès la conception', 'Ce qui est indispensable à certains est profitable à tous', 'Explicitation et lisibilité du cadre en vie scolaire'],
    qcm: {
      options: [
        'Concevoir dès le départ des environnements scolaires, des supports et des organisations accessibles à tous les profils d’élèves, selon le principe que ce qui est indispensable aux élèves à besoins particuliers améliore le cadre de vie et d’étude de tous',
        'Imposer exactement le même rythme et le même support unique à tous les élèves sans aucune différenciation',
        'Séparer les élèves en trois filières étanches dès l’âge de 6 ans selon leurs résultats',
        'Remplacer tous les cours en présentiel par des vidéos sur Internet'
      ],
      correctIndex: 0,
      explanation: 'La CUA (valorisée par les ressources ministérielles Cap École Inclusive) permet au CPE de penser l’organisation de la vie scolaire (affichages, rituels, espaces calmes, explicitation des règles) de manière universellement accessible et non stigmatisante.'
    },
    source: {
      title: 'Plateforme « Cap École Inclusive » (Réseau Canopé / Éduscol) & Travaux de Serge Thomazet',
      type: 'institutionnel',
      summary: 'Approche contemporaine de l’accessibilité pédagogique et éducative pour tous les élèves.'
    }
  },
  {
    id: 'incl-12',
    category: 'ecole-inclusive',
    subTheme: 'Les ÉREA et les dispositifs relais (Classes et Ateliers relais)',
    difficulty: 2,
    question: 'Que sont les ÉREA et les Dispositifs Relais (classes et ateliers relais) dans lesquels un CPE peut exercer ou orienter un élève ?',
    answer: `1. **Les ÉREA (Établissements Régionaux d'Enseignement Adapté - Circulaire de 2017)** :
   - Ce sont des **EPLE** à part entière qui accueillent des adolescents en grande difficulté scolaire et sociale, ou en situation de handicap (ÉREA-DV/moteur), disposant très souvent d'un **internat éducatif** où le rôle du CPE et des enseignants spécialisés/éducateurs est central pour construire un projet global de formation qualifiante et de socialisation.
2. **Les Dispositifs Relais : Classes relais et Ateliers relais (Circulaire n° 2016-058 du 3 mai 2016)** :
   - **Pour qui ?** Des élèves soumis à l'obligation scolaire (principalement des collégiens) entrés dans un processus de **rejet de l'institution scolaire, de marginalisation, de décrochage profond ou de poly-exclusions**, mais qui ne relèvent pas d'une structure médico-sociale.
   - **Principe** : C'est un **accueil temporaire** (quelques semaines à quelques mois, jamais une voie de relégation définitive !). L'élève **reste inscrit dans son collège d'origine** et l'objectif de la classe/atelier relais (en partenariat avec la PJJ ou des associations d'éducation populaire) est de le **resocialiser, restaurer son estime de soi et préparer sa réintégration** dans un parcours scolaire ou de formation ordinaire.`,
    keywords: ['ÉREA (EPLE avec internat éducatif)', 'Classes relais et Ateliers relais (Circulaire du 3 mai 2016)', 'Accueil temporaire contre la marginalisation et le décrochage', 'Maintien de l’inscription dans le collège d’origine', 'Objectif de resocialisation et de réintégration'],
    qcm: {
      options: [
        'Les ÉREA sont des EPLE d’enseignement adapté (souvent avec internat éducatif) ; les classes et ateliers relais accueillent temporairement des collégiens en voie de marginalisation ou de rejet scolaire pour les resocialiser en vue de leur réintégration dans leur collège d’origine',
        'Une classe relais est un centre de détention pénitentiaire fermé où l’élève est envoyé définitivement jusqu’à ses 18 ans',
        'Un élève accueilli en dispositif relais est définitivement radié de son collège d’origine',
        'Les CPE n’interviennent jamais dans le montage d’un dossier pour un dispositif relais'
      ],
      correctIndex: 0,
      explanation: 'Selon la circulaire du 3 mai 2016, les dispositifs relais constituent une parenthèse éducative et pédagogique temporaire (avec maintien du lien par le CPE du collège d’origine) visant le réinvestissement scolaire et le retour en établissement ordinaire.'
    },
    source: {
      title: 'Circulaire n° 2016-058 du 3 mai 2016 relative aux dispositifs relais (classes et ateliers relais) & Circulaire n° 2017-076 du 24 avril 2017 (ÉREA)',
      type: 'circulaire',
      summary: 'Définit l’organisation des ÉREA et des dispositifs relais de lutte contre la marginalisation scolaire.',
      url: 'https://www.education.gouv.fr/bo/16/Hebdo18/MENE1611748C.htm'
    }
  },

  // ===========================================================================
  // PILIER 6 : SUIVI DES ÉLÈVES, ASSIDUITÉ & DÉCROCHAGE SCOLAIRE (12 cartes)
  // ===========================================================================
  {
    id: 'assid-01',
    category: 'assiduite-decrochage',
    subTheme: 'Cadre légal : Instruction obligatoire (3-16 ans) et Obligation de formation (16-18 ans)',
    difficulty: 1,
    question: 'Quelles sont les tranches d’âge exactes de l’instruction obligatoire et de l’obligation de formation introduites par la loi du 26 juillet 2019 ?',
    answer: `La **loi n° 2019-791 du 26 juillet 2019 pour une École de la confiance** a étendu le cadre légal aux deux extrémités du parcours :
1. **L'instruction obligatoire de 3 à 16 ans (Article L131-1 du Code de l'éducation)** :
   - L'âge de début de l'instruction obligatoire a été abaissé de 6 ans à **3 ans** dès la rentrée 2019 (pour lutter dès la maternelle contre les inégalités langagières et sociales).
2. **L'obligation de formation de 16 à 18 ans (Article L114-1 du Code de l'éducation, en vigueur depuis la rentrée 2020)** :
   - Tout jeune de **16 à 18 ans** doit être inscrit soit dans un parcours scolaire, soit en apprentissage, soit en formation professionnelle, soit en service civique ou dans un dispositif d'accompagnement et d'insertion sociale et professionnelle.
   - Le respect de cette obligation est contrôlé par les **Missions Locales**, en lien étroit avec les **PSAD** (Plateformes de Suivi et d'Appui aux Décrocheurs), le **SIEI** et les réseaux **FOQUALE** de l'Éducation nationale.
3. **L'obligation d'assiduité (Article L511-1 du Code de l'éducation)** :
   - Elle s'impose à **tous les élèves inscrits dans un établissement** (même au-delà de 16 ans !) et consiste à participer au travail scolaire, respecter les horaires et suivre l'ensemble des enseignements obligatoires et facultatifs auxquels l'élève est inscrit.`,
    keywords: ['Loi du 26 juillet 2019 (École de la confiance)', 'Instruction obligatoire de 3 à 16 ans (Art. L131-1)', 'Obligation de formation de 16 à 18 ans (Art. L114-1)', 'Obligation d’assiduité pour tout élève inscrit (Art. L511-1)', 'Missions Locales, PSAD et FOQUALE'],
    qcm: {
      options: [
        'L’instruction est obligatoire de 3 à 16 ans (Art. L131-1), suivie d’une obligation de formation de 16 à 18 ans (Art. L114-1), et tout élève inscrit en EPLE (même majeur) est soumis à l’obligation d’assiduité (Art. L511-1)',
        'L’école n’est obligatoire que de 6 à 14 ans et les lycéens de 16 ans peuvent sécher les cours légalement',
        'L’obligation de formation de 16 à 18 ans impose à tous les jeunes de passer un baccalauréat général',
        'Dès qu’un élève atteint 16 ans en cours d’année, il n’est plus soumis au règlement intérieur de son lycée'
      ],
      correctIndex: 0,
      explanation: 'Même après 16 ans, tant qu’un élève est inscrit dans un établissement scolaire, il est intégralement soumis à l’obligation d’assiduité prévue à l’article L511-1 du Code de l’éducation ; et s’il quitte le système scolaire entre 16 et 18 ans, il relève de l’obligation de formation (Art. L114-1).'
    },
    source: {
      title: 'Code de l’éducation - Articles L131-1 (Instruction 3-16 ans), L114-1 (Formation 16-18 ans) et L511-1 (Assiduité)',
      type: 'code',
      summary: 'Socle législatif de l’instruction obligatoire, de l’obligation de formation et de l’assiduité scolaire.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000038828426'
    }
  },
  {
    id: 'assid-02',
    category: 'assiduite-decrochage',
    subTheme: 'Procédure légale de suivi de l’absentéisme (Seuil des 4 demi-journées)',
    difficulty: 1,
    question: 'Quel est le seuil légal déclenchant le dossier d’absentéisme et quelles sont les étapes de la procédure officielle (Circulaire n° 2014-159 du 24 décembre 2014) ?',
    answer: `Selon les articles **L131-8 et R131-5 à R131-7 du Code de l'éducation** et la **circulaire n° 2014-159 du 24 décembre 2014** (*Prévention de l'absentéisme scolaire*) :
1. **Au quotidien (dès la 1re heure d'absence)** :
   - Contrôle de l'appel à chaque cours ; l'équipe de vie scolaire (AED sous la responsabilité du CPE) contacte immédiatement la famille qui doit faire connaître sans délai les motifs de l'absence (seuls motifs légitimes légaux à l'Art. L131-8 : maladie de l'enfant, maladie transmissible d'un membre de la famille, réunion solennelle de famille, empêchement résultant de la difficulté accidentelle des communications, absence temporaire des personnes responsables lorsque les enfants les suivent ; les autres motifs sont appréciés par l'autorité scolaire).
2. **Dès 4 demi-journées d'absences non justifiées dans le mois** :
   - **Étape 1 (Interne à l'EPLE)** : Le chef d'établissement (avec le **CPE** et l'équipe éducative / **GPDS**) réunit les membres concernés de la communauté éducative pour proposer aux parents une **mesure d'accompagnement éducatif et social** (entretien avec la famille, recherche des causes, contractualisation).
   - **Étape 2 (Signalement au DASEN)** : Le chef d'établissement transmet le **dossier d'absentéisme au DASEN** (Directeur Académique des Services de l'Éducation Nationale). Le DASEN adresse un **avertissement formel** aux parents en leur rappelant leurs obligations légales et les sanctions pénales encourues.
   - **Étape 3 (Persistance au-delà de 10 demi-journées / mois ou malgré l'avertissement du DASEN)** : Convocation par la DSDEN, mobilisation des dispositifs départementaux d'aide aux familles (Conseil départemental / ASE) et, en dernier recours, **saisine du procureur de la République** par le DASEN (amende de 4e classe de 750 €, voire délit de compromission de l'éducation d'un mineur à l'Art. 227-17 du Code pénal).`,
    keywords: ['Seuil légal : 4 demi-journées non justifiées dans le mois', 'Articles L131-8 et R131-5 à R131-7 du Code de l’éducation', 'Circulaire n° 2014-159 du 24 décembre 2014', 'Dossier d’absentéisme et dialogue avec la famille', 'Signalement au DASEN -> Avertissement -> Procureur'],
    juryTip: 'Retiens impérativement le chiffre clé : **4 demi-journées d’absences non justifiées dans le mois** = seuil légal de constitution du dossier d’absentéisme et de signalement au DASEN (avec une seconde étape renforcée à partir de 10 demi-journées).',
    qcm: {
      options: [
        'À partir de 4 demi-journées d’absences non justifiées dans le mois : ouverture du dossier d’absentéisme, entretien et accompagnement de la famille en EPLE, transmission au DASEN (qui adresse un avertissement aux parents) et, en cas de persistance, saisine possible du procureur par le DASEN',
        'Le seuil légal est de 30 jours consécutifs d’absence avant que le CPE ait le droit d’appeler les parents',
        'Dès 4 demi-journées d’absence, le CPE suspend lui-même directement les allocations familiales de la famille sur son ordinateur',
        'Tout certificat médical ou mot des parents est interdit par l’article L131-8 du Code de l’éducation'
      ],
      correctIndex: 0,
      explanation: 'La loi du 31 janvier 2013 a abrogé la loi Ciotti de 2010 (qui prévoyait la suspension automatique des allocations familiales) pour privilégier l’accompagnement éducatif et la responsabilisation des familles, tout en maintenant le seuil légal de 4 demi-journées non justifiées par mois (Art. R131-6) et la saisine du DASEN.'
    },
    source: {
      title: 'Code de l’éducation (Articles L131-8 et R131-5 à R131-7) & Circulaire n° 2014-159 du 24 décembre 2014',
      type: 'circulaire',
      summary: 'Procédure réglementaire complète de prévention et de traitement de l’absentéisme scolaire.',
      url: 'https://www.education.gouv.fr/bo/15/Hebdo1/MENE1428862C.htm'
    }
  },
  {
    id: 'assid-03',
    category: 'assiduite-decrochage',
    subTheme: 'Le GPDS (Groupe de Prévention du Décrochage Scolaire)',
    difficulty: 1,
    question: 'Qu’est-ce que le GPDS au sein d’un EPLE, quelle est sa composition et pourquoi le CPE en est-il un animateur central ?',
    answer: `Le **GPDS (Groupe de Prévention du Décrochage Scolaire)** (souvent articulé avec la cellule de veille en collège) est l'instance opérationnelle interne de chaque EPLE dédiée au **repérage précoce et à la prise en charge pluriprofessionnelle des élèves en risque de décrochage** (Circulaire du 9 février 2011 et plan « Tous mobilisés pour vaincre le décrochage scolaire » de 2014) :
1. **Sa composition pluricatégorielle** :
   - Présidé par le chef d'établissement (ou son adjoint), animé par le **référent décrochage scolaire (RDS)** et le **CPE**, il réunit le **PsyEN**, l'**assistant(e) de service social (AS)**, l'**infirmier(ère)**, le DDFPT (en lycée pro) et les **professeurs principaux** des élèves concernés.
2. **Son fonctionnement opérationnel** :
   - Il se réunit régulièrement (toutes les 2 à 4 semaines) pour croiser les regards sur les **signaux faibles** d'un élève (micro-absences, retards perlés, chute brutale des résultats, isolement, passages répétés à l'infirmerie, conflits familiaux).
   - Pour chaque élève repéré, le GPDS désigne un **adulte référent/tuteur** et construit une **solution sur mesure** : entretien tripartite avec la famille, tutorat, aménagement d'emploi du temps, stage passerelle, dispositif **PAFI** (*Parcours Aménagé de Formation Initiale*), ou relais vers la **MLDS** (*Mission de Lutte contre le Décrochage Scolaire*).`,
    keywords: ['GPDS (Groupe de Prévention du Décrochage Scolaire)', 'Approche pluriprofessionnelle (CPE, PsyEN, AS, Infirmier, PP)', 'Repérage des signaux faibles', 'PAFI (Parcours Aménagé de Formation Initiale)', 'MLDS (Mission de Lutte contre le Décrochage Scolaire)'],
    qcm: {
      options: [
        'C’est l’instance pluriprofessionnelle interne à l’EPLE (direction, CPE, PsyEN, AS, infirmier, PP, référent décrochage) qui croise les regards sur les signaux faibles et élabore des réponses individualisées (tutorat, PAFI, MLDS) pour éviter la rupture scolaire',
        'C’est une commission départementale de police chargée de radier les élèves absents',
        'C’est un groupe composé uniquement d’élèves délégués chargés de noter l’assiduité de leurs camarades',
        'Le CPE n’est jamais invité aux réunions du GPDS'
      ],
      correctIndex: 0,
      explanation: 'Dans la circulaire des missions du CPE du 10 août 2015 (Domaine 2), la participation active du CPE au GPDS et au repérage des premiers signes de décrochage en lien avec le professeur principal, le PsyEN et le pôle médico-social est explicitement prescrite.'
    },
    source: {
      title: 'Circulaire n° 2011-028 du 9 février 2011, Circulaire n° 2014-159 du 24 décembre 2014 & Circulaire CPE du 10 août 2015',
      type: 'circulaire',
      summary: 'Cadre de fonctionnement du Groupe de Prévention du Décrochage Scolaire (GPDS) en EPLE.'
    }
  },
  {
    id: 'assid-04',
    category: 'assiduite-decrochage',
    subTheme: 'Dispositifs interministériels : SIEI, PSAD, FOQUALE et MLDS',
    difficulty: 2,
    question: 'Comment s’articulent les dispositifs de lutte contre le décrochage scolaire à l’échelle d’un territoire : MLDS, SIEI, PSAD et réseaux FOQUALE ?',
    answer: `Il faut distinguer la **prévention/persévérance** (avant la sortie) et la **remédiation/retour en formation** (pour les jeunes déjà sortis sans diplôme) :
1. **La MLDS (Mission de Lutte contre le Décrochage Scolaire - au sein de l'Éducation nationale)** :
   - Intervient à la fois en **prévention** au sein des EPLE (appui aux GPDS, parcours aménagés **PAFI**, actions de remobilisation) et en **remédiation** (accueil des jeunes décrocheurs de plus de 16 ans pour préparer un retour en formation ou un diplôme, dispositifs *Micro-lycées*).
2. **Le SIEI (Système Interministériel d'Échange d'Informations - Loi de 2009 / Décret de 2010)** :
   - Application informatique qui croise automatiquement (deux fois par an + au fil de l'eau) les bases des établissements scolaires, du CFA et des Missions Locales pour **identifier tout jeune de 16 à 18 ans sorti du système éducatif sans diplôme (ni CAP ni Bac)** et sans solution.
3. **Les PSAD (Plateformes de Suivi et d'Appui aux Décrocheurs)** :
   - Co-pilotées au niveau local par l'Éducation nationale (CIO) et les **Missions Locales** (avec Pôle Emploi / France Travail, CFA, Région), elles contactent chaque jeune repéré via le SIEI pour lui proposer une solution dans le cadre de l'**obligation de formation 16-18 ans**.
4. **Les réseaux FOQUALE (Formation Qualification Emploi - Circulaire du 29 mars 2013)** :
   - Réseaux rassemblant, au sein d'un bassin d'éducation, tous les établissements et acteurs de l'**Éducation nationale** (collèges, lycées, CFA, CIO, MLDS) pour mobiliser toutes les solutions de retour à l'école ou en formation pour les jeunes décrocheurs.`,
    keywords: ['MLDS (Prévention et Remédiation au sein de l’EN)', 'SIEI (Système Interministériel d’Échange d’Informations)', 'PSAD (Plateformes interministérielles avec les Missions Locales)', 'Réseaux FOQUALE (Mobilisation des solutions de l’Éducation nationale)', 'Micro-lycées et PAFI'],
    qcm: {
      options: [
        'Le SIEI repère informatiquement les jeunes sortis sans diplôme ; les PSAD (interministérielles, avec les Missions Locales) coordonnent leur prise en charge territoriale, tandis que les réseaux FOQUALE et la MLDS mobilisent les solutions de retour en formation au sein de l’Éducation nationale',
        'FOQUALE est le nom du logiciel d’appel des élèves en salle de permanence',
        'Le SIEI et les PSAD concernent uniquement les élèves de maternelle âgés de 3 à 6 ans',
        'La MLDS est un tribunal chargé de condamner les parents d’élèves décrocheurs'
      ],
      correctIndex: 0,
      explanation: 'Retiens la logique : GPDS = à l’intérieur de l’EPLE ; Réseau FOQUALE + MLDS = les ressources de l’Éducation nationale à l’échelle du bassin ; SIEI + PSAD (avec les Missions Locales) = le dispositif interministériel garantissant l’obligation de formation 16-18 ans.'
    },
    source: {
      title: 'Circulaire n° 2013-035 du 29 mars 2013 (Réseaux FOQUALE) & Code de l’éducation (Articles L313-7 et L313-8 - SIEI/PSAD)',
      type: 'circulaire',
      summary: 'Architecture institutionnelle et interministérielle de la lutte contre le décrochage scolaire.',
      url: 'https://www.education.gouv.fr/bo/13/Hebdo16/MENE1306153C.htm'
    }
  },
  {
    id: 'assid-05',
    category: 'assiduite-decrochage',
    subTheme: 'Sociologie du décrochage : processus multi-factoriel (Bernard, Blaya, Esterle)',
    difficulty: 2,
    question: 'Pourquoi la sociologie (Pierre-Yves Bernard, Catherine Blaya, Maryse Esterle) définit-elle le décrochage scolaire comme un « processus » et non comme un état brutal ?',
    answer: `Les recherches de **Pierre-Yves Bernard**, **Catherine Blaya** et **Maryse Esterle** démontrent que le décrochage scolaire n'est jamais un événement soudain, mais l'aboutissement d'un **processus progressif et multifactoriel** qui combine trois sphères en interaction :
1. **Facteurs scolaires et institutionnels** (souvent décisifs !) : difficultés d'apprentissage précoces non résolues, **orientation subie** (notamment vers une filière professionnelle non choisie), sentiment d'injustice ou de stigmatisation, climat scolaire dégradé, relation conflictuelle avec certains adultes.
2. **Facteurs sociaux et familiaux** : précarité socio-économique, éloignement de la culture écrite scolaire, événements familiaux traumatiques, besoin de travailler ou de garder des frères et sœurs.
3. **Facteurs individuels et psychologiques** : faible estime de soi scolaire, perte de sens des savoirs, troubles anxieux ou dépressifs, conduites addictives.
- **L'absentéisme perlé (« décrochage de l'intérieur »)** : avant de quitter physiquement l'établissement, l'élève décroche cognitivement en classe (passivité, oubli du matériel), puis pratique un **absentéisme sélectif** (certains cours ou certaines journées). C'est à ce stade précoce des **signaux faibles** que le **CPE** a le plus fort pouvoir d'action !`,
    keywords: ['Processus progressif et multifactoriel', 'Pierre-Yves Bernard, Catherine Blaya, Maryse Esterle', 'Décrochage de l’intérieur (cognitif)', 'Poids de l’orientation subie et des facteurs scolaires', 'Repérage précoce des signaux faibles par le CPE'],
    qcm: {
      options: [
        'Le décrochage est un processus cumulatif croisant des facteurs scolaires (difficultés, orientation subie, climat scolaire), familiaux/sociaux et individuels, qui débute souvent par un « décrochage de l’intérieur » et un absentéisme perlé',
        'Le décrochage scolaire est un caractère génétique héréditaire sur lequel l’École n’a aucune prise',
        'Les facteurs internes à l’école (orientation subie, pédagogie, climat scolaire) n’ont aucun rôle dans le décrochage qui est dû à 100 % à la paresse de l’élève',
        'Un élève qui est présent physiquement en classe ne peut jamais être en situation de décrochage'
      ],
      correctIndex: 0,
      explanation: 'Comprendre que l’École elle-même peut produire du décrochage (orientation subie, sentiment d’humiliation, absence de sens) permet au CPE et au GPDS d’agir sur les leviers internes à l’EPLE (accompagnement à l’orientation choisie, climat bienveillant, PAFI).'
    },
    source: {
      title: 'Pierre-Yves Bernard, Le décrochage scolaire (PUF, Que sais-je ?) & Maryse Esterle, Prévenir le décrochage scolaire',
      type: 'auteur',
      summary: 'Analyse scientifique du décrochage comme processus d’interactions entre facteurs scolaires, sociaux et personnels.'
    }
  },
  {
    id: 'assid-06',
    category: 'assiduite-decrochage',
    subTheme: 'La typologie des 4 profils de décrocheurs de Michel Janosz',
    difficulty: 2,
    question: 'Quels sont les 4 profils d’élèves à risque de décrochage scolaire établis par le chercheur québécois Michel Janosz ?',
    answer: `La typologie de **Michel Janosz (2000)** est une référence internationale très prisée des jurys CPE car elle montre qu'il n'existe pas « un » profil unique de décrocheur, mais **4 profils distincts** croisant l'engagement scolaire, les résultats et le comportement :
1. **Les décrocheurs « discrets » (environ 40 % des décrocheurs !)** :
   - **Caractéristiques** : Aucun trouble du comportement (ils ne posent jamais de problème de discipline !), engagés ou polis en apparence, mais avec un rendement scolaire faible et un sentiment d'incompétence silencieux.
   - **Risque majeur** : Ils passent totalement **sous les radars** de la vie scolaire jusqu'au jour où ils abandonnent.
2. **Les décrocheurs « inadaptés » (environ 40 %)** :
   - **Caractéristiques** : Cumulent de fortes difficultés scolaires, un faible engagement et d'importants troubles du comportement / conflits avec les règles (très visibles à la vie scolaire).
3. **Les décrocheurs « désengagés » (environ 10 %)** :
   - **Caractéristiques** : Ont les capacités cognitives pour réussir (notes moyennes ou correctes sans effort), peu de troubles graves du comportement, mais une **perte totale de sens et de motivation** envers l'école.
4. **Les décrocheurs « sous-performants » (environ 10 %)** :
   - **Caractéristiques** : Fortes difficultés d'apprentissage et échec scolaire marqué, désengagement, mais sans troubles majeurs du comportement.`,
    keywords: ['Michel Janosz (2000)', '1. Décrocheurs discrets (40% - invisibles sous les radars)', '2. Décrocheurs inadaptés (40% - difficultés + troubles du comportement)', '3. Décrocheurs désengagés (10% - capacités mais perte de sens)', '4. Décrocheurs sous-performants (10%)'],
    juryTip: 'Citer les « décrocheurs discrets » de Michel Janosz (40 % des décrocheurs, qui ne perturbent aucun cours et risquent d’être oubliés si le CPE ne s’occupe que des élèves agités) montre au jury une grande finesse d’analyse professionnelle.',
    qcm: {
      options: [
        '1. Les discrets (40 %, sans problème de comportement mais en échec silencieux) / 2. Les inadaptés (40 %, échec + troubles du comportement) / 3. Les désengagés (10 %, capacités scolaires mais perte de sens) / 4. Les sous-performants (10 %)',
        'Il n’existe qu’un seul profil de décrocheur : l’élève violent et insolent exclu par le conseil de discipline',
        'Les élèves calmes et polis en classe ne décrochent jamais du système scolaire',
        'Michel Janosz classe les élèves uniquement selon leur signe astrologique'
      ],
      correctIndex: 0,
      explanation: 'La typologie de Michel Janosz rappelle au CPE qu’il ne doit pas se laisser absorber uniquement par l’urgence disciplinaire des élèves « inadaptés », mais croiser les regards avec les enseignants pour repérer aussi les décrocheurs « discrets » et « désengagés ».'
    },
    source: {
      title: 'Michel Janosz, « L’abandon scolaire chez les adolescents : perspective nord-américaine », VEI Enjeux (2000)',
      type: 'auteur',
      summary: 'Typologie scientifique de référence identifiant 4 profils distincts d’élèves en risque de décrochage.'
    }
  },
  {
    id: 'assid-07',
    category: 'assiduite-decrochage',
    subTheme: 'Liaison École-Collège et Collège-Lycée (Ruptures de paliers)',
    difficulty: 2,
    question: 'Pourquoi les transitions CM2-6e et 3e-2nde sont-elles des moments critiques de fragilisation des élèves, et quels dispositifs le CPE mobilise-t-il pour sécuriser ces liaisons ?',
    answer: `Les transitions inter-degrés (**CM2 -> 6e**) et inter-cycles (**3e -> 2nde GT ou 2nde Pro**) représentent un choc organisationnel, pédagogique et identitaire (passage d'un maître unique à une dizaine de professeurs, changement d'échelle spatiale, nouveaux attendus implicites) où le risque de décrochage bondit :
1. **Pour la liaison École-Collège (Cycle 3 de consolidation : CM1-CM2-6e)** :
   - Participation du CPE au **Conseil École-Collège** (créé par la loi de 2013, Art. L401-4) pour harmoniser les règles de vie et le suivi des élèves.
   - **Transmission des dossiers de suivi** avec les directeurs d'école et le RASED (repérage en amont des élèves fragiles, à BEP ou à risque d'absentéisme).
   - **Journées d'immersion des CM2** au collège, rentrée décalée dédiée aux 6e, tutorat par des élèves de 4e/3e, formation des AED à l'accueil bienveillant des nouveaux collégiens.
2. **Pour la liaison Collège-Lycée (notamment vers le Lycée Professionnel)** :
   - **Fiches de liaison vie scolaire / GPDS** entre le CPE de collège et le CPE de lycée (dans le respect de la déontologie, pour ne pas étiqueter négativement l'élève mais assurer la continuité de son accompagnement).
   - **Mini-stages d'immersion**, semaines d'accueil et d'intégration en 2nde, dispositifs passerelles pour permettre une réorientation choisie en début d'année si l'élève s'est trompé de voie.`,
    keywords: ['Cycle 3 (CM1-CM2-6e) et Conseil École-Collège (Art. L401-4)', 'Ruptures de paliers (CM2-6e et 3e-2nde)', 'Journées d’immersion et rentrée dédiée', 'Fiches de liaison entre CPE collège et CPE lycée', 'Stages passerelles et lutte contre l’orientation subie'],
    qcm: {
      options: [
        'En participant au Conseil école-collège (cycle 3), en organisant des journées d’immersion et un accueil sécurisant à la rentrée, et en assurant une liaison déontologique entre CPE de collège et de lycée (ainsi que des stages passerelles en 2nde)',
        'En transmettant à tous les professeurs du lycée la liste publique de toutes les punitions reçues par l’élève depuis le CP pour le surveiller de près',
        'Le cycle 3 s’arrête à la fin du CM2 et le collège n’a aucun lien institutionnel avec les écoles primaires',
        'Un élève orienté en lycée professionnel n’a jamais le droit de changer de spécialité grâce à un stage passerelle'
      ],
      correctIndex: 0,
      explanation: 'Sécuriser les transitions (CM2-6e au sein du cycle 3 et 3e-2nde) par l’accueil, l’explicitation des nouveaux codes scolaires et la continuité du suivi entre CPE est un levier majeur de prévention du décrochage.'
    },
    source: {
      title: 'Code de l’éducation - Article L401-4 (Conseil école-collège) & Circulaire n° 2015-139 du 10 août 2015',
      type: 'code',
      summary: 'Cadre institutionnel de la continuité pédagogique et éducative entre les degrés et les cycles.'
    }
  },
  {
    id: 'assid-08',
    category: 'assiduite-decrochage',
    subTheme: 'Le dispositif « Devoirs faits » et l’accompagnement au travail personnel',
    difficulty: 1,
    question: 'Qu’est-ce que le programme « Devoirs faits » au collège (rendu obligatoire en 6e en 2023) et quel est le rôle du CPE dans son pilotage ?',
    answer: `Lancé à la rentrée 2017 (et rendu **obligatoire pour tous les élèves de 6e** depuis la rentrée 2023), le programme **« Devoirs faits »** consiste à proposer aux collégiens, **gratuitement et au sein même du collège** (en dehors des heures de classe), un temps d'étude accompagnée pour réaliser leurs devoirs :
1. **Enjeu de justice sociale (Sociologie : Stéphane Bonnéry, Patrick Rayou)** :
   - Externaliser le travail scolaire à la maison creuse les inégalités sociales (toutes les familles n'ont ni le capital culturel, ni le calme matériel pour aider leur enfant). *Devoirs faits* réinternalise le travail personnel dans l'École pour développer l'**autonomie méthodologique** de l'élève (*apprendre à apprendre*).
2. **Rôle central du CPE (souvent coordonnateur du dispositif avec un enseignant)** :
   - **Repérer et cibler les élèves prioritaires** (avec les professeurs principaux et le conseil de classe) et expliquer l'intérêt du dispositif aux familles.
   - **Mobiliser, former et coordonner les intervenants** : enseignants volontaires, **AED**, volontaires en **Service Civique**.
   - **Organiser l'emploi du temps et les espaces** (salles dédiées, CDI en lien avec le professeur-documentaliste, outils numériques) pour transformer les heures de permanence ("trous" dans l'emploi du temps) en véritables temps d'appui pédagogique.`,
    keywords: ['Programme Devoirs faits (obligatoire en 6e depuis 2023)', 'Réinternaliser le travail personnel à l’École (justice sociale)', 'Développer l’autonomie méthodologique', 'Coordination des intervenants (Enseignants, AED, Services Civiques)', 'Transformation qualitative des heures de permanence'],
    qcm: {
      options: [
        'C’est un temps gratuit d’étude accompagnée au collège (obligatoire en 6e, ouvert à tous les niveaux) qui vise à réduire les inégalités face au travail personnel et à développer l’autonomie de l’élève, avec une forte implication du CPE et des AED',
        'C’est une punition réservée aux élèves indisciplinés pendant le week-end',
        'C’est un service de cours particuliers payants facturé aux parents d’élèves',
        'Les AED n’ont pas le droit d’encadrer des séances du dispositif Devoirs faits'
      ],
      correctIndex: 0,
      explanation: 'Le programme « Devoirs faits » incarne la continuité éducative entre la classe et la vie scolaire : le CPE y joue un rôle clé d’organisation, de mobilisation des AED/Services civiques et de liaison avec les enseignants et les familles.'
    },
    source: {
      title: 'Circulaire de rentrée 2023 & Vademecum « Devoirs faits » (Ministère de l’Éducation nationale - Éduscol)',
      type: 'institutionnel',
      summary: 'Organise l’accompagnement au travail personnel des collégiens au service de l’égalité des chances.'
    }
  },
  {
    id: 'assid-09',
    category: 'assiduite-decrochage',
    subTheme: 'L’évaluation des élèves et le rôle du CPE',
    difficulty: 2,
    question: 'En quoi le CPE est-il statutairement associé à « l’évaluation des élèves » (Article 4 du décret de 1970) et comment cela se traduit-il concrètement ?',
    answer: `Depuis la modification statutaire de 1989 inscrite à **l'article 4 du décret du 12 août 1970**, les CPE *« sont associés aux personnels enseignants pour assurer le suivi individuel des élèves et procéder à leur évaluation »*.
Concrètement, cette évaluation **ne consiste pas à mettre une note de vie scolaire** (l'ancienne « note de vie scolaire » créée en 2006 a été **supprimée en 2014** car elle s'apparentait à une note de conduite mélangeant comportement et compétences !), mais à :
1. **Contribuer à l'évaluation du Socle Commun de Connaissances, de Compétences et de Culture (S4C - Décret du 31 mars 2015)** dans le **Livret Scolaire Unique (LSU)**, tout particulièrement sur le **Domaine 2** (*Les méthodes et outils pour apprendre* : organisation du travail personnel, coopération, EMI) et le **Domaine 3** (*La formation de la personne et du citoyen* : respect des règles, engagement comme délégué, CVC, éco-délégué, ambassadeur pHARe).
2. **Co-construire l'appréciation synthétique au conseil de classe** et valoriser l'**engagement lycéen** dans le **Livret Scolaire du Lycée (LSL)** et la fiche **Avenir (Parcoursup)**.
3. **Pratiquer une évaluation positive et bienveillante** qui valorise les progrès et les compétences transversales acquises par l'élève hors de la classe.`,
    keywords: ['Article 4 du décret du 12 août 1970 (évaluation)', 'Suppression de la note de vie scolaire en 2014', 'Socle commun (S4C - Domaines 2 et 3)', 'Livret Scolaire Unique (LSU) et Parcoursup (engagement citoyen)', 'Évaluation positive des compétences transversales'],
    juryTip: 'Rappelle bien que la « note de vie scolaire » chiffrée a été abrogée en 2014 ! Aujourd’hui, le CPE évalue par compétences (Domaines 2 et 3 du socle commun au collège, valorisation de l’engagement citoyen au lycée et sur Parcoursup).',
    qcm: {
      options: [
        'Le CPE contribue à l’évaluation par compétences (notamment les Domaines 2 et 3 du Socle commun dans le LSU au collège, l’appréciation du conseil de classe et la valorisation de l’engagement citoyen au lycée/Parcoursup), la note chiffrée de vie scolaire ayant été supprimée en 2014',
        'Le CPE attribue chaque trimestre une note de vie scolaire sur 20 qui retire des points à chaque retard ou punition',
        'Le CPE n’a légalement aucun droit de participer à l’évaluation des élèves',
        'Le CPE corrige les copies écrites de philosophie au baccalauréat'
      ],
      correctIndex: 0,
      explanation: 'Le décret n° 2014-460 du 7 mai 2014 a supprimé la note de vie scolaire au collège. Le CPE participe pleinement à l’évaluation qualitative et par compétences de l’élève (Domaines 2 et 3 du socle commun, engagement citoyen, autonomie).'
    },
    source: {
      title: 'Décret n° 70-738 du 12 août 1970 (Art. 4), Décret du 31 mars 2015 (Socle commun S4C) & Circulaire du 10 août 2015',
      type: 'decret',
      summary: 'Fonde la contribution du CPE à l’évaluation qualitative et par compétences des élèves.'
    }
  },
  {
    id: 'assid-10',
    category: 'assiduite-decrochage',
    subTheme: 'Les 5 domaines du Socle Commun (S4C - 2015)',
    difficulty: 1,
    question: 'Quels sont les 5 domaines du Socle Commun de Connaissances, de Compétences et de Culture (S4C - Décret du 31 mars 2015, en vigueur de 6 à 16 ans) ?',
    answer: `Instauré en 2005 (Loi Fillon) et refondé par la loi de 2013 et le **décret du 31 mars 2015** (entré en vigueur en 2016 pour la scolarité obligatoire des cycles 2, 3 et 4, du CP à la 3e), le **Socle Commun de Connaissances, de Compétences et de Culture (S4C)** s'articule en **5 domaines** :
1. **Domaine 1 : Les langages pour penser et communiquer** (langue française, langues vivantes étrangères/régionales, langages mathématiques/scientifiques/informatiques, langages des arts et du corps).
2. **Domaine 2 : Les méthodes et outils pour apprendre** (organisation du travail personnel, coopération et réalisation de projets, médias et démarches de recherche d'information, outils numériques) -> *Domaine fortement investi par le CPE (Devoirs faits, projets, CDI) !*
3. **Domaine 3 : La formation de la personne et du citoyen** (expression de la sensibilité et des opinions, respect des autres, la règle et le droit, réflexion et discernement, responsabilité, sens de l'engagement et de l'initiative) -> *Cœur de métier du CPE !*
4. **Domaine 4 : Les systèmes naturels et les systèmes techniques** (démarches scientifiques, conception, responsabilité vis-à-vis de la santé et de l'environnement / EDD).
5. **Domaine 5 : Les représentations du monde et l'activité humaine** (espace et temps, organisations et représentations du monde, invention et création).`,
    keywords: ['Socle Commun (S4C - Décret du 31 mars 2015)', 'Scolarité obligatoire (Cycles 2, 3 et 4 : du CP à la 3e)', 'Domaine 2 : Les méthodes et outils pour apprendre', 'Domaine 3 : La formation de la personne et du citoyen', 'Évaluation pour le Diplôme National du Brevet (DNB)'],
    qcm: {
      options: [
        '1. Les langages pour penser et communiquer / 2. Les méthodes et outils pour apprendre / 3. La formation de la personne et du citoyen / 4. Les systèmes naturels et les systèmes techniques / 5. Les représentations du monde et l’activité humaine',
        '1. Français / 2. Mathématiques / 3. Histoire / 4. Sport / 5. Discipline',
        'Le socle commun comporte 14 domaines et ne s’applique qu’aux élèves de terminale',
        'Le CPE n’a aucun lien avec aucun des 5 domaines du socle commun'
      ],
      correctIndex: 0,
      explanation: 'Les 5 domaines du S4C (décret du 31 mars 2015) constituent la référence de toute la scolarité obligatoire. Le CPE contribue tout particulièrement à la construction et à l’évaluation des Domaines 2 et 3 (ainsi qu’au Domaine 4 sur la santé et l’EDD via le CESCE).'
    },
    source: {
      title: 'Décret n° 2015-372 du 31 mars 2015 relatif au socle commun de connaissances, de compétences et de culture',
      type: 'decret',
      summary: 'Définit les 5 domaines de formation que l’École garantit à chaque élève de 6 à 16 ans.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000030426718'
    }
  },
  {
    id: 'assid-11',
    category: 'assiduite-decrochage',
    subTheme: 'Les retards répétés : approche éducative vs approche purement punitive',
    difficulty: 2,
    question: 'Quelle démarche professionnelle le CPE doit-il adopter face aux retards répétés d’un élève (et quelle règle juridique absolue concerne l’accueil de l’élève en retard) ?',
    answer: `1. **La règle juridique et de sécurité absolue (Obligation de surveillance - Art. 1242 du Code civil & Circulaires de 1996/1997)** :
   - **Un élève en retard ne doit JAMAIS être refoulé à la grille de l'établissement ni laissé errer seul dans les couloirs !** Dès qu'il se présente, l'EPLE est responsable de sa sécurité : il doit être pris en charge (soit admis en cours selon le protocole de l'établissement, soit accueilli en salle de permanence sous la surveillance des AED).
2. **La démarche éducative graduée du CPE** :
   - **Analyser la nature et la cause des retards** : s'agit-il de retards du matin (problème de transport scolaire, troubles du sommeil / écrans la nuit, élève qui doit accompagner ses petits frères et sœurs à l'école primaire, difficulté familiale) ou de retards aux intercours (flânerie dans les couloirs, évitement d'une matière spécifique ou crainte d'un élève dans les vestiaires/couloirs) ?
   - **Individualiser la réponse** : entretien éducatif avec l'élève, contact avec la famille (et l'infirmier/AS si cause médico-sociale), rattrapage du temps de cours perdu et travail sur la ponctualité comme compétence sociale et citoyenne.`,
    keywords: ['Interdiction absolue de refouler un élève à la grille (obligation de surveillance)', 'Distinction retards du matin vs retards aux intercours', 'Recherche des causes (sociales, médicales, évitement scolaire)', 'Entretien éducatif et liaison avec la famille', 'Cohérence entre équipe pédagogique et vie scolaire'],
    juryTip: 'Si un sujet d’étude de cas ou d’oral mentionne des élèves en retard laissés dehors devant la grille ou dans les couloirs par un enseignant, relève immédiatement la faute de sécurité (défaut de surveillance engageant la responsabilité de l’État) avant de proposer un protocole clair co-construit en conseil pédagogique.',
    qcm: {
      options: [
        'Accueillir systématiquement l’élève en sécurité dans l’établissement (en classe ou en permanence selon le protocole), analyser les causes des retards (matin vs intercours) lors d’un entretien, associer la famille et apporter une réponse éducative adaptée',
        'Fermer le portail et laisser l’élève mineur en retard dehors dans la rue pendant toute la matinée pour lui donner une leçon',
        'Laisser l’élève en retard assis seul dans le couloir devant la porte fermée du cours pendant une heure sans surveillance',
        'Exclure définitivement l’élève au bout de trois retards de 5 minutes'
      ],
      correctIndex: 0,
      explanation: 'L’obligation légale de sécurité et de surveillance interdit formellement de laisser un élève à la rue ou seul dans un couloir. Le CPE met en place un protocole clair avec les enseignants et traite les retards répétés comme un signal potentiel à investiguer.'
    },
    source: {
      title: 'Circulaire n° 96-248 du 25 octobre 1996 (Surveillance des élèves) & Circulaire n° 2014-159 du 24 décembre 2014',
      type: 'circulaire',
      summary: 'Rappelle l’obligation continue de surveillance des élèves et le traitement éducatif de la ponctualité.'
    }
  },
  {
    id: 'assid-12',
    category: 'assiduite-decrochage',
    subTheme: 'Les Alliances Éducatives et la Persévérance Scolaire',
    difficulty: 2,
    question: 'Qu’entend-on par « alliances éducatives » (Gilles, Potvin, Tièche Christinat) dans la promotion de la persévérance scolaire ?',
    answer: `Le concept d'**alliances éducatives** (théorisé par **Jean-Luc Gilles, Pierre Potvin et Chantal Tièche Christinat**) désigne la coopération coordonnée entre différents acteurs autour d'un élève pour soutenir son **accrochage et sa persévérance scolaire**. On distingue **3 niveaux d'alliances** dans lesquels le CPE est un chef d'orchestre :
1. **Les micro-alliances (internes à l'école)** : binôme enseignant / CPE, tutorat adulte-élève, coopération entre pairs.
2. **Les méso-alliances (école - famille - professionnels médico-sociaux)** : alliance de coéducation avec les parents, GPDS, travail avec le PsyEN, l'infirmier, l'AS, le SESSAD.
3. **Les macro-alliances (école - territoire - partenaires externes)** : liens avec les associations d'éducation populaire, clubs sportifs, collectivités locales, **Cités éducatives**, Missions Locales, PJJ, ASE.
*Enjeu pour le CPE : passer d'une logique négative (« lutter contre le décrochage ») à une logique positive et préventive (« cultiver la **persévérance scolaire** et le sentiment d'appartenance à l'établissement »).*`,
    keywords: ['Alliances éducatives (Gilles, Potvin, Tièche Christinat)', 'Micro-alliances, Méso-alliances, Macro-alliances', 'Persévérance scolaire et sentiment d’appartenance', 'Tutorat et adulte référent', 'Ouverture sur le territoire'],
    qcm: {
      options: [
        'La coopération structurée aux niveaux interne (équipe éducative), familial/médico-social (coéducation, GPDS) et territorial (associations, collectivités, Missions Locales) pour développer le sentiment d’appartenance et la persévérance scolaire de l’élève',
        'La fusion administrative de plusieurs collèges pour réduire le nombre de CPE',
        'Un contrat signé uniquement entre deux élèves pour partager leurs devoirs',
        'La délégation complète du suivi des élèves en difficulté à des entreprises privées'
      ],
      correctIndex: 0,
      explanation: 'Le concept scientifique d’alliances éducatives (micro, méso, macro) offre un cadre théorique très valorisé dans les dissertations de CPE pour penser le travail collectif, la coéducation et les partenariats au service de la persévérance scolaire.'
    },
    source: {
      title: 'Jean-Luc Gilles, Pierre Potvin & Chantal Tièche Christinat, Les alliances éducatives pour lutter contre le décrochage scolaire (Peter Lang)',
      type: 'auteur',
      summary: 'Référence scientifique majeure sur les 3 niveaux d’alliances éducatives favorisant la persévérance scolaire.'
    }
  }
];
