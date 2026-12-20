
const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = urlLang;
if (currentLang !== 'en' && currentLang !== 'fr') {
    try {
        currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'fr';
    } catch {
        currentLang = 'fr';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href*=".html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const url = new URL(link.href, window.location.href);
            url.searchParams.set('lang', currentLang);
            window.location.href = url.href;
        });
    });
});

const translations = {
    fr: {
        'page.title.home': 'Flavien Devallan | Portfolio - Développeur Web & Informatique',
        'page.title.legal': 'Flavien Devallan | Mentions Légales',
        'page.title.404': 'Flavien Devallan | Page introuvable',
        'nav.contact': 'Contact',
        'menu.home': 'Accueil',
        'menu.work': 'Mon travail',
        'menu.about': 'Qui suis-je ?',
        'menu.skills': 'Mes compétences',
        'menu.experience': 'Mon parcours',
        'menu.contact': 'Contact',
        'hero.title': 'Salut! Je suis <span class="text-gradient">Flavien Devallan</span>',
        'hero.subtitle': 'Développeur full-stack junior',
        'work.title': 'Mon travail',
        'work.subtitle': "Ce que j'ai construit.",
        'work.discover': 'Découvrir',
        'work.tech': 'Technologies',
        'work.source': 'Code source',
        'work.moreGithub': 'Voir plus de projets',
        'about.title': 'Qui suis-je ?',
        'about.p1': "Étudiant en BUT Informatique à l'IUT de Lannion, je suis passionné par le développement web et logiciel.",
        'about.p2': "J'aime me confronter à des défis techniques pour transformer des idées complexes en solutions concrètes, capables d'apporter une vraie valeur ajoutée aux professionnels.",
        'about.p3': "En parallèle de mes études, je suis également micro-entrepreneur dans le e-commerce (achat-revente en ligne), ce qui me permet de développer mon sens de l'organisation et mon autonomie.",
        'about.ageLabel': 'Âge',
        'about.ageValue': '19 ans',
        'about.locLabel': 'Localisation',
        'about.locValue': "Lannion & Guingamp, Côtes d'Armor",
        'about.statusLabel': 'Disponibilité',
        'about.statusValue': 'Stage 10–12 sem. · Avril 2027',
        'about.cvDownload': 'Télécharger mon CV',
        'about.cvView': 'Consulter le CV',
        'skills.title': 'Mes compétences',
        'exp.title': 'Mon parcours',
        'exp.1.place': 'Lycée Auguste Pavie',
        'exp.1.role': 'BAC Général',
        'exp.1.sub': 'NSI, Maths, SES',
        'exp.1.desc': 'Spécialisation en algorithmique, Python et bases du web.',
        'exp.2.date': "2025 – Aujourd'hui",
        'exp.2.place': 'IUT de Lannion',
        'exp.2.role': 'BUT Informatique',
        'exp.2.sub': 'Développement & Données',
        'exp.2.sideLabel': 'En parallèle',
        'exp.2.sideTitle': 'Micro-entrepreneur',
        'exp.2.sideSub': 'E-commerce · Depuis 2025',
        'exp.3.place': 'Prochaine étape',
        'exp.3.role': 'Recherche de stage',
        'exp.3.sub': '10 – 12 semaines (avril)',
        'exp.3.desc': 'Nouveaux défis. Même curiosité.',
        'contact.title': 'Contact',
        'contact.subtitle': "Un projet, une opportunité de stage ou simplement envie d'échanger ? N'hésitez pas à me contacter.",
        'contact.emailLabel': 'Email',
        'footer.tagline': 'Développeur full-stack junior',
        'footer.menuTitle': 'Menu',
        'footer.contactTitle': 'Contact',
        'footer.legalTitle': 'Légales',
        'footer.rights': '© 2026 Flavien Devallan - Tous droits réservés',
        'footer.legal': 'Mentions légales',
        'legal.title': 'Mentions Légales',
        'legal.editor.title': 'Éditeur du site',
        'legal.editor.desc': 'Flavien Devallan<br>Email : devallanflavien@outlook.fr<br>',
        'legal.hosting.title': 'Hébergement',
        'legal.hosting.desc': 'Ce site est hébergé par GitHub (GitHub Pages), dont le siège social est situé à San Francisco, Californie.',
        'legal.ip.title': 'Propriété intellectuelle',
        'legal.ip.desc': "Tous droits réservés © 2026 Flavien Devallan. L'ensemble du contenu de ce site est la propriété exclusive de Flavien Devallan.",
        'legal.privacy.title': 'Données personnelles',
        'legal.privacy.desc': "Aucune données personnelles n'est collectée par ce site.",
        'legal.cookies.title': 'Cookies',
        'legal.cookies.desc': "Ce site n'utilise pas de cookies de traçage publicitaire. Le suivi du trafic via Google Search Console ainsi que des cookies techniques strictement nécessaires au fonctionnement du site peuvent être utilisés afin d'assurer une meilleure expérience utilisateur.",
        'error404.title': 'Page introuvable',
        'error404.desc': "La page que vous recherchez n'existe pas ou a été déplacée.",
        'error404.back': "Retour à l'accueil"
    },
    en: {
        'page.title.home': 'Flavien Devallan | Portfolio - Web & Software Developer',
        'page.title.legal': 'Flavien Devallan | Legal Notice',
        'page.title.404': 'Flavien Devallan | Page Not Found',
        'nav.contact': 'Contact',
        'menu.home': 'Home',
        'menu.work': 'My work',
        'menu.about': 'Who am I?',
        'menu.skills': 'My skills',
        'menu.experience': 'My background',
        'menu.contact': 'Contact',
        'hero.title': 'Hi! I\'m <span class="text-gradient">Flavien Devallan</span>',
        'hero.subtitle': 'Junior full-stack developer',
        'work.title': 'My work',
        'work.subtitle': "Things I've built.",
        'work.discover': 'Discover',
        'work.tech': 'Technologies',
        'work.source': 'Source code',
        'work.moreGithub': 'See more projects',
        'about.title': 'Who am I?',
        'about.p1': 'Computer Science student (BUT) at IUT of Lannion, passionate about web and software development.',
        'about.p2': 'I enjoy tackling technical challenges to turn complex ideas into practical solutions that deliver real value.',
        'about.p3': 'Alongside my studies, I also run an e-commerce sole proprietorship, which helps me strengthen my organization and autonomy.',
        'about.ageLabel': 'Age',
        'about.ageValue': '19 years old',
        'about.locLabel': 'Location',
        'about.locValue': 'Lannion & Guingamp, Brittany, France',
        'about.statusLabel': 'Availability',
        'about.statusValue': '10–12 wk internship · April 2027',
        'about.cvDownload': 'Download my CV',
        'about.cvView': 'View CV',
        'skills.title': 'My skills',
        'exp.title': 'My background',
        'exp.1.place': 'Lycée Auguste Pavie',
        'exp.1.role': 'General Baccalaureate',
        'exp.1.sub': 'CS (NSI), Maths, Economics',
        'exp.1.desc': 'Majored in algorithms, Python, and web fundamentals.',
        'exp.2.date': '2025 – Present',
        'exp.2.place': 'IUT of Lannion',
        'exp.2.role': 'Bachelor in Computer Science (BUT)',
        'exp.2.sub': 'Software Development & Data',
        'exp.2.sideLabel': 'Alongside',
        'exp.2.sideTitle': 'Entrepreneur',
        'exp.2.sideSub': 'E-commerce · Since 2025',
        'exp.3.place': 'Next Chapter',
        'exp.3.role': 'Internship Search',
        'exp.3.sub': '10 – 12 weeks (April)',
        'exp.3.desc': 'New challenges. Same curiosity.',
        'contact.title': 'Contact',
        'contact.subtitle': 'Have a project, an internship opportunity, or just want to connect? Feel free to reach out.',
        'contact.emailLabel': 'Email',
        'footer.tagline': 'Junior full-stack developer',
        'footer.menuTitle': 'Menu',
        'footer.contactTitle': 'Contact',
        'footer.legalTitle': 'Legal',
        'footer.rights': '© 2026 Flavien Devallan - All rights reserved',
        'footer.legal': 'Legal Notice',
        'legal.title': 'Legal Notice',
        'legal.editor.title': 'Site Publisher',
        'legal.editor.desc': 'Flavien Devallan<br>Email: devallanflavien@outlook.fr<br>',
        'legal.hosting.title': 'Hosting',
        'legal.hosting.desc': 'This website is hosted by GitHub (GitHub Pages), headquartered in San Francisco, California.',
        'legal.ip.title': 'Intellectual Property',
        'legal.ip.desc': 'All rights reserved © 2026 Flavien Devallan. All content on this site is the exclusive property of Flavien Devallan.',
        'legal.privacy.title': 'Personal Data',
        'legal.privacy.desc': 'No personal data is collected by this website.',
        'legal.cookies.title': 'Cookies',
        'legal.cookies.desc': 'This website does not use advertising tracking cookies. Traffic monitoring via Google Search Console, as well as strictly necessary technical cookies, may be used to ensure a better user experience.',
        'error404.title': 'Page not found',
        'error404.desc': 'The page you are looking for does not exist or has been moved.',
        'error404.back': 'Back to home'
    }
};

const menuToggleBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const langToggleBtn = document.getElementById('lang-toggle');

function setMenuOpen(isOpen) {
    if (!menuToggleBtn || !navMenu) return;
    navMenu.classList.toggle('active', isOpen);
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    navMenu.setAttribute('aria-hidden', String(!isOpen));
}

if (menuToggleBtn && navMenu) {
    menuToggleBtn.addEventListener('click', () => {
        setMenuOpen(!navMenu.classList.contains('active'));
    });

    navMenu.addEventListener('click', (e) => {
        if (e.target === navMenu) {
            setMenuOpen(false);
        }
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            setMenuOpen(false);
        }
    });
}

const navbar = document.getElementById('navbar');
const animatedBg = document.querySelector('.animated-bg');
const heroEl = document.getElementById('hero');
const heroContentEl = document.querySelector('.hero-content');

let diffusionStart = null;
let diffusionDuration = 0;

function startHeroIntro(now) {
    diffusionStart = now;
    document.body.classList.remove('hero-pending');
}

function finishHeroIntro() {
    // The background wave continues independently after the navigation appears.
    document.body.classList.remove('hero-intro', 'hero-pending');
    navbar?.removeEventListener('animationend', onIntroEnd);
    document.removeEventListener('focusin', finishHeroIntro);
    initBelowFold();
}

function onIntroEnd(event) {
    if (event.animationName === 'hero-enter') finishHeroIntro();
}

const workSectionEl = document.getElementById('work');
const workStageEl = document.getElementById('work-stage');
const workScatterEl = document.getElementById('work-scatter');
const workSubtitleTextEl = document.getElementById('work-subtitle-text');
const workSubtitleContainerEl = workSubtitleTextEl ? workSubtitleTextEl.parentElement : null;
const workGithubBtnEl = document.getElementById('work-github-btn');
const expTimelineEl = document.getElementById('experience-timeline');
const expStepEls = expTimelineEl ? Array.from(expTimelineEl.querySelectorAll('.h-timeline-item')) : [];
const prefersReducedMotionGlobal = false;
let onHeroVisibilityChange = null;
let updateCustomCursorColor = null;
let lastHeroScrollProgress = 0;

function updateExperienceTimeline() {
    if (!expTimelineEl || !expStepEls.length) return;
    if (prefersReducedMotionGlobal) {
        expStepEls.forEach(step => {
            step.classList.add('is-revealed');
            step.style.setProperty('--seg-fill', '1');
        });
        return;
    }

    const rect = expTimelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    const isMobile = window.innerWidth < 768;
    const startTop = isMobile ? vh * 0.72 : vh * 0.9;
    const endTop = isMobile
        ? Math.min(vh * 0.28, vh * 0.78 - rect.height)
        : Math.min(vh * 0.42, rect.height * 0.45);
    let progress = (startTop - rect.top) / Math.max(startTop - endTop, 1);

    if (maxScroll > 0 && window.scrollY >= maxScroll - 16) {
        progress = 1;
    }
    progress = Math.max(0, Math.min(1, progress));

    const total = expStepEls.length;
    expStepEls.forEach((step, idx) => {
        const stepStart = idx / total;
        const stepSpan = 1 / total;
        const revealed = progress >= (idx === 0 ? 0.04 : stepStart);
        step.classList.toggle('is-revealed', revealed);

        const segFill = Math.max(0, Math.min(1, (progress - stepStart) / stepSpan));
        step.style.setProperty('--seg-fill', segFill.toFixed(3));
    });
}

function updateWorkTypewriter(p) {
    if (!workSubtitleTextEl) return;
    const fullText = translations[currentLang]['work.subtitle'] || '';
    if (prefersReducedMotionGlobal) {
        workSubtitleTextEl.textContent = fullText;
        return;
    }
    const typeProgress = Math.max(0, Math.min(1, (p - 0.25) / 0.70));
    const charCount = Math.round(typeProgress * fullText.length);
    workSubtitleTextEl.textContent = fullText.slice(0, charCount);
}

let workSlotOffsets = [];

function computeWorkSlotOffsets() {
    if (!workScatter) return;
    const centerX = workScatter.clientWidth / 2;
    const centerY = workScatter.clientHeight / 2;
    workSlotOffsets = Array.from(workScatter.querySelectorAll('.work-slot')).map((slot, i) => {
        const slotCX = slot.offsetLeft + slot.offsetWidth / 2;
        const slotCY = slot.offsetTop + slot.offsetHeight / 2;
        const fan = (i - 2.5) * 14;
        return {
            el: slot,
            dx: (centerX - slotCX) * 0.92 + fan * 0.4,
            dy: (centerY - slotCY) * 0.92 + (i % 2 === 0 ? -10 : 10)
        };
    });
}

function updateWorkGithubButton(p) {
    if (!workGithubBtnEl) return;
    if (prefersReducedMotionGlobal) {
        workGithubBtnEl.style.setProperty('--gh-ty', '0px');
        workGithubBtnEl.style.setProperty('--gh-opacity', '1');
        workGithubBtnEl.style.pointerEvents = 'auto';
        return;
    }

    if (window.innerWidth < 768 && workScatterEl) {
        const vh = window.innerHeight;
        const scatterBottom = workScatterEl.getBoundingClientRect().bottom;
        const raw = Math.max(0, Math.min(1, (vh * 0.96 - scatterBottom) / Math.max(vh * 0.26, 1)));
        const eased = raw * raw * (3 - 2 * raw);
        const ty = (1 - eased) * 48;
        const opacity = Math.min(1, raw * 1.4);

        workGithubBtnEl.style.setProperty('--gh-ty', `${ty.toFixed(1)}px`);
        workGithubBtnEl.style.setProperty('--gh-opacity', opacity.toFixed(3));
        workGithubBtnEl.style.pointerEvents = raw > 0.4 ? 'auto' : 'none';
        return;
    }

    const raw = Math.max(0, Math.min(1, (p - 0.55) / 0.45));
    const eased = raw * raw * (3 - 2 * raw);
    const startOffset = Math.round(window.innerHeight * 0.48);
    const ty = (1 - eased) * startOffset;
    const opacity = Math.min(1, raw * 1.8);

    workGithubBtnEl.style.setProperty('--gh-ty', `${ty.toFixed(1)}px`);
    workGithubBtnEl.style.setProperty('--gh-opacity', opacity.toFixed(3));
    workGithubBtnEl.style.pointerEvents = raw > 0.6 ? 'auto' : 'none';
}

function updateNavbarState() {
    if (!navbar) return;
    if (window.scrollY > 0 && document.body.classList.contains('hero-intro')) finishHeroIntro();
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        if (animatedBg) animatedBg.classList.add('hidden');
    } else {
        navbar.classList.remove('scrolled');
        if (animatedBg) animatedBg.classList.remove('hidden');
    }

    if (heroEl) {
        const heroHeight = Math.max(heroEl.offsetHeight, window.innerHeight, 1);
        const overHero = window.scrollY < heroHeight - 56;
        navbar.classList.toggle('over-hero', overHero);

        if (!prefersReducedMotionGlobal) {
            const p = Math.max(0, Math.min(1, window.scrollY / heroHeight));
            lastHeroScrollProgress = p;
            const spread = 1 - Math.pow(1 - p, 2.2);

            heroEl.style.setProperty('--hero-dim', (p * 0.28).toFixed(3));
            if (heroContentEl) {
                heroContentEl.style.transform = `translate3d(0, ${(-p * 32).toFixed(1)}px, 0) scale(${(1 - p * 0.05).toFixed(4)})`;
                heroContentEl.style.opacity = (1 - p * 0.55).toFixed(3);
            }
            if (workSectionEl) {
                workSectionEl.style.setProperty('--work-radius', `${((1 - p) * 24).toFixed(1)}px`);
            }
            if (workStageEl) {
                workStageEl.style.setProperty('--work-scale', (0.93 + p * 0.07).toFixed(4));
                workStageEl.style.setProperty('--work-ty', `${((1 - p) * 24).toFixed(1)}px`);
                workStageEl.style.setProperty('--work-opacity', (0.82 + p * 0.18).toFixed(3));
            }

            if (workSlotOffsets.length) {
                const remain = 1 - spread;
                const sscale = (0.55 + spread * 0.45).toFixed(4);
                const sopacity = (0.35 + spread * 0.65).toFixed(3);
                workSlotOffsets.forEach(({ el, dx, dy }) => {
                    el.style.setProperty('--sx', `${(dx * remain).toFixed(1)}px`);
                    el.style.setProperty('--sy', `${(dy * remain).toFixed(1)}px`);
                    el.style.setProperty('--sscale', sscale);
                    el.style.setProperty('--sopacity', sopacity);
                });
            }

            updateWorkTypewriter(p);
            updateWorkGithubButton(p);
        } else {
            updateWorkTypewriter(1);
            updateWorkGithubButton(1);
        }

        if (onHeroVisibilityChange) {
            onHeroVisibilityChange(window.scrollY < heroHeight);
        }
    }

    updateExperienceTimeline();
    if (updateCustomCursorColor) {
        updateCustomCursorColor();
    }
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        updateNavbarState();
        scrollTicking = false;
    });
}, { passive: true });
window.addEventListener('resize', () => {
    computeWorkSlotOffsets();
    fitWorkCardTitles();
    updateNavbarState();
}, { passive: true });

function initSmoothScroll() {
    const prefersReducedMotion = false;
    const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    let isAnimating = false;
    let anchorAnim = null;

    function maxScroll() {
        return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function tick(now) {
        rafId = null;
        if (anchorAnim) {
            const elapsed = now - anchorAnim.startTime;
            const t = Math.min(1, elapsed / anchorAnim.duration);
            const eased = t < 0.5
                ? 4 * t * t * t
                : 1 - Math.pow(-2 * t + 2, 3) / 2;
            currentY = anchorAnim.startY + (anchorAnim.endY - anchorAnim.startY) * eased;
            targetY = currentY;
            window.scrollTo(0, currentY);
            updateNavbarState();
            if (t < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                anchorAnim = null;
                isAnimating = false;
            }
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const lerpFactor = 1 - Math.exp(-9.5 * dt);
        currentY += (targetY - currentY) * lerpFactor;

        if (Math.abs(targetY - currentY) < 0.35) {
            currentY = targetY;
            window.scrollTo(0, currentY);
            updateNavbarState();
            isAnimating = false;
            return;
        }

        window.scrollTo(0, currentY);
        updateNavbarState();
        rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
        if (!rafId) {
            lastTime = performance.now();
            isAnimating = true;
            rafId = requestAnimationFrame(tick);
        }
    }

    window.addEventListener('scroll', () => {
        if (!isAnimating) {
            currentY = window.scrollY;
            targetY = window.scrollY;
        }
    }, { passive: true });

    if (!prefersReducedMotion && !isTouchOnly) {
        const modalEl = document.getElementById('project-modal');
        let modalCurrentY = 0;
        let modalTargetY = 0;
        let modalRafId = null;
        let modalLastTime = 0;
        let modalIsAnimating = false;

        function maxModalScroll() {
            return modalEl ? Math.max(0, modalEl.scrollHeight - modalEl.clientHeight) : 0;
        }

        function modalTick(now) {
            modalRafId = null;
            if (!modalEl || !modalEl.classList.contains('active')) {
                modalIsAnimating = false;
                return;
            }

            const dt = Math.min((now - modalLastTime) / 1000, 0.05);
            modalLastTime = now;

            const lerpFactor = 1 - Math.exp(-9.5 * dt);
            modalCurrentY += (modalTargetY - modalCurrentY) * lerpFactor;

            if (Math.abs(modalTargetY - modalCurrentY) < 0.35) {
                modalCurrentY = modalTargetY;
                modalEl.scrollTop = modalCurrentY;
                modalIsAnimating = false;
                return;
            }

            modalEl.scrollTop = modalCurrentY;
            modalRafId = requestAnimationFrame(modalTick);
        }

        if (modalEl) {
            modalEl.addEventListener('scroll', () => {
                if (!modalIsAnimating) {
                    modalCurrentY = modalEl.scrollTop;
                    modalTargetY = modalEl.scrollTop;
                }
            }, { passive: true });
        }

        window.addEventListener('wheel', (e) => {
            if (e.ctrlKey) return;

            let delta = e.deltaY;
            if (e.deltaMode === 1) delta *= 16;
            else if (e.deltaMode === 2) delta *= window.innerHeight;

            if (modalEl && modalEl.classList.contains('active')) {
                e.preventDefault();
                if (!modalIsAnimating) {
                    modalCurrentY = modalEl.scrollTop;
                    modalTargetY = modalEl.scrollTop;
                }
                modalTargetY = Math.max(0, Math.min(maxModalScroll(), modalTargetY + delta));
                if (!modalRafId) {
                    modalLastTime = performance.now();
                    modalIsAnimating = true;
                    modalRafId = requestAnimationFrame(modalTick);
                }
                return;
            }

            const folderModalEl = document.getElementById('ios-folder-modal');
            if (folderModalEl && folderModalEl.classList.contains('is-open')) {
                e.preventDefault();
                return;
            }

            e.preventDefault();
            anchorAnim = null;

            if (!isAnimating) {
                currentY = window.scrollY;
                targetY = window.scrollY;
            }

            targetY = Math.max(0, Math.min(maxScroll(), targetY + delta));
            startLoop();
        }, { passive: false });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId) return;

            const targetElement = targetId === '#' ? document.documentElement : document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();
            const isFullSection = targetId === '#' || targetId === '#hero' || targetId === '#work';
            const navOffset = isFullSection ? 0 : 96;
            const rawTop = (targetId === '#' || targetId === '#hero')
                ? 0
                : targetElement.getBoundingClientRect().top + window.scrollY - navOffset;
            const destY = Math.max(0, Math.min(maxScroll(), rawTop));

            if (prefersReducedMotion) {
                window.scrollTo(0, destY);
            } else {
                currentY = window.scrollY;
                targetY = destY;
                anchorAnim = {
                    startY: currentY,
                    endY: destY,
                    startTime: performance.now(),
                    duration: 750
                };
                startLoop();
            }

            if (targetId !== '#') {
                history.replaceState(null, '', targetId);
            }
        });
    });
}

initSmoothScroll();

const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.12
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .slide-in-left').forEach(el => {
    observer.observe(el);
});

const workProjects = [
    {
        competency: { fr: 'Réaliser', en: 'Build' },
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
        competency: { fr: 'Optimiser', en: 'Optimize' },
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
        competency: { fr: 'Administrer', en: 'Administer' },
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
        competency: { fr: 'Gérer', en: 'Manage Data' },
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
        competency: { fr: 'Conduire', en: 'Lead' },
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
        competency: { fr: 'Collaborer', en: 'Collaborate' },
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

const workScatter = document.getElementById('work-scatter');
const workSection = document.getElementById('work');
const cursorBadge = document.getElementById('work-cursor-badge');
const projectModal = document.getElementById('project-modal');
const modalBackdrop = document.getElementById('project-modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalTrack = document.getElementById('modal-carousel-track');
const modalCarousel = document.getElementById('modal-carousel');
const modalDots = document.getElementById('modal-dots');
const modalThumbs = document.getElementById('modal-thumbs');
const modalCompetency = document.getElementById('modal-competency');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalTech = document.getElementById('modal-tech');
const modalActions = document.getElementById('modal-actions');

let activeProjectIdx = null;
let activeSlideIdx = 0;

function fitWorkCardTitles() {
    if (!workScatter) return;
    workScatter.querySelectorAll('.work-card-img-wrap').forEach(wrap => {
        const textEl = wrap.querySelector('.work-card-hover-text');
        if (!textEl) return;
        const maxW = Math.floor(wrap.clientWidth * 0.95);
        const maxH = Math.floor(wrap.clientHeight * 0.95);
        if (maxW <= 0 || maxH <= 0) return;

        let low = 16;
        let high = Math.max(32, maxH);
        let best = low;

        while (low <= high) {
            const mid = (low + high) >> 1;
            textEl.style.fontSize = `${mid}px`;
            if (textEl.scrollWidth <= maxW && textEl.offsetHeight <= maxH) {
                best = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        textEl.style.fontSize = `${best}px`;
    });
}

function renderWorkScatter() {
    if (!workScatter) return;
    workScatter.innerHTML = workProjects.map((proj, index) => `
        <div class="work-slot work-slot--${index}">
            <button type="button" class="work-card work-card--${index}" data-project-index="${index}" aria-label="${proj.title[currentLang]}">
                <div class="work-card-img-wrap">
                    <img src="${proj.images[0]}" alt="${proj.title[currentLang]}" class="work-card-img" loading="lazy" decoding="async">
                    <span class="work-card-hover-overlay" aria-hidden="true">
                        <span class="work-card-hover-text">${proj.title[currentLang]}</span>
                    </span>
                </div>
            </button>
        </div>
    `).join('');

    workScatter.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('click', () => {
            const idx = Number(card.dataset.projectIndex);
            openProjectModal(idx);
        });
    });

    computeWorkSlotOffsets();
    fitWorkCardTitles();
    updateNavbarState();
}

let carouselPos = 0;
let carouselTarget = 0;
let carouselRafId = null;
let carouselLastTime = 0;
let carouselSnapTimer = null;

function syncCarouselIndicators(idx) {
    modalDots.querySelectorAll('.project-carousel-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === idx);
    });
    modalThumbs.querySelectorAll('.project-carousel-thumb').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === idx);
    });
}

function renderCarouselTrackPos() {
    if (modalTrack) {
        modalTrack.style.transform = `translate3d(${(-carouselPos * 100).toFixed(4)}%, 0, 0)`;
    }
}

function tickCarousel(now) {
    carouselRafId = null;
    const dt = Math.min((now - carouselLastTime) / 1000, 0.05);
    carouselLastTime = now;

    const factor = 1 - Math.exp(-24 * dt);
    carouselPos += (carouselTarget - carouselPos) * factor;

    if (Math.abs(carouselTarget - carouselPos) < 0.0008) {
        carouselPos = carouselTarget;
        renderCarouselTrackPos();
        return;
    }

    renderCarouselTrackPos();
    carouselRafId = requestAnimationFrame(tickCarousel);
}

function startCarouselLoop() {
    if (!carouselRafId) {
        carouselLastTime = performance.now();
        carouselRafId = requestAnimationFrame(tickCarousel);
    }
}

function updateModalSlide(animate = true) {
    if (activeProjectIdx === null) return;
    carouselTarget = activeSlideIdx;
    if (!animate || prefersReducedMotionGlobal) {
        if (carouselRafId) {
            cancelAnimationFrame(carouselRafId);
            carouselRafId = null;
        }
        carouselPos = activeSlideIdx;
        renderCarouselTrackPos();
    } else {
        startCarouselLoop();
    }

    syncCarouselIndicators(activeSlideIdx);
}

function renderModalContent() {
    if (activeProjectIdx === null) return;
    const proj = workProjects[activeProjectIdx];
    const dict = translations[currentLang];

    modalCompetency.textContent = proj.competency[currentLang];
    modalTitle.textContent = proj.title[currentLang];
    modalDesc.textContent = proj.description[currentLang];

    modalTech.innerHTML = proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

    modalActions.innerHTML = proj.github ? `
        <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="project-modal-link">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            ${dict['work.source']}
        </a>
    ` : '';

    if (modalTrack) {
        modalTrack.innerHTML = proj.images.map((src, i) => `
            <div class="project-carousel-slide">
                <img src="${src}" alt="${proj.title[currentLang]} (${i + 1}/${proj.images.length})" class="project-modal-img" draggable="false">
            </div>
        `).join('');
    }

    modalDots.innerHTML = proj.images.map((_, i) => `
        <button type="button" class="project-carousel-dot ${i === activeSlideIdx ? 'active' : ''}" data-slide="${i}" aria-label="Image ${i + 1}"></button>
    `).join('');

    modalThumbs.innerHTML = proj.images.map((src, i) => `
        <button type="button" class="project-carousel-thumb ${i === activeSlideIdx ? 'active' : ''}" data-slide="${i}" aria-label="Image ${i + 1}">
            <img src="${src}" alt="">
        </button>
    `).join('');

    modalDots.querySelectorAll('[data-slide]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeSlideIdx = Number(btn.dataset.slide);
            updateModalSlide();
        });
    });
    modalThumbs.querySelectorAll('[data-slide]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeSlideIdx = Number(btn.dataset.slide);
            updateModalSlide();
        });
    });

    updateModalSlide(false);
}

function openProjectModal(index) {
    activeProjectIdx = index;
    activeSlideIdx = 0;
    renderModalContent();
    if (cursorBadge) cursorBadge.classList.remove('visible');
    projectModal.scrollTop = 0;
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    if (!projectModal) return;
    if (carouselSnapTimer) {
        clearTimeout(carouselSnapTimer);
        carouselSnapTimer = null;
    }
    if (carouselRafId) {
        cancelAnimationFrame(carouselRafId);
        carouselRafId = null;
    }
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeProjectIdx = null;
}

function stepModalSlide(dir) {
    if (activeProjectIdx === null) return;
    const len = workProjects[activeProjectIdx].images.length;
    if (len <= 1) return;
    activeSlideIdx = (activeSlideIdx + dir + len) % len;
    updateModalSlide(true);
}

if (projectModal) {
    modalClose.addEventListener('click', closeProjectModal);
    modalBackdrop.addEventListener('click', closeProjectModal);

    if (modalCarousel) {
        modalCarousel.addEventListener('wheel', (e) => {
            if (activeProjectIdx === null) return;
            const len = workProjects[activeProjectIdx].images.length;
            if (len <= 1) return;
            e.preventDefault();
            e.stopPropagation();

            let delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (e.deltaMode === 1) delta *= 16;
            else if (e.deltaMode === 2) delta *= window.innerHeight;

            const width = Math.max(modalCarousel.clientWidth, 1);
            carouselTarget = Math.max(0, Math.min(len - 1, carouselTarget + (delta * 1.85) / width));

            const nearest = Math.round(carouselTarget);
            if (nearest !== activeSlideIdx) {
                activeSlideIdx = nearest;
                syncCarouselIndicators(activeSlideIdx);
            }

            if (prefersReducedMotionGlobal) {
                carouselPos = carouselTarget;
                renderCarouselTrackPos();
            } else {
                startCarouselLoop();
            }

            if (carouselSnapTimer) clearTimeout(carouselSnapTimer);
            carouselSnapTimer = setTimeout(() => {
                activeSlideIdx = Math.round(carouselTarget);
                updateModalSlide(true);
            }, 85);
        }, { passive: false });

        let dragActive = false;
        let dragStartX = 0;
        let dragCurrentX = 0;
        let dragStartPos = 0;
        let didDrag = false;

        modalCarousel.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (e.target.closest('.project-carousel-dots, .project-modal-close')) return;
            if (activeProjectIdx === null || workProjects[activeProjectIdx].images.length <= 1) return;

            if (carouselSnapTimer) {
                clearTimeout(carouselSnapTimer);
                carouselSnapTimer = null;
            }
            if (carouselRafId) {
                cancelAnimationFrame(carouselRafId);
                carouselRafId = null;
            }

            dragActive = true;
            dragStartX = e.clientX;
            dragCurrentX = e.clientX;
            dragStartPos = carouselPos;
            didDrag = false;
            try { modalCarousel.setPointerCapture(e.pointerId); } catch (_) {}
        });

        modalCarousel.addEventListener('pointermove', (e) => {
            if (!dragActive || activeProjectIdx === null) return;
            dragCurrentX = e.clientX;
            const dx = dragCurrentX - dragStartX;
            if (Math.abs(dx) > 6) didDrag = true;
            if (didDrag) {
                const len = workProjects[activeProjectIdx].images.length;
                const width = Math.max(modalCarousel.clientWidth, 1);
                let nextPos = dragStartPos - dx / width;
                if (nextPos < 0) nextPos *= 0.28;
                else if (nextPos > len - 1) nextPos = (len - 1) + (nextPos - (len - 1)) * 0.28;

                carouselPos = nextPos;
                carouselTarget = nextPos;
                renderCarouselTrackPos();

                const clampedNearest = Math.max(0, Math.min(len - 1, Math.round(nextPos)));
                if (clampedNearest !== activeSlideIdx) {
                    activeSlideIdx = clampedNearest;
                    syncCarouselIndicators(activeSlideIdx);
                }
            }
        });

        function endCarouselDrag(e, cancelled) {
            if (!dragActive || activeProjectIdx === null) return;
            dragActive = false;
            const len = workProjects[activeProjectIdx].images.length;
            const dx = dragCurrentX - dragStartX;
            if (didDrag) {
                if (!cancelled && Math.abs(dx) > 35 && Math.round(carouselPos) === Math.round(dragStartPos)) {
                    activeSlideIdx = Math.max(0, Math.min(len - 1, Math.round(dragStartPos) + (dx < 0 ? 1 : -1)));
                } else {
                    activeSlideIdx = Math.max(0, Math.min(len - 1, Math.round(carouselPos)));
                }
                updateModalSlide(true);
            } else if (!cancelled) {
                const rect = modalCarousel.getBoundingClientRect();
                const edgeZone = Math.min(rect.width * 0.24, 180);
                if (e.clientX <= rect.left + edgeZone) {
                    stepModalSlide(-1);
                } else if (e.clientX >= rect.right - edgeZone) {
                    stepModalSlide(1);
                }
            }
        }

        modalCarousel.addEventListener('pointerup', (e) => endCarouselDrag(e, false));
        modalCarousel.addEventListener('pointercancel', (e) => endCarouselDrag(e, true));
    }

    document.addEventListener('keydown', (e) => {
        if (!projectModal.classList.contains('active')) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') stepModalSlide(-1);
        if (e.key === 'ArrowRight') stepModalSlide(1);
    });
}

function initWorkProximityAndCursor() {
    if (!workSection || !workScatter || !cursorBadge) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const proximityRadius = 56;
    let badgeX = -100;
    let badgeY = -100;
    let targetX = -100;
    let targetY = -100;
    let badgeScale = 0.8;
    let targetScale = 0.8;
    let isVisible = false;
    let rafId = null;

    function animateBadge() {
        rafId = null;
        badgeX += (targetX - badgeX) * 0.22;
        badgeY += (targetY - badgeY) * 0.22;
        badgeScale += (targetScale - badgeScale) * 0.2;

        cursorBadge.style.transform = `translate3d(${badgeX}px, ${badgeY}px, 0) translate(-50%, -50%) scale(${badgeScale})`;

        if (isVisible || Math.abs(targetX - badgeX) > 0.3 || Math.abs(targetY - badgeY) > 0.3) {
            rafId = requestAnimationFrame(animateBadge);
        }
    }

    function resetCards() {
        workScatter.querySelectorAll('.work-card').forEach(card => {
            card.classList.remove('is-near', 'is-hovered');
            card.style.setProperty('--tx', '0px');
            card.style.setProperty('--ty', '0px');
        });
        isVisible = false;
        targetScale = 0.8;
        cursorBadge.classList.remove('visible');
    }

    document.addEventListener('pointermove', (e) => {
        if ((projectModal && projectModal.classList.contains('active')) || !workSection.contains(e.target)) {
            if (isVisible || workScatter.querySelector('.work-card.is-near, .work-card.is-hovered')) {
                resetCards();
            }
            return;
        }

        const cards = workScatter.querySelectorAll('.work-card');
        let anyHovered = false;

        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
            const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
            const dist = Math.hypot(dx, dy);

            if (dist <= proximityRadius) {
                const hovered = dist === 0;
                const influence = 1 - dist / proximityRadius;
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const pullX = ((e.clientX - cx) / Math.max(rect.width / 2, 1)) * 10 * influence;
                const pullY = ((e.clientY - cy) / Math.max(rect.height / 2, 1)) * 10 * influence;

                card.style.setProperty('--tx', `${pullX.toFixed(1)}px`);
                card.style.setProperty('--ty', `${pullY.toFixed(1)}px`);
                card.classList.toggle('is-near', !hovered);
                card.classList.toggle('is-hovered', hovered);
                if (hovered) anyHovered = true;
            } else {
                card.classList.remove('is-near', 'is-hovered');
                card.style.setProperty('--tx', '0px');
                card.style.setProperty('--ty', '0px');
            }
        });

        if (anyHovered) {
            if (!isVisible) {
                badgeX = e.clientX;
                badgeY = e.clientY;
            }
            targetX = e.clientX;
            targetY = e.clientY;
            targetScale = 1;
            isVisible = true;
            cursorBadge.classList.add('visible');
            if (!rafId) {
                rafId = requestAnimationFrame(animateBadge);
            }
        } else if (isVisible) {
            isVisible = false;
            targetScale = 0.8;
            cursorBadge.classList.remove('visible');
        }
    }, { passive: true });

    window.addEventListener('scroll', () => {
        if (!isVisible) return;
        const el = document.elementFromPoint(targetX, targetY);
        if (!el || !el.closest('.work-card')) {
            resetCards();
        }
    }, { passive: true });

    document.addEventListener('mouseleave', resetCards);
    window.addEventListener('blur', resetCards);
}

const devicon = (name, variant = 'original') =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;
const lobeIcon = (name) =>
    `https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/${name}.svg`;

const skillImg = (src, alt) =>
    `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" draggable="false">`;

const skillIcons = {
    HTML: {
        bg: '#fff3ee',
        html: skillImg(devicon('html5'), 'HTML')
    },
    CSS: {
        bg: '#eef6ff',
        html: skillImg(devicon('css3'), 'CSS')
    },
    SCSS: {
        bg: '#fdf0f6',
        html: skillImg(devicon('sass'), 'SCSS')
    },
    JS: {
        bg: '#fefbe6',
        html: skillImg(devicon('javascript'), 'JS')
    },
    PHP: {
        bg: '#f2f2fa',
        html: skillImg(devicon('php'), 'PHP')
    },
    Bootstrap: {
        bg: '#f4effc',
        html: skillImg(devicon('bootstrap'), 'Bootstrap')
    },
    SQL: {
        bg: '#eef7fe',
        html: skillImg(devicon('azuresqldatabase'), 'SQL')
    },
    MySQL: {
        bg: '#edf7f9',
        html: skillImg(devicon('mysql'), 'MySQL')
    },
    PostgreSQL: {
        bg: '#eef4fa',
        html: skillImg(devicon('postgresql'), 'PostgreSQL')
    },
    SQLite: {
        bg: '#eef6fc',
        html: skillImg(devicon('sqlite'), 'SQLite')
    },
    UML: {
        bg: '#f1f2f9',
        html: skillImg(devicon('unifiedmodelinglanguage'), 'UML')
    },
    'Tutorial D': {
        bg: '#fdf2eb',
        html: `<svg viewBox="0 0 24 24" fill="none" stroke="#D96314" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5.8" rx="7" ry="2.6" fill="#D96314" fill-opacity="0.16"/><path d="M5 5.8v12.4c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6V5.8"/><path d="M5 12c0 1.45 3.13 2.6 7 2.6s7-1.15 7-2.6"/></svg>`
    },
    Python: {
        bg: '#f2f7fc',
        html: skillImg(devicon('python'), 'Python')
    },
    Java: {
        bg: '#fff5ee',
        html: skillImg(devicon('java'), 'Java')
    },
    C: {
        bg: '#eef5fb',
        html: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2z" fill="#659AD2"/><path d="M12 12 3.5 16.9 12 21.8l8.5-4.9V7.1L12 12z" fill="#004482"/><path d="M20.5 7.1 12 12l8.5 4.9V7.1z" fill="#00599C"/><path d="M15.4 13.8a3.9 3.9 0 1 1 0-3.6l2.3-1.3a6.5 6.5 0 1 0 0 6.2l-2.3-1.3z" fill="#fff"/></svg>`
    },
    Bash: {
        bg: '#eff3f0',
        html: skillImg(devicon('bash'), 'Bash')
    },
    Numpy: {
        bg: '#edf7fb',
        html: skillImg(devicon('numpy'), 'Numpy')
    },
    FXML: {
        bg: '#fff4ed',
        html: `<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.2" y="4.5" width="17.6" height="15" rx="2.6" stroke="#1F245A" stroke-width="1.7" fill="#1F245A" fill-opacity="0.06"/><line x1="3.2" y1="8.8" x2="20.8" y2="8.8" stroke="#1F245A" stroke-width="1.5"/><path d="m9.4 12-2.2 2.2 2.2 2.2M14.6 12l2.2 2.2-2.2 2.2M12.8 11.4l-1.6 5.6" stroke="#D96314" stroke-width="1.7"/></svg>`
    },
    Git: {
        bg: '#fef1ee',
        html: skillImg(devicon('git'), 'Git')
    },
    Docker: {
        bg: '#eef7fe',
        html: skillImg('https://cdn.simpleicons.org/docker/1D63ED', 'Docker')
    },
    Figma: {
        bg: '#f8f5ff',
        html: skillImg(devicon('figma'), 'Figma')
    },
    Jira: {
        bg: '#eef4ff',
        html: skillImg(devicon('jira'), 'Jira')
    },
    GitHub: {
        bg: '#f4f4f6',
        html: skillImg(devicon('github'), 'GitHub')
    },
    GitLab: {
        bg: '#fff3ee',
        html: skillImg(devicon('gitlab'), 'GitLab')
    },
    Antigravity: {
        bg: '#f2f7ff',
        html: skillImg(lobeIcon('antigravity-color'), 'Antigravity')
    },
    Claude: {
        bg: '#fdf4ef',
        html: skillImg(lobeIcon('claude-color'), 'Claude')
    },
    Codex: {
        bg: '#eefaf6',
        html: skillImg(lobeIcon('openai'), 'Codex')
    },
    Cursor: {
        bg: '#f2f3f7',
        html: skillImg(lobeIcon('cursor'), 'Cursor')
    },
    Skills: {
        bg: '#eff3fa',
        html: `<svg viewBox="0 0 24 24" fill="none" stroke="#1F245A" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" fill="#0875CC" fill-opacity="0.12"/><path d="M14 3v5h5"/><line x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke="#0875CC"/><line x1="8.5" y1="16" x2="13.5" y2="16" stroke="#0875CC"/></svg>`
    },
    'Prompt Engineering': {
        bg: '#fdf3ec',
        html: `<svg viewBox="0 0 24 24" fill="none" stroke="#D96314" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="#D96314" fill-opacity="0.16"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
    },
    MacOS: {
        bg: '#f4f4f6',
        html: skillImg(devicon('apple'), 'MacOS')
    },
    Linux: {
        bg: '#f9f6ee',
        html: skillImg(devicon('linux'), 'Linux')
    },
    Windows: {
        bg: '#edf6fd',
        html: skillImg(devicon('windows11'), 'Windows')
    }
};

const skillFolders = [
    {
        name: { fr: 'Web', en: 'Web' },
        items: ['HTML', 'CSS', 'SCSS', 'JS', 'PHP', 'Bootstrap']
    },
    {
        name: { fr: 'Base de données', en: 'Databases' },
        items: ['SQL', 'MySQL', 'PostgreSQL', 'SQLite', 'UML', 'Tutorial D']
    },
    {
        name: { fr: 'Langages et scripting', en: 'Languages & scripting' },
        items: ['Python', 'Java', 'C', 'Bash', 'Numpy', 'FXML']
    },
    {
        name: { fr: 'Outils', en: 'Tools' },
        items: ['Git', 'Docker', 'Figma', 'Jira', 'GitHub', 'GitLab']
    },
    {
        name: { fr: 'IA', en: 'AI' },
        items: ['Antigravity', 'Claude', 'Codex', 'Cursor', 'Skills', 'Prompt Engineering']
    },
    {
        name: { fr: "Systèmes d'exploitation", en: 'Operating Systems' },
        items: ['MacOS', 'Linux', 'Windows']
    }
];

const iosFoldersRow = document.getElementById('ios-folders-row');
const iosFolderModal = document.getElementById('ios-folder-modal');
const iosFolderBackdrop = document.getElementById('ios-folder-backdrop');
const iosFolderOpenBox = document.getElementById('ios-folder-open-box');
const iosFolderMorphPreview = document.getElementById('ios-folder-morph-preview');
const iosFolderOpenGrid = document.getElementById('ios-folder-open-grid');
const iosFolderModalTitle = document.getElementById('ios-folder-modal-title');

let activeFolderIdx = null;
let isClosingFolder = false;
let folderCloseTimer = null;

function buildAppIconMarkup(skillName, isMini = false) {
    const icon = skillIcons[skillName] || { bg: '#ffffff', html: '' };
    const cls = isMini ? 'ios-mini-app' : 'ios-app-icon';
    return `<span class="${cls}" style="--app-bg: ${icon.bg};">${icon.html}</span>`;
}

function renderSkillFolders() {
    if (!iosFoldersRow) return;
    iosFoldersRow.innerHTML = skillFolders.map((folder, index) => `
        <div class="ios-folder fade-up" data-folder-index="${index}" style="--reveal-delay: ${index * 65}ms;">
            <button type="button" class="ios-folder-box" aria-label="${folder.name[currentLang]}">
                <span class="ios-folder-mini-grid" aria-hidden="true">
                    ${folder.items.slice(0, 9).map(item => buildAppIconMarkup(item, true)).join('')}
                </span>
            </button>
            <span class="ios-folder-label">${folder.name[currentLang]}</span>
        </div>
    `).join('');

    iosFoldersRow.querySelectorAll('.ios-folder.fade-up').forEach(el => {
        observer.observe(el);
    });

    iosFoldersRow.querySelectorAll('.ios-folder-box').forEach((box, index) => {
        box.addEventListener('click', () => {
            openSkillFolder(index);
        });
    });
}

function computeFolderMorphTransform(sourceBtn) {
    if (!sourceBtn || !iosFolderOpenBox) return 'translate3d(0, 0, 0) scale(0.3)';
    const sourceBox = sourceBtn.querySelector('.ios-folder-box');
    if (!sourceBox) return 'translate3d(0, 0, 0) scale(0.3)';

    const sRect = sourceBox.getBoundingClientRect();
    const tRect = iosFolderOpenBox.getBoundingClientRect();
    const dx = (sRect.left + sRect.width / 2) - (tRect.left + tRect.width / 2);
    const dy = (sRect.top + sRect.height / 2) - (tRect.top + tRect.height / 2);
    const scale = sRect.width / Math.max(tRect.width, 1);

    return `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
}

function openSkillFolder(index) {
    if (!iosFolderModal || !iosFolderOpenBox || !iosFolderOpenGrid || !iosFolderModalTitle) return;
    const folder = skillFolders[index];
    const sourceBtn = iosFoldersRow ? iosFoldersRow.querySelector(`[data-folder-index="${index}"]`) : null;
    if (!folder || !sourceBtn) return;

    if (folderCloseTimer) {
        clearTimeout(folderCloseTimer);
        folderCloseTimer = null;
    }
    if (activeFolderIdx !== null && activeFolderIdx !== index && iosFoldersRow) {
        const prevBtn = iosFoldersRow.querySelector(`[data-folder-index="${activeFolderIdx}"]`);
        if (prevBtn) prevBtn.classList.remove('is-source-hidden');
    }
    isClosingFolder = false;
    activeFolderIdx = index;

    iosFolderModalTitle.textContent = folder.name[currentLang];
    if (iosFolderMorphPreview) {
        iosFolderMorphPreview.innerHTML = `
            <span class="ios-folder-mini-grid">
                ${folder.items.slice(0, 9).map(item => buildAppIconMarkup(item, true)).join('')}
            </span>
        `;
    }
    iosFolderOpenGrid.innerHTML = folder.items.slice(0, 9).map(item => `
        <div class="ios-app-item">
            ${buildAppIconMarkup(item, false)}
            <span class="ios-app-name">${item}</span>
        </div>
    `).join('');

    iosFolderOpenBox.classList.remove('is-animating');
    iosFolderOpenBox.style.transform = 'none';
    iosFolderOpenBox.style.borderRadius = '';

    iosFolderModal.classList.remove('is-closing', 'is-visible');
    iosFolderModal.classList.add('is-open');
    iosFolderModal.setAttribute('aria-hidden', 'false');

    const startTransform = computeFolderMorphTransform(sourceBtn);
    iosFolderOpenBox.style.transform = startTransform;
    void iosFolderOpenBox.offsetWidth;

    sourceBtn.classList.add('is-source-hidden');
    if (iosFoldersRow) iosFoldersRow.classList.add('is-dimmed');

    iosFolderOpenBox.classList.add('is-animating');
    iosFolderModal.classList.add('is-visible');
    iosFolderOpenBox.style.transform = 'translate3d(0, 0, 0) scale(1)';
}

function closeSkillFolder() {
    if (!iosFolderModal || activeFolderIdx === null || isClosingFolder) return;
    isClosingFolder = true;

    const sourceBtn = iosFoldersRow ? iosFoldersRow.querySelector(`[data-folder-index="${activeFolderIdx}"]`) : null;
    const computedStyle = getComputedStyle(iosFolderOpenBox);
    const currentTransform = computedStyle.transform;
    const currentRadius = computedStyle.borderRadius;

    iosFolderOpenBox.classList.remove('is-animating');
    iosFolderOpenBox.style.transform = 'none';
    void iosFolderOpenBox.offsetWidth;

    const endTransform = computeFolderMorphTransform(sourceBtn);

    iosFolderOpenBox.style.transform = (currentTransform && currentTransform !== 'none')
        ? currentTransform
        : 'translate3d(0, 0, 0) scale(1)';
    iosFolderOpenBox.style.borderRadius = currentRadius;
    void iosFolderOpenBox.offsetWidth;

    let finished = false;
    const finalizeClose = () => {
        if (finished) return;
        finished = true;
        if (folderCloseTimer) {
            clearTimeout(folderCloseTimer);
            folderCloseTimer = null;
        }
        if (sourceBtn) sourceBtn.classList.remove('is-source-hidden');
        iosFolderModal.classList.remove('is-open', 'is-closing', 'is-visible');
        iosFolderModal.setAttribute('aria-hidden', 'true');
        iosFolderOpenBox.classList.remove('is-animating');
        iosFolderOpenBox.style.transform = '';
        iosFolderOpenBox.style.borderRadius = '';
        activeFolderIdx = null;
        isClosingFolder = false;
    };

    iosFolderOpenBox.addEventListener('transitionend', function onEnd(e) {
        if (e.target !== iosFolderOpenBox || e.propertyName !== 'transform') return;
        iosFolderOpenBox.removeEventListener('transitionend', onEnd);
        finalizeClose();
    });

    requestAnimationFrame(() => {
        if (!isClosingFolder) return;
        iosFolderModal.classList.remove('is-visible');
        iosFolderModal.classList.add('is-closing');
        if (iosFoldersRow) iosFoldersRow.classList.remove('is-dimmed');

        iosFolderOpenBox.classList.add('is-animating');
        iosFolderOpenBox.style.borderRadius = '';
        iosFolderOpenBox.style.transform = endTransform;
        folderCloseTimer = setTimeout(finalizeClose, 500);
    });
}

if (iosFolderModal) {
    if (iosFolderBackdrop) {
        iosFolderBackdrop.addEventListener('click', closeSkillFolder);
    }
    iosFolderModal.addEventListener('click', (e) => {
        if (e.target === iosFolderModal) {
            closeSkillFolder();
        }
    });
    iosFolderModal.addEventListener('touchmove', (e) => {
        if (iosFolderModal.classList.contains('is-open')) {
            e.preventDefault();
        }
    }, { passive: false });
    document.addEventListener('keydown', (e) => {
        if (!iosFolderModal.classList.contains('is-open')) return;
        if (e.key === 'Escape') {
            closeSkillFolder();
        } else if (['Space', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
            e.preventDefault();
        }
    });
}

function initBelowFold() {
    renderSkillFolders();
    renderWorkScatter();
    initWorkProximityAndCursor();
    if (document.fonts) {
        document.fonts.addEventListener('loadingdone', fitWorkCardTitles);
    }
}

function applyLanguage(lang) {
    currentLang = lang;
    try {
        localStorage.setItem('lang', lang);
    } catch {
        // The current page still works when storage is disabled.
    }
    document.documentElement.lang = lang;

    const dict = translations[lang];
    const isLegalPage = Boolean(document.querySelector('[data-i18n="legal.title"]'));
    const is404Page = Boolean(document.querySelector('[data-i18n="error404.title"]'));
    document.title = isLegalPage
        ? dict['page.title.legal']
        : (is404Page ? dict['page.title.404'] : dict['page.title.home']);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (dict[key] !== undefined) {
            el.innerHTML = dict[key];
        }
    });

    if (langToggleBtn) {
        langToggleBtn.setAttribute(
            'aria-label',
            lang === 'fr' ? 'Passer le site en anglais' : 'Switch language to French'
        );
        langToggleBtn.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.langLabel === lang);
        });
    }

    if (menuToggleBtn) {
        menuToggleBtn.setAttribute('aria-label', lang === 'fr' ? 'Ouvrir le menu' : 'Open menu');
    }

    if (workScatter) {
        workScatter.querySelectorAll('.work-card').forEach(card => {
            const idx = Number(card.dataset.projectIndex);
            const proj = workProjects[idx];
            if (proj) {
                card.setAttribute('aria-label', proj.title[lang]);
                const img = card.querySelector('.work-card-img');
                if (img) img.alt = proj.title[lang];
                const hoverText = card.querySelector('.work-card-hover-text');
                if (hoverText) hoverText.textContent = proj.title[lang];
            }
        });
        fitWorkCardTitles();
    }

    if (workSubtitleContainerEl && dict['work.subtitle']) {
        workSubtitleContainerEl.setAttribute('aria-label', dict['work.subtitle']);
        updateWorkTypewriter(lastHeroScrollProgress);
    }

    if (activeProjectIdx !== null) {
        renderModalContent();
    }

    if (iosFoldersRow) {
        iosFoldersRow.querySelectorAll('.ios-folder').forEach(folderEl => {
            const idx = Number(folderEl.dataset.folderIndex);
            const folder = skillFolders[idx];
            if (folder) {
                const label = folderEl.querySelector('.ios-folder-label');
                if (label) label.textContent = folder.name[lang];
                const box = folderEl.querySelector('.ios-folder-box');
                if (box) box.setAttribute('aria-label', folder.name[lang]);
            }
        });
    }

    if (activeFolderIdx !== null && iosFolderModalTitle && skillFolders[activeFolderIdx]) {
        iosFolderModalTitle.textContent = skillFolders[activeFolderIdx].name[lang];
    }
}

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });
}

function createGlassRenderer(canvas, variant) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
        || canvas.getContext('experimental-webgl', { alpha: false });
    if (!gl) {
        return;
    }

    const vertexSource = `
        attribute vec2 a_position;
        varying vec2 v_uv;
        void main() {
            v_uv = a_position * 0.5 + 0.5;
            gl_Position = vec4(a_position, 0.0, 1.0);
        }
    `;

    const gradientFragmentSource = variant === 'orange' ? `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
        #else
        precision mediump float;
        #endif
        varying vec2 v_uv;
        uniform float u_time;

        float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash21(i);
            float b = hash21(i + vec2(1.0, 0.0));
            float c = hash21(i + vec2(0.0, 1.0));
            float d = hash21(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 3; i++) {
                v += a * noise(p);
                p = p * 2.02 + vec2(17.1, 31.7);
                a *= 0.5;
            }
            return v;
        }

        vec3 sampleGradientBase(vec2 uv, float t) {
            float n1 = fbm(uv * 1.2 + vec2(t * 0.28, -t * 0.18));
            float n2 = fbm(uv * 1.5 + vec2(-t * 0.22, t * 0.24) + 4.2);

            float wave1 = sin(uv.x * 3.8 - t * 1.45 + uv.y * 1.2) * 0.085;
            float wave2 = sin(uv.x * 6.5 + t * 1.05 - uv.y * 1.8) * 0.045;
            float wave3 = cos(uv.x * 2.2 - t * 0.85) * 0.055;
            float swell = wave1 + wave2 + wave3;

            vec2 q = uv + vec2((n1 - 0.5) * 0.08 + swell * 0.25, swell + (n2 - 0.5) * 0.06);
            float yTilt = clamp(uv.y + (0.5 - uv.x) * 0.14 + swell + (n1 - 0.5) * 0.06, 0.0, 1.0);

            vec3 c0 = vec3(0.95, 0.66, 0.09);
            vec3 c1 = vec3(0.88, 0.42, 0.06);
            vec3 c2 = vec3(0.82, 0.29, 0.05);
            vec3 c3 = vec3(0.74, 0.23, 0.05);
            vec3 c4 = vec3(0.86, 0.36, 0.07);

            vec3 col = c0;
            col = mix(col, c1, smoothstep(0.00, 0.28, yTilt));
            col = mix(col, c2, smoothstep(0.28, 0.55, yTilt));
            col = mix(col, c3, smoothstep(0.55, 0.80, yTilt));
            col = mix(col, c4, smoothstep(0.80, 1.00, yTilt));

            vec2 dTangerine = (q - vec2(0.22 + sin(t * 0.75) * 0.14, 0.35 + cos(t * 0.60) * 0.08)) * vec2(0.95, 1.5);
            col = mix(col, vec3(0.78, 0.26, 0.06), exp(-dot(dTangerine, dTangerine) * 1.5) * 0.75);

            vec2 dGold = (q - vec2(0.25 + cos(t * 0.80) * 0.15, 0.15 + sin(t * 0.55) * 0.05)) * vec2(0.95, 1.45);
            col = mix(col, vec3(0.98, 0.72, 0.11), exp(-dot(dGold, dGold) * 1.35) * 0.82);

            vec2 dCoral = (q - vec2(0.82 + sin(t * 0.70) * 0.14, 0.62 + cos(t * 0.72) * 0.08)) * vec2(1.0, 1.6);
            col = mix(col, vec3(0.84, 0.24, 0.12), exp(-dot(dCoral, dCoral) * 1.5) * 0.75);

            return col;
        }

        void main() {
            vec2 b = vec2(0.020, 0.024);
            vec3 col = sampleGradientBase(v_uv, u_time) * 0.40;
            col += sampleGradientBase(v_uv + vec2( b.x,  b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2(-b.x,  b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2( b.x, -b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2(-b.x, -b.y), u_time) * 0.15;
            gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
    ` : `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
        #else
        precision mediump float;
        #endif
        varying vec2 v_uv;
        uniform float u_time;
        uniform float u_diffusion;

        float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash21(i);
            float b = hash21(i + vec2(1.0, 0.0));
            float c = hash21(i + vec2(0.0, 1.0));
            float d = hash21(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 3; i++) {
                v += a * noise(p);
                p = p * 2.02 + vec2(17.1, 31.7);
                a *= 0.5;
            }
            return v;
        }

        vec3 sampleGradientBase(vec2 uv, float t) {
            float n1 = fbm(uv * 1.2 + vec2(t * 0.28, -t * 0.18));
            float n2 = fbm(uv * 1.5 + vec2(-t * 0.22, t * 0.24) + 4.2);

            float wave1 = sin(uv.x * 3.8 - t * 1.45 + uv.y * 1.2) * 0.085;
            float wave2 = sin(uv.x * 6.5 + t * 1.05 - uv.y * 1.8) * 0.045;
            float wave3 = cos(uv.x * 2.2 - t * 0.85) * 0.055;
            float swell = wave1 + wave2 + wave3;

            vec2 q = uv + vec2((n1 - 0.5) * 0.08 + swell * 0.25, swell + (n2 - 0.5) * 0.06);
            float surface = uv.y + (0.5 - uv.x) * 0.12 + swell + (n1 - 0.5) * 0.06;
            float yTilt = clamp(surface, 0.0, 1.0);

            // A travelling crest overshoots, then the blue pushes back. Both waves
            // decay to zero on top of the continuously moving background.
            if (u_diffusion < 1.0) {
                // Keep the initial rise intact, then slow and soften the return.
                float travel = 0.14 * uv.x;
                float phase = u_diffusion * 1.3 - travel;
                phase -= 0.35 * max(phase - 0.36, 0.0);
                float rise = smoothstep(0.0, 0.36, phase);
                float envelope = smoothstep(0.15, 0.35, phase) * (1.0 - smoothstep(0.39, 0.85, phase));
                envelope *= 1.0 - 0.15 * smoothstep(0.42, 0.55, phase);
                float delay = 0.20 * max(phase - 0.35, 0.0);
                float crest = 0.17 * cos((phase - delay - 0.35) * 15.708);
                float counter = 0.065 * sin(uv.x * 7.0 + (phase + travel - delay) * 12.0 + n2);
                float blue = 0.81 + 0.19 * yTilt;
                float level = min(blue, mix(yTilt + 0.82, surface, rise));
                yTilt = clamp(level + (counter - crest) * envelope, 0.0, 1.0);
            }

            vec3 c0 = vec3(0.95, 0.66, 0.09);
            vec3 c1 = vec3(0.84, 0.33, 0.06);
            vec3 c2 = vec3(0.74, 0.39, 0.24);
            vec3 c3 = vec3(0.54, 0.49, 0.56);
            vec3 c4 = vec3(0.22, 0.49, 0.74);
            vec3 c5 = vec3(0.03, 0.46, 0.80);

            vec3 col = c0;
            col = mix(col, c1, smoothstep(0.00, 0.26, yTilt));
            col = mix(col, c2, smoothstep(0.26, 0.46, yTilt));
            col = mix(col, c3, smoothstep(0.46, 0.62, yTilt));
            col = mix(col, c4, smoothstep(0.62, 0.78, yTilt));
            col = mix(col, c5, smoothstep(0.78, 0.98, yTilt));

            float warmMask = 1.0 - smoothstep(0.32, 0.52, yTilt);
            vec2 dTangerine = (q - vec2(0.20 + sin(t * 0.75) * 0.14, 0.26 + cos(t * 0.60) * 0.08)) * vec2(0.95, 1.5);
            col = mix(col, vec3(0.78, 0.26, 0.06), exp(-dot(dTangerine, dTangerine) * 1.5) * 0.80 * warmMask);

            vec2 dGold = (q - vec2(0.22 + cos(t * 0.80) * 0.15, 0.07 + sin(t * 0.55) * 0.05)) * vec2(0.95, 1.45);
            col = mix(col, vec3(0.98, 0.74, 0.11), exp(-dot(dGold, dGold) * 1.35) * 0.90 * warmMask);

            vec2 dCoral = (q - vec2(0.84 + sin(t * 0.70) * 0.14, 0.09 + cos(t * 0.72) * 0.06)) * vec2(1.0, 1.6);
            col = mix(col, vec3(0.84, 0.24, 0.14), exp(-dot(dCoral, dCoral) * 1.5) * 0.82 * warmMask);

            float coolMask = smoothstep(0.64, 0.80, yTilt);
            vec2 dCyanTop = (q - vec2(0.78 + cos(t * 0.60) * 0.15, 0.91 + sin(t * 0.48) * 0.04)) * vec2(0.95, 1.6);
            col = mix(col, vec3(0.02, 0.50, 0.84), exp(-dot(dCyanTop, dCyanTop) * 1.4) * 0.85 * coolMask);

            return col;
        }

        void main() {
            vec2 b = vec2(0.020, 0.024);
            vec3 col = sampleGradientBase(v_uv, u_time) * 0.40;
            col += sampleGradientBase(v_uv + vec2( b.x,  b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2(-b.x,  b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2( b.x, -b.y), u_time) * 0.15;
            col += sampleGradientBase(v_uv + vec2(-b.x, -b.y), u_time) * 0.15;
            gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
    `;

    const glassFragmentSource = `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
        #else
        precision mediump float;
        #endif
        varying vec2 v_uv;
        uniform sampler2D u_gradTex;
        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        uniform float u_dpr;

        float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        void main() {
            vec2 uv = v_uv;

            float cssWidth = u_resolution.x / max(u_dpr, 1.0);
            float fluteCount = max(18.0, cssWidth / 20.0);
            float f = fract(uv.x * fluteCount);

            float fluteMask = smoothstep(0.99, 0.72, uv.x + (uv.y - 0.5) * 0.05);

            float pxPerFlute = u_resolution.x / fluteCount;
            float aa = clamp(1.35 / max(pxPerFlute, 1.0), 0.01, 0.12);
            float edgeFade = smoothstep(0.0, aa, f) * (1.0 - smoothstep(1.0 - aa, 1.0, f));

            float c = f - 0.5;
            float rx = -c * 0.048 * fluteMask;
            float ry = (0.5 - f) * 0.105 * fluteMask;

            vec2 mouseOffset = (u_mouse - 0.5) * 0.035;
            vec2 baseUv = uv + vec2(rx, ry) + mouseOffset;

            vec2 disp = vec2(0.0055 * c * fluteMask, 0.0025 * c * fluteMask);
            float r = texture2D(u_gradTex, baseUv + disp).r;
            float g = texture2D(u_gradTex, baseUv).g;
            float b = texture2D(u_gradTex, baseUv - disp).b;
            vec3 col = vec3(r, g, b);

            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = mix(vec3(lum), col, 1.0 + 0.24 * fluteMask);
            col = clamp(col, 0.001, 1.0);

            float invF = 1.0 - f;
            float liftCurve = invF * invF * 0.22 * fluteMask * edgeFade;
            float richCurve = smoothstep(0.30, 0.99, f) * 0.22 * fluteMask * edgeFade;
            float gamma = 1.0 - liftCurve + richCurve;
            col = pow(col, vec3(gamma));

            float edgeGlint = invF * invF * invF * invF * 0.12 * fluteMask * edgeFade;
            col += vec3(edgeGlint * 0.55);

            vec2 grainCoord = floor(gl_FragCoord.xy / max(u_dpr * 0.85, 1.0));
            float grain = (hash21(grainCoord) + hash21(grainCoord + vec2(37.2, 19.7)) - 1.0);
            col += grain * 0.042;

            gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
    `;

    function compileShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createProgram(vsSource, fsSource) {
        const vs = compileShader(gl.VERTEX_SHADER, vsSource);
        const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
        if (!vs || !fs) return null;
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
        return prog;
    }

    const gradProgram = createProgram(vertexSource, gradientFragmentSource);
    const glassProgram = createProgram(vertexSource, glassFragmentSource);
    if (!gradProgram || !glassProgram) {
        return;
    }

    const gradSize = 128;
    const gradTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, gradTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gradSize, gradSize, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gradTex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        return;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1
    ]), gl.STATIC_DRAW);

    const gradPosLoc = gl.getAttribLocation(gradProgram, 'a_position');
    const gradTimeLoc = gl.getUniformLocation(gradProgram, 'u_time');
    const diffusionLoc = gl.getUniformLocation(gradProgram, 'u_diffusion');

    const glassPosLoc = gl.getAttribLocation(glassProgram, 'a_position');
    const glassTexLoc = gl.getUniformLocation(glassProgram, 'u_gradTex');
    const glassResLoc = gl.getUniformLocation(glassProgram, 'u_resolution');
    const glassMouseLoc = gl.getUniformLocation(glassProgram, 'u_mouse');
    const glassDprLoc = gl.getUniformLocation(glassProgram, 'u_dpr');

    return function drawGlass(elapsed, currentMouse, currentDpr, progress = 1) {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.viewport(0, 0, gradSize, gradSize);
        gl.useProgram(gradProgram);
        gl.enableVertexAttribArray(gradPosLoc);
        gl.vertexAttribPointer(gradPosLoc, 2, gl.FLOAT, false, 0, 0);
        gl.uniform1f(gradTimeLoc, elapsed);
        if (diffusionLoc) gl.uniform1f(diffusionLoc, progress);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(glassProgram);
        gl.enableVertexAttribArray(glassPosLoc);
        gl.vertexAttribPointer(glassPosLoc, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, gradTex);
        gl.uniform1i(glassTexLoc, 0);
        gl.uniform2f(glassResLoc, canvas.width, canvas.height);
        gl.uniform2f(glassMouseLoc, currentMouse.x, currentMouse.y);
        gl.uniform1f(glassDprLoc, currentDpr);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
}

function initFlutedGlassShader(onFirstFrame) {
    // The hero and footer never share the viewport. Reuse a single WebGL
    // context so entering the timeline never triggers another GPU startup.
    const heroCanvas = document.getElementById('hero-canvas');
    const footerBg = document.querySelector('.footer-bg');
    const canvas = heroCanvas || document.getElementById('footer-canvas');
    if (!canvas) return;
    const heroBg = heroCanvas?.parentElement;
    const drawHero = heroCanvas && createGlassRenderer(canvas, 'hero');
    const drawFooter = footerBg && createGlassRenderer(canvas, 'orange');
    if (!drawHero && !drawFooter) return;

    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { ...targetMouse };
    const startTime = performance.now();
    let dpr = 1;
    let heroVisible = false;
    let footerVisible = false;
    let firstHeroFrame = true;
    let rafId = null;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
        const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
        }
    }

    function scheduleRender() {
        if (!rafId && !document.hidden && (heroVisible || footerVisible)) {
            rafId = requestAnimationFrame(render);
        }
    }

    function render(now) {
        rafId = null;
        if (document.hidden || (!heroVisible && !footerVisible)) return;
        const bg = heroVisible ? heroBg : footerBg;
        if (canvas.parentElement !== bg) {
            canvas.className = heroVisible ? 'hero-canvas' : 'footer-canvas';
            bg.appendChild(canvas);
            resize();
        }

        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
        const elapsed = (now - startTime) * 0.00045;
        if (heroVisible) {
            const progress = !diffusionDuration ? 1 : diffusionStart === null ? 0
                : Math.min(1, (now - diffusionStart) / diffusionDuration);
            drawHero(elapsed, currentMouse, dpr, progress);
            if (firstHeroFrame) {
                firstHeroFrame = false;
                heroBg.classList.add('webgl-active');
                requestAnimationFrame(onFirstFrame);
            }
        } else {
            drawFooter(elapsed, currentMouse, dpr);
            footerBg.classList.add('webgl-active');
        }
        scheduleRender();
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    document.addEventListener('visibilitychange', scheduleRender);
    window.addEventListener('pointermove', (e) => {
        targetMouse.x = e.clientX / window.innerWidth;
        targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    }, { passive: true });

    if (drawHero) {
        onHeroVisibilityChange = visible => {
            heroVisible = visible;
            scheduleRender();
        };
        onHeroVisibilityChange(window.scrollY < Math.max(heroEl.offsetHeight, window.innerHeight));
    }
    if (drawFooter) {
        const observer = new IntersectionObserver(([entry]) => {
            footerVisible = entry.isIntersecting;
            scheduleRender();
        });
        observer.observe(footerBg);
    }
    return Boolean(drawHero);
}

function initCustomCursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.documentElement.classList.add('has-custom-cursor');

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = `
        <span class="custom-cursor-triangle">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><polygon points="0,0 15,0 0,15" /></svg>
        </span>
        <span class="custom-cursor-arrow custom-cursor-arrow--left">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </span>
        <span class="custom-cursor-arrow custom-cursor-arrow--right">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </span>
    `;
    document.body.appendChild(cursor);

    let cursorX = -100;
    let cursorY = -100;
    let cursorVisible = false;

    function refreshColor(targetEl) {
        if (!cursorVisible) return;
        let el = targetEl || document.elementFromPoint(cursorX, cursorY);
        const overMenuBox = Boolean(el && el.closest('.mobile-menu-content'));
        if (el && el === navMenu && document.elementsFromPoint) {
            const under = document.elementsFromPoint(cursorX, cursorY).find(
                node => node !== navMenu && !navMenu.contains(node) && !node.closest('.custom-cursor')
            );
            if (under) el = under;
        }

        const overWorkCard = Boolean(!overMenuBox && el && el.closest('.work-card'));
        cursor.classList.toggle('is-hidden', overWorkCard);

        let arrowLeft = false;
        let arrowRight = false;
        if (
            !overMenuBox &&
            el &&
            modalCarousel &&
            activeProjectIdx !== null &&
            workProjects[activeProjectIdx]?.images.length > 1 &&
            el.closest('#modal-carousel') &&
            !el.closest('.project-carousel-dots, .project-modal-close')
        ) {
            const rect = modalCarousel.getBoundingClientRect();
            const edgeZone = Math.min(rect.width * 0.24, 180);
            if (cursorX <= rect.left + edgeZone) {
                arrowLeft = true;
            } else if (cursorX >= rect.right - edgeZone) {
                arrowRight = true;
            }
        }
        cursor.classList.toggle('is-arrow-left', arrowLeft);
        cursor.classList.toggle('is-arrow-right', arrowRight);

        const overHero = Boolean(
            !overMenuBox &&
            el &&
            (el.closest('#hero') || el.closest('#footer') || (navbar && navbar.classList.contains('over-hero') && el.closest('#navbar')))
        );
        cursor.classList.toggle('is-light', overHero);
    }

    updateCustomCursorColor = () => refreshColor(null);

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
        if (!cursorVisible) {
            cursorVisible = true;
            cursor.classList.add('is-visible');
        }
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
        refreshColor(e.target);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        cursorVisible = false;
        cursor.classList.remove('is-visible');
    });

    window.addEventListener('blur', () => {
        cursorVisible = false;
        cursor.classList.remove('is-visible');
    });
}

const heroBg = heroEl?.querySelector('.hero-bg');
const playIntro = heroBg && document.body.classList.contains('hero-intro')
    && (!location.hash || location.hash === '#hero') && window.scrollY === 0;

if (playIntro) {
    diffusionDuration = Number(getComputedStyle(heroBg).getPropertyValue('--diffusion-ms'));
    navbar.addEventListener('animationend', onIntroEnd);
    document.addEventListener('focusin', finishHeroIntro);
} else {
    document.body.classList.remove('hero-intro', 'hero-pending');
}

if (!initFlutedGlassShader(startHeroIntro) && playIntro) {
    heroBg.classList.add('is-diffusing');
    heroBg.addEventListener('animationend', () => heroBg.classList.remove('is-diffusing'), { once: true });
    startHeroIntro(performance.now());
}
applyLanguage(currentLang);
updateNavbarState();
initCustomCursor();
if (!playIntro) initBelowFold();
