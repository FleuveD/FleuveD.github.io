export const projects = [
    {
        slug: 'sokoban-c',
        title: { fr: 'Jeu du Sokoban', en: 'Sokoban Game' },
        description: {
            fr: "Développement seul, en C, d'une version jouable en mode console du jeu de Sokoban. Implémentation des structures de données pour représenter la grille, gestion des déplacements, poussée de caisses, détection de victoire et lecture / écriture de fichiers de niveaux personnalisés (.sok).",
            en: 'Solo C development of a playable console version of the Sokoban puzzle game. Implemented grid data structures, player movement, crate pushing, win detection, and reading/writing custom level files (.sok).'
        },
        tech: ['C'],
        images: [
            'assets/img-skill/IMG_SKILL_1_1.png',
            'assets/img-skill/IMG_SKILL_1_2.png',
            'assets/img-skill/IMG_SKILL_1_3.png'
        ]
    },
    {
        slug: 'solveur-cavalier-python',
        title: { fr: 'Solveur problème du cavalier', en: "Knight's Tour Solver" },
        description: {
            fr: "Résolution de problèmes mathématiques et algorithmiques à l'aide de plusieurs approches afin d'identifier la solution la plus optimisée en temps d'exécution et en consommation de ressources. Projet réalisé en binôme.",
            en: 'Solved mathematical and algorithmic problems using multiple approaches to identify the most optimized solution in execution time and resource usage. Completed in a team of two.'
        },
        tech: ['Python', 'GitHub'],
        images: [
            'assets/img-skill/IMG_SKILL_2_1.png',
            'assets/img-skill/IMG_SKILL_2_2.png',
            'assets/img-skill/IMG_SKILL_2_3.png'
        ],
        github: 'https://github.com/TMoq22/knights-tour'
    },
    {
        slug: 'automatisation-docker',
        title: { fr: 'Automatisation traitement de fichiers', en: 'Automated File Processing' },
        description: {
            fr: "En groupe de 4, conception d'une chaîne d'automatisation conteneurisée convertissant des fichiers bruts (images, tableaux, textes) en ressources directement exploitables par une équipe de développement : détection automatique des formats et application des transformations.",
            en: 'In a team of 4, built a containerized automation pipeline converting raw files (images, spreadsheets, text documents) into development-ready assets with automatic format detection and transformations.'
        },
        tech: ['Bash', 'PHP', 'Docker', 'GitHub', 'Linux'],
        images: [
            'assets/img-skill/IMG_SKILL_3_1.png',
            'assets/img-skill/IMG_SKILL_3_2.png',
            'assets/img-skill/IMG_SKILL_3_3.png'
        ],
        github: 'https://github.com/liam-gen/sae1.03'
    },
    {
        slug: 'comparateur-electricite-sql',
        title: { fr: "Création d'une base de données", en: 'Database Design & Creation' },
        description: {
            fr: "En binôme, conception du modèle relationnel d'une base de données pour un comparateur d'offres d'électricité, suivie de l'écriture des scripts de création, de peuplement et de suppression tout en répondant aux contraintes d'intégrité réelles.",
            en: 'In a team of 2, designed the relational database model for an electricity plan comparison platform, followed by creation, population, and teardown scripts addressing real-world integrity constraints.'
        },
        tech: ['Tutorial D Rel', 'UML', 'SQL', 'GitHub'],
        images: [
            'assets/img-skill/IMG_SKILL_4_1.png',
            'assets/img-skill/IMG_SKILL_4_2.png',
            'assets/img-skill/IMG_SKILL_4_3.png'
        ],
        github: 'https://github.com/TMoq22/sae104'
    },
    {
        slug: 'site-touristique-usa',
        title: { fr: 'Site web touristique', en: 'Tourism Website' },
        description: {
            fr: "Création en équipe de 4 étudiants d'un site web touristique consacré aux États-Unis. Conception de maquettes sous Figma, intégration responsive en HTML/CSS/JavaScript et respect strict d'une charte graphique définie.",
            en: 'Created a tourism website about the United States in a team of 4 students. Designed mockups in Figma, built a responsive HTML/CSS/JavaScript frontend, and followed a dedicated design system.'
        },
        tech: ['HTML', 'CSS', 'JavaScript', 'GitHub', 'Figma'],
        images: [
            'assets/img-skill/IMG_SKILL_5_1.png',
            'assets/img-skill/IMG_SKILL_5_2.png',
            'assets/img-skill/IMG_SKILL_5_3.png'
        ],
        github: 'https://github.com/BastienAUL/SAE_1.05_Tourisme_USA'
    },
    {
        slug: 'etude-rse-amd',
        title: { fr: "Étude de la RSE d'AMD", en: 'AMD CSR Study' },
        description: {
            fr: "Travail en équipe de 4 à 5 étudiants pour analyser la démarche RSE de l'entreprise AMD. Projet axé sur la coordination d'équipe, la répartition des tâches et la préparation d'une soutenance orale complète.",
            en: 'Teamwork project with 4 to 5 students analyzing AMD’s Corporate Social Responsibility (CSR) strategy. Focused on team coordination, task distribution, and delivering a complete oral presentation.'
        },
        tech: ['Canva', 'Trello'],
        images: [
            'assets/img-skill/IMG_SKILL_6_1.png',
            'assets/img-skill/IMG_SKILL_6_2.png',
            'assets/img-skill/IMG_SKILL_6_3.png'
        ]
    }
];
