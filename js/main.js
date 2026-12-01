/*
========================================================================
  DHARSHAN P - PORTFOLIO INTERACTION LOGIC (js/main.js)
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    
    /* -----------------------------------------------------------------
      1. Preloader Hacker Video & Progress Animation
    ----------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('preloader-progress-bar');
    const percentageText = document.getElementById('preloader-percentage-text');
    const statusText = document.getElementById('preloader-status-text');
    const backgroundVideo = document.getElementById('preloader-background-video');

    // Explicitly start video playback to bypass browser autoplay policies
    if (backgroundVideo) {
        backgroundVideo.play().catch(error => {
            console.warn("Autoplay was prevented by the browser. Video will start on user interaction:", error);
        });
    }

    let progress = 0;
    const progressInterval = setInterval(() => {
        // Easing progress increment (gradual compiler feel)
        const increment = Math.floor(Math.random() * 4) + 1;
        progress = Math.min(progress + increment, 100);
        
        progressBar.style.width = `${progress}%`;
        percentageText.textContent = `${progress}%`;

        // Update system compile/boot stages
        if (progress <= 15) {
            statusText.textContent = "[SYSTEM] BOOTING PORTFOLIO KERNEL...";
        } else if (progress <= 30) {
            statusText.textContent = "[LINKING] MODULES: JAVA, WEBV8, DSA-CORE...";
        } else if (progress <= 45) {
            statusText.textContent = "[SECURE] INITIALIZING SOCKET ON PORT 443...";
        } else if (progress <= 60) {
            statusText.textContent = "[COMPILING] CSS, DOM REVEALS, ASSETS...";
        } else if (progress <= 75) {
            statusText.textContent = "[DATABASE] CONNECTING TO LOCAL SQLITE...";
        } else if (progress <= 90) {
            statusText.textContent = "[OPTIMIZE] MINIFYING MEMORY PARADIGMS...";
        } else if (progress <= 99) {
            statusText.textContent = "[SUCCESS] AUTHENTICATION GRANTED...";
        } else if (progress === 100) {
            statusText.textContent = "[READY] SYSTEM ACCESS GRANTED.";
        }
        
        if (progress === 100) {
            clearInterval(progressInterval);
            
            // Graceful preloader exit
            setTimeout(() => {
                preloader.classList.add('fade-out');
                
                // Cleanup video playback to save memory/CPU
                setTimeout(() => {
                    if (backgroundVideo) {
                        try {
                            backgroundVideo.pause();
                        } catch (e) {
                            // Ignore video pause errors if interrupted
                        }
                    }
                }, 600);
                
                // Allow page scroll and trigger first set of scroll reveals
                document.body.style.overflowY = 'auto';
                triggerInitialReveals();
            }, 500);
        }
    }, 60);

    // Prevent scrolling during preloader phase
    document.body.style.overflowY = 'hidden';

    
    /* -----------------------------------------------------------------
      2. Custom Cursor Glow & Trail
    ----------------------------------------------------------------- */
    const cursorGlow = document.getElementById('cursor-glow');
    const cursorDot = document.getElementById('cursor-dot');
    
    let mouseX = 0, mouseY = 0; // Mouse positions
    let glowX = 0, glowY = 0;   // Glow coords (delayed trail)
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot immediately follows the mouse cursor
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Smooth trail interpolation (Spring Physics)
    function animateCursorGlow() {
        const delayFactor = 0.12; // Easing speed
        
        glowX += (mouseX - glowX) * delayFactor;
        glowY += (mouseY - glowY) * delayFactor;
        
        cursorGlow.style.left = `${glowX}px`;
        cursorGlow.style.top = `${glowY}px`;
        
        requestAnimationFrame(animateCursorGlow);
    }
    animateCursorGlow();
    
    // Add hover behaviors to interactive elements
    const hoverElements = document.querySelectorAll('a, button, .project-card, .soft-skill-card, .cert-card, .achievement-card, .timeline-dot');
    hoverElements.forEach(elem => {
        elem.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        elem.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });


    /* -----------------------------------------------------------------
      3. Dark/Light Theme Switcher
    ----------------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Retrieve stored theme or default to dark
    let currentTheme = 'dark';
    try {
        currentTheme = localStorage.getItem('theme') || 'dark';
    } catch (e) {
        console.warn("Storage access restricted:", e);
    }
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        try {
            localStorage.setItem('theme', newTheme);
        } catch (e) {
            console.warn("Storage write restricted:", e);
        }
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }


    /* -----------------------------------------------------------------
      4. Profession Auto-Typing Loop
    ----------------------------------------------------------------- */
    const typingSpan = document.getElementById('typing-profession');
    const professions = [
        "Software Developer", 
        "MCA Student", 
        "Java Developer", 
        "Web Developer"
    ];
    
    let profIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeProfession() {
        const currentWord = professions[profIdx];
        
        if (isDeleting) {
            // Delete characters
            typingSpan.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 50; // Deletes faster
        } else {
            // Write characters
            typingSpan.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 120; // Natural typing speed
        }
        
        // Check word completeness
        if (!isDeleting && charIdx === currentWord.length) {
            // Completed typing word - pause on screen
            isDeleting = true;
            typingSpeed = 1800; // Pause duration
        } else if (isDeleting && charIdx === 0) {
            // Deleted all characters - switch to next word
            isDeleting = false;
            profIdx = (profIdx + 1) % professions.length;
            typingSpeed = 500; // Delay before starting next word
        }
        
        setTimeout(typeProfession, typingSpeed);
    }
    // Start typist loop
    setTimeout(typeProfession, 1000);


    /* -----------------------------------------------------------------
      5. Background Canvas Particle Engine
    ----------------------------------------------------------------- */
    const canvas = document.getElementById('hero-particles');
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const maxParticles = 65;
    
    // Set viewport dimensions
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Screen boundaries bounce
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            
            // Repel from mouse coordinates if close
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.hypot(dx, dy);
            const repelDistance = 140;
            
            if (dist < repelDistance) {
                const force = (repelDistance - dist) / repelDistance;
                const angle = Math.atan2(dy, dx);
                this.x -= Math.cos(angle) * force * 1.5;
                this.y -= Math.sin(angle) * force * 1.5;
            }
        }
        
        draw() {
            // Obtain accent colors from root theme styles
            const rootStyles = getComputedStyle(document.documentElement);
            const dotColor = rootStyles.getPropertyValue('--secondary').trim() || '#06B6D4';
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = dotColor;
            ctx.globalAlpha = 0.25;
            ctx.fill();
        }
    }
    
    // Instantiate particles
    function initParticles() {
        particles = [];
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();
    
    // Draw links between particles and update
    function handleParticles() {
        const rootStyles = getComputedStyle(document.documentElement);
        const lineColorStr = rootStyles.getPropertyValue('--primary-rgb').trim() || '37, 99, 235';
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);
                const maxLineDist = 110;
                
                if (dist < maxLineDist) {
                    const opacity = (maxLineDist - dist) / maxLineDist * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(${lineColorStr}, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        handleParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    /* -----------------------------------------------------------------
      6. Sticky Navbar, Scroll-Spy & Progress Indicator
    ----------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;
        
        // 1. Update Top Progress Indicator
        if (totalHeight > 0) {
            const scrollPercent = (scrollPosition / totalHeight) * 100;
            scrollProgressBar.style.width = `${scrollPercent}%`;
        }
        
        // 2. Shrink Sticky Header
        if (scrollPosition > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // 3. Navigation Scroll-Spy Highlight
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 120;
            const sectionHeight = sec.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
        
        // 4. Back To Top Visibility Toggle
        const backToTopBtn = document.getElementById('back-to-top');
        if (scrollPosition > 550) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });


    /* -----------------------------------------------------------------
      7. Mobile Drawer Navigation Toggle
    ----------------------------------------------------------------- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close Drawer when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    /* -----------------------------------------------------------------
      8. Scroll Animation Observer (Reveal Items)
    ----------------------------------------------------------------- */
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                
                // Specific handles for entering skills or statistics counters
                if (entry.target.classList.contains('skills-category-card')) {
                    animateSkillsInCard(entry.target);
                }
                if (entry.target.classList.contains('stat-card')) {
                    animateCounterInCard(entry.target);
                }
                
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, revealOptions);
    
    function triggerInitialReveals() {
        const revealItems = document.querySelectorAll('.reveal-item');
        revealItems.forEach(item => {
            revealObserver.observe(item);
        });
        
        // Also observe Skill category cards specifically to trigger circular progress
        const skillCards = document.querySelectorAll('.skills-category-card');
        skillCards.forEach(card => {
            revealObserver.observe(card);
        });
        
        // Observe Statistics Cards
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            revealObserver.observe(card);
        });
    }


    /* -----------------------------------------------------------------
      9. Circular SVG Skill Progression Animations
    ----------------------------------------------------------------- */
    function animateSkillsInCard(card) {
        if (!card) return;
        const skillItems = card.querySelectorAll('.skill-circle-item');
        
        skillItems.forEach(item => {
            const progressCircle = item.querySelector('.progress-circle');
            const percentLabel = item.querySelector('.percent-label .num');
            const rawPercent = item.getAttribute('data-percent');
            const targetPercent = parseInt(rawPercent, 10);
            
            if (!progressCircle || !percentLabel || isNaN(targetPercent) || targetPercent <= 0) return;
            
            // R=40 => Circumference is 2 * PI * R = 251.2
            const circumference = 251.2;
            const strokeOffset = circumference - (targetPercent / 100) * circumference;
            
            // Apply stroke offset trigger
            progressCircle.style.strokeDashoffset = strokeOffset;
            
            // Animate internal numerical percentage text
            let currentVal = 0;
            const duration = 1200; // ms
            const stepTime = Math.max(10, Math.abs(Math.floor(duration / targetPercent)));
            
            const timer = setInterval(() => {
                currentVal += 1;
                percentLabel.textContent = currentVal;
                
                if (currentVal >= targetPercent) {
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }


    /* -----------------------------------------------------------------
      10. Statistics Counter Numeric Increment
    ----------------------------------------------------------------- */
    function animateCounterInCard(card) {
        if (!card) return;
        const counterSpan = card.querySelector('.counter');
        if (!counterSpan) return;
        const rawTarget = counterSpan.getAttribute('data-target');
        const targetValue = parseInt(rawTarget, 10);
        if (isNaN(targetValue) || targetValue <= 0) return;
        
        let startVal = 0;
        const duration = 1500; // ms
        const incrementSteps = 50;
        const stepValue = targetValue / incrementSteps;
        const delay = duration / incrementSteps;
        
        const countInterval = setInterval(() => {
            startVal += stepValue;
            if (startVal >= targetValue) {
                counterSpan.textContent = targetValue;
                clearInterval(countInterval);
            } else {
                counterSpan.textContent = Math.floor(startVal);
            }
        }, delay);
    }


    /* -----------------------------------------------------------------
      11. GitHub-Integrated Projects System (REST API, Caching, Live Demo Detection)
    ----------------------------------------------------------------- */
    const GITHUB_USERNAME = 'dharshan-mca';

    // Rich baseline metadata for Dharshan's GitHub repositories
    const GITHUB_PROJECTS_BASE = [
        {
            id: 'Land_acqisition',
            name: 'Land_acqisition',
            displayName: 'LandPredict AI — Land Acquisition Delay Predictor',
            badge: 'AI & Machine Learning',
            bannerClass: 'banner-ai-ml',
            bannerIcon: 'fa-solid fa-brain',
            description: 'Predictive Analytics System (SIH26017) built for Ministry of Rural Development. Features calibrated XGBoost gradient boosting, SHAP explainable AI, and survival analysis to detect project delays early.',
            language: 'Python',
            langColor: '#3572A5',
            languages: ['Python', 'XGBoost', 'Scikit-Learn', 'SHAP', 'Pandas', 'Streamlit'],
            categories: ['ai-ml', 'python', 'datascience'],
            topics: ['machine-learning', 'explainable-ai', 'xgboost', 'predictive-analytics', 'sih2026'],
            html_url: 'https://github.com/dharshan-mca/Land_acqisition',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'AI/ML Architect & Developer',
            domain: 'Government & Infrastructure, Smart India Hackathon',
            updated_at: '2026-11-10T12:00:00Z'
        },
        {
            id: 'ShopSphere',
            name: 'ShopSphere',
            displayName: 'ShopSphere — Full-Stack E-Commerce Platform',
            badge: 'Full Stack Web App',
            bannerClass: 'banner-fullstack',
            bannerIcon: 'fa-solid fa-cart-shopping',
            description: 'Modern production-grade e-commerce application built with React, TypeScript, Tailwind CSS, Node.js, Express, and Prisma ORM with role-based auth, secure sessions, and checkout workflow.',
            language: 'TypeScript',
            langColor: '#3178C6',
            languages: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'Tailwind CSS'],
            categories: ['fullstack', 'webdev'],
            topics: ['ecommerce', 'react', 'typescript', 'fullstack', 'prisma', 'express'],
            html_url: 'https://github.com/dharshan-mca/ShopSphere',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'Full Stack Developer',
            domain: 'E-Commerce, Web Engineering',
            updated_at: '2026-11-08T15:30:00Z'
        },
        {
            id: 'Taxi',
            name: 'Taxi',
            displayName: 'CityRide Taxi — Cab Booking & Fleet Dispatch Web Platform',
            badge: 'Web Application & Fleet Dispatch',
            bannerClass: 'banner-webdev',
            bannerIcon: 'fa-solid fa-taxi',
            description: 'Interactive cab booking platform featuring an instant fare calculator, fleet management, booking workflow, and user/driver portals. Deployed and live on GitHub Pages.',
            language: 'HTML',
            langColor: '#E34F26',
            languages: ['HTML5', 'CSS3', 'JavaScript', 'Python (Flask)', 'SQLite'],
            categories: ['fullstack', 'webdev'],
            topics: ['taxi-booking', 'fleet-management', 'web-app', 'github-pages', 'flask'],
            html_url: 'https://github.com/dharshan-mca/Taxi',
            stars: 0,
            forks: 0,
            has_pages: true,
            liveDemoUrl: 'https://dharshan-mca.github.io/Taxi/',
            demoVideoUrl: null,
            role: 'Full Stack Web Developer',
            domain: 'Urban Mobility & Fleet Dispatch',
            updated_at: '2026-11-05T10:15:00Z'
        },
        {
            id: 'BakeStock',
            name: 'BakeStock',
            displayName: 'BakeStock — Offline Bakery & Inventory Management',
            badge: 'Android Native Application',
            bannerClass: 'banner-android',
            bannerIcon: 'fa-brands fa-android',
            description: 'Production-grade offline-first Android application built with Kotlin, Jetpack Compose, Material 3, and Room DB for commercial bakeries with recipe scaling and atomic batching.',
            language: 'Kotlin',
            langColor: '#A97BFF',
            languages: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room Database', 'MVVM', 'SQLite'],
            categories: ['android'],
            topics: ['android', 'kotlin', 'jetpack-compose', 'offline-first', 'room-database'],
            html_url: 'https://github.com/dharshan-mca/BakeStock',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'Android Native Developer',
            domain: 'Food Manufacturing & Inventory ERP',
            updated_at: '2026-11-04T09:00:00Z'
        },
        {
            id: 'spendsense',
            name: 'spendsense',
            displayName: 'SpendSense — Smart Android UPI Expense Tracker',
            badge: 'Android FinTech Application',
            bannerClass: 'banner-android',
            bannerIcon: 'fa-solid fa-wallet',
            description: 'Modern Android personal finance and UPI expense tracking app built with Kotlin, Jetpack Compose, and Room Database featuring automated notification parsing and spending visualization.',
            language: 'Kotlin',
            langColor: '#A97BFF',
            languages: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Material 3', 'Liquid Glass UI'],
            categories: ['android'],
            topics: ['android', 'kotlin', 'jetpack-compose', 'expense-tracker', 'fintech'],
            html_url: 'https://github.com/dharshan-mca/spendsense',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'Mobile Software Engineer',
            domain: 'FinTech, Personal Finance Management',
            updated_at: '2026-11-02T14:45:00Z'
        },
        {
            id: 'Wayfare',
            name: 'Wayfare',
            displayName: 'WAYFARE — Smart Trip Planner & Tourism Web Platform',
            badge: 'Full Stack Web Application',
            bannerClass: 'banner-python',
            bannerIcon: 'fa-solid fa-plane-departure',
            description: 'Comprehensive tourism management and trip planning platform allowing destination discovery, package bookings, secure payments, and interactive travel itinerary management.',
            language: 'Python',
            langColor: '#3572A5',
            languages: ['Python', 'Flask', 'HTML5', 'CSS3', 'JavaScript', 'SQLite'],
            categories: ['fullstack', 'python', 'webdev'],
            topics: ['flask', 'travel-planner', 'full-stack', 'python', 'sqlite'],
            html_url: 'https://github.com/dharshan-mca/Wayfare',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'Full Stack Developer',
            domain: 'Travel & Tourism Tech',
            updated_at: '2026-10-28T18:00:00Z'
        },
        {
            id: 'MKCE_MCA_Java_Training_Dharshan',
            name: 'MKCE_MCA_Java_Training_Dharshan',
            displayName: 'MCA Advanced Java Programming Repository',
            badge: 'Java Software Engineering',
            bannerClass: 'banner-java',
            bannerIcon: 'fa-brands fa-java',
            description: 'Academic and practical repository covering core Java, object-oriented design patterns, collections framework, multi-threading, algorithmic problem solving, and JDBC connectivity.',
            language: 'Java',
            langColor: '#B07219',
            languages: ['Java', 'OOP', 'Data Structures', 'JDBC', 'Design Patterns'],
            categories: ['java'],
            topics: ['java', 'oop', 'data-structures', 'algorithms', 'mca'],
            html_url: 'https://github.com/dharshan-mca/MKCE_MCA_Java_Training_Dharshan',
            stars: 0,
            forks: 0,
            has_pages: false,
            liveDemoUrl: null,
            demoVideoUrl: null,
            role: 'Lead Student Programmer',
            domain: 'Software Engineering & Core Systems',
            updated_at: '2026-10-20T11:20:00Z'
        },
        {
            id: 'portfolio',
            name: 'portfolio',
            displayName: 'Developer Portfolio Website',
            badge: 'Web Portfolio & Showcase',
            bannerClass: 'banner-webdev',
            bannerIcon: 'fa-solid fa-laptop-code',
            description: 'Personal portfolio website engineered with clean semantic HTML5, CSS3 glassmorphism, responsive UI, theme toggling, and real-time GitHub API repository synchronization.',
            language: 'CSS',
            langColor: '#563D7C',
            languages: ['HTML5', 'CSS3', 'JavaScript', 'Node.js'],
            categories: ['webdev'],
            topics: ['portfolio', 'glassmorphism', 'javascript', 'responsive-design'],
            html_url: 'https://github.com/dharshan-mca/portfolio',
            stars: 0,
            forks: 0,
            has_pages: true,
            liveDemoUrl: 'https://dharshan-mca.github.io/portfolio/',
            demoVideoUrl: null,
            role: 'Frontend & System Developer',
            domain: 'Personal Branding & Portfolio',
            updated_at: '2026-11-12T05:30:00Z'
        }
    ];

    let githubProjects = [...GITHUB_PROJECTS_BASE];
    let currentProjectCategory = 'all';
    let projectSearchQuery = '';

    // DOM Elements
    const projectsGrid = document.getElementById('projects-grid');
    const projectSearchInput = document.getElementById('project-search-input');
    const projectSearchClear = document.getElementById('project-search-clear');
    const projectEmptyState = document.getElementById('project-empty-state');
    const projectResetBtn = document.getElementById('project-reset-filters-btn');
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectResultsCounter = document.getElementById('project-results-counter');

    // Modals
    const projectModal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const videoModal = document.getElementById('video-modal');
    const videoModalCloseBtn = document.getElementById('video-modal-close-btn');
    const videoModalContainer = document.getElementById('video-modal-container');

    // Helper: Map language to icon & color
    function getLangMeta(lang) {
        const l = (lang || '').toLowerCase();
        if (l === 'kotlin') return { icon: 'fa-brands fa-android', color: '#A97BFF', banner: 'banner-android' };
        if (l === 'python') return { icon: 'fa-brands fa-python', color: '#3572A5', banner: 'banner-python' };
        if (l === 'typescript' || l === 'javascript') return { icon: 'fa-brands fa-react', color: '#3178C6', banner: 'banner-fullstack' };
        if (l === 'java') return { icon: 'fa-brands fa-java', color: '#EA580C', banner: 'banner-java' };
        if (l === 'html') return { icon: 'fa-brands fa-html5', color: '#E34F26', banner: 'banner-webdev' };
        if (l === 'css') return { icon: 'fa-brands fa-css3-alt', color: '#563D7C', banner: 'banner-webdev' };
        return { icon: 'fa-solid fa-code', color: '#06B6D4', banner: 'banner-fullstack' };
    }

    // Categorize incoming repo automatically
    function autoCategorizeRepo(repo) {
        const name = (repo.name || '').toLowerCase();
        const desc = (repo.description || '').toLowerCase();
        const lang = (repo.language || '').toLowerCase();
        const cats = [];

        if (name.includes('land') || desc.includes('machine learning') || desc.includes('xgboost') || desc.includes('predictive') || desc.includes('shap')) {
            cats.push('ai-ml');
        }
        if (lang === 'kotlin' || desc.includes('android') || desc.includes('compose')) {
            cats.push('android');
        }
        if (name.includes('shop') || name.includes('wayfare') || name.includes('taxi') || desc.includes('full-stack') || desc.includes('fullstack') || desc.includes('ecommerce')) {
            cats.push('fullstack');
        }
        if (lang === 'python' || desc.includes('python') || desc.includes('flask') || desc.includes('django')) {
            cats.push('python');
        }
        if (lang === 'java' || name.includes('java') || desc.includes('java')) {
            cats.push('java');
        }
        if (lang === 'html' || lang === 'css' || lang === 'javascript' || lang === 'typescript' || repo.has_pages || desc.includes('web')) {
            cats.push('webdev');
        }
        if (desc.includes('data science') || desc.includes('analytics')) {
            cats.push('datascience');
        }
        if (cats.length === 0) {
            cats.push('other');
        }
        return cats;
    }

    // Render Project Cards
    function renderProjects(projects) {
        if (!projectsGrid) return;

        if (projectResultsCounter) {
            if (projects.length === 0) {
                projectResultsCounter.textContent = 'No projects matching criteria';
            } else if (projects.length === githubProjects.length) {
                projectResultsCounter.textContent = `Showing all ${projects.length} projects from GitHub`;
            } else {
                projectResultsCounter.textContent = `Showing ${projects.length} of ${githubProjects.length} projects`;
            }
        }

        if (projects.length === 0) {
            projectsGrid.innerHTML = '';
            projectsGrid.style.display = 'none';
            if (projectEmptyState) projectEmptyState.style.display = 'block';
            return;
        }

        if (projectEmptyState) projectEmptyState.style.display = 'none';
        projectsGrid.style.display = 'grid';

        projectsGrid.innerHTML = projects.map(proj => {
            const langMeta = getLangMeta(proj.language);
            const bannerClass = proj.bannerClass || langMeta.banner;
            const bannerIcon = proj.bannerIcon || langMeta.icon;
            const langColor = proj.langColor || langMeta.color;

            return `
                <div class="project-card reveal-item" data-id="${proj.id}">
                    <div class="project-card-banner ${bannerClass}">
                        <span class="project-banner-badge">${proj.badge || 'PROJECT'}</span>
                        <i class="${bannerIcon} project-card-banner-icon"></i>
                        <span class="project-banner-lang">
                            <span class="lang-dot" style="background-color: ${langColor};"></span>
                            ${proj.language || 'Code'}
                        </span>
                    </div>

                    <div class="project-card-body">
                        <div class="project-repo-meta">
                            <span class="project-repo-name"><i class="fa-brands fa-github"></i> ${proj.name}</span>
                            ${proj.stars > 0 ? `<span><i class="fa-solid fa-star" style="color: #EAB308;"></i> ${proj.stars}</span>` : ''}
                        </div>

                        <h3 class="project-card-title" title="${proj.displayName}">${proj.displayName}</h3>
                        <p class="project-card-desc">${proj.description}</p>

                        <div class="project-tech-tags">
                            ${(proj.languages || [proj.language]).slice(0, 5).map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
                        </div>

                        <div class="project-card-actions">
                            <a href="${proj.html_url}" target="_blank" rel="noopener noreferrer" class="proj-btn-source" title="View Source Code on GitHub">
                                <i class="fa-brands fa-github"></i> Source Code
                            </a>

                            ${proj.liveDemoUrl ? `
                                <a href="${proj.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="proj-btn-demo" title="Open Live Deployed Web Application">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
                                </a>
                            ` : ''}

                            ${proj.demoVideoUrl ? `
                                <button type="button" class="proj-btn-video" data-action="watch-video" data-id="${proj.id}" title="Watch Video Demo">
                                    <i class="fa-solid fa-circle-play"></i> Demo
                                </button>
                            ` : ''}

                            <button type="button" class="proj-btn-details" data-action="details" data-id="${proj.id}" title="View Complete Project Details">
                                <i class="fa-solid fa-circle-info"></i> Details
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (typeof revealObserver !== 'undefined') {
            projectsGrid.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));
        }
    }

    // Filter Logic
    function filterProjects() {
        const q = projectSearchQuery.trim().toLowerCase();
        const filtered = githubProjects.filter(p => {
            const matchesCat = (currentProjectCategory === 'all' || (p.categories && p.categories.includes(currentProjectCategory)));
            const matchesSearch = !q || (
                (p.displayName && p.displayName.toLowerCase().includes(q)) ||
                (p.name && p.name.toLowerCase().includes(q)) ||
                (p.description && p.description.toLowerCase().includes(q)) ||
                (p.language && p.language.toLowerCase().includes(q)) ||
                (p.languages && p.languages.some(l => l.toLowerCase().includes(q))) ||
                (p.topics && p.topics.some(t => t.toLowerCase().includes(q)))
            );
            return matchesCat && matchesSearch;
        });

        renderProjects(filtered);
    }

    // Update Project Category Counts
    function updateProjectCategoryCounts() {
        const counts = {
            all: githubProjects.length,
            'ai-ml': 0,
            fullstack: 0,
            android: 0,
            python: 0,
            java: 0,
            webdev: 0
        };

        githubProjects.forEach(p => {
            if (p.categories) {
                p.categories.forEach(c => {
                    if (counts[c] !== undefined) counts[c]++;
                });
            }
        });

        Object.keys(counts).forEach(cat => {
            const el = document.getElementById(`proj-count-${cat}`);
            if (el) el.textContent = counts[cat];
        });
    }

    // Open Project Details Modal
    function openProjectModal(projectId) {
        const proj = githubProjects.find(p => p.id === projectId || p.name === projectId);
        if (!proj) return;

        modalContent.innerHTML = `
            <div class="modal-project-header">
                <span class="modal-project-badge">${proj.badge || 'PROJECT'}</span>
                <h3 class="modal-project-title">${proj.displayName}</h3>
            </div>
            
            <div class="modal-project-meta-grid">
                <div class="meta-item">
                    <span>Developer</span>
                    <strong>${proj.role || 'Dharshan P'}</strong>
                </div>
                <div class="meta-item">
                    <span>Primary Language</span>
                    <strong>${proj.language || 'Software'}</strong>
                </div>
                <div class="meta-item">
                    <span>Domain</span>
                    <strong>${proj.domain || 'Software Engineering'}</strong>
                </div>
                <div class="meta-item">
                    <span>Repository</span>
                    <strong><a href="${proj.html_url}" target="_blank" rel="noopener noreferrer" style="color: var(--secondary); text-decoration: underline;">dharshan-mca/${proj.name}</a></strong>
                </div>
            </div>
            
            <h4 class="modal-project-desc-title">Project Summary</h4>
            <p class="modal-project-description">${proj.description}</p>
            
            <h4 class="modal-project-tech-title">Technologies & Stacks</h4>
            <div class="modal-project-techs">
                ${(proj.languages || [proj.language]).map(tech => `<span>${tech}</span>`).join('')}
            </div>

            <h4 class="modal-project-tech-title" style="margin-top: 24px;">Project Links & Actions</h4>
            <div class="modal-project-links" style="display: flex; gap: 12px; margin-top: 12px; flex-wrap: wrap;">
                <a href="${proj.html_url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.85rem; padding: 9px 18px; display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
                    <i class="fa-brands fa-github"></i> View on GitHub <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
                </a>

                ${proj.liveDemoUrl ? `
                    <a href="${proj.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="font-size: 0.85rem; padding: 9px 18px; display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Live Demo
                    </a>
                ` : ''}

                ${proj.demoVideoUrl ? `
                    <a href="${proj.demoVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="font-size: 0.85rem; padding: 9px 18px; display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
                        <i class="fa-solid fa-circle-play"></i> Watch Demo Video
                    </a>
                ` : ''}
            </div>
        `;

        projectModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    // Open Video Demo Modal
    function openVideoModal(videoUrl, title) {
        if (!videoModal || !videoModalContainer) {
            window.open(videoUrl, '_blank');
            return;
        }

        const titleEl = document.getElementById('video-modal-title');
        if (titleEl) titleEl.textContent = title ? `${title} — Demo Video` : 'Project Demo Video';

        // Check if YouTube
        const ytMatch = videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
        if (ytMatch) {
            videoModalContainer.innerHTML = `
                <iframe style="position: absolute; top:0; left:0; width:100%; height:100%; border:0;" src="https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1" allowfullscreen allow="autoplay"></iframe>
            `;
        } else {
            videoModalContainer.innerHTML = `
                <iframe style="position: absolute; top:0; left:0; width:100%; height:100%; border:0;" src="${videoUrl}" allowfullscreen></iframe>
            `;
        }

        videoModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (videoModal) videoModal.classList.remove('open');
        if (videoModalContainer) videoModalContainer.innerHTML = '';
        document.body.style.overflow = 'auto';
    }

    if (videoModalCloseBtn) videoModalCloseBtn.addEventListener('click', closeVideoModal);
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeVideoModal();
        });
    }

    function closeModal() {
        if (projectModal) projectModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeModal();
        });
    }

    // Event Delegation on Projects Grid
    if (projectsGrid) {
        projectsGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const projId = btn.getAttribute('data-id');
            const proj = githubProjects.find(p => p.id === projId || p.name === projId);

            if (action === 'details') {
                openProjectModal(projId);
            } else if (action === 'watch-video' && proj && proj.demoVideoUrl) {
                openVideoModal(proj.demoVideoUrl, proj.displayName);
            }
        });
    }

    // Project Category Filters
    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentProjectCategory = btn.getAttribute('data-category') || 'all';
            filterProjects();
        });
    });

    // Project Search Input
    if (projectSearchInput) {
        projectSearchInput.addEventListener('input', (e) => {
            projectSearchQuery = e.target.value;
            if (projectSearchClear) {
                projectSearchClear.style.display = projectSearchQuery ? 'flex' : 'none';
            }
            filterProjects();
        });
    }

    if (projectSearchClear) {
        projectSearchClear.addEventListener('click', () => {
            if (projectSearchInput) projectSearchInput.value = '';
            projectSearchQuery = '';
            projectSearchClear.style.display = 'none';
            filterProjects();
        });
    }

    // Reset Filters from Empty State
    if (projectResetBtn) {
        projectResetBtn.addEventListener('click', () => {
            if (projectSearchInput) projectSearchInput.value = '';
            projectSearchQuery = '';
            if (projectSearchClear) projectSearchClear.style.display = 'none';
            currentProjectCategory = 'all';
            projectFilterBtns.forEach(b => {
                if (b.getAttribute('data-category') === 'all') {
                    b.classList.add('active');
                    b.setAttribute('aria-selected', 'true');
                } else {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                }
            });
            filterProjects();
        });
    }

    // Fetch Projects from GitHub
    async function loadGitHubProjects(forceRefresh = false) {
        // Show skeletons while loading if grid is currently empty
        if (!projectsGrid.children.length) {
            projectsGrid.innerHTML = Array(6).fill(0).map(() => `
                <div class="project-card-skeleton">
                    <div class="skeleton-banner"></div>
                    <div class="skeleton-body">
                        <div class="skeleton-line title"></div>
                        <div class="skeleton-line w90"></div>
                        <div class="skeleton-line w60"></div>
                        <div class="skeleton-line w40" style="margin-top: auto;"></div>
                    </div>
                </div>
            `).join('');
        }

        try {
            // 1. Try local server endpoint first
            let reposData = null;

            try {
                const reposRes = await fetch(`/api/github/repos${forceRefresh ? '?refresh=1' : ''}`);
                if (reposRes.ok) {
                    const parsed = await reposRes.json();
                    if (parsed && Array.isArray(parsed.repos) && parsed.repos.length > 0) {
                        reposData = parsed.repos;
                    }
                }
            } catch (err) {
                // If local server is not running or on static host, fallback to direct GitHub API
            }

            // 2. Fallback to direct GitHub API with localStorage cache
            if (!reposData) {
                const cachedRepos = localStorage.getItem('gh_repos_cache');
                const cacheTime = localStorage.getItem('gh_cache_time');
                const now = Date.now();

                if (!forceRefresh && cachedRepos && cacheTime && (now - parseInt(cacheTime, 10) < 30 * 60 * 1000)) {
                    reposData = JSON.parse(cachedRepos);
                } else {
                    const directRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
                    if (directRes.ok) {
                        const raw = await directRes.json();
                        if (Array.isArray(raw)) {
                            // Map incoming GitHub API repos
                            reposData = raw.filter(r => !r.fork).map(r => {
                                const base = GITHUB_PROJECTS_BASE.find(b => b.name === r.name) || {};
                                const cats = base.categories || autoCategorizeRepo(r);
                                const isTaxi = r.name === 'Taxi';
                                const hasPages = r.has_pages || isTaxi;
                                const liveDemo = hasPages ? `https://${GITHUB_USERNAME}.github.io/${r.name}/` : (r.homepage || base.liveDemoUrl || null);

                                return {
                                    id: r.name,
                                    name: r.name,
                                    displayName: base.displayName || r.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                                    badge: base.badge || (cats[0] ? cats[0].toUpperCase() : 'PROJECT'),
                                    bannerClass: base.bannerClass || getLangMeta(r.language).banner,
                                    bannerIcon: base.bannerIcon || getLangMeta(r.language).icon,
                                    description: r.description || base.description || `Software development project by ${GITHUB_USERNAME} on GitHub.`,
                                    language: r.language || base.language || 'Code',
                                    languages: base.languages || (r.language ? [r.language] : ['Software']),
                                    categories: cats,
                                    topics: r.topics || base.topics || [],
                                    html_url: r.html_url,
                                    stars: r.stargazers_count || 0,
                                    forks: r.forks_count || 0,
                                    has_pages: hasPages,
                                    liveDemoUrl: liveDemo,
                                    demoVideoUrl: base.demoVideoUrl || null,
                                    role: base.role || 'Developer',
                                    domain: base.domain || 'Software Engineering',
                                    updated_at: r.updated_at
                                };
                            });
                            try {
                                localStorage.setItem('gh_repos_cache', JSON.stringify(reposData));
                                localStorage.setItem('gh_cache_time', now.toString());
                            } catch (e) {}
                        }
                    }
                }
            }

            // 3. If repos were retrieved successfully, merge with master list
            if (reposData && Array.isArray(reposData) && reposData.length > 0) {
                // Ensure any known enrichments from GITHUB_PROJECTS_BASE are preserved
                githubProjects = reposData.map(r => {
                    const base = GITHUB_PROJECTS_BASE.find(b => b.name === r.name);
                    return base ? { ...base, ...r, liveDemoUrl: r.liveDemoUrl || base.liveDemoUrl } : r;
                });

                // Also make sure any base projects not in reposData are still accessible
                GITHUB_PROJECTS_BASE.forEach(b => {
                    if (!githubProjects.some(p => p.name === b.name)) {
                        githubProjects.push(b);
                    }
                });
            } else {
                githubProjects = [...GITHUB_PROJECTS_BASE];
            }

        } catch (error) {
            console.warn('GitHub synchronization note (using cached/baseline data):', error);
            githubProjects = [...GITHUB_PROJECTS_BASE];
        } finally {
            updateProjectCategoryCounts();
            filterProjects();
        }
    }

    // Initial GitHub load
    loadGitHubProjects();

    // Close Modals on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (projectModal && projectModal.classList.contains('open')) closeModal();
            if (videoModal && videoModal.classList.contains('open')) closeVideoModal();
            if (typeof closeAllCertModals === 'function') closeAllCertModals();
        }
    });


    /* -----------------------------------------------------------------
      12. Contact Form Validation & Direct Email Forwarding (pdharshanmca@gmail.com)
    ----------------------------------------------------------------- */
    const CONTACT_RECIPIENT_EMAIL = 'pdharshanmca@gmail.com';
    const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_RECIPIENT_EMAIL}`;
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const successModalMessage = document.getElementById('success-modal-message');
    const successCloseBtn = document.getElementById('success-close-btn');
    const formStatusBanner = document.getElementById('form-status-banner');
    const submitContactBtn = document.getElementById('btn-submit-contact');

    function buildMailtoUrl(name, email, subject, message) {
        const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
        const mailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        return `mailto:${CONTACT_RECIPIENT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    }

    function buildGmailUrl(name, email, subject, message) {
        const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
        const mailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_RECIPIENT_EMAIL)}&su=${mailSubject}&body=${mailBody}`;
    }

    function showFormStatus(text, mailtoUrl, gmailUrl, isInfo = false) {
        if (!formStatusBanner) return;
        formStatusBanner.textContent = '';
        formStatusBanner.appendChild(document.createTextNode(text + ' '));
        if (gmailUrl) {
            const gmailLink = document.createElement('a');
            gmailLink.href = gmailUrl;
            gmailLink.target = '_blank';
            gmailLink.rel = 'noopener noreferrer';
            gmailLink.textContent = 'Send via Gmail';
            formStatusBanner.appendChild(gmailLink);
        }
        if (gmailUrl && mailtoUrl) {
            formStatusBanner.appendChild(document.createTextNode(' or '));
        }
        if (mailtoUrl) {
            const link = document.createElement('a');
            link.href = mailtoUrl;
            link.textContent = 'Open Email App';
            formStatusBanner.appendChild(link);
        }
        formStatusBanner.classList.toggle('is-info', isInfo);
        formStatusBanner.style.display = 'block';
    }

    function hideFormStatus() {
        if (!formStatusBanner) return;
        formStatusBanner.style.display = 'none';
        formStatusBanner.innerHTML = '';
        formStatusBanner.classList.remove('is-info');
    }

    if (contactForm) {
        // Clear validation errors as user types
        ['form-name', 'form-email', 'form-subject', 'form-message'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', () => {
                    const group = el.closest('.form-group');
                    if (group) group.classList.remove('has-error');
                    hideFormStatus();
                });
            }
        });

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            hideFormStatus();

            const nameField = document.getElementById('form-name');
            const emailField = document.getElementById('form-email');
            const subjectField = document.getElementById('form-subject');
            const messageField = document.getElementById('form-message');

            const nameVal = nameField.value.trim();
            const emailVal = emailField.value.trim();
            const subjectVal = subjectField.value.trim();
            const messageVal = messageField.value.trim();

            let isValid = true;

            // Helper: Validate Empty Fields
            function checkEmpty(field) {
                const group = field.closest('.form-group');
                if (field.value.trim() === '') {
                    group.classList.add('has-error');
                    isValid = false;
                } else {
                    group.classList.remove('has-error');
                }
            }

            checkEmpty(nameField);
            checkEmpty(subjectField);
            checkEmpty(messageField);

            // Validate Email Specifically
            const emailGroup = emailField.closest('.form-group');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailVal === '' || !emailRegex.test(emailVal)) {
                emailGroup.classList.add('has-error');
                isValid = false;
            } else {
                emailGroup.classList.remove('has-error');
            }

            if (!isValid) return;

            const formWrapper = contactForm.closest('.contact-form-wrapper');
            if (formWrapper) formWrapper.classList.add('sending-form');
            if (submitContactBtn) submitContactBtn.disabled = true;

            const mailtoUrl = buildMailtoUrl(nameVal, emailVal, subjectVal, messageVal);
            const gmailUrl = buildGmailUrl(nameVal, emailVal, subjectVal, messageVal);

            // FormSubmit requires HTTP/HTTPS origin; fallback to email links if opened via file://
            if (window.location.protocol === 'file:') {
                if (formWrapper) formWrapper.classList.remove('sending-form');
                if (submitContactBtn) submitContactBtn.disabled = false;
                showFormStatus(
                    'Direct web forwarding requires running via an HTTP/HTTPS URL.',
                    mailtoUrl,
                    gmailUrl,
                    true
                );
                return;
            }

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 15000);

            try {
                const response = await fetch(FORMSUBMIT_ENDPOINT, {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: nameVal,
                        email: emailVal,
                        subject: subjectVal,
                        message: messageVal,
                        _replyto: emailVal,
                        _subject: `Portfolio Inquiry: ${subjectVal}`,
                        _template: 'table',
                        _captcha: 'false'
                    })
                });
                clearTimeout(timeoutId);

                const result = await response.json().catch(() => ({}));
                const isSuccess = response.ok && (result.success === true || result.success === 'true');

                if (isSuccess) {
                    if (successModalMessage) {
                        successModalMessage.textContent = '';
                        successModalMessage.appendChild(document.createTextNode('Your message has been forwarded to '));
                        const strongRecipient = document.createElement('strong');
                        strongRecipient.textContent = CONTACT_RECIPIENT_EMAIL;
                        successModalMessage.appendChild(strongRecipient);
                        successModalMessage.appendChild(document.createTextNode('. Dharshan will review your query and reply to '));
                        const strongSender = document.createElement('strong');
                        strongSender.textContent = emailVal;
                        successModalMessage.appendChild(strongSender);
                        successModalMessage.appendChild(document.createTextNode(' shortly.'));
                    }
                    successModal.classList.add('open');
                    document.body.style.overflow = 'hidden';
                    contactForm.reset();
                } else {
                    const serverMsg = result.message || 'Unable to forward via web service right now.';
                    const friendlyMsg = serverMsg.toLowerCase().includes('activation')
                        ? `FormSubmit activation is pending for ${CONTACT_RECIPIENT_EMAIL} (check Inbox/Spam for the "Activate Form" link). Meanwhile:`
                        : `${serverMsg}`;
                    showFormStatus(friendlyMsg, mailtoUrl, gmailUrl);
                }
            } catch (error) {
                clearTimeout(timeoutId);
                const errMsg = error.name === 'AbortError'
                    ? 'The mail server took too long to respond.'
                    : 'Network error while sending message.';
                showFormStatus(errMsg, mailtoUrl, gmailUrl);
            } finally {
                if (formWrapper) formWrapper.classList.remove('sending-form');
                if (submitContactBtn) submitContactBtn.disabled = false;
            }
        });
    }
    
    // Close Success Modal
    function closeSuccess() {
        successModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }
    
    successCloseBtn.addEventListener('click', closeSuccess);
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeSuccess();
        }
    });


    /* -----------------------------------------------------------------
      13. Button Click Ripple Effects
    ----------------------------------------------------------------- */
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });


    /* -----------------------------------------------------------------
      14. Magnetic Buttons Behavior (Micro-physics)
    ----------------------------------------------------------------- */
    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(mag => {
        mag.addEventListener('mousemove', function(e) {
            const pos = this.getBoundingClientRect();
            const mx = e.clientX - pos.left - pos.width / 2;
            const my = e.clientY - pos.top - pos.height / 2;
            
            // Pull element 25% of cursor offset
            this.style.transform = `translate(${mx * 0.28}px, ${my * 0.28}px)`;
        });
        
        mag.addEventListener('mouseleave', function() {
            // Smoothly ease element back to home position
            this.style.transform = 'translate(0, 0)';
        });
    });


    /* -----------------------------------------------------------------
      15. Back to Top Floating Action
    ----------------------------------------------------------------- */
    const backToTopBtn = document.getElementById('back-to-top');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* -----------------------------------------------------------------
      16. Upgraded Interactive Certificates System
          (Dynamic Rendering, Category Filtering, Live Search, 
           Detailed Description Modal & High-Res Lightbox with Zoom)
    ----------------------------------------------------------------- */
    const certificatesData = [
        {
            id: "cert-aws",
            title: "AWS Certified Developer - Associate",
            issuer: "Infosys Springboard",
            issuerLogo: "fa-brands fa-aws",
            issuerColor: "#FF9900",
            date: "April 11, 2026",
            issuedDate: "May 29, 2026",
            category: "cloud",
            categoryName: "Cloud Computing",
            badgeClass: "badge-cloud",
            file: "public/certificates/aws.png",
            fileType: "image",
            verificationUrl: "https://verify.onwingspan.com",
            verificationText: "Infosys Wingspan",
            recipient: "Dharshan Patchaimuthu",
            score: null,
            skills: ["AWS Cloud", "Amazon EC2", "Amazon S3", "IAM", "Serverless", "Cloud Security"],
            shortDescription: "In-depth cloud developer curriculum covering AWS core infrastructure, scalable storage, compute services, and secure cloud software engineering.",
            detailedDescription: "Successfully completed the rigorous AWS Certified Developer - Associate training curriculum provided through Infosys Springboard. Gained hands-on practical knowledge in architecting scalable and highly available cloud applications using Amazon Web Services. Covered core AWS computing with Amazon EC2, cloud storage management with Amazon S3, fine-grained access control with IAM, serverless compute paradigms, and cloud security best practices.",
            relevance: "Essential for architecting, deploying, and maintaining enterprise-grade full-stack web applications on scalable cloud platforms, optimizing operational costs, and guaranteeing 99.9% uptime."
        },
        {
            id: "cert-gemini",
            title: "Gemini Certified Student (University)",
            issuer: "Google for Education",
            issuerLogo: "fa-brands fa-google",
            issuerColor: "#4285F4",
            date: "September 1, 2026",
            validThrough: "September 1, 2029",
            category: "ai-ml",
            categoryName: "AI & Machine Learning",
            badgeClass: "badge-ai-ml",
            file: "public/certificates/google gemini.png",
            fileType: "image",
            verificationUrl: "",
            verificationText: "Google for Education Qualification",
            recipient: "Dharshan P",
            score: null,
            skills: ["Google AI", "Gemini Models", "Prompt Engineering", "Generative AI", "AI Workflows", "Productivity Automation"],
            shortDescription: "Certified by Google for demonstrating core knowledge, skills, and foundational competencies in utilizing Google AI and Gemini models.",
            detailedDescription: "Awarded official qualification as a Gemini Certified Student by Google for Education. Demonstrated technical competency and mastery in leveraging Google's multimodal Gemini generative AI models, designing multi-step prompt engineering sequences, automating complex analytical workflows, and integrating conversational AI models responsibly into software projects.",
            relevance: "Empowers me to build next-generation applications infused with generative AI, intelligent search, natural language interfaces, and AI-driven workflow automations."
        },
        {
            id: "cert-python",
            title: "Beginning Python",
            issuer: "Infosys Springboard",
            issuerLogo: "fa-brands fa-python",
            issuerColor: "#3776AB",
            date: "August 1, 2026",
            issuedDate: "August 4, 2026",
            category: "programming",
            categoryName: "Programming & Development",
            badgeClass: "badge-programming",
            file: "public/certificates/python.png",
            fileType: "image",
            verificationUrl: "https://verify.onwingspan.com",
            verificationText: "Infosys Wingspan",
            recipient: "Dharshan Patchaimuthu",
            score: null,
            skills: ["Python 3", "Data Structures", "OOP", "Algorithm Design", "File I/O", "Modular Code"],
            shortDescription: "Comprehensive training in core Python programming, data structures, object-oriented concepts, and clean algorithmic code development.",
            detailedDescription: "Completed specialized training in Beginning Python on Infosys Springboard. Acquired deep competency in Python fundamentals, core data structures (lists, tuples, sets, dictionaries), procedural and object-oriented programming patterns, modular scripting, custom exception handling, and file system I/O.",
            relevance: "Forms the technical foundation for developing robust backend web services (Flask/FastAPI), processing algorithmic datasets, and writing automation scripts."
        },
        {
            id: "cert-adobe",
            title: "Adobe University Hackathon",
            issuer: "Adobe (via Unstop)",
            issuerLogo: "fa-solid fa-laptop-code",
            issuerColor: "#FF0000",
            date: "August 9, 2026",
            category: "programming",
            categoryName: "Programming & Development",
            badgeClass: "badge-programming",
            file: "public/certificates/adobe.png",
            fileType: "image",
            verificationUrl: "",
            verificationText: "Verified by Unstop & Adobe",
            recipient: "Dharshan P (M. Kumaraswamy College of Engineering)",
            score: null,
            skills: ["Hackathon Problem Solving", "Rapid Prototyping", "UI/UX Engineering", "Team Leadership", "Agile Sprints"],
            shortDescription: "Participated in the competitive nationwide Adobe University Hackathon, engineering innovative software solutions under rapid turnaround timeframes.",
            detailedDescription: "Selected and participated in the nationwide Adobe University Hackathon organized by Adobe in collaboration with the Unstop platform. Collaborated within an intensive competitive environment to conceptualize, design, and rapidly prototype full-featured software solutions addressing challenging industry problem statements.",
            relevance: "Validates my ability to innovate rapidly, collaborate efficiently under tight hackathon sprint timelines, and transform complex conceptual ideas into working software prototypes."
        },
        {
            id: "cert-wordpress",
            title: "Build a Free Website with WordPress",
            issuer: "Coursera Project Network",
            issuerLogo: "fa-brands fa-wordpress",
            issuerColor: "#21759B",
            date: "August 5, 2026",
            category: "webdev",
            categoryName: "Web Development",
            badgeClass: "badge-webdev",
            file: "public/certificates/wordpress.png",
            fileType: "image",
            verificationUrl: "https://coursera.org/verify/GXQVHJM083ZY",
            verificationText: "Coursera: GXQVHJM083ZY",
            recipient: "Dharshan P",
            score: null,
            skills: ["WordPress", "CMS Architecture", "Responsive Design", "Theme Customization", "Site Navigation", "Web Publishing"],
            shortDescription: "Hands-on project developing and deploying responsive websites using WordPress, covering block editors, navigation menus, and theme configuration.",
            detailedDescription: "Successfully completed the Coursera Project Network course in WordPress website development authorized by Coursera. Built and customized responsive websites, configured hierarchical navigation structures, integrated media blocks, applied custom styling themes, and managed end-to-end CMS publishing workflows.",
            relevance: "Expands my web development skill set to include the world's most popular CMS, enabling fast delivery of client portals, informational business websites, and dynamic blogs."
        },
        {
            id: "cert-seo",
            title: "Search Engine Optimization (SEO) with Squarespace",
            issuer: "Coursera (Freedom Learning Group)",
            issuerLogo: "fa-solid fa-chart-line",
            issuerColor: "#000000",
            date: "August 5, 2026",
            category: "webdev",
            categoryName: "Web Development",
            badgeClass: "badge-webdev",
            file: "public/certificates/seo.png",
            fileType: "image",
            verificationUrl: "https://coursera.org/verify/BZAG1UBN4ST5",
            verificationText: "Coursera: BZAG1UBN4ST5",
            recipient: "Dharshan P",
            score: null,
            skills: ["SEO Strategies", "On-Page Optimization", "Metadata & Titles", "XML Sitemaps", "Search Visibility", "Web Analytics"],
            shortDescription: "Mastered on-page search engine optimization principles, metadata structuring, keyword positioning, and search engine discoverability.",
            detailedDescription: "Completed an online project authorized by Coursera and delivered by Freedom Learning Group. Learned practical strategies for on-page SEO, including optimizing page titles, meta descriptions, image alt tags, URL slugs, site architecture, XML sitemap generation, and search engine indexing best practices.",
            relevance: "Ensures that modern web applications and developer portfolios are built with optimal technical SEO foundations to drive organic search traffic and enhance visibility."
        },
        {
            id: "cert-excel",
            title: "Getting Started with Microsoft Excel",
            issuer: "Coursera (Freedom Learning Group)",
            issuerLogo: "fa-solid fa-file-excel",
            issuerColor: "#107C41",
            date: "January 29, 2026",
            category: "datascience",
            categoryName: "Data Science",
            badgeClass: "badge-datascience",
            file: "public/certificates/microsoft_certificate.png",
            fileType: "image",
            verificationUrl: "https://coursera.org/verify/7G8ZN20ZVG3C",
            verificationText: "Coursera: 7G8ZN20ZVG3C",
            recipient: "Dharshan P",
            score: null,
            skills: ["Microsoft Excel", "Formulas & Functions", "Data Sorting & Filtering", "Pivot Tables", "Chart Visualizations", "Data Modeling"],
            shortDescription: "Hands-on guided project mastering spreadsheet calculations, mathematical functions, data formatting, and visual chart analysis.",
            detailedDescription: "Completed the hands-on project 'Getting Started with Microsoft Excel' authorized by Coursera. Gained fluency with formula construction, logical operations, VLOOKUP queries, dynamic data sorting and conditional filtering, tabular data summaries, and visual business intelligence charting.",
            relevance: "Essential for exploratory data analysis, data preparation, spreadsheet modeling, and translating raw data metrics into visual insights for software engineering projects."
        },
        {
            id: "cert-communication",
            title: "Communication Skills",
            issuer: "UNICEF & YuWaah! (Passport to Earning)",
            issuerLogo: "fa-solid fa-comments",
            issuerColor: "#00ADEF",
            date: "July 28, 2026",
            category: "skills",
            categoryName: "Technical & Professional Skills",
            badgeClass: "badge-skills",
            file: "public/certificates/communication.png",
            fileType: "image",
            verificationUrl: "https://skills.myp2e.org",
            verificationText: "P2E Score: 94.7%",
            recipient: "Dharshan P",
            score: "94.7%",
            skills: ["Workplace Communication", "Active Listening", "Professional Presentations", "Team Alignment", "Conflict Resolution"],
            shortDescription: "Achieved with 94.7% distinction covering active listening, verbal and written professional communication, and team alignment.",
            detailedDescription: "Earned Certificate of Completion with an outstanding score of 94.7% from UNICEF's YuWaah! Passport to Earning program. Developed core workplace competencies including active listening techniques, professional oral and written communication, structured technical presentation, and collaborative negotiation within multi-disciplinary teams.",
            relevance: "Empowers me to communicate technical requirements clearly to both engineers and stakeholders, lead sprint discussions, and foster a cohesive development culture."
        },
        {
            id: "cert-bano-job-ready",
            title: "Bano Job Ready",
            issuer: "UNICEF & YuWaah! (Passport to Earning)",
            issuerLogo: "fa-solid fa-briefcase",
            issuerColor: "#00ADEF",
            date: "July 24, 2026",
            category: "skills",
            categoryName: "Technical & Professional Skills",
            badgeClass: "badge-skills",
            file: "public/certificates/Bano Job Ready.png",
            fileType: "image",
            verificationUrl: "https://skills.myp2e.org",
            verificationText: "P2E Score: 75%",
            recipient: "Dharshan P",
            score: "75%",
            skills: ["Career Readiness", "Corporate Etiquette", "Problem Solving", "Time Management", "Workplace Standards"],
            shortDescription: "Career readiness certification focusing on professional workplace ethics, corporate mindset, time management, and industry standards.",
            detailedDescription: "Completed the Bano Job Ready curriculum created by UNICEF and Generation Unlimited (YuWaah!). Focused on professional development, corporate etiquette, agile workplace workflows, constructive teamwork, personal time management, and problem-solving methodologies essential for modern software industry roles.",
            relevance: "Reflects readiness to seamlessly transition into high-performance engineering teams, adhere to organizational standards, and deliver reliable software contributions."
        },
        {
            id: "cert-digital-ambassador",
            title: "Digital Campus Ambassador (IBM & IIT Campaign)",
            issuer: "CORIZO (IBM & IIT Nation-wide Campaign)",
            issuerLogo: "fa-solid fa-award",
            issuerColor: "#8B5CF6",
            date: "November 11, 2026",
            category: "skills",
            categoryName: "Technical & Professional Skills",
            badgeClass: "badge-skills",
            file: "public/certificates/digital Marketing IBM.png",
            fileType: "image",
            verificationUrl: "",
            verificationText: "Reg No: CRZ43201",
            recipient: "DHARSHAN",
            score: null,
            skills: ["Campus Leadership", "Technical Mentorship", "Community Engagement", "Digital Outreach", "Program Coordination"],
            shortDescription: "Recognized for dedicated contribution as Digital Campus Ambassador promoting skill-based technical learning in nationwide IBM & IIT campaign.",
            detailedDescription: "Awarded Certificate of Participation and Contribution by Corizo for outstanding dedication during the 'IBM and IIT Nation wide Internship Campaign'. Served as Digital Campus Ambassador promoting skill-based technical education, mentoring peer students on emerging technologies, and coordinating tech event participation across the campus.",
            relevance: "Highlights leadership skills, proactive community engagement, and passion for sharing technical knowledge and mentoring fellow aspiring developers."
        }
    ];

    // Modal References
    const certDescriptionModal = document.getElementById('cert-description-modal');
    const certPreviewModal = document.getElementById('cert-preview-modal');
    const certModalCloseBtn = document.getElementById('cert-modal-close-btn');
    const certPreviewCloseBtn = document.getElementById('cert-preview-close-btn');
    const certsGrid = document.getElementById('certifications-grid');
    const searchInput = document.getElementById('cert-search-input');
    const searchClearBtn = document.getElementById('cert-search-clear');
    const resetFiltersBtn = document.getElementById('cert-reset-filters-btn');
    const filterBtns = document.querySelectorAll('.cert-filter-btn');

    // Zoom State
    let currentZoom = 1.0;
    const minZoom = 0.5;
    const maxZoom = 3.0;
    const zoomStep = 0.25;
    let activeCertId = null;
    let currentCategory = 'all';
    let searchQuery = '';

    function applyZoom() {
        const previewImg = document.getElementById('cert-preview-img');
        const zoomLevelEl = document.getElementById('cert-zoom-level');
        if (previewImg) {
            previewImg.style.transform = `scale(${currentZoom})`;
        }
        if (zoomLevelEl) {
            zoomLevelEl.textContent = `${Math.round(currentZoom * 100)}%`;
        }
    }

    // Close all Certificate Modals
    window.closeAllCertModals = function() {
        if (certDescriptionModal) certDescriptionModal.classList.remove('open');
        if (certPreviewModal) certPreviewModal.classList.remove('open');
        document.body.style.overflow = 'auto';
        currentZoom = 1.0;
        applyZoom();
    };

    if (certModalCloseBtn) {
        certModalCloseBtn.addEventListener('click', closeAllCertModals);
    }
    if (certPreviewCloseBtn) {
        certPreviewCloseBtn.addEventListener('click', closeAllCertModals);
    }
    if (certDescriptionModal) {
        certDescriptionModal.addEventListener('click', (e) => {
            if (e.target === certDescriptionModal) closeAllCertModals();
        });
    }
    if (certPreviewModal) {
        certPreviewModal.addEventListener('click', (e) => {
            if (e.target === certPreviewModal) closeAllCertModals();
        });
    }

    // Zoom Controls
    const zoomInBtn = document.getElementById('cert-zoom-in');
    const zoomOutBtn = document.getElementById('cert-zoom-out');
    const zoomResetBtn = document.getElementById('cert-zoom-reset');

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
            currentZoom = Math.min(currentZoom + zoomStep, maxZoom);
            applyZoom();
        });
    }
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
            currentZoom = Math.max(currentZoom - zoomStep, minZoom);
            applyZoom();
        });
    }
    if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', () => {
            currentZoom = 1.0;
            applyZoom();
        });
    }

    // Open Description Modal
    function openDescriptionModal(certId) {
        const cert = certificatesData.find(c => c.id === certId);
        if (!cert) return;
        activeCertId = certId;

        const content = document.getElementById('cert-modal-content');
        if (!content) return;

        content.innerHTML = `
            <div class="cert-modal-header-tag">
                <span class="cert-modal-category ${cert.badgeClass}">${cert.categoryName}</span>
                <span class="cert-verify-tag" style="font-size: 0.85rem;">
                    <i class="fa-regular fa-circle-check"></i> ${cert.verificationText || 'Verified Certificate'}
                </span>
            </div>

            <h3 class="cert-modal-title">${cert.title}</h3>

            <div class="cert-modal-meta-grid">
                <div class="cert-modal-meta-item">
                    <span class="meta-label">Issuing Organization</span>
                    <span class="meta-val">
                        <i class="${cert.issuerLogo}" style="color: ${cert.issuerColor};"></i> ${cert.issuer}
                    </span>
                </div>
                <div class="cert-modal-meta-item">
                    <span class="meta-label">Completion Date</span>
                    <span class="meta-val"><i class="fa-regular fa-calendar"></i> ${cert.date}</span>
                </div>
                <div class="cert-modal-meta-item">
                    <span class="meta-label">Recipient</span>
                    <span class="meta-val"><i class="fa-solid fa-user-graduate"></i> ${cert.recipient}</span>
                </div>
                <div class="cert-modal-meta-item">
                    <span class="meta-label">Credential Verification</span>
                    <span class="meta-val">
                        ${cert.verificationUrl ? `
                            <a href="${cert.verificationUrl}" target="_blank" rel="noopener noreferrer">
                                Verify Online <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
                            </a>
                        ` : `
                            <span>${cert.score ? `Assessment Score: ${cert.score}` : 'Institution Verified'}</span>
                        `}
                    </span>
                </div>
            </div>

            <h4 class="cert-modal-section-title">
                <i class="fa-solid fa-graduation-cap"></i> What I Learned & Key Outcomes
            </h4>
            <p class="cert-modal-paragraph">${cert.detailedDescription}</p>

            <h4 class="cert-modal-section-title">
                <i class="fa-solid fa-microchip"></i> Skills & Technologies Covered
            </h4>
            <div class="cert-modal-skills-list">
                ${cert.skills.map(s => `<span class="cert-modal-skill-chip">${s}</span>`).join('')}
            </div>

            <h4 class="cert-modal-section-title">
                <i class="fa-solid fa-briefcase"></i> Relevance to Professional Development
            </h4>
            <p class="cert-modal-paragraph" style="margin-bottom: 0;">${cert.relevance}</p>

            <div class="cert-modal-preview-cta">
                <button class="btn btn-primary" id="btn-open-preview-from-desc" style="display: inline-flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-eye"></i> View Certificate (High Res)
                </button>
                <a href="${cert.file}" download="${cert.file.split('/').pop()}" class="btn btn-secondary" style="display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
                    <i class="fa-solid fa-download"></i> Download Certificate
                </a>
            </div>
        `;

        const viewPreviewBtn = document.getElementById('btn-open-preview-from-desc');
        if (viewPreviewBtn) {
            viewPreviewBtn.addEventListener('click', () => {
                closeAllCertModals();
                openPreviewModal(certId);
            });
        }

        certDescriptionModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    // Open Fullscreen Lightbox Preview
    function openPreviewModal(certId) {
        const cert = certificatesData.find(c => c.id === certId);
        if (!cert) return;
        activeCertId = certId;

        // Reset zoom
        currentZoom = 1.0;
        applyZoom();

        const titleEl = document.getElementById('cert-preview-title');
        const badgeEl = document.getElementById('cert-lightbox-badge');
        const downloadBtn = document.getElementById('cert-download-btn');
        const newtabBtn = document.getElementById('cert-newtab-btn');
        const footerEl = document.getElementById('cert-lightbox-footer');
        const canvas = document.getElementById('cert-preview-canvas');

        if (titleEl) titleEl.textContent = `${cert.title} - ${cert.issuer}`;
        if (badgeEl) badgeEl.textContent = cert.categoryName;
        
        const filename = cert.file.split('/').pop();
        if (downloadBtn) {
            downloadBtn.setAttribute('href', cert.file);
            downloadBtn.setAttribute('download', filename);
        }
        if (newtabBtn) {
            newtabBtn.setAttribute('href', cert.file);
        }

        // Render Canvas (Support both Image and PDF files)
        const isPdf = cert.file.toLowerCase().endsWith('.pdf');
        if (isPdf) {
            canvas.innerHTML = `
                <iframe src="${cert.file}#view=FitH" class="cert-pdf-frame" title="${cert.title} PDF Preview"></iframe>
            `;
            const zoomControls = document.querySelector('.zoom-controls');
            if (zoomControls) zoomControls.style.display = 'none';
        } else {
            canvas.innerHTML = `
                <img src="${cert.file}" alt="${cert.title} Original Certificate" class="cert-preview-image" id="cert-preview-img">
            `;
            const zoomControls = document.querySelector('.zoom-controls');
            if (zoomControls) zoomControls.style.display = 'inline-flex';
        }

        // Update footer caption
        if (footerEl) {
            footerEl.innerHTML = `
                <span>Awarded to <strong>${cert.recipient}</strong> &bull; Completed ${cert.date}</span>
                <span>${cert.verificationText || 'Official Credential'}</span>
            `;
        }

        certPreviewModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    // Switch to Description from inside Lightbox
    const viewDescFromPreviewBtn = document.getElementById('cert-view-desc-from-preview');
    if (viewDescFromPreviewBtn) {
        viewDescFromPreviewBtn.addEventListener('click', () => {
            if (activeCertId) {
                closeAllCertModals();
                openDescriptionModal(activeCertId);
            }
        });
    }

    // Render Cards in Grid
    function renderCertificates(certs) {
        if (!certsGrid) return;
        const emptyState = document.getElementById('cert-empty-state');
        const counterEl = document.getElementById('cert-results-counter');

        if (counterEl) {
            if (certs.length === 0) {
                counterEl.textContent = 'No certificates matching criteria';
            } else if (certs.length === certificatesData.length) {
                counterEl.textContent = `Showing all ${certs.length} certificates`;
            } else {
                counterEl.textContent = `Showing ${certs.length} of ${certificatesData.length} certificates`;
            }
        }

        if (certs.length === 0) {
            certsGrid.innerHTML = '';
            certsGrid.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }

        if (emptyState) emptyState.style.display = 'none';
        certsGrid.style.display = 'grid';

        certsGrid.innerHTML = certs.map(cert => `
            <div class="cert-card reveal-item" data-id="${cert.id}">
                <div class="cert-thumbnail-wrapper" data-action="preview" data-id="${cert.id}">
                    <span class="cert-card-badge ${cert.badgeClass}">${cert.categoryName}</span>
                    <img src="${cert.file}" alt="${cert.title} Certificate" class="cert-thumbnail-img" loading="lazy">
                    <div class="cert-thumbnail-overlay">
                        <span class="cert-quick-preview-btn"><i class="fa-solid fa-eye"></i> Quick View</span>
                    </div>
                </div>
                <div class="cert-card-body">
                    <div class="cert-meta-row">
                        <span class="cert-issuer-tag">
                            <i class="${cert.issuerLogo}" style="color: ${cert.issuerColor};"></i>
                            ${cert.issuer}
                        </span>
                        <span class="cert-date-tag">
                            <i class="fa-regular fa-calendar"></i> ${cert.date}
                        </span>
                    </div>
                    <h3 class="cert-title" title="${cert.title}">${cert.title}</h3>
                    <p class="cert-desc">${cert.shortDescription}</p>
                    <div class="cert-skill-tags">
                        ${cert.skills.slice(0, 4).map(s => `<span class="cert-skill-tag">${s}</span>`).join('')}
                        ${cert.skills.length > 4 ? `<span class="cert-skill-tag">+${cert.skills.length - 4} more</span>` : ''}
                    </div>
                    <div class="cert-card-actions">
                        <button class="cert-btn-desc" data-action="desc" data-id="${cert.id}">
                            <i class="fa-solid fa-circle-info"></i> View Description
                        </button>
                        <button class="cert-btn-preview" data-action="preview" data-id="${cert.id}" title="View Certificate Preview">
                            <i class="fa-solid fa-eye"></i> View Certificate
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Re-attach observer for newly rendered cards
        if (typeof revealObserver !== 'undefined') {
            certsGrid.querySelectorAll('.reveal-item').forEach(el => revealObserver.observe(el));
        }
    }

    // Filter Logic
    function filterCertificates() {
        const q = searchQuery.trim().toLowerCase();
        const filtered = certificatesData.filter(cert => {
            const matchesCategory = (currentCategory === 'all' || cert.category === currentCategory);
            const matchesSearch = !q || (
                cert.title.toLowerCase().includes(q) ||
                cert.issuer.toLowerCase().includes(q) ||
                cert.categoryName.toLowerCase().includes(q) ||
                cert.skills.some(s => s.toLowerCase().includes(q)) ||
                cert.shortDescription.toLowerCase().includes(q) ||
                cert.detailedDescription.toLowerCase().includes(q)
            );
            return matchesCategory && matchesSearch;
        });

        renderCertificates(filtered);
    }

    // Event Delegation on Grid
    if (certsGrid) {
        certsGrid.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const certId = btn.getAttribute('data-id');
            if (action === 'desc') {
                openDescriptionModal(certId);
            } else if (action === 'preview') {
                openPreviewModal(certId);
            }
        });
    }

    // Category Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.getAttribute('data-category') || 'all';
            filterCertificates();
        });
    });

    // Search Input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (searchClearBtn) {
                searchClearBtn.style.display = searchQuery ? 'flex' : 'none';
            }
            filterCertificates();
        });
    }

    // Search Clear Button
    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            searchQuery = '';
            searchClearBtn.style.display = 'none';
            filterCertificates();
        });
    }

    // Reset Filters from Empty State
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            searchQuery = '';
            if (searchClearBtn) searchClearBtn.style.display = 'none';
            currentCategory = 'all';
            filterBtns.forEach(b => {
                if (b.getAttribute('data-category') === 'all') {
                    b.classList.add('active');
                    b.setAttribute('aria-selected', 'true');
                } else {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                }
            });
            filterCertificates();
        });
    }

    // Update Counts on Filter Pills
    function updateCategoryCounts() {
        const counts = {
            all: certificatesData.length,
            cloud: 0,
            'ai-ml': 0,
            programming: 0,
            webdev: 0,
            datascience: 0,
            skills: 0
        };
        certificatesData.forEach(c => {
            if (counts[c.category] !== undefined) {
                counts[c.category]++;
            }
        });
        Object.keys(counts).forEach(cat => {
            const el = document.getElementById(`count-${cat}`);
            if (el) el.textContent = counts[cat];
        });
    }

    // Initialize Certificates
    updateCategoryCounts();
    filterCertificates();

});
