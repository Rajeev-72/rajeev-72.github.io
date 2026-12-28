/* ==================== CONFIGURATION ==================== */
const PORTFOLIO_CONFIG = {
    githubUsername: "Rajeev-72",
    contactEmail: "rajeevmangal1510@gmail.com",
    // Active zero-signup direct email backend (sends straight to your Gmail, no mail app needed):
    // First submission triggers a one-time "Activate Form" email from FormSubmit.co in your inbox.
    formsubmitEndpoint: "https://formsubmit.co/ajax/rajeevmangal1510@gmail.com",
    // Optional alternatives (leave empty to use FormSubmit above):
    web3formsAccessKey: "",
    formspreeEndpoint: "",
    // Cache live GitHub API responses for 30 minutes to avoid rate limits
    repoCacheKey: "rajeev_portfolio_repos_v1",
    repoCacheTtlMs: 30 * 60 * 1000
};

const GITHUB_ICON_SVG = '<svg class="brand-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>';

document.addEventListener('DOMContentLoaded', () => {
    const refreshIcons = () => {
        if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
            lucide.createIcons();
        }
    };
    refreshIcons();

    /* ==================== THEME TOGGLE ==================== */
    const themeButton = document.getElementById('theme-button');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');

    function updateThemeIcons(theme) {
        if (!sunIcon || !moonIcon) return;
        if (theme === 'dark') {
            sunIcon.style.display = 'inline-flex';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'inline-flex';
        }
    }

    const selectedTheme = localStorage.getItem('selected-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', selectedTheme);
    updateThemeIcons(selectedTheme);

    if (themeButton) {
        themeButton.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('selected-theme', newTheme);
            updateThemeIcons(newTheme);
        });
    }

    /* ==================== MOBILE NAVIGATION ==================== */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    function setMenuOpen(isOpen) {
        if (!navMenu) return;
        navMenu.classList.toggle('show-menu', isOpen);
        if (navToggle) {
            navToggle.setAttribute('aria-expanded', String(isOpen));
        }
    }

    if (navToggle) {
        navToggle.addEventListener('click', () => setMenuOpen(true));
    }

    if (navClose) {
        navClose.addEventListener('click', () => setMenuOpen(false));
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    /* ==================== STICKY NAV HEADER ==================== */
    const header = document.getElementById('header');

    function scrollHeader() {
        if (!header) return;
        header.classList.toggle('header-scroll', window.scrollY >= 50);
    }
    window.addEventListener('scroll', scrollHeader, { passive: true });
    scrollHeader();

    /* ==================== ACTIVE SECTION SCROLL HIGHLIGHT ==================== */
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.scrollY;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav__menu a[href="#${sectionId}"]`);
            if (navLink) {
                navLink.classList.toggle('active-link', scrollY > sectionTop && scrollY <= sectionTop + sectionHeight);
            }
        });
    }
    window.addEventListener('scroll', scrollActive, { passive: true });
    scrollActive();

    /* ==================== PROJECT CASE STUDY MODALS ==================== */
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body-content');
    const openModalButtons = document.querySelectorAll('.open-modal');
    let lastFocusedElement = null;

    const projectCaseStudies = {
        gold: {
            title: "Gold Price Prediction",
            subtitle: "Regression & Walk-Forward Validation Case Study (May 2026)",
            modelType: "Regression",
            performance: "R²: 0.67 | 82% Direction Acc.",
            stack: "Python, Scikit-learn, Streamlit, pytest",
            repoUrl: "https://github.com/Rajeev-72/Gold_price_prediction",
            demoUrl: "https://goldpriceprediction-6zpgmuuuuut5xshs5v2hsk.streamlit.app/",
            steps: [
                {
                    title: "1. Problem Statement & Objective",
                    icon: "target",
                    text: "Estimate daily gold ETF (GLD) returns using S&P 500, crude oil, silver, and EUR/USD market movements across 2,290 trading days without look-ahead bias."
                },
                {
                    title: "2. Feature Alignment & EDA",
                    icon: "database",
                    text: "Aligned multi-asset daily trading data chronologically and analyzed cross-market return correlations across equities, commodities, and forex."
                },
                {
                    title: "3. Walk-Forward Validation",
                    icon: "sliders",
                    text: "Applied walk-forward time-series validation rather than random splits to compare Linear Regression, Random Forest, and Gradient Boosting fairly."
                },
                {
                    title: "4. Model Selection & Metrics",
                    icon: "circle-check",
                    text: "Linear Regression achieved the strongest held-out generalization with R² of 0.67 on returns and 82% directional accuracy."
                },
                {
                    title: "5. Testing & Streamlit App",
                    icon: "award",
                    text: "Built an interactive Streamlit web app featuring live market quotes and future forecasts, backed by automated pytest checks."
                }
            ]
        },
        attrition: {
            title: "Employee Attrition Prediction & Retention Analytics",
            subtitle: "Machine Learning Classification Case Study (July 2026)",
            modelType: "Classification",
            performance: "ROC-AUC: 0.855 | 70% Recall",
            stack: "Python, Scikit-learn, Pandas, SMOTE, Streamlit",
            repoUrl: "https://github.com/Rajeev-72/employee-attrition-system",
            demoUrl: "",
            steps: [
                {
                    title: "1. Problem Statement & Objective",
                    icon: "target",
                    text: "Address employee turnover risk with workforce analytics, individual risk scoring, and actionable retention strategies inside a Streamlit dashboard."
                },
                {
                    title: "2. Data Cleaning & Class Imbalance",
                    icon: "shield-alert",
                    text: "Preprocessed HR records and applied SMOTE (Synthetic Minority Over-sampling Technique) to handle severe class imbalance between retained and departed employees."
                },
                {
                    title: "3. Model Comparison",
                    icon: "sliders",
                    text: "Trained and compared four classification models across consistent validation splits to prioritize identifying at-risk employees."
                },
                {
                    title: "4. Evaluation Results",
                    icon: "circle-check",
                    text: "Logistic Regression delivered the best balance of ranking and sensitivity, achieving ROC-AUC of 0.855 and 70% recall on the minority class."
                },
                {
                    title: "5. Retention Dashboard",
                    icon: "award",
                    text: "Packaged the trained pipeline into a Streamlit interface where HR teams can run individual risk predictions and explore retention strategies."
                }
            ]
        },
        sahipick: {
            title: "Sahi Pick – ML-Powered Nutrition Analyzer",
            subtitle: "Browser ML & Consumer Health App (Aug 2026 – Sep 2026)",
            modelType: "Classification + Scoring",
            performance: "84.4% Acc. | 0.85 Macro-F1",
            stack: "JavaScript, Python, Scikit-learn, Open Food Facts API",
            repoUrl: "https://github.com/Rajeev-72/sahi-pick-ml",
            demoUrl: "https://sahi-pick-ml-ml.vercel.app/",
            steps: [
                {
                    title: "1. Problem Statement & Objective",
                    icon: "target",
                    text: "Help everyday shoppers decode complex packaged food labels with clear product comparisons, healthier swaps, and allergen alerts."
                },
                {
                    title: "2. Live Data Integration",
                    icon: "database",
                    text: "Integrated the Open Food Facts API to fetch structured nutrition facts, ingredient lists, and allergen metadata for real products."
                },
                {
                    title: "3. NOVA Processing Classifier",
                    icon: "sliders",
                    text: "Trained a gradient-boosted classifier in Python/Scikit-learn to predict food processing level (NOVA) and deployed it to run directly in the browser."
                },
                {
                    title: "4. Hybrid Rating Engine",
                    icon: "circle-check",
                    text: "Combined the ML classifier (84.4% held-out accuracy, 0.85 macro-F1) with the Nutri-Score 2023 formula and rule-based health ratings."
                },
                {
                    title: "5. Deployed Web App",
                    icon: "award",
                    text: "Shipped a fast, responsive web application on Vercel for instant side-by-side comparison and healthier swap recommendations."
                }
            ]
        },
        assistai: {
            title: "Assist AI – AI Customer Support Platform",
            subtitle: "Full-Stack LLM Application (Oct 2026 – Dec 2026)",
            modelType: "Full-Stack AI",
            performance: "Multi-Provider Fallback",
            stack: "React, Node.js, Express.js, MongoDB, Gemini & Groq APIs",
            repoUrl: "https://github.com/Rajeev-72/assist-ai",
            demoUrl: "https://assist-ai-frontend-6juh.onrender.com/",
            steps: [
                {
                    title: "1. Problem Statement & Objective",
                    icon: "target",
                    text: "Build a reliable full-stack customer support platform combining instant AI chat, saved conversation history, and threaded support tickets."
                },
                {
                    title: "2. Role-Based Access & Auth",
                    icon: "shield-alert",
                    text: "Implemented authentication and role-based authorization separating customer self-service workflows from administrator ticket management."
                },
                {
                    title: "3. Resilient AI Fallback Chain",
                    icon: "sliders",
                    text: "Engineered automatic failover during provider outages or rate limits: Gemini → Groq → built-in demo mode so chat stays responsive."
                },
                {
                    title: "4. Full-Stack Persistence",
                    icon: "database",
                    text: "Stored users, saved chat conversations, and threaded support tickets in MongoDB through a clean Node.js / Express.js REST API."
                },
                {
                    title: "5. Live Deployment",
                    icon: "award",
                    text: "Built a modern React frontend deployed live on Render with end-to-end customer and admin support flows."
                }
            ]
        }
    };

    function getModalFocusableElements() {
        if (!modal) return [];
        return Array.from(
            modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
    }

    function openModal(projectId, triggerEl) {
        const data = projectCaseStudies[projectId];
        if (!data || !modal || !modalBody) return;

        lastFocusedElement = triggerEl || document.activeElement;

        const stepsHTML = data.steps.map(step => `
            <div class="process__step">
                <div class="process__icon">
                    <i data-lucide="${step.icon}"></i>
                </div>
                <div class="process__content">
                    <h4 class="process__title">${step.title}</h4>
                    <p class="process__text">${step.text}</p>
                </div>
            </div>
        `).join('');

        const liveDemoBtn = data.demoUrl
            ? `<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary"><i data-lucide="external-link"></i><span>Live Demo</span></a>`
            : '';

        modalBody.innerHTML = `
            <span class="modal__subtitle">${data.subtitle}</span>
            <h3 class="modal__title" id="modal-heading">${data.title}</h3>

            <div class="modal__grid-stats">
                <div class="modal__stat-item">
                    <span class="modal__stat-label">Project Type</span>
                    <span class="modal__stat-value">${data.modelType}</span>
                </div>
                <div class="modal__stat-item">
                    <span class="modal__stat-label">Key Result</span>
                    <span class="modal__stat-value">${data.performance}</span>
                </div>
                <div class="modal__stat-item">
                    <span class="modal__stat-label">Tech Stack</span>
                    <span class="modal__stat-value">${data.stack}</span>
                </div>
            </div>

            <h4 class="section__subtitle" style="text-align: left; margin-bottom: 1.5rem; text-transform: none; letter-spacing: 0;">Project Execution Workflow</h4>

            <div class="process">
                ${stepsHTML}
            </div>

            <div class="modal__actions">
                <a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                    ${GITHUB_ICON_SVG}
                    <span>Explore Repository</span>
                </a>
                ${liveDemoBtn}
                <button type="button" class="btn btn--secondary" id="modal-btn-close">Close</button>
            </div>
        `;

        refreshIcons();

        const innerCloseBtn = document.getElementById('modal-btn-close');
        if (innerCloseBtn) {
            innerCloseBtn.addEventListener('click', closeModalFn);
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (modalClose) {
            modalClose.focus();
        }
    }

    function closeModalFn() {
        if (!modal || !modalBody) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        modalBody.innerHTML = '';

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            openModal(button.getAttribute('data-project'), button);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModalFn);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFn();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('active')) return;

        if (e.key === 'Escape') {
            closeModalFn();
            return;
        }

        // Trap keyboard focus inside the open modal
        if (e.key === 'Tab') {
            const focusable = getModalFocusableElements();
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    /* ==================== DYNAMIC GITHUB REPOSITORIES (XSS-SAFE & CACHED) ==================== */
    const reposContainer = document.getElementById('repos-container');
    const reposLoader = document.getElementById('repos-loader');

    const fallbackRepos = [
        {
            name: "assist-ai",
            description: "Full-stack AI customer support platform with React, Node.js, MongoDB, threaded tickets, and Gemini → Groq → demo fallback.",
            language: "JavaScript",
            languageColor: "#f1e05a",
            stars: 0,
            url: "https://github.com/Rajeev-72/assist-ai"
        },
        {
            name: "sahi-pick-ml",
            description: "ML-powered nutrition analyzer with in-browser NOVA classification (84.4% acc., 0.85 macro-F1), Nutri-Score 2023, and Open Food Facts API.",
            language: "JavaScript",
            languageColor: "#f1e05a",
            stars: 0,
            url: "https://github.com/Rajeev-72/sahi-pick-ml"
        },
        {
            name: "Gold_price_prediction",
            description: "Walk-forward validated regression model forecasting GLD returns (R² = 0.67, 82% direction accuracy) with a live Streamlit app.",
            language: "Python",
            languageColor: "#3572A5",
            stars: 0,
            url: "https://github.com/Rajeev-72/Gold_price_prediction"
        },
        {
            name: "employee-attrition-system",
            description: "Employee attrition prediction and retention analytics dashboard using SMOTE and Logistic Regression (ROC-AUC 0.855, 70% recall).",
            language: "Python",
            languageColor: "#3572A5",
            stars: 0,
            url: "https://github.com/Rajeev-72/employee-attrition-system"
        }
    ];

    function isSafeHttpsUrl(urlString) {
        try {
            const parsed = new URL(urlString);
            return parsed.protocol === 'https:';
        } catch {
            return false;
        }
    }

    function getLanguageColor(lang) {
        const colors = {
            'Python': '#3572A5',
            'Jupyter Notebook': '#DA5B0B',
            'C++': '#f34b7d',
            'C': '#555555',
            'Java': '#b07219',
            'HTML': '#e34c26',
            'CSS': '#563d7c',
            'JavaScript': '#f1e05a',
            'TypeScript': '#3178c6',
            'SQL': '#e9967a'
        };
        return colors[lang] || '#8b8f97';
    }

    function loadCachedRepos() {
        try {
            const raw = localStorage.getItem(PORTFOLIO_CONFIG.repoCacheKey);
            if (!raw) return null;
            const cached = JSON.parse(raw);
            if (Date.now() - cached.timestamp < PORTFOLIO_CONFIG.repoCacheTtlMs && Array.isArray(cached.repos)) {
                return cached.repos;
            }
        } catch {
            // Ignore storage errors
        }
        return null;
    }

    function saveCachedRepos(repos) {
        try {
            localStorage.setItem(
                PORTFOLIO_CONFIG.repoCacheKey,
                JSON.stringify({ timestamp: Date.now(), repos })
            );
        } catch {
            // Ignore storage errors
        }
    }

    function renderRepos(repos) {
        if (!reposContainer || !reposLoader) return;
        reposLoader.style.display = 'none';
        reposContainer.textContent = '';

        repos.forEach(repo => {
            const safeUrl = isSafeHttpsUrl(repo.url) ? repo.url : `https://github.com/${PORTFOLIO_CONFIG.githubUsername}`;

            const repoCard = document.createElement('a');
            repoCard.href = safeUrl;
            repoCard.target = '_blank';
            repoCard.rel = 'noopener noreferrer';
            repoCard.className = 'repo__item';

            const headerEl = document.createElement('div');
            headerEl.className = 'repo__header';

            const nameEl = document.createElement('span');
            nameEl.className = 'repo__name';
            nameEl.textContent = repo.name;

            const extIcon = document.createElement('i');
            extIcon.setAttribute('data-lucide', 'external-link');
            extIcon.style.width = '14px';
            extIcon.style.height = '14px';

            headerEl.appendChild(nameEl);
            headerEl.appendChild(extIcon);

            const descEl = document.createElement('p');
            descEl.className = 'repo__desc';
            descEl.textContent = repo.description;

            const footerEl = document.createElement('div');
            footerEl.className = 'repo__footer';

            const langEl = document.createElement('div');
            langEl.className = 'repo__lang';

            const langDot = document.createElement('span');
            langDot.className = 'repo__lang-dot';
            langDot.style.backgroundColor = repo.languageColor;

            const langText = document.createElement('span');
            langText.textContent = repo.language;

            langEl.appendChild(langDot);
            langEl.appendChild(langText);

            const starsEl = document.createElement('div');
            starsEl.className = 'repo__stars';

            const starIcon = document.createElement('i');
            starIcon.setAttribute('data-lucide', 'star');
            starIcon.style.width = '12px';
            starIcon.style.height = '12px';

            const starCount = document.createElement('span');
            starCount.textContent = String(repo.stars);

            starsEl.appendChild(starIcon);
            starsEl.appendChild(starCount);

            footerEl.appendChild(langEl);
            footerEl.appendChild(starsEl);

            repoCard.appendChild(headerEl);
            repoCard.appendChild(descEl);
            repoCard.appendChild(footerEl);

            reposContainer.appendChild(repoCard);
        });

        reposContainer.style.display = 'flex';
        refreshIcons();
    }

    async function fetchGitHubRepos() {
        const cached = loadCachedRepos();
        if (cached && cached.length > 0) {
            renderRepos(cached);
            return;
        }

        try {
            const response = await fetch(
                `https://api.github.com/users/${encodeURIComponent(PORTFOLIO_CONFIG.githubUsername)}/repos?sort=updated&per_page=10`
            );
            if (!response.ok) {
                throw new Error(`GitHub API returned ${response.status}`);
            }
            const data = await response.json();
            const filtered = Array.isArray(data)
                ? data.filter(repo => !repo.fork && !repo.archived).slice(0, 4)
                : [];

            if (filtered.length > 0) {
                const parsedRepos = filtered.map(repo => ({
                    name: repo.name || 'Untitled',
                    description: repo.description || 'Explore this repository for source code and documentation.',
                    language: repo.language || 'Other',
                    languageColor: getLanguageColor(repo.language),
                    stars: Number(repo.stargazers_count) || 0,
                    url: repo.html_url
                }));
                saveCachedRepos(parsedRepos);
                renderRepos(parsedRepos);
            } else {
                renderRepos(fallbackRepos);
            }
        } catch (error) {
            console.warn('GitHub API unavailable, showing curated repositories:', error.message);
            renderRepos(fallbackRepos);
        }
    }

    fetchGitHubRepos();

    /* ==================== CONTACT FORM VALIDATION & DELIVERY ==================== */
    const contactForm = document.getElementById('contact-form');
    const formName = document.getElementById('form-name');
    const formEmail = document.getElementById('form-email');
    const formSubject = document.getElementById('form-subject');
    const formMessage = document.getElementById('form-message');
    const formBotcheck = document.getElementById('form-botcheck');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');
    const submitText = document.getElementById('form-submit-text');

    function showInputError(inputEl, isError) {
        if (!inputEl) return;
        const parent = inputEl.closest('.form__group');
        inputEl.setAttribute('aria-invalid', String(isError));
        if (parent) {
            parent.classList.toggle('error', isError);
        }
    }

    function setFormStatus(type, iconName, title, message, actionLink) {
        if (!formStatus) return;
        formStatus.className = `form__status ${type}`;
        formStatus.textContent = '';

        const icon = document.createElement('i');
        icon.setAttribute('data-lucide', iconName);
        icon.style.width = '18px';
        icon.style.height = '18px';
        icon.style.flexShrink = '0';
        icon.style.marginTop = '2px';

        const content = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = title;
        content.appendChild(strong);
        content.appendChild(document.createElement('br'));

        const body = document.createElement('span');
        body.textContent = message;
        content.appendChild(body);

        if (actionLink) {
            content.appendChild(document.createElement('br'));
            const link = document.createElement('a');
            link.href = actionLink.href;
            link.className = 'form__status-link';
            link.textContent = actionLink.label;
            content.appendChild(link);
        }

        formStatus.appendChild(icon);
        formStatus.appendChild(content);
        formStatus.style.display = 'flex';
        refreshIcons();
    }

    function setSubmitting(isSubmitting) {
        if (!submitBtn || !submitText) return;
        submitBtn.disabled = isSubmitting;
        submitText.textContent = isSubmitting ? 'Sending...' : 'Send Message';
    }

    function buildMailtoHref(name, email, subject, message) {
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(`Hi Rajeev,\n\n${message}\n\nFrom: ${name}\nReply-to: ${email}`);
        return `mailto:${PORTFOLIO_CONFIG.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`;
    }

    if (contactForm) {
        // Clear inline error as user fixes a field
        [formName, formEmail, formSubject, formMessage].forEach(el => {
            if (!el) return;
            el.addEventListener('input', () => {
                if (el.getAttribute('aria-invalid') === 'true') {
                    showInputError(el, false);
                }
            });
        });

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (formStatus) {
                formStatus.style.display = 'none';
                formStatus.className = 'form__status';
            }

            // Honeypot spam trap
            if (formBotcheck && formBotcheck.checked) {
                return;
            }

            const name = formName.value.trim();
            const email = formEmail.value.trim();
            const subject = formSubject.value.trim();
            const message = formMessage.value.trim();

            let isValid = true;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            showInputError(formName, name === '');
            if (name === '') isValid = false;

            showInputError(formEmail, !emailRegex.test(email));
            if (!emailRegex.test(email)) isValid = false;

            showInputError(formSubject, subject === '');
            if (subject === '') isValid = false;

            showInputError(formMessage, message === '');
            if (message === '') isValid = false;

            if (!isValid) return;

            const web3Key = PORTFOLIO_CONFIG.web3formsAccessKey.trim();
            const formspreeUrl = PORTFOLIO_CONFIG.formspreeEndpoint.trim();
            const formsubmitUrl = (PORTFOLIO_CONFIG.formsubmitEndpoint || '').trim();
            const mailtoHref = buildMailtoHref(name, email, subject, message);

            if (!web3Key && !formspreeUrl && !formsubmitUrl) {
                setFormStatus(
                    'error',
                    'circle-alert',
                    'Email service is not configured',
                    'Please send your message directly via your email app.',
                    { label: 'Send via Email App', href: mailtoHref }
                );
                return;
            }

            setSubmitting(true);
            try {
                let response;
                if (web3Key) {
                    response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            access_key: web3Key,
                            name,
                            email,
                            subject,
                            message,
                            from_name: 'Portfolio Contact Form'
                        })
                    });
                } else if (formspreeUrl) {
                    response = await fetch(formspreeUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({ name, email, subject, message })
                    });
                } else {
                    response = await fetch(formsubmitUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            name,
                            email,
                            subject,
                            message,
                            _subject: `Portfolio Message: ${subject}`,
                            _replyto: email,
                            _template: 'table',
                            _captcha: 'false',
                            _honey: ''
                        })
                    });
                }

                const result = await response.json().catch(() => ({}));
                const apiFailed = result.success === false || result.success === 'false';
                if (!response.ok || apiFailed) {
                    throw new Error(result.message || 'Message service returned an error.');
                }

                if (typeof result.message === 'string' && result.message.toLowerCase().includes('activate')) {
                    setFormStatus(
                        'info',
                        'mail',
                        'One-time activation email sent!',
                        'FormSubmit sent a confirmation link to rajeevmangal1510@gmail.com. Click Activate Form once in that email, and all messages will arrive directly in your inbox.'
                    );
                } else {
                    setFormStatus(
                        'success',
                        'circle-check',
                        'Message sent!',
                        'Thank you for reaching out. Your message has been sent directly to my email inbox.'
                    );
                }
                contactForm.reset();
            } catch (err) {
                setFormStatus(
                    'error',
                    'circle-alert',
                    'Could not send message automatically',
                    `Please try again or use your email app as a backup. (${err.message})`,
                    { label: 'Send via Email App', href: mailtoHref }
                );
            } finally {
                setSubmitting(false);
            }
        });
    }
});
