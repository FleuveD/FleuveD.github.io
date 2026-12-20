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
            {
                src: 'assets/img-skill/IMG_SKILL_1_1.webp',
                alt: {
                    fr: 'Niveau 3 du jeu Sokoban en C dans le terminal, avec les commandes et la légende des symboles',
                    en: 'Level 3 of the Sokoban game written in C, with controls and a symbol key in the terminal'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_1_2.webp',
                alt: {
                    fr: 'Vue agrandie du niveau 3 de Sokoban avec le joueur en jaune et deux caisses bleues',
                    en: 'Zoomed-in view of Sokoban level 3 with the player in yellow and two blue crates'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_1_3.webp',
                alt: {
                    fr: 'Grille du niveau 6 de Sokoban après 19 déplacements, avec plusieurs caisses sur leurs cibles',
                    en: 'Sokoban level 6 after 19 moves, with several crates on their targets'
                }
            }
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
            {
                src: 'assets/img-skill/IMG_SKILL_2_1.webp',
                alt: {
                    fr: 'Parcours du cavalier calculé en Python et tracé en rouge sur un échiquier de 8 × 8 cases',
                    en: 'Knight’s tour computed in Python and plotted in red on an 8 × 8 chessboard'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_2_2.webp',
                alt: {
                    fr: 'Cycle du cavalier reliant les 36 cases d’un échiquier de 6 × 6',
                    en: 'Closed knight’s tour connecting all 36 squares of a 6 × 6 chessboard'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_2_3.webp',
                alt: {
                    fr: 'Parcours fermé du cavalier reliant les 64 cases d’un échiquier de 8 × 8',
                    en: 'Closed knight’s tour connecting all 64 squares of an 8 × 8 chessboard'
                }
            }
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
            {
                src: 'assets/img-skill/IMG_SKILL_3_1.webp',
                alt: {
                    fr: 'Script PHP qui redimensionne les images et les convertit au format WebP',
                    en: 'PHP script that resizes images and converts them to WebP'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_3_2.webp',
                alt: {
                    fr: 'Script Bash de validation des fichiers texte avant leur conversion en HTML',
                    en: 'Bash script that validates text files before converting them to HTML'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_3_3.webp',
                alt: {
                    fr: 'Script Bash qui vérifie et télécharge les images Docker nécessaires au traitement des fichiers',
                    en: 'Bash script that checks for and downloads the Docker images needed for file processing'
                }
            }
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
            {
                src: 'assets/img-skill/IMG_SKILL_4_1.webp',
                alt: {
                    fr: 'Contraintes d’intégrité reliant les clients, les compteurs et les contrats d’électricité',
                    en: 'Integrity constraints linking customers, electricity meters and contracts'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_4_2.webp',
                alt: {
                    fr: 'Définition des types de données et de la relation Client en Tutorial D',
                    en: 'Data types and the Client relation defined in Tutorial D'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_4_3.webp',
                alt: {
                    fr: 'Diagramme de classes UML du comparateur d’offres d’électricité avec les contrats, fournisseurs et tarifs',
                    en: 'UML class diagram for the electricity plan comparison site showing contracts, suppliers and rates'
                }
            }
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
            {
                src: 'assets/img-skill/IMG_SKILL_5_1.webp',
                alt: {
                    fr: 'Page d’accueil du site touristique sur les États-Unis avec une vue nocturne de Las Vegas',
                    en: 'US tourism website homepage featuring a nighttime view of Las Vegas'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_5_2.webp',
                alt: {
                    fr: 'Galerie des œuvres américaines emblématiques avec le film Forrest Gump et le tableau Nighthawks',
                    en: 'Gallery of iconic American works featuring the film Forrest Gump and the painting Nighthawks'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_5_3.webp',
                alt: {
                    fr: 'Fiche du film Forrest Gump avec son affiche, son résumé, sa note et ses récompenses',
                    en: 'Forrest Gump film page with the poster, synopsis, rating and awards'
                }
            }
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
            {
                src: 'assets/img-skill/IMG_SKILL_6_1.webp',
                alt: {
                    fr: 'Page de titre de l’étude sur la responsabilité sociétale d’AMD, réalisée en BUT Informatique à l’IUT de Lannion',
                    en: 'Title slide of the AMD corporate social responsibility study by computer science students at IUT Lannion'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_6_2.webp',
                alt: {
                    fr: 'Objectifs environnementaux d’AMD pour 2030, dont une baisse de 50 % des émissions de gaz à effet de serre',
                    en: 'AMD’s environmental goals for 2030, including a 50% reduction in greenhouse gas emissions'
                }
            },
            {
                src: 'assets/img-skill/IMG_SKILL_6_3.webp',
                alt: {
                    fr: 'Volet social de la RSE d’AMD avec les programmes d’inclusion, le mentorat et l’enquête sur le bien-être au travail',
                    en: 'Social initiatives in AMD’s CSR strategy, including inclusion programs, mentoring and an employee well-being survey'
                }
            }
        ]
    }
];
