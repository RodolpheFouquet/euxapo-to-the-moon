import { StudyCard } from '../types';

export const CARDS_PART_2: StudyCard[] = [
  // ===========================================================================
  // PILIER 3 : FONCTIONNEMENT DE L'EPLE, INSTANCES & DISCIPLINE (13 cartes)
  // ===========================================================================
  {
    id: 'eple-01',
    category: 'eple-instances',
    subTheme: 'Statut juridique de l’EPLE (Décret de 1985)',
    difficulty: 1,
    question: 'Qu’est-ce qu’un EPLE (créé par les lois de décentralisation de 1982-1983 et le décret du 30 août 1985) et quelle est sa gouvernance ?',
    answer: `Un **EPLE (Établissement Public Local d'Enseignement)** — collège, lycée général/technologique, lycée professionnel, EREA — est une **personne morale de droit public** dotée de la personnalité juridique et d'une **autonomie pédagogique, éducative, administrative et financière** (Art. L421-1 du Code de l'éducation).
- **L'organe exécutif** : Le **chef d'établissement** (Principal en collège, Proviseur en lycée), qui a une **double casquette** :
  1. **Représentant de l'État** au sein de l'établissement (garant de la politique éducative nationale, de l'ordre public et de la sécurité).
  2. **Exécutif de l'EPLE** : il préside le Conseil d'Administration (CA), prépare et exécute ses délibérations et est l'ordonnateur des dépenses.
- **L'organe délibérant** : Le **Conseil d'Administration (CA)**.
- **La collectivité territoriale de rattachement** (propriétaire des locaux, responsable de l'entretien, de l'équipement, de la restauration et des personnels ATTEE) : le **Département** pour les collèges, la **Région** pour les lycées.`,
    keywords: ['Décret du 30 août 1985', 'Article L421-1 du Code de l’éducation', 'Autonomie pédagogique et éducative', 'Double casquette du chef d’établissement', 'Département (collège) / Région (lycée)'],
    qcm: {
      options: [
        'Une personne morale de droit public dotée d’une autonomie administrative, financière, pédagogique et éducative, dirigée par le chef d’établissement (représentant de l’État et exécutif du CA) et rattachée au Département (collège) ou à la Région (lycée)',
        'Une entreprise privée gérée par le maire de la commune qui recrute directement les professeurs et les CPE',
        'Un service déconcentré sans aucune autonomie ni budget propre',
        'Un établissement rattaché à la Région pour les collèges et à la Commune pour les lycées'
      ],
      correctIndex: 0,
      explanation: 'Créé par les lois Defferre (1982-1983) et organisé par le décret n° 85-924 du 30 août 1985 (codifié aux articles L421-1 et suivants), l’EPLE dispose d’une autonomie pédagogique et éducative qui s’incarne dans son projet d’établissement.'
    },
    source: {
      title: 'Décret n° 85-924 du 30 août 1985 relatif aux EPLE (codifié aux articles L421-1 et R421-1 du Code de l’éducation)',
      type: 'decret',
      summary: 'Texte fondateur de l’organisation administrative, pédagogique et financière des collèges et lycées.',
      url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000502418'
    }
  },
  {
    id: 'eple-02',
    category: 'eple-instances',
    subTheme: 'Le Conseil d’Administration (CA) et la Commission Permanente',
    difficulty: 2,
    question: 'Quelle est la composition tripartite du Conseil d’Administration (CA) d’un EPLE et quelles sont ses attributions principales ?',
    answer: `1. **Composition tripartite équilibrée (1/3 - 1/3 - 1/3)** (24 ou 30 membres en général, 24 en collège de moins de 600 élèves) :
   - **1/3 de représentants de l'administration, des collectivités territoriales et personnalités qualifiées** (Chef d'établissement, adjoint, adjoint-gestionnaire, **CPE le plus ancien** membre de droit, élus collectivités...).
   - **1/3 de représentants élus des personnels** d'enseignement, d'éducation (CPE/AED) et ATSS/ATTEE.
   - **1/3 de représentants élus des usagers** (parents d'élèves et élèves délégués).
2. **Attributions principales du CA (Art. L421-4)** :
   - Il vote le **projet d'établissement**, le **règlement intérieur**, le **budget** et le compte financier, la répartition de la **DGH (Dotation Globale Horaire)**, le programme annuel du CESCE et les conventions/sorties scolaires.
3. **La Commission Permanente (CP)** : instance tripartite restreinte qui instruit obligatoirement les questions relevant de l'**autonomie pédagogique et éducative** (DGH, règlement intérieur, projet d'établissement) avant leur passage au CA.`,
    keywords: ['Composition tripartite (1/3, 1/3, 1/3)', 'CPE membre de droit (le plus ancien)', 'Article L421-4 du Code de l’éducation', 'Vote du projet d’établissement et du règlement intérieur', 'Commission Permanente (CP)'],
    qcm: {
      options: [
        'Une composition tripartite (1/3 administration & collectivités, 1/3 personnels, 1/3 parents & élèves) où siège de droit le CPE (ou le plus ancien des CPE) ; il adopte le projet d’établissement, le règlement intérieur et le budget',
        'Une instance composée exclusivement d’enseignants où ni les élèves, ni les parents, ni le CPE ne peuvent siéger',
        'Une commission qui se réunit uniquement pour prononcer les exclusions définitives d’élèves',
        'Une instance présidée par le président du conseil régional'
      ],
      correctIndex: 0,
      explanation: 'Le CA est l’organe délibérant tripartite de l’EPLE. Le CPE (ou le CPE ayant le plus d’ancienneté s’ils sont plusieurs, en sus d’éventuels CPE élus au titre des personnels) y siège de droit au titre de l’administration.'
    },
    source: {
      title: 'Code de l’éducation - Articles L421-4 et R421-14 à R421-20',
      type: 'code',
      summary: 'Définit la composition tripartite et les compétences délibératives du Conseil d’Administration.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006524958'
    }
  },
  {
    id: 'eple-03',
    category: 'eple-instances',
    subTheme: 'Le Règlement Intérieur de l’EPLE',
    difficulty: 1,
    question: 'Quelles sont la nature juridique et la structure obligatoire du règlement intérieur d’un EPLE (Circulaire n° 2014-059 du 27 mai 2014) ?',
    answer: `Le **règlement intérieur** adopté par le Conseil d'Administration est un **acte administratif réglementaire** qui a une double dimension **juridique et éducative** :
1. **Il s'inscrit dans la hiérarchie des normes** : il ne peut jamais contredire la loi, la Constitution ou les conventions internationales (ex: CIDE).
2. **Son contenu obligatoire (Art. R421-5 du Code de l'éducation & circulaire du 27 mai 2014)** :
   - Un préambule rappelant les **valeurs et principes de la République** (dont la laïcité, avec la **Charte de la laïcité** annexée).
   - Les règles d'organisation et de fonctionnement de l'établissement (horaires, sécurité, usage des locaux, demi-pension).
   - Les **droits et obligations des élèves** (assiduité, respect, liberté d'expression, interdiction du téléphone portable en collège - loi du 3 août 2018).
   - Le régime des **punitions scolaires et des sanctions disciplinaires** ainsi que les **mesures de prévention, d'accompagnement et de responsabilisation**.
   - Les modalités de relation avec les familles.`,
    keywords: ['Acte réglementaire voté en CA', 'Circulaire n° 2014-059 du 27 mai 2014', 'Article R421-5 du Code de l’éducation', 'Droits et obligations des élèves', 'Échelle des punitions et sanctions'],
    juryTip: 'Rappelle toujours que le règlement intérieur n’est pas un simple catalogue d’interdits : c’est un contrat éducatif et citoyen qui protège les droits de chacun et que le CPE fait réviser régulièrement avec les instances élèves (CVC/CVL) avant vote en CA.',
    qcm: {
      options: [
        'C’est un acte réglementaire voté par le CA, respectant la hiérarchie des normes, qui définit les règles de vie, les droits et obligations des élèves, les punitions/sanctions et les mesures de prévention et de responsabilisation',
        'C’est un document interne rédigé par le CPE seul qui peut déroger au Code de l’éducation si le quartier est difficile',
        'C’est un contrat commercial que les parents peuvent refuser d’appliquer s’ils ne l’ont pas signé',
        'Il ne contient que la liste des sanctions sans jamais mentionner les droits des élèves'
      ],
      correctIndex: 0,
      explanation: 'Le règlement intérieur (Art. R421-5 et circulaire du 27 mai 2014) est un acte administratif unilatéral voté en CA : il s’impose à tous dès son adoption et sa publication (même si un parent refuse de le signer), dans le strict respect de la loi.'
    },
    source: {
      title: 'Circulaire n° 2014-059 du 27 mai 2014 - Application de la règle, mesures de prévention et sanctions & Art. R421-5',
      type: 'circulaire',
      summary: 'Cadre de référence pour l’élaboration et la dimension éducative du règlement intérieur.',
      url: 'https://www.education.gouv.fr/bo/14/Hebdo22/MENE1406573C.htm'
    }
  },
  {
    id: 'eple-04',
    category: 'eple-instances',
    subTheme: 'Distinction Punitions scolaires vs Sanctions disciplinaires',
    difficulty: 1,
    question: 'Quelle est la distinction juridique et éducative exacte entre une « punition scolaire » et une « sanction disciplinaire » ?',
    answer: `Cette distinction fondamentale (posée dès la circulaire de 2000 et réaffirmée par les **circulaires n° 2014-059 du 27 mai 2014** et **n° 2019-122 du 3 septembre 2019**) structure tout le droit disciplinaire en EPLE :
1. **Les punitions scolaires** :
   - **Nature** : Mesures d'ordre intérieur à caractère éducatif prises en réponse à des **manquements mineurs** aux obligations des élèves et aux perturbations dans la vie de la classe ou de l'établissement.
   - **Qui peut les prononcer ?** Les personnels de direction, d'éducation (CPE), d'enseignement, et de surveillance (AED, sur proposition ou selon le règlement intérieur).
   - **Exemples** (prévus au RI) : inscription sur le carnet, excuse publique ou écrite, devoir supplémentaire, retenue, exclusion ponctuelle d'un cours (exceptionnelle et obligatoirement accompagnée d'un rapport écrit au chef d'établissement/CPE).
   - **Recours** : Non susceptibles de recours devant le tribunal administratif (mesures d'ordre intérieur).
2. **Les sanctions disciplinaires** :
   - **Nature** : Décisions administratives prises en réponse à des **manquements graves ou répétés** aux obligations des élèves (notamment atteintes aux personnes et aux biens).
   - **Qui peut les prononcer ?** **Exclusivement le chef d'établissement ou le conseil de discipline** (jamais le CPE ni un enseignant).
   - **Recours** : Susceptibles de recours contentieux devant le juge administratif.`,
    keywords: ['Circulaire du 27 mai 2014', 'Punitions = mesures d’ordre intérieur (manquements mineurs)', 'Sanctions = décisions administratives (manquements graves)', 'Compétence exclusive Chef d’établissement / Conseil de discipline', 'Exclusion ponctuelle de cours exceptionnelle'],
    juryTip: 'Piège éliminatoire à l’oral : un CPE ne prononce JAMAIS une sanction disciplinaire (avertissement, blâme, exclusion temporaire, mesure de responsabilisation). Le CPE peut prononcer une punition scolaire, instruire un dossier et conseiller le chef d’établissement, mais seul le chef d’établissement (ou le conseil de discipline) prononce une sanction !',
    qcm: {
      options: [
        'Les punitions scolaires (manquements mineurs) peuvent être prononcées par les enseignants, CPE ou direction ; les sanctions disciplinaires (manquements graves) relèvent exclusivement du chef d’établissement ou du conseil de discipline',
        'Le CPE a le pouvoir légal de prononcer seul une exclusion temporaire de 3 jours ou un avertissement officiel au dossier',
        'Les enseignants peuvent prononcer un blâme ou exclure un élève de leur cours pour tout le trimestre',
        'Il n’existe aucune différence juridique entre une heure de retenue et une exclusion définitive'
      ],
      correctIndex: 0,
      explanation: 'Selon l’article R511-13 et R511-14 du Code de l’éducation, seuls le chef d’établissement et le conseil de discipline détiennent le pouvoir disciplinaire de prononcer une sanction. Le CPE peut donner une punition scolaire.'
    },
    source: {
      title: 'Circulaire n° 2014-059 du 27 mai 2014 & Code de l’éducation (Articles R511-12 à R511-14)',
      type: 'circulaire',
      summary: 'Distingue strictement le régime juridique des punitions scolaires et des sanctions disciplinaires.'
    }
  },
  {
    id: 'eple-05',
    category: 'eple-instances',
    subTheme: 'L’échelle officielle des 6 sanctions disciplinaires',
    difficulty: 1,
    question: 'Quelle est la liste exhaustive des 6 sanctions disciplinaires prévues par l’article R511-13 du Code de l’éducation (suite au décret du 30 août 2019) ?',
    answer: `En vertu du principe de légalité, seules les **6 sanctions disciplinaires** limitativement énumérées à **l'article R511-13 du Code de l'éducation** (modifié par le décret n° 2019-906 du 30 août 2019) peuvent être prononcées :
1. **L'avertissement** (effacé du dossier administratif à l'issue de l'année scolaire).
2. **Le blâme** (effacé du dossier à l'issue de l'année scolaire suivant celle du prononcé).
3. **La mesure de responsabilisation** (exécutée dans l'enceinte de l'établissement ou non, en dehors des heures d'enseignement, pour une durée maximale de **20 heures**, avec accord de l'élève et de son représentant légal s'il est mineur).
4. **L'exclusion temporaire de la classe** (pendant laquelle l'élève est accueilli dans l'établissement ; durée maximale de **8 jours**).
5. **L'exclusion temporaire de l'établissement** ou de l'un de ses services annexes (demi-pension, internat) (durée maximale de **8 jours**).
6. **L'exclusion définitive de l'établissement** ou de l'un de ses services annexes (qui ne peut être prononcée **que par le conseil de discipline**).
*Note : Toute sanction peut être assortie d'un **sursis total ou partiel** (le décret de 2019 a étendu le sursis à l'avertissement et au blâme).*`,
    keywords: ['Article R511-13 du Code de l’éducation', 'Décret du 30 août 2019', 'Avertissement et Blâme', 'Mesure de responsabilisation (max 20h)', 'Exclusion temporaire (max 8 jours) et Exclusion définitive'],
    qcm: {
      options: [
        '1. Avertissement / 2. Blâme / 3. Mesure de responsabilisation (max 20h) / 4. Exclusion temporaire de la classe (max 8 jours) / 5. Exclusion temporaire de l’établissement (max 8 jours) / 6. Exclusion définitive',
        '1. Heure de colle / 2. Copie de 500 lignes / 3. Baisse de la moyenne générale / 4. Exclusion de 30 jours',
        '1. Avertissement oral / 2. Amende financière payée par les parents / 3. Travaux forcés pendant les cours',
        '1. Exclusion temporaire de 15 jours décidée par le CPE / 2. Redoublement disciplinaire'
      ],
      correctIndex: 0,
      explanation: 'L’article R511-13 du Code de l’éducation fixe limitativement ces 6 sanctions. Le chef d’établissement peut prononcer seul les 5 premières ; seule l’exclusion définitive relève exclusivement du conseil de discipline.'
    },
    source: {
      title: 'Code de l’éducation - Article R511-13 & Décret n° 2019-906 du 30 août 2019',
      type: 'code',
      summary: 'Énumère les 6 sanctions disciplinaires légales, leurs durées maximales et les délais d’effacement du dossier.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039002532'
    }
  },
  {
    id: 'eple-06',
    category: 'eple-instances',
    subTheme: 'Les 4 grands principes du droit disciplinaire',
    difficulty: 1,
    question: 'Quels sont les 4 grands principes généraux du droit qui encadrent obligatoirement toute procédure disciplinaire en EPLE ?',
    answer: `Depuis la réforme de juillet 2000 et la circulaire n° 2014-059 du 27 mai 2014, les procédures disciplinaires sont soumises aux **4 principes généraux du droit** :
1. **Le principe de légalité des sanctions et des procédures** (*Nulla poena sine lege*) : on ne peut prononcer qu'une punition ou une sanction explicitement prévue par le Code de l'éducation et inscrite au règlement intérieur.
2. **Le principe du contradictoire** : avant toute décision, l'élève (et ses représentants légaux s'il est mineur) doit être informé des faits qui lui sont reprochés, pouvoir consulter son dossier et présenter sa défense (délai minimum de **2 jours ouvrables** pour une sanction du chef d'établissement, **5 jours** avant un conseil de discipline).
3. **Le principe de proportionnalité** : la sanction doit être graduée et adaptée à la gravité du manquement commis.
4. **Le principe d'individualisation** : toute sanction est individuelle (prise en compte de la personnalité, de l'âge et du contexte de l'élève). **Les punitions ou sanctions collectives sont strictement interdites**, tout comme la **double peine** (*Non bis in idem*) et la **baisse de note pour motif comportemental (zéro de conduite interdit)**.`,
    keywords: ['Principe de légalité', 'Principe du contradictoire', 'Principe de proportionnalité', 'Principe d’individualisation (interdiction des punitions collectives)', 'Interdiction du zéro de conduite et de la double peine'],
    qcm: {
      options: [
        'Légalité, Contradictoire, Proportionnalité et Individualisation (avec interdiction absolue des punitions collectives et du zéro de conduite)',
        'Exemplarité collective, Automaticité aveugle, Secret du dossier et Double sanction',
        'Punition de toute la classe tant que le coupable ne s’est pas dénoncé',
        'Retrait de 5 points sur la moyenne de mathématiques en cas de bavardage en permanence'
      ],
      correctIndex: 0,
      explanation: 'Les 4 principes du droit disciplinaire (légalité, contradictoire, proportionnalité, individualisation) garantissent l’État de droit à l’École et donnent à la sanction sa légitimité éducative.'
    },
    source: {
      title: 'Circulaire n° 2014-059 du 27 mai 2014 & Code de l’éducation (Article R511-12)',
      type: 'circulaire',
      summary: 'Détaille les 4 principes juridiques et éducatifs encadrant les punitions et sanctions.'
    }
  },
  {
    id: 'eple-07',
    category: 'eple-instances',
    subTheme: 'La mesure de responsabilisation et la sanction éducative',
    difficulty: 2,
    question: 'Qu’est-ce que la « mesure de responsabilisation » et pourquoi incarne-t-elle le mieux la philosophie de la sanction éducative ?',
    answer: `Créée par le décret du 24 juin 2011 (Art. R511-13 du Code de l'éducation), la **mesure de responsabilisation** (3e niveau de l'échelle des sanctions) consiste à participer, **en dehors des heures d'enseignement**, à des activités de solidarité, culturelles ou de formation à des fins éducatives, ou à l'exécution d'une tâche visant à réparer le préjudice causé :
- **Durée maximale** : **20 heures**.
- **Lieux** : Au sein de l'établissement ou à l'extérieur (association, collectivité locale, service public) via une **convention de partenariat** approuvée en CA.
- **Engagement de l'élève** : Elle nécessite l'accord écrit de l'élève (et de son représentant légal s'il est mineur). En cas de refus ou de renoncement, le chef d'établissement prononce une sanction de substitution (souvent utilisée comme alternative constructive à une exclusion temporaire).
- **Intérêt éducatif pour le CPE** : Elle évite la déscolarisation liée à l'exclusion temporaire, donne du sens à la réparation (référence à **Eirick Prairat**) et valorise l'utilité sociale de l'élève.`,
    keywords: ['Mesure de responsabilisation', 'Maximum 20 heures hors heures de cours', 'Alternative à l’exclusion temporaire', 'Accord de l’élève et de sa famille', 'Convention avec association ou collectivité'],
    qcm: {
      options: [
        'Une sanction disciplinaire (max 20h hors temps de cours, dans l’EPLE ou au sein d’une association/collectivité partenaire, avec l’accord de l’élève et de sa famille) visant la réparation, la solidarité et la réflexion plutôt que l’exclusion sèche',
        'Une punition consistant à nettoyer les toilettes de l’établissement pendant les heures de cours de français',
        'Une amende financière versée par l’élève à la caisse de la Maison des Lycéens',
        'Une mesure imposée sans l’accord des parents pouvant durer 100 heures pendant les grandes vacances'
      ],
      correctIndex: 0,
      explanation: 'Prévue à l’article R511-13 (I, 3°), la mesure de responsabilisation (max 20h hors heures d’enseignement) permet de substituer un temps d’engagement réparateur et citoyen à une exclusion temporaire.'
    },
    source: {
      title: 'Code de l’éducation - Article R511-13 & Circulaire n° 2014-059 du 27 mai 2014',
      type: 'code',
      summary: 'Définit le cadre juridique et éducatif de la mesure de responsabilisation.'
    }
  },
  {
    id: 'eple-08',
    category: 'eple-instances',
    subTheme: 'Le Conseil de discipline et les réformes de 2019 et 2023',
    difficulty: 2,
    question: 'Quelle est la composition du Conseil de discipline (14 membres), quand sa saisine est-elle obligatoire, et qu’a apporté le décret du 16 août 2023 ?',
    answer: `1. **Composition du Conseil de discipline (14 membres - Art. R511-20)** :
   - **4 membres de l'administration** : Chef d'établissement (président), son adjoint, un **CPE** (élu par le CA sur proposition du chef d'établissement), l'adjoint-gestionnaire.
   - **5 représentants élus des personnels** : 4 représentants des personnels d'enseignement et d'éducation + 1 représentant des personnels ATSS/ATTEE.
   - **5 représentants élus des usagers** : 3 parents d'élèves + 2 élèves en collège (ou 2 parents + 3 élèves en lycée).
2. **Cas d'engagement obligatoire d'une procédure disciplinaire (Art. D511-25, modifié par les décrets de 2014, 2019 et du 16 août 2023)** :
   - Le chef d'établissement est **tenu d'engager une procédure disciplinaire** (convocation du conseil de discipline ou sanction) en cas de :
     a) **Violence physique** à l'encontre d'un membre du personnel (saisine obligatoire du conseil de discipline).
     b) **Acte grave** à l'encontre d'un membre du personnel ou d'un élève (notamment **harcèlement et cyberharcèlement**, y compris envers un élève d'un **autre établissement** depuis le **décret n° 2023-782 du 16 août 2023**).
     c) **Violence verbale** ou atteinte grave aux **valeurs de la République / principe de laïcité** (ajout du décret de 2023).`,
    keywords: ['14 membres (dont 1 CPE)', 'Article R511-20 et D511-25 du Code de l’éducation', 'Décret n° 2023-782 du 16 août 2023', 'Atteintes aux valeurs de la République et harcèlement inter-établissements', 'Délai de convocation de 5 jours'],
    qcm: {
      options: [
        'Il compte 14 membres (dont le CPE désigné par le CA) ; le décret du 16 août 2023 impose l’engagement d’une procédure disciplinaire en cas d’atteinte grave aux valeurs de la République/laïcité ou de harcèlement (même envers un élève d’un autre établissement)',
        'Il est présidé par le CPE et composé uniquement de 3 professeurs principaux',
        'Un élève qui cyberharcèle un camarade scolarisé dans un autre collège ne peut jamais être sanctionné par son propre établissement',
        'Le vote du conseil de discipline se fait à main levée devant le public'
      ],
      correctIndex: 0,
      explanation: 'Le conseil de discipline comporte 14 membres (vote à bulletin secret). Le décret n° 2023-782 du 16 août 2023 permet désormais de sanctionner un élève auteur de cyberharcèlement contre un élève d’un autre établissement et rend la procédure disciplinaire obligatoire en cas d’atteinte aux valeurs de la République.'
    },
    source: {
      title: 'Code de l’éducation (Articles R511-20 à D511-25) & Décret n° 2023-782 du 16 août 2023',
      type: 'decret',
      summary: 'Actualise les règles de fonctionnement du conseil de discipline et la réponse aux atteintes à la laïcité et au harcèlement.',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047974857'
    }
  },
  {
    id: 'eple-09',
    category: 'eple-instances',
    subTheme: 'La Commission Éducative',
    difficulty: 2,
    question: 'Quel est le rôle de la Commission éducative (créée en 2011, Art. R511-19-1 du Code de l’éducation) et quelle est la place du CPE en son sein ?',
    answer: `Instituée par le décret du 24 juin 2011 (**Art. R511-19-1 du Code de l'éducation**), la **commission éducative** est une instance de **régulation, de prévention et de médiation** (et **non** une instance disciplinaire : elle ne prononce **aucune sanction disciplinaire**) :
1. **Ses missions** :
   - Examiner la situation d'un élève dont le comportement est inadapté aux règles de vie dans l'établissement et qui ne répond pas aux punitions ou rappels à l'ordre.
   - Favoriser la recherche d'une **réponse éducative personnalisée** (engagement écrit de l'élève, contrat de suivi, tutorat) en associant l'élève et ses parents dans une démarche de coéducation avant d'en arriver au conseil de discipline.
   - Assurer le suivi de l'application des mesures de prévention, d'accompagnement et des mesures de responsabilisation.
2. **Sa composition** (arrêtée par le CA et inscrite au règlement intérieur) :
   - Présidée par le chef d'établissement (ou son représentant, souvent le **CPE** par délégation), elle comprend au moins un représentant des parents d'élèves et des personnels (dont le **CPE**, acteur central de sa préparation et du suivi des engagements pris).`,
    keywords: ['Article R511-19-1 du Code de l’éducation', 'Instance de régulation et de prévention', 'Ne prononce aucune sanction disciplinaire', 'Réponse éducative personnalisée', 'Coéducation et responsabilisation'],
    juryTip: 'Insiste bien sur le fait que la commission éducative n’est PAS un "mini-conseil de discipline" : c’est un outil d’évitement du conseil de discipline, centré sur l’écoute, la coéducation avec la famille et l’accompagnement éducatif coordonné par le CPE.',
    qcm: {
      options: [
        'C’est une instance de régulation et d’accompagnement (qui ne prononce pas de sanction disciplinaire) chargée d’élaborer avec l’élève et sa famille une réponse éducative personnalisée face à des comportements inadaptés',
        'C’est un tribunal interne habilité à prononcer des exclusions définitives plus rapidement que le conseil de discipline',
        'C’est une réunion réservée aux enseignants sans la présence de l’élève ni de ses parents',
        'Elle a été supprimée par la réforme de 2019'
      ],
      correctIndex: 0,
      explanation: 'L’article R511-19-1 du Code de l’éducation fait de la commission éducative un dispositif de prévention, de dialogue et de suivi éducatif individualisé en amont ou en alternative à la procédure disciplinaire.'
    },
    source: {
      title: 'Code de l’éducation - Article R511-19-1 & Circulaire n° 2014-059 du 27 mai 2014',
      type: 'code',
      summary: 'Définit les missions éducatives et préventives de la commission éducative.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000024249129'
    }
  },
  {
    id: 'eple-10',
    category: 'eple-instances',
    subTheme: 'Le CESCE (Comité d’Éducation à la Santé, à la Citoyenneté et à l’Environnement)',
    difficulty: 2,
    question: 'Qu’est-ce que le CESCE, pourquoi a-t-il remplacé le CESC en 2019 et quel est le rôle stratégique du CPE dans cette instance ?',
    answer: `Le **CESCE (Comité d'Éducation à la Santé, à la Citoyenneté et à l'Environnement)** est régi par l'article L421-8 et R421-46 du Code de l'éducation :
1. **Évolution (Loi du 26 juillet 2019 & Circulaire du 27 août 2019 sur la transition écologique)** :
   - L'ancien CESC (créé en 1998/2006) est devenu le **CESCE** en intégrant un 3e pilier : **l'Éducation au Développement Durable (EDD) et à l'Environnement** (en appui sur les **éco-délégués**, rendus obligatoires dans chaque classe de collège et lycée).
2. **Ses 4 grandes missions (Circulaire n° 2016-114 du 10 août 2016)** :
   - Contribuer à l'éducation à la citoyenneté et à la transmission des valeurs de la République.
   - Préparer le plan de prévention de la violence et du harcèlement (en lien avec le programme **pHARe**).
   - Proposer des actions pour aider les parents en difficulté et renforcer la coéducation.
   - Définir un programme d'éducation à la santé, à la sexualité (EVARS), à la prévention des conduites addictives et au développement durable.
3. **Rôle du CPE** : Le CPE est la **cheville ouvrière** du CESCE aux côtés du chef d'établissement, de l'infirmier(ère) et de l'assistant(e) de service social : il réalise le **diagnostic de climat scolaire**, coordonne les partenaires extérieurs, mobilise les élus élèves (CVC/CVL, éco-délégués) et évalue les actions pour éviter l'empilement d'interventions ponctuelles sans suivi.`,
    keywords: ['CESCE (Santé, Citoyenneté, Environnement)', 'Circulaire du 10 août 2016', 'Éco-délégués et EDD (2019)', 'Diagnostic partagé et évaluation des actions', 'Articulation Parcours Citoyen et Parcours Santé'],
    qcm: {
      options: [
        'Le CESCE pilote les actions d’éducation à la santé, à la citoyenneté, à la prévention des violences/harcèlement et au développement durable (EDD) en cohérence avec le projet d’établissement ; le CPE en est un animateur central',
        'Le CESCE est une instance chargée de voter le budget de la cantine et de noter les professeurs de SVT',
        'Le « E » final de CESCE signifie « Exclusion des élèves perturbateurs »',
        'Le CPE n’est pas membre du CESCE qui est réservé aux médecins scolaires'
      ],
      correctIndex: 0,
      explanation: 'Le CESCE (Art. R421-46 et circulaire du 10 août 2016 enrichie en 2019 du volet Environnement) fédère autour du chef d’établissement, du CPE et du pôle médico-social les partenaires et les élèves pour construire une politique cohérente de prévention et de citoyenneté.'
    },
    source: {
      title: 'Code de l’éducation (Article R421-46) & Circulaire n° 2016-114 du 10 août 2016 relative au CESC/CESCE',
      type: 'circulaire',
      summary: 'Cadre de gouvernance de la politique éducative de santé, citoyenneté et développement durable en EPLE.',
      url: 'https://www.education.gouv.fr/bo/16/Hebdo30/MENE1618625C.htm'
    }
  },
  {
    id: 'eple-11',
    category: 'eple-instances',
    subTheme: 'Les instances de démocratie scolaire : CVC, CVL et MDL/FSE',
    difficulty: 2,
    question: 'Comment fonctionnent le CVC (au collège) et le CVL (au lycée), et comment s’articulent-ils avec le FSE et la MDL ?',
    answer: `1. **Le CVC (Conseil de la Vie Collégienne)** :
   - Rendu obligatoire dans tous les collèges par le **décret du 10 novembre 2016** (Art. R421-45-1).
   - Sa composition et son fonctionnement sont souples (fixés par le CA) pour favoriser l'engagement des collégiens (aménagement des espaces, bien-être, climat scolaire, projets citoyens).
2. **Le CVL (Conseil des délégués pour la Vie Lycéenne)** :
   - Créé par le décret du 18 juillet 2000 (Art. R421-43) : instance paritaire consultative présidée par le proviseur (avec un **vice-président lycéen** élu, qui présente les avis du CVL au CA).
   - Composé de **10 lycéens élus** au suffrage universel direct pour 2 ans (renouvelés par moitié chaque année) et de **10 adultes** (5 personnels d'enseignement/éducation dont le CPE + 3 ATSS + 2 parents) à voix consultative.
   - Il est **obligatoirement consulté** sur l'organisation du temps scolaire, le règlement intérieur, la restauration, la santé/sécurité, l'accompagnement personnalisé et l'orientation.
3. **FSE (Foyer Socio-Éducatif en collège) & MDL (Maison des Lycéens en lycée)** :
   - Ce sont des **associations loi 1901** distinctes de l'EPLE. La **MDL** (circulaire de 2010, loi du 27 janvier 2017) est gérée et présidée directement par les lycéens dès **16 ans** pour développer leur autonomie et leurs projets culturels/solidaires, avec l'accompagnement bienveillant du CPE.`,
    keywords: ['CVC (Décret du 10 novembre 2016)', 'CVL (10 lycéens élus + 10 adultes consultatifs)', 'Vice-président lycéen du CVL', 'Maison des Lycéens (MDL - association loi 1901)', 'Foyer Socio-Éducatif (FSE)'],
    qcm: {
      options: [
        'Le CVC (obligatoire en collège depuis 2016) et le CVL (en lycée, 10 élèves élus + 10 adultes à voix consultative, avec un vice-président élève) sont les instances consultatives de la vie élève ; le FSE et la MDL sont des associations loi 1901 porteuses de projets',
        'Le CVC est réservé aux lycées professionnels et la MDL est présidée obligatoirement par l’adjoint-gestionnaire',
        'Au CVL, seuls les 10 adultes ont le droit de vote tandis que les 10 lycéens n’ont qu’une voix consultative',
        'Le CVC et le CVL ont le pouvoir de voter le budget de l’établissement à la place du CA'
      ],
      correctIndex: 0,
      explanation: 'Attention à la subtilité juridique au CVL : ce sont les 10 lycéens élus qui ont voix délibérative pour formuler les avis du CVL, tandis que les 10 représentants adultes (personnels et parents) y siègent à titre consultatif !'
    },
    source: {
      title: 'Code de l’éducation (Articles R421-43 à R421-45-1) & Décret n° 2016-1530 du 10 novembre 2016 (CVC)',
      type: 'code',
      summary: 'Organise les instances représentatives de la démocratie collégienne et lycéenne.'
    }
  },
  {
    id: 'eple-12',
    category: 'eple-instances',
    subTheme: 'Le Conseil Pédagogique et le Conseil de Classe',
    difficulty: 2,
    question: 'Quelle est la place réglementaire du CPE au sein du Conseil pédagogique et du Conseil de classe ?',
    answer: `1. **Le Conseil pédagogique (créé par la loi Fillon du 23 avril 2005 - Art. L421-5 du Code de l'éducation)** :
   - Présidé par le chef d'établissement, il réunit au moins un professeur principal de chaque niveau, au moins un professeur par champ disciplinaire, **un conseiller principal d'éducation (CPE)** et, le cas échéant, le chef de travaux (DDFPT).
   - Il favorise la concertation entre les enseignants et le CPE sur les dispositifs d'accompagnement des élèves, l'évaluation, la répartition de la DGH (AP, EPI), l'organisation des enseignements et le volet pédagogique du projet d'établissement.
2. **Le Conseil de classe (Art. R421-50 et R421-51)** :
   - Présidé par le chef d'établissement (ou son adjoint), il réunit les enseignants de la classe, **le CPE**, le PsyEN, les personnels médico-sociaux, **2 délégués des élèves** et **2 délégués des parents d'élèves**.
   - **Rôle du CPE** : Le CPE n'est surtout pas là uniquement pour annoncer le nombre d'absences ou de retards ! Il apporte un **éclairage global sur le parcours de l'élève** (investissement citoyen, comportement et socialisation hors classe, facteurs personnels ou familiaux dans le respect de la discrétion professionnelle, préparation de l'instance avec les délégués élèves en amont).`,
    keywords: ['Conseil pédagogique (Art. L421-5, Loi de 2005)', 'CPE membre de droit du Conseil pédagogique', 'Conseil de classe (Art. R421-50)', 'Approche globale de l’élève', 'Préparation et formation des délégués'],
    qcm: {
      options: [
        'Le CPE est membre de droit du conseil pédagogique (Art. L421-5) et du conseil de classe (Art. R421-50), où il croise son expertise éducative avec celle des enseignants pour accompagner globalement chaque élève',
        'Le CPE n’est pas membre du conseil pédagogique qui est strictement réservé aux professeurs agrégés',
        'Au conseil de classe, le rôle réglementaire du CPE se limite à lire le nombre de demi-journées d’absence puis à quitter la salle',
        'Les délégués d’élèves sont exclus du conseil de classe depuis 2019'
      ],
      correctIndex: 0,
      explanation: 'La présence statutaire du CPE au conseil pédagogique (Art. L421-5) et au conseil de classe (Art. R421-50) incarne son association au suivi individuel, à l’évaluation et au projet d’orientation des élèves (Art. 4 du décret de 1970).'
    },
    source: {
      title: 'Code de l’éducation - Articles L421-5 (Conseil pédagogique) et R421-50 à R421-51 (Conseil de classe)',
      type: 'code',
      summary: 'Consacre la participation pleine et entière du CPE aux instances pédagogiques de l’EPLE.',
      url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006524962'
    }
  },
  {
    id: 'eple-13',
    category: 'eple-instances',
    subTheme: 'Mesures conservatoires et sécurité en EPLE',
    difficulty: 3,
    question: 'Quelles sont les deux mesures conservatoires d’interdiction d’accès à l’établissement que peut prendre le chef d’établissement dans l’attente d’une décision disciplinaire ?',
    answer: `Il ne faut pas confondre les **deux mesures conservatoires** (qui **ne sont pas des sanctions**, mais des mesures de police administrative visant à préserver l'ordre et la sérénité dans l'établissement) :
1. **En cas d'engagement d'une procédure devant le conseil de discipline (Art. R511-33 du Code de l'éducation)** :
   - En cas de nécessité, le chef d'établissement peut interdire, à titre conservatoire, l'accès de l'établissement à l'élève **en attendant la comparution de celui-ci devant le conseil de discipline**.
2. **Dans le cadre d'une sanction prononcée par le chef d'établissement seul (Art. R511-14 du Code de l'éducation - issu du décret de 2014/2019)** :
   - En cas de nécessité, le chef d'établissement peut interdire à titre conservatoire l'accès de l'établissement à l'élève pendant le **délai de 2 jours ouvrables** consacré à la procédure contradictoire (durée maximale de **2 jours ouvrables**, ou 3 jours dans certains cas spécifiques liés à la sécurité).
*Rôle du CPE : garantir la continuité pédagogique (transmission des cours) pendant cette mesure conservatoire et préparer sereinement le dossier contradictoire avec la famille.*`,
    keywords: ['Mesure conservatoire ≠ Sanction disciplinaire', 'Article R511-33 (attente du conseil de discipline)', 'Article R511-14 (pendant le délai contradictoire de 2 jours ouvrables)', 'Préservation de l’ordre et de la sécurité', 'Continuité pédagogique'],
    qcm: {
      options: [
        'Une mesure conservatoire n’est pas une sanction : le chef d’établissement peut interdire l’accès de l’EPLE à l’élève soit jusqu’à la tenue du conseil de discipline (Art. R511-33), soit pendant le délai contradictoire de 2 jours ouvrables avant de prononcer lui-même une sanction (Art. R511-14)',
        'La mesure conservatoire est une 7e sanction disciplinaire que le CPE peut prononcer pour une durée de 30 jours',
        'Lorsqu’un élève fait l’objet d’une mesure conservatoire, le conseil de discipline est automatiquement annulé au nom de la non-double peine',
        'Un enseignant peut prononcer une mesure conservatoire d’une semaine contre un élève bavard'
      ],
      correctIndex: 0,
      explanation: 'Puisque la mesure conservatoire est une mesure de sûreté administrative et non une sanction disciplinaire, elle peut être suivie d’une sanction (par le chef d’établissement ou le conseil de discipline) sans violer la règle Non bis in idem (interdiction de la double peine).'
    },
    source: {
      title: 'Code de l’éducation - Articles R511-14 et R511-33',
      type: 'code',
      summary: 'Encadre strictement l’usage des mesures conservatoires par le chef d’établissement.'
    }
  },

  // ===========================================================================
  // PILIER 4 : CLIMAT SCOLAIRE, HARCÈLEMENT & PRÉVENTION (12 cartes)
  // ===========================================================================
  {
    id: 'clim-01',
    category: 'climat-harcelement',
    subTheme: 'Les 7 facteurs du climat scolaire (Éric Debarbieux)',
    difficulty: 1,
    question: 'Comment définir le « climat scolaire » et quels sont les 7 facteurs interdépendants identifiés par la recherche (Éric Debarbieux / Guide ministériel) ?',
    answer: `Le **climat scolaire** désigne la qualité et le caractère de la vie scolaire, reflétant le jugement qu'ont les personnels, les élèves et les parents concernant leur expérience de la vie et du travail au sein de l'école (Cohen, McCabe, Debarbieux).
La démarche nationale d'amélioration du climat scolaire repose sur **7 facteurs systémiques et interdépendants** :
1. **La stratégie d'équipe** (travail collaboratif enseignants / CPE / direction, stabilité et cohésion des adultes).
2. **Les pédagogies et la coopération** (pédagogies coopératives, tutorat, motivation et plaisir d'apprendre).
3. **La justice scolaire** (règles claires, explicitées, justes, appliquées avec équité, cadre sécurisant et bienveillant).
4. **La prévention des violences et du harcèlement** (traitement des micro-violences, programme pHARe, médiation).
5. **La coéducation** (alliance éducative et climat de confiance avec les familles).
6. **Les pratiques partenariales** (ouverture sur le territoire, acteurs médico-sociaux, associatifs, collectivités).
7. **La qualité de vie à l'école** (aménagement des espaces scolaires : cour, sanitaires, demi-pension, foyer, gestion des flux et du temps).`,
    keywords: ['Éric Debarbieux', 'Approche systémique', '7 facteurs du climat scolaire', 'Justice scolaire et stratégie d’équipe', 'Pédagogie coopérative et qualité de vie'],
    juryTip: 'Connaître par cœur les 7 facteurs du climat scolaire est un atout maître au concours CPE : presque tous les sujets d’écrit ou d’oral peuvent être analysés à travers cette grille systémique !',
    qcm: {
      options: [
        '1. Stratégie d’équipe / 2. Pédagogies et coopération / 3. Justice scolaire / 4. Prévention des violences et du harcèlement / 5. Coéducation / 6. Pratiques partenariales / 7. Qualité de vie à l’école',
        '1. Vidéosurveillance / 2. Fouille des sacs / 3. Portiques de sécurité / 4. Exclusions définitives / 5. Suppression des récréations / 6. Notation sévère / 7. Isolement des parents',
        'Uniquement la température des salles de classe et la météo dans la cour de récréation',
        'Deux facteurs uniques : le budget de la région et le niveau social des parents'
      ],
      correctIndex: 0,
      explanation: 'Les travaux d’Éric Debarbieux et de la Délégation ministérielle chargée de la prévention et de la lutte contre les violences en milieu scolaire structurent l’action sur le climat scolaire autour de ces 7 facteurs complémentaires.'
    },
    source: {
      title: 'Éric Debarbieux & Guide ministériel « Agir sur le climat scolaire au collège et au lycée » (MEN)',
      type: 'institutionnel',
      summary: 'Modèle systémique en 7 facteurs pour améliorer durablement le bien-être, la sécurité et la réussite des élèves.',
      url: 'https://www.reseau-canope.fr/climat-scolaire/accueil.html'
    }
  },
  {
    id: 'clim-02',
    category: 'climat-harcelement',
    subTheme: 'Définition scientifique et juridique du harcèlement scolaire',
    difficulty: 1,
    question: 'Quelles sont les 3 caractéristiques qui définissent le harcèlement scolaire (Dan Olweus / Catheline) et quelle est sa qualification juridique depuis la loi du 2 mars 2022 ?',
    answer: `1. **Définition psycho-sociologique (Dan Olweus, Nicole Catheline)** :
   Le harcèlement scolaire (*school bullying*) se définit par une relation triangulaire (**auteur(s) - victime - témoins**) réunissant **3 critères cumulatifs** :
   - **La violence (physique, verbale, psychologique, symbolique ou numérique)** avec intention de nuire ou d'humilier.
   - **La répétition** dans la durée de micro-violences ou d'agressions qui, prises isolément, peuvent paraître anodines aux yeux des adultes.
   - **L'isolement de la victime et l'asymétrie (déséquilibre des forces)** : la victime est placée dans l'incapacité de se défendre seule face au groupe.
2. **Qualification légale (Article L111-6 du Code de l'éducation & Loi n° 2022-299 du 2 mars 2022 dite loi Balanant)** :
   - *« Aucun élève ou étudiant ne doit subir de faits de harcèlement résultant de propos ou comportements, commis au sein de l'établissement d'enseignement ou en marge de la vie scolaire ou universitaire et ayant pour objet ou pour effet de porter atteinte à sa dignité, d'altérer sa santé physique ou mentale ou de dégrader ses conditions d'apprentissage. »*
   - La loi du **2 mars 2022** a créé un **délit spécifique de harcèlement scolaire** dans le Code pénal (Art. 222-33-2-3) et inscrit le **droit à une scolarité sans harcèlement** dans le Code de l'éducation.`,
    keywords: ['Dan Olweus et Nicole Catheline', '3 critères : Violence, Répétition, Isolement / Asymétrie', 'Triade Auteur - Victime - Témoins', 'Loi du 2 mars 2022 (délit de harcèlement scolaire)', 'Article L111-6 du Code de l’éducation'],
    qcm: {
      options: [
        'Il se caractérise par 3 critères (violence, répétition, isolement/asymétrie dans une dynamique de groupe avec témoins) et constitue depuis la loi du 2 mars 2022 un délit pénal spécifique violant le droit à une scolarité sans harcèlement (Art. L111-6)',
        'Tout conflit ponctuel ou dispute unique entre deux amis de force égale est juridiquement qualifié de harcèlement scolaire',
        'Le harcèlement scolaire n’est reconnu par la loi que lorsqu’il y a des coups physiques entraînant une hospitalisation',
        'Le rôle des témoins est neutre et n’a aucune influence sur la dynamique du harcèlement'
      ],
      correctIndex: 0,
      explanation: 'Il est essentiel pour le CPE de distinguer un conflit ponctuel entre pairs d’une situation de harcèlement (répétition, asymétrie, isolement, rôle du groupe témoin), consacrée à l’article L111-6 du Code de l’éducation et par la loi du 2 mars 2022.'
    },
    source: {
      title: 'Loi n° 2022-299 du 2 mars 2022 visant à combattre le harcèlement scolaire & Article L111-6 du Code de l’éducation',
      type: 'loi',
      summary: 'Inscrit le droit à une scolarité sans harcèlement et crée le délit pénal de harcèlement scolaire.',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045287568'
    }
  },
  {
    id: 'clim-03',
    category: 'climat-harcelement',
    subTheme: 'Le programme national pHARe',
    difficulty: 1,
    question: 'Qu’est-ce que le programme pHARe (généralisé aux écoles et collèges en 2021-2022 puis étendu aux lycées en 2023) et comment s’organise-t-il en EPLE ?',
    answer: `Le programme **pHARe** (*Programme de lutte contre le Harcèlement à l'École*) est un plan global de prévention et de traitement des situations de harcèlement reposant sur **8 piliers** (mesurer le climat scolaire, prévenir, former une communauté protectrice, intervenir efficacement, associer les parents et partenaires, mobiliser les instances CVC/CVL/CESCE, suivre l'impact, mettre à disposition une plateforme dédiée).
Concrètement, dans chaque collège et lycée, il s'appuie sur :
1. **Une équipe ressource pHARe** d'au moins **5 personnels formés** (dont le CPE, des enseignants, l'infirmier(ère), un AED...) chargée d'appliquer le **protocole national de prise en charge des situations d'intimidation** (souvent via la **Méthode de la Préoccupation Partagée - MPP**).
2. **Des élèves ambassadeurs « Non au harcèlement »** (au moins 10 par établissement), formés et accompagnés par le CPE pour sensibiliser leurs pairs, repérer les signes d'isolement et alerter les adultes.
3. **10 heures annuelles d'apprentissage et de sensibilisation** pour les élèves + participation aux temps forts nationaux (Journée nationale NAH en novembre, prix « Non au harcèlement », passation de la grille d'auto-évaluation en novembre).`,
    keywords: ['Programme pHARe (écoles, collèges et lycées)', 'Équipe ressource de 5 professionnels formés', 'Élèves ambassadeurs Non au harcèlement', 'Protocole de prise en charge et MPP', '10 heures annuelles de prévention'],
    qcm: {
      options: [
        'C’est le programme national obligatoire dans les écoles, collèges et lycées combinant une équipe ressource de personnels formés au protocole de traitement, des élèves ambassadeurs, 10h annuelles de prévention et l’implication des familles',
        'C’est un dispositif facultatif réservé aux écoles maternelles privées',
        'C’est un logiciel qui exclut automatiquement les élèves signalés sans entretien préalable',
        'Dans le programme pHARe, les élèves ambassadeurs sont chargés de punir et de convoquer eux-mêmes les élèves harceleurs'
      ],
      correctIndex: 0,
      explanation: 'Attention à la posture des élèves ambassadeurs : ils sont des pairs sensibilisateurs et des "veilleurs" bienveillants qui alertent les adultes, mais le traitement de la situation de harcèlement relève exclusivement de l’équipe ressource adulte (dont le CPE).'
    },
    source: {
      title: 'Circulaire du 8 novembre 2021 & Plan interministériel de lutte contre le harcèlement à l’école (septembre 2023)',
      type: 'institutionnel',
      summary: 'Généralise le programme pHARe des écoles jusqu’aux lycées.',
      url: 'https://www.education.gouv.fr/non-au-harcelement/phare-un-programme-de-lutte-contre-le-harcelement-l-ecole-323435'
    }
  },
  {
    id: 'clim-04',
    category: 'climat-harcelement',
    subTheme: 'La Méthode de la Préoccupation Partagée (MPP - Anatol Pikas)',
    difficulty: 2,
    question: 'En quoi consiste la « Méthode de la Préoccupation Partagée » (MPP / méthode Pikas, développée en France par Jean-Pierre Bellon et Bertrand Gardette) ?',
    answer: `Développée par le psychologue suédois **Anatol Pikas** et adaptée en France par **Jean-Pierre Bellon et Bertrand Gardette** au sein du programme pHARe, la **Méthode de la Préoccupation Partagée (MPP)** est une méthode non blâmante d'entretiens individuels courts qui vise à **briser l'effet de groupe** autour de l'élève cible :
1. **Entretien avec l'élève cible (victime)** : écoute empathique, réassurance sans confrontation directe immédiate avec les intimidateurs, programmation d'entretiens de suivi rapprochés.
2. **Entretiens individuels successifs (jamais en groupe au départ !) avec chacun des intimidateurs présumés** (en commençant par le meneur) :
   - L'adulte formé (CPE / membre de l'équipe ressource) adopte une posture **non accusatrice** pour éviter que l'élève ne se braque ou ne se venge sur la victime : *« Je suis inquiet pour [Prénom de la victime], il/elle ne va pas bien en ce moment... Qu'est-ce que tu en sais ? »* puis : *« Qu'est-ce que toi, tu pourrais faire pour que la situation s'améliore ? »*
3. **Suivi rapproché** (entretiens de 3-5 minutes les jours suivants) pour vérifier que les engagements sont tenus, jusqu'à une éventuelle rencontre finale apaisée lorsque le harcèlement a totalement cessé.
*Limite : si la méthode non blâmante échoue ou si les faits relèvent de violences graves / infractions pénales caractérisées, la voie disciplinaire et le signalement prennent le relais.*`,
    keywords: ['Anatol Pikas / Jean-Pierre Bellon & Bertrand Gardette', 'Méthode de la Préoccupation Partagée (MPP)', 'Briser la dynamique de groupe', 'Entretiens individuels courts non blâmants', 'Recherche d’engagement constructif'],
    qcm: {
      options: [
        'Mener des entretiens individuels courts et non accusateurs avec chaque membre du groupe d’intimidateurs pour susciter leur empathie envers l’élève en souffrance, les engager à agir positivement et dissoudre l’effet de meute',
        'Convoquer en même temps la victime toute seule face au groupe des 5 harceleurs dans un bureau pour qu’ils s’expliquent',
        'Demander aux élèves de régler leur problème à la sortie du collège sans intervention adulte',
        'Punir collectivement toute la classe sans écouter la victime'
      ],
      correctIndex: 0,
      explanation: 'Dans le harcèlement, une confrontation directe immédiate entre la victime isolée et le groupe harceleur (ou une accusation frontale sans preuve qui braque le groupe) expose souvent la victime à des représailles cachées. La MPP désamorce l’effet de groupe en responsabilisant individuellement chaque élève.'
    },
    source: {
      title: 'Jean-Pierre Bellon & Bertrand Gardette, Harcèlement scolaire : le vaincre c’est possible. La méthode Pikas (ESF) & Protocole pHARe',
      type: 'auteur',
      summary: 'Méthodologie de référence intégrée au programme national pHARe pour traiter les situations d’intimidation.'
    }
  },
  {
    id: 'clim-05',
    category: 'climat-harcelement',
    subTheme: 'Cyberharcèlement et usage du numérique (3018)',
    difficulty: 2,
    question: 'Quelles sont les spécificités du cyberharcèlement (Catherine Blaya), quel est le numéro national dédié et quels outils juridiques le CPE et l’EPLE peuvent-ils mobiliser ?',
    answer: `1. **Spécificités du cyberharcèlement (travaux de Catherine Blaya)** :
   - **Continuité spatio-temporelle (24h/24, 7j/7)** : la violence poursuit l'élève jusque dans sa chambre, supprimant tout espace refuge.
   - **Viralité et audience illimitée** : diffusion instantanée d'images ou de rumeurs.
   - **Effet de désinhibition en ligne** (sentiment d'impunité ou d'anonymat derrière l'écran).
   - **Permanence des traces numériques**.
2. **Numéro national unique et gratuit : le 3018** (géré par l'association e-Enfance, accessible par téléphone et application mobile, **tiers de confiance** capable de faire supprimer des contenus illicites sur les réseaux sociaux en quelques heures). *(Le 3020 a été fusionné vers le **3018** devenu le numéro unique contre toutes les formes de harcèlement et cyberharcèlement).*
3. **Outils juridiques et éducatifs en EPLE** :
   - **Loi du 3 août 2018** (Art. L511-5) : interdiction de l'utilisation du téléphone portable par les élèves dans les écoles et les **collèges** (et encadrement par le RI au lycée).
   - **Décret n° 2023-782 du 16 août 2023** : permet d'engager une procédure disciplinaire contre un élève auteur de cyberharcèlement, y compris lorsque les faits ont été commis hors temps scolaire ou envers un élève d'**un autre établissement**.
   - **Prévention (PIX / Passeport Internet / EMI)** : accompagner élèves et parents aux bonnes pratiques numériques.`,
    keywords: ['Catherine Blaya (continuité 24h/24, viralité, désinhibition)', 'Numéro unique 3018 (e-Enfance)', 'Loi du 3 août 2018 (portable au collège)', 'Décret du 16 août 2023 (sanction du cyberharcèlement inter-établissements)', 'Conservation des preuves (captures d’écran)'],
    qcm: {
      options: [
        'Le cyberharcèlement abolit la frontière entre l’école et la maison (24h/24, viralité) ; le numéro unique est le 3018 (qui peut faire supprimer les contenus), et le décret du 16 août 2023 permet à l’EPLE de sanctionner disciplinairement l’auteur même si la victime est dans un autre établissement',
        'Le chef d’établissement et le CPE n’ont aucun droit d’intervenir sur un cyberharcèlement s’il a eu lieu le soir sur WhatsApp ou Snapchat',
        'L’utilisation du téléphone portable est librement autorisée par la loi dans la cour des collèges depuis 2018',
        'Le 3018 est un numéro payant réservé aux policiers'
      ],
      correctIndex: 0,
      explanation: 'Dès lors que le cyberharcèlement a un lien avec la vie scolaire ou porte atteinte à un élève (même d’un autre établissement depuis le décret du 16 août 2023), l’EPLE est pleinement compétent pour protéger la victime, alerter le 3018, accompagner le dépôt de plainte et sanctionner l’auteur.'
    },
    source: {
      title: 'Décret n° 2023-782 du 16 août 2023, Loi n° 2018-698 du 3 août 2018 & Travaux de Catherine Blaya',
      type: 'decret',
      summary: 'Cadre d’analyse sociologique et arsenal réglementaire contre le cyberharcèlement.'
    }
  },
  {
    id: 'clim-06',
    category: 'climat-harcelement',
    subTheme: 'Protocole national de traitement d’une situation de harcèlement',
    difficulty: 2,
    question: 'Quelles sont les grandes étapes du protocole national de prise en charge d’une situation de harcèlement en EPLE ?',
    answer: `Lorsqu'une situation de harcèlement est repérée ou signalée, le CPE et l'équipe ressource pHARe suivent un **protocole rigoureux en 5 étapes** :
1. **Accueil, écoute et protection immédiate de l'élève victime** : prendre au sérieux la parole de l'élève ou des parents, sécuriser l'élève (temps hors classe, vestiaires, demi-pension, trajets) et recueillir les éléments factuels (sans jamais culpabiliser la victime).
2. **Mobilisation de l'équipe ressource pHARe et information du chef d'établissement** : évaluation collégiale de la situation (gravité, état psychologique avec l'infirmier/PsyEN, antécédents) pour choisir le mode d'intervention adapté (MPP ou procédure disciplinaire directe si gravité majeure / délit pénal).
3. **Entretiens individuels avec les témoins puis les auteurs présumés** (selon la méthodologie pHARe / MPP ou instruction contradictoire).
4. **Entretiens avec les familles** (de la victime pour rassurer et informer du plan d'action ; du ou des auteurs dans une démarche de coéducation ou dans le cadre disciplinaire).
5. **Suivi dans la durée et le cas échéant suites disciplinaires / judiciaires** : points réguliers avec l'élève victime sur plusieurs semaines, saisie dans **Faits établissement**, saisine de l'équipe mobile de sécurité / référent harcèlement DSDEN si besoin, et signalement au procureur (**Art. 40 CPP**) en cas de faits graves.`,
    keywords: ['Protection immédiate de la victime', 'Évaluation par l’équipe ressource pHARe', 'Entretiens individuels (Victime, Témoins, Auteurs)', 'Association des familles', 'Suivi dans le temps et signalement si gravité'],
    qcm: {
      options: [
        '1. Protéger et écouter la victime / 2. Mobiliser l’équipe ressource pHARe et la direction / 3. Mener des entretiens individuels (témoins, auteurs) / 4. Associer les familles / 5. Assurer un suivi durable (et sanctionner/signaler selon la gravité)',
        '1. Organiser immédiatement un face-à-face entre la victime et ses harceleurs / 2. Classer l’affaire sans suite le jour même',
        '1. Demander à la victime de changer d’établissement dès le premier signalement pour régler le problème',
        '1. Attendre le conseil de classe de fin de trimestre avant d’en parler au chef d’établissement'
      ],
      correctIndex: 0,
      explanation: 'Le protocole national pHARe garantit qu’aucun signalement ne reste sans réponse, protège immédiatement la victime, structure les entretiens individuels et assure un suivi post-intervention pour éviter toute récidive.'
    },
    source: {
      title: 'Protocole de traitement des situations de harcèlement dans les collèges et lycées (Programme pHARe - Éduscol)',
      type: 'institutionnel',
      summary: 'Démarche opérationnelle étape par étape pour le CPE et l’équipe ressource.'
    }
  },
  {
    id: 'clim-07',
    category: 'climat-harcelement',
    subTheme: 'Médiation par les pairs et justice restaurative',
    difficulty: 2,
    question: 'Qu’est-ce que la « médiation par les pairs » et dans quels types de situations peut-elle (ou ne peut-elle pas) être utilisée en EPLE ?',
    answer: `1. **Définition** : La **médiation par les pairs** (théorisée notamment par **Jean-Pierre Bonafé-Schmitt**) est un processus volontaire et confidentiel de résolution non-violente des conflits, dans lequel deux élèves en désaccord font appel à deux **élèves médiateurs formés** (neutres, impartiaux et sans pouvoir de sanction) pour renouer le dialogue et trouver eux-mêmes un accord gagnant-gagnant.
2. **Intérêt éducatif** :
   - Développe les **compétences psychosociales (CPS)** (empathie, communication non-violente, gestion des émotions), responsabilise les élèves et apaise les micro-conflits du quotidien avant qu'ils ne dégénèrent.
3. **Limites strictes à connaître pour le concours** :
   - La médiation par les pairs est pertinente pour des **conflits ponctuels et symétriques** (disputes, malentendus, rumeurs naissantes entre pairs de force comparable).
   - **Elle est contre-indiquée dans les cas de harcèlement avéré** (car le harcèlement repose sur une **asymétrie de pouvoir et une emprise** : mettre la victime à égalité face à son harceleur devant des élèves médiateurs risque de renforcer sa victimisation) ainsi que pour les violences graves qui relèvent de l'autorité adulte et de la loi.`,
    keywords: ['Jean-Pierre Bonafé-Schmitt', 'Résolution non-violente des conflits', 'Compétences psychosociales (CPS)', 'Pertinente pour les conflits symétriques', 'Contre-indiquée en cas de harcèlement avéré (asymétrie)'],
    juryTip: 'Distinction très appréciée par le jury : Médiation par les pairs = excellente pour les conflits symétriques du quotidien ; Méthode de la Préoccupation Partagée (menée par des adultes formés) ou procédure disciplinaire = indispensables en cas de harcèlement (asymétrie).',
    qcm: {
      options: [
        'Elle permet à des élèves formés d’aider leurs camarades à résoudre pacifiquement des conflits symétriques du quotidien, mais ne doit pas être utilisée pour traiter un harcèlement avéré où règne une asymétrie d’emprise',
        'Les élèves médiateurs ont le pouvoir de donner des heures de retenue et d’exclure leurs camarades',
        'La médiation par les pairs remplace légalement le conseil de discipline pour les agressions physiques graves',
        'La médiation est obligatoire même si l’un des deux élèves refuse d’y participer'
      ],
      correctIndex: 0,
      explanation: 'La médiation repose sur le libre consentement et une relative symétrie entre les parties. Face à l’emprise asymétrique du harcèlement ou à une violence grave, ce sont les adultes (équipe pHARe, CPE, direction) qui doivent intervenir.'
    },
    source: {
      title: 'Guide ministériel « La médiation par les pairs » (Éduscol / Réseau Canopé) & Travaux de J.-P. Bonafé-Schmitt',
      type: 'institutionnel',
      summary: 'Précise le cadre méthodologique, les bénéfices et les limites de la médiation entre élèves.'
    }
  },
  {
    id: 'clim-08',
    category: 'climat-harcelement',
    subTheme: 'Sentiment de justice scolaire (François Dubet / Merle)',
    difficulty: 2,
    question: 'Pourquoi le « sentiment de justice scolaire » est-il l’un des déterminants les plus puissants du climat scolaire et de la prévention des violences ?',
    answer: `Les recherches en sociologie de l'éducation (**François Dubet**, **Pierre Merle**, **Éric Debarbieux**, **Cécile Carra**) démontrent que le **sentiment d'injustice** ressenti par les élèves est l'un des premiers déclencheurs de tensions, de défiance envers l'institution et de passages à l'acte violents :
- Un élève accepte une punition ou une sanction lorsqu'il la perçoit comme **légitime, équitable, explicite et respectueuse de sa dignité** (distinction entre l'**acte** sanctionné et la **personne** de l'élève qui reste respectée).
- À l'inverse, l'**arbitraire** (règles qui changent selon l'adulte, punitions collectives, humiliation publique — ce que Pierre Merle appelle *l'humiliation scolaire* —, absence d'écoute contradictoire ou "deux poids, deux mesures") détruit l'autorité éducative et nourrit le ressentiment.
- **Rôle du CPE** : harmoniser les pratiques au sein de l'équipe d'AED et avec les enseignants, garantir le respect du contradictoire, expliciter le sens de la règle et pratiquer une **autorité bienveillante et constante**.`,
    keywords: ['Justice scolaire', 'François Dubet et Pierre Merle (L’humiliation scolaire)', 'Légitimité, équité et constance de la règle', 'Distinction entre l’acte et la personne', 'Harmonisation des pratiques adultes'],
    qcm: {
      options: [
        'Un cadre perçu comme juste, équitable, constant et respectueux de la dignité de l’élève légitime l’autorité des adultes et prévient les tensions, tandis que le sentiment d’arbitraire ou d’humiliation nourrit la violence',
        'Plus les punitions sont arbitraires, collectives et humiliantes, meilleur est le climat scolaire',
        'La justice scolaire consiste à ne plus jamais punir aucun élève quoi qu’il fasse',
        'Chaque adulte de l’établissement doit appliquer ses propres règles personnelles sans se concerter avec les autres'
      ],
      correctIndex: 0,
      explanation: 'Le facteur « Justice scolaire » (Debarbieux) et les travaux de Dubet et Merle montrent que la cohérence des adultes, l’écoute contradictoire et le refus de toute humiliation sont les piliers d’une autorité éducative légitime.'
    },
    source: {
      title: 'François Dubet (Les places et les chances) & Pierre Merle (L’élève humilié : l’école, un espace de non-droit ?)',
      type: 'auteur',
      summary: 'Analyse sociologique du lien entre justice scolaire perçue, respect de la règle et climat d’établissement.'
    }
  },
  {
    id: 'clim-09',
    category: 'climat-harcelement',
    subTheme: 'Aménagement des espaces et gestion des temps hors classe',
    difficulty: 2,
    question: 'Comment l’organisation par le CPE des espaces et des temps hors classe (cour, sanitaires, couloirs, demi-pension) agit-elle directement sur la prévention des violences ?',
    answer: `La recherche sur le climat scolaire (et la compétence spécifique **C1** du CPE : *« Organiser les conditions de vie des élèves dans l'établissement, leur sécurité, la qualité de l'organisation matérielle et la gestion du temps »*) montre que **80 % des micro-violences et actes de harcèlement se déroulent dans les espaces interstitiels et hors classe** :
1. **Cartographie des « points chauds » (diagnostic partagé)** : identifier avec les élèves (CVC/CVL) et les AED les zones anxiogènes ou soustraites au regard des adultes (angles morts de la cour, sanitaires, vestiaires, files d'attente de la demi-pension, abords de l'EPLE).
2. **Présence éducative active et positionnement des AED** :
   - Établir un tableau de service des AED par **postes stratégiques** (notamment aux sanitaires et aux flux d'intercours) avec une posture de **présence bienveillante et mobile** (aller vers les élèves isolés, observer les dynamiques de groupe) plutôt qu'une surveillance statique.
3. **Aménagement qualitatif et apaisé des espaces** :
   - Désengorger la pause méridienne (rotation des passages au self, ouverture de clubs, du CDI, du foyer/MDL, diversification des usages de la cour pour favoriser la mixité filles-garçons et des espaces calmes).`,
    keywords: ['Compétence spécifique C1 du CPE', 'Espaces interstitiels (cour, sanitaires, demi-pension)', 'Diagnostic des zones anxiogènes avec le CVC/CVL', 'Posture mobile et bienveillante des AED', 'Mixité et diversification des usages de la cour'],
    qcm: {
      options: [
        'En réalisant un diagnostic des zones à risque (sanitaires, cour, flux cantine) avec le CVC/CVL, en déployant une présence éducative mobile des AED et en aménageant des espaces apaisés, mixtes et diversifiés',
        'En fermant à clé les toilettes toute la journée et en interdisant aux élèves de parler pendant la récréation',
        'En laissant les AED regroupés dans le bureau de la vie scolaire pendant les récréations',
        'L’organisation matérielle des espaces ne fait pas partie du référentiel de compétences du CPE'
      ],
      correctIndex: 0,
      explanation: 'La compétence spécifique C1 du référentiel de 2013 confie directement au CPE l’organisation des conditions de vie, de la sécurité, de la qualité matérielle et de la gestion du temps des élèves.'
    },
    source: {
      title: 'Arrêté du 1er juillet 2013 (Compétence spécifique C1) & Circulaire n° 2015-139 du 10 août 2015 (Domaine 3)',
      type: 'circulaire',
      summary: 'Relie l’organisation spatiale et temporelle de la vie scolaire à la sécurité et au bien-être des élèves.'
    }
  },
  {
    id: 'clim-10',
    category: 'climat-harcelement',
    subTheme: 'Les Compétences Psychosociales (CPS)',
    difficulty: 2,
    question: 'Que sont les Compétences Psychosociales (CPS - définition OMS / Instruction interministérielle d’août 2022) et pourquoi sont-elles au cœur de la prévention en EPLE ?',
    answer: `Définies par l'**OMS (1993)** et structurées par **Santé publique France** et **l'Instruction interministérielle du 19 août 2022** (stratégie nationale de développement des CPS 2022-2037), les **Compétences Psychosociales (CPS)** regroupent un ensemble cohérent de capacités psychologiques permettant d'entretenir un état de bien-être mental et des relations constructives.
Elles se divisent en **3 grandes catégories** :
1. **Les compétences émotionnelles** : identifier, comprendre et réguler ses émotions (colère, frustration, anxiété) et gérer son stress.
2. **Les compétences sociales (relationnelles)** : communiquer de façon constructive (écoute, empathie), coopérer, s'affirmer positivement (savoir dire non à la pression du groupe) et résoudre les conflits de manière non-violente.
3. **Les compétences cognitives** : avoir conscience de soi, développer son esprit critique, prendre des décisions réfléchies et résoudre des problèmes.
*Rôle du CPE : les CPS constituent le socle commun de prévention du harcèlement (pHARe), des conduites addictives, des violences et du décrochage scolaire.*`,
    keywords: ['Compétences Psychosociales (CPS)', '3 dimensions : Émotionnelles, Sociales, Cognitives', 'Instruction interministérielle du 19 août 2022', 'Empathie, régulation des émotions, esprit critique', 'Prévention primaire au sein du CESCE'],
    qcm: {
      options: [
        'Elles regroupent 3 catégories de compétences (émotionnelles, sociales et cognitives : empathie, régulation des émotions, esprit critique, résolution pacifique des conflits) qui constituent un levier majeur de prévention du harcèlement et des conduites à risque',
        'Ce sont des tests de QI utilisés pour orienter les élèves vers les filières professionnelles',
        'Elles concernent uniquement la prescription de médicaments psychotropes par l’infirmière scolaire',
        'L’Éducation nationale interdit de travailler sur les émotions ou l’empathie à l’école'
      ],
      correctIndex: 0,
      explanation: 'Le développement des compétences psychosociales (émotionnelles, sociales, cognitives) est aujourd’hui reconnu par l’OMS, Santé publique France et le ministère de l’Éducation nationale comme le levier le plus efficace pour améliorer le climat scolaire et la santé mentale des jeunes.'
    },
    source: {
      title: 'Instruction interministérielle du 19 août 2022 relative à la stratégie nationale multisectorielle de développement des compétences psychosociales chez les enfants et les jeunes (2022-2037)',
      type: 'institutionnel',
      summary: 'Cadre national de référence pour le déploiement des CPS à l’École.',
      url: 'https://sante.gouv.fr/fichiers/bo/2022/2022.18.sante.pdf'
    }
  },
  {
    id: 'clim-11',
    category: 'climat-harcelement',
    subTheme: 'Sécurité de l’EPLE : PPMS, Équipes Mobiles de Sécurité (EMS) et gestion de crise',
    difficulty: 2,
    question: 'Quels sont les dispositifs de sécurité et de gestion de crise en EPLE (PPMS, EMS, application Faits établissement) auxquels le CPE participe activement ?',
    answer: `Sous l'autorité du chef d'établissement (responsable de la sécurité des personnes et des biens, Art. R421-10), le CPE est un acteur opérationnel clé de la sécurité :
1. **Le PPMS (Plan Particulier de Mise en Sûreté)** face aux risques majeurs (naturels/technologiques) et aux menaces **« Attentat-Intrusion »** (circulaire du 8 juin 2023 unifiant le PPMS) :
   - Organisation d'**au moins 3 exercices de sécurité par an** (dont un exercice attentat-intrusion avant les vacances de la Toussaint), formation des AED aux consignes de confinement ou d'évacuation et prise en charge des élèves hors classe.
2. **Le signalement des incidents graves (« Faits établissement »)** :
   - Recensement et suivi des faits de violence, d'atteinte aux valeurs de la République ou de harcèlement (niveaux 1, 2 et 3).
3. **Les Équipes Mobiles de Sécurité (EMS)** :
   - Équipes académiques pluridisciplinaires (personnels de l'Éducation nationale, anciens policiers/gendarmes, éducateurs) mobilisables en renfort par le chef d'établissement en cas de crise grave, de tensions aux abords de l'EPLE ou pour former les équipes à la gestion de conflits.`,
    keywords: ['PPMS unifié (Circulaire du 8 juin 2023)', 'Exercices Attentat-Intrusion et Risques majeurs', 'Application Faits établissement', 'Équipes Mobiles de Sécurité (EMS)', 'Formation des AED aux protocoles d’urgence'],
    qcm: {
      options: [
        'Le PPMS (risques majeurs et attentat-intrusion avec exercices obligatoires), le suivi dans « Faits établissement » et l’appui possible des Équipes Mobiles de Sécurité (EMS) académiques',
        'La création d’une milice armée composée d’élèves de terminale pour surveiller le portail',
        'L’absence totale d’exercices de sécurité pour ne pas stresser les élèves',
        'Le CPE est dispensé de participer aux exercices PPMS et d’incendie'
      ],
      correctIndex: 0,
      explanation: 'Le CPE, qui encadre l’équipe de vie scolaire (AED) et gère les flux d’élèves aux entrées/sorties et hors classe, joue un rôle opérationnel déterminant dans la préparation et l’exécution du PPMS et la prévention des crises.'
    },
    source: {
      title: 'Circulaire du 8 juin 2023 relative à la mise en œuvre du Plan particulier de mise en sûreté (PPMS) & Code de l’éducation (Art. R421-10)',
      type: 'circulaire',
      summary: 'Définit les obligations de sûreté, les exercices obligatoires et la gestion des risques majeurs et attentat-intrusion.',
      url: 'https://www.education.gouv.fr/bo/2023/Hebdo24/MENG2314380C'
    }
  },
  {
    id: 'clim-12',
    category: 'climat-harcelement',
    subTheme: 'Enquêtes locales de climat scolaire et diagnostic partagé',
    difficulty: 2,
    question: 'Qu’est-ce qu’une « enquête locale de climat scolaire » (type EVCS) et comment le CPE l’utilise-t-il pour piloter le volet éducatif ?',
    answer: `Le ministère met à disposition des EPLE un outil scientifique d'**Enquête locale de Victimation et de Climat Scolaire (EVCS)** (inspiré des travaux d'Éric Debarbieux) :
1. **Principe** : Questionnaires anonymes administrés aux **élèves** et aux **personnels** pour objectiver le ressenti réel du climat scolaire, le sentiment de sécurité, la qualité des relations et mesurer la **micro-victimation** (insultes, vols, ostracisme, cyberviolences) qui échappe souvent aux statistiques administratives (le fameux « chiffre noir » des violences non déclarées aux adultes).
2. **Méthodologie de pilotage pour le CPE** :
   - **Croiser les indicateurs objectifs** (taux d'absentéisme, nombre de punitions/exclusions, passages à l'infirmerie, incidents) **et les indicateurs subjectifs** (résultats de l'enquête climat scolaire et de l'auto-évaluation pHARe de novembre).
   - **Partager le diagnostic** en **CESCE**, en **Conseil pédagogique** et en **CVC/CVL** pour co-construire des actions ciblées et évaluables dans le volet éducatif du projet d'établissement.`,
    keywords: ['Enquête locale de Victimation et de Climat Scolaire (EVCS)', 'Objectiver la micro-victimation (« chiffre noir »)', 'Croiser indicateurs objectifs et ressenti des acteurs', 'Diagnostic partagé en CESCE et CVC/CVL', 'Pilotage du volet éducatif'],
    qcm: {
      options: [
        'Un outil de diagnostic anonyme auprès des élèves et des personnels permettant de révéler les micro-violences non signalées et de co-construire en CESCE et CVC/CVL des actions ciblées sur le climat scolaire',
        'Un classement public destiné à fermer les établissements qui obtiennent un mauvais score',
        'Une enquête nominative permettant de sanctionner les élèves qui disent s’ennuyer à l’école',
        'Un questionnaire réservé uniquement au recteur d’académie sans retour vers l’établissement'
      ],
      correctIndex: 0,
      explanation: 'L’enquête locale de climat scolaire est un outil d’auto-diagnostic interne qui permet au CPE et à l’équipe éducative de dépasser les simples impressions pour bâtir un plan d’action fondé sur des données objectives.'
    },
    source: {
      title: 'Guide d’utilisation des enquêtes locales de climat scolaire et de victimation (MEN / DEPP / Réseau Canopé)',
      type: 'institutionnel',
      summary: 'Méthodologie scientifique de diagnostic partagé du climat scolaire en EPLE.'
    }
  }
];
