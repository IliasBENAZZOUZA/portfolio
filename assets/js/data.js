window.PortfolioData = {
  "email": "benazzouza.ilias08@gmail.com",
  "projects": [
    {
      "slug": "flash-driver",
      "name": "Flash Driver",
      "type": "Livraison",
      "intro": "De la première commande au dernier kilomètre.",
      "purpose": "Réunir les commandes, les itinéraires et le suivi des trajets pour éviter au livreur de perdre le fil de sa tournée.",
      "stack": [
        "Kotlin",
        "XML"
      ],
      "features": [
        "Création de compte",
        "Consultation et acceptation des commandes",
        "Visualisation des itinéraires via Google Maps",
        "Confirmation des livraisons",
        "Historique des livraisons",
        "Distance parcourue et durée des trajets"
      ],
      "views": [
        "Itinéraire",
        "Commandes",
        "Historique"
      ],
      "approach": "L’interface Android en XML présente les commandes. Le parcours de livraison en Kotlin s’appuie sur Google Maps pour afficher les itinéraires."
    },
    {
      "slug": "rowa",
      "name": "ROWA",
      "type": "Hydratation",
      "intro": "Une gorgée à la fois, un objectif par jour.",
      "purpose": "Aider à boire régulièrement en rendant visibles les apports de la journée et leur évolution sur une semaine.",
      "stack": [
        "Kotlin",
        "XML",
        "Room",
        "WorkManager",
        "MPAndroidChart",
        "Retrofit",
        "Gemini API"
      ],
      "features": [
        "Suivi de la consommation d’eau",
        "Objectifs quotidiens personnalisés",
        "Graphiques de progression sur sept jours",
        "Rappels d’hydratation",
        "Assistant IA multilingue et conseils adaptés à la progression",
        "Interface en français, anglais et arabe",
        "Modes clair et sombre"
      ],
      "views": [
        "Aujourd’hui",
        "Progression",
        "Assistant IA"
      ],
      "approach": "Room conserve les données et WorkManager gère les rappels. MPAndroidChart affiche la progression sur sept jours. La partie réseau utilise Retrofit et l’assistant repose sur l’API Gemini."
    },
    {
      "slug": "tintly",
      "name": "Tintly",
      "type": "Vision par ordinateur",
      "intro": "Lire la teinte des vitres à partir d’une photo.",
      "purpose": "Faciliter la classification des vitres automobiles et permettre de retrouver chaque analyse directement sur le téléphone.",
      "stack": [
        "Kotlin",
        "Jetpack Compose",
        "CameraX",
        "OpenCV",
        "TensorFlow Lite",
        "Room"
      ],
      "features": [
        "Détection des vitres sur une photographie",
        "Classification de la teinte",
        "Exécution du modèle sur le téléphone",
        "Score de confiance",
        "Historique local",
        "Export des rapports PDF"
      ],
      "views": [
        "Détection",
        "Résultat",
        "Historique"
      ],
      "approach": "CameraX et OpenCV interviennent dans la capture et le traitement de l’image. TensorFlow Lite exécute le modèle localement. L’interface utilise Jetpack Compose et l’historique repose sur Room."
    }
  ],
  "stories": {
    "flash-driver": {
      "problem": "Entre deux arrêts, le livreur doit savoir quelle commande accepter, où la récupérer et comment retrouver le trajet une fois la livraison terminée.",
      "role": "J’ai développé le parcours Android du livreur, de la création du compte à la consultation des trajets terminés.",
      "source": "Captures de la présentation Flash Driver",
      "slides": [
  [
    "flash-01",
    "Historique",
    "L’historique liste les livraisons livrées ou annulées avec leur date, leur distance et leur durée."
  ],
  [
    "flash-02",
    "Commandes",
    "Les commandes disponibles peuvent être consultées, puis acceptées ou refusées."
  ],
  [
    "flash-03",
    "Itinéraire",
    "La carte guide le livreur vers le point de collecte et affiche la distance et la durée."
  ],
  [
    "flash-04",
    "Accueil",
    "L’écran d’accueil montre la position sur la carte et donne accès aux commandes."
  ],
  [
    "flash-05",
    "Notifications",
    "Les notifications signalent les nouvelles commandes et les étapes de la livraison."
  ],
  [
    "flash-06",
    "Profil",
    "Le profil regroupe les informations du livreur, le mode sombre et la carte d’identification."
  ]
]
    },
    "rowa": {
      "problem": "Il est facile d’oublier un verre d’eau ou de perdre le compte au fil de la journée. Un total isolé ne montre pas non plus comment les habitudes évoluent.",
      "role": "J’ai développé l’application Android, le suivi des apports, les rappels et l’intégration de l’assistant multilingue.",
      "source": "Maquettes de la présentation ROWA",
      "slides": [
        [
          "rowa-12",
          "Suivi quotidien",
          "Le tableau de bord associe la quantité bue, l’ajout d’un verre et le graphique des sept derniers jours."
        ],
        [
          "rowa-13",
          "Objectif personnel",
          "Le volume cible peut être ajusté. Le cercle indique la progression de la journée."
        ],
        [
          "rowa-14",
          "Assistant IA",
          "L’assistant tient compte de la quantité déjà bue pour répondre aux questions et adapter ses conseils."
        ]
      ]
    },
    "tintly": {
      "problem": "Comment repérer une vitre sur une photo, estimer sa teinte et conserver le résultat pour le consulter plus tard ?",
      "role": "J’ai développé l’interface Android et intégré le traitement d’image, le modèle embarqué et l’export des rapports.",
      "source": "Visuels d’interface de la présentation Tintly",
      "slides": [
        [
          "tintly-19",
          "Accueil",
          "L’écran d’accueil permet de commencer une analyse de vitre."
        ],
        [
          "tintly-20",
          "Photographie",
          "Un cadre aide à isoler la vitre avant de vérifier la photo."
        ],
        [
          "tintly-21",
          "Classification",
          "Le résultat présente une classe de teinte et l’option d’export PDF. Les valeurs illustrent un exemple individuel."
        ],
        [
          "tintly-22",
          "Historique",
          "Les analyses conservées sur le téléphone peuvent être consultées à nouveau."
        ]
      ]
    }
  },
  "groups": [
    [
      "Android",
      "Kotlin",
      "XML",
      "Jetpack Compose",
      "WorkManager"
    ],
    [
      "Multiplateforme",
      "Flutter",
      "Dart"
    ],
    [
      "Web",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP"
    ],
    [
      "Programmation",
      "Python"
    ],
    [
      "Architecture",
      "MVVM",
      "MVC"
    ],
    [
      "Bases de données",
      "SQL",
      "MySQL",
      "SQLite",
      "Room"
    ],
    [
      "API et réseau",
      "API REST",
      "Retrofit",
      "Gemini API"
    ],
    [
      "Image et graphiques",
      "CameraX",
      "OpenCV",
      "TensorFlow Lite",
      "MPAndroidChart"
    ],
    [
      "Outils et versions",
      "Android Studio",
      "Visual Studio Code",
      "Git",
      "GitHub"
    ],
    [
      "Méthodes",
      "Agile",
      "Scrum"
    ],
    [
      "Intégration et déploiement · notions",
      "CI/CD"
    ],
    [
      "Sécurité · notions",
      "Authentification",
      "Contrôle d’accès",
      "Validation des données",
      "Protection des informations sensibles"
    ]
  ],
  "artwork": [
    [
      "studies/flash-cover.svg",
      "Illustration du projet Flash Driver"
    ],
    [
      "studies/rowa-12.webp",
      "Maquettes du projet ROWA"
    ],
    [
      "car.webp",
      "Illustration automobile du projet Tintly"
    ]
  ]
};

window.PortfolioData.logos = {"Android": "android", "Kotlin": "kotlin", "XML": "xml", "Jetpack Compose": "jetpackcompose", "Flutter": "flutter", "Dart": "dart", "HTML": "html5", "CSS": "css3", "JavaScript": "javascript", "PHP": "php", "Python": "python", "MySQL": "mysql", "SQLite": "sqlite", "Android Studio": "androidstudio", "Visual Studio Code": "vscode", "Git": "git", "GitHub": "github", "OpenCV": "opencv", "TensorFlow Lite": "tensorflow", "Gemini API": "gemini", "WorkManager": "android", "Room": "android", "CameraX": "android", "SQL": "db", "MVVM": "layers", "MVC": "layers", "API REST": "net", "Retrofit": "net", "MPAndroidChart": "chart", "Agile": "loop", "Scrum": "loop", "CI/CD": "loop", "Authentification": "lock", "Contrôle d’accès": "lock", "Validation des données": "lock", "Protection des informations sensibles": "lock"};
window.PortfolioData.about = {
 "Flutter": "Flutter permet de créer des applications Android et iOS à partir d’une même base de code, ce qui réduit le temps de développement et de maintenance.",
 "Dart": "Dart est le langage de Flutter. Le maîtriser permet d’écrire des interfaces réactives et un code clair pour plusieurs plateformes.",
 "HTML": "HTML structure le contenu des pages web. Une bonne structure améliore l’accessibilité et le référencement.",
 "CSS": "CSS donne au site son apparence et l’adapte aux mobiles, tablettes et ordinateurs.",
 "JavaScript": "JavaScript rend les pages interactives et permet de réagir aux actions de l’utilisateur sans recharger la page.",
 "PHP": "PHP gère la partie serveur d’un site : formulaires, sessions et échanges avec la base de données.",
 "Python": "Python est un langage lisible et polyvalent, utile pour l’automatisation, l’analyse de données et l’intelligence artificielle.",
 "MVVM": "MVVM sépare l’interface, la logique et les données, ce qui rend une application plus facile à tester et à faire évoluer.",
 "MVC": "MVC organise le code en modèle, vue et contrôleur pour clarifier les responsabilités de chaque partie.",
 "SQL": "SQL permet d’interroger et de modifier les données. C’est la base du travail avec les bases relationnelles.",
 "MySQL": "MySQL stocke les données d’applications web de façon structurée et partagée entre plusieurs utilisateurs.",
 "SQLite": "SQLite est une base légère intégrée à l’application, idéale pour conserver des données hors connexion.",
 "API REST": "Les API REST permettent à une application d’échanger des données avec un serveur de manière standard.",
 "Android Studio": "Android Studio est l’environnement officiel pour écrire, tester et déboguer des applications Android.",
 "Visual Studio Code": "Visual Studio Code est un éditeur léger et extensible, pratique pour le web et les scripts.",
 "Git": "Git garde l’historique du code, permet de revenir en arrière et de travailler sur des branches séparées.",
 "GitHub": "GitHub héberge les dépôts Git et facilite la collaboration et la relecture du code.",
 "Agile": "La démarche Agile avance par petites étapes et permet de s’adapter rapidement aux retours.",
 "Scrum": "Scrum organise le travail en sprints avec des objectifs clairs et des points réguliers en équipe.",
 "CI/CD": "La CI/CD automatise les tests et la livraison pour détecter les erreurs plus tôt.",
 "Authentification": "L’authentification vérifie l’identité de l’utilisateur avant de lui donner accès à son compte.",
 "Contrôle d’accès": "Le contrôle d’accès limite chaque utilisateur aux actions et aux données qui lui sont autorisées.",
 "Validation des données": "Valider les données évite les erreurs et bloque de nombreuses entrées malveillantes.",
 "Protection des informations sensibles": "Protéger les informations sensibles préserve la vie privée des utilisateurs et leur confiance."
};
