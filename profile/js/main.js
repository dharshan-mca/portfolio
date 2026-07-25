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
                        backgroundVideo.pause();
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
    let currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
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
        const skillItems = card.querySelectorAll('.skill-circle-item');
        
        skillItems.forEach(item => {
            const progressCircle = item.querySelector('.progress-circle');
            const percentLabel = item.querySelector('.percent-label .num');
            const targetPercent = parseInt(item.getAttribute('data-percent'), 10);
            
            // R=40 => Circumference is 2 * PI * R = 251.2
            const circumference = 251.2;
            const strokeOffset = circumference - (targetPercent / 100) * circumference;
            
            // Apply stroke offset trigger
            progressCircle.style.strokeDashoffset = strokeOffset;
            
            // Animate internal numerical percentage text
            let currentVal = 0;
            const duration = 1200; // ms
            const stepTime = Math.abs(Math.floor(duration / targetPercent));
            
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
        const counterSpan = card.querySelector('.counter');
        const targetValue = parseInt(counterSpan.getAttribute('data-target'), 10);
        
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
      11. Interactive Projects Detail Modals
    ----------------------------------------------------------------- */
    const projectsData = {
        "1": {
            badge: "Internet of Things (IoT)",
            title: "IoT-Based Vehicle Load Monitoring and Accident Preventing System on Bridge",
            role: "Team Leader & Developer",
            teamSize: "3 Members",
            domain: "Embedded Systems, Safety Engineering",
            duration: "Academic Semester",
            description: "Developed an IoT-based system that monitors bridge vehicle loads using multiple strain and pressure sensors and automatically alerts authorities to prevent bridge overload accidents. Integrated hardware components with remote data alerts.",
            techStack: ["IoT", "Embedded Systems", "Sensors", "Microcontrollers", "Hardware Calibration"]
        },
        "2": {
            badge: "Website Development",
            title: "EduEvolve: Feedback-Driven student portal for continuous education improvement",
            role: "Team Leader & Developer",
            teamSize: "9 Members",
            domain: "Web Application, Education Tech",
            duration: "Academic Semester",
            description: "Led a nine-member development group to craft an interactive web-based feedback application. The platform provides college divisions with structured metrics to evaluate and upgrade faculty courses, curriculum design, and overall learning processes based on anonymous feedback surveys.",
            techStack: ["HTML", "CSS", "JavaScript", "Database (DBMS)", "Form Validation", "Group Management"]
        },
        "3": {
            badge: "Full Stack Web Application",
            title: "WAYFARE – Smart Trip Planner",
            role: "Full Stack Developer",
            teamSize: "Academic Team Project",
            domain: "Web Application, Travel & Tourism",
            duration: "2026",
            description: "WAYFARE is a modern full-stack travel planning and tourism management web application that enables users to explore destinations, browse travel packages, book trips, make secure payments, manage bookings, and receive booking confirmations through a single responsive platform. It features user registration, secure session authentication, package management, a database backend, and a client-side AI assistant chat mockup.",
            techStack: ["HTML5", "CSS3", "JavaScript", "Python (Flask)", "SQLite / SQL"],
            links: [
                { label: "Live Demo (Coming Soon)", icon: "fa-solid fa-circle-play" },
                { label: "GitHub Repository (Coming Soon)", icon: "fa-brands fa-github" }
            ]
        }
    };
    
    const projectModal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    
    document.querySelectorAll('.modal-trigger').forEach(button => {
        button.addEventListener('click', (e) => {
            const targetId = button.getAttribute('data-target');
            const data = projectsData[targetId];
            
            if (data) {
                // Populate Modal Body HTML
                modalContent.innerHTML = `
                    <div class="modal-project-header">
                        <span class="modal-project-badge">${data.badge}</span>
                        <h3 class="modal-project-title">${data.title}</h3>
                    </div>
                    
                    <div class="modal-project-meta-grid">
                        <div class="meta-item">
                            <span>Role</span>
                            <strong>${data.role}</strong>
                        </div>
                        <div class="meta-item">
                            <span>Team Size</span>
                            <strong>${data.teamSize}</strong>
                        </div>
                        <div class="meta-item">
                            <span>Domain</span>
                            <strong>${data.domain}</strong>
                        </div>
                        <div class="meta-item">
                            <span>Duration</span>
                            <strong>${data.duration}</strong>
                        </div>
                    </div>
                    
                    <h4 class="modal-project-desc-title">Project Summary</h4>
                    <p class="modal-project-description">${data.description}</p>
                    
                    <h4 class="modal-project-tech-title">Technologies Utilized</h4>
                    <div class="modal-project-techs">
                        ${data.techStack.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    ${data.links ? `
                    <h4 class="modal-project-tech-title" style="margin-top: 24px;">Project Links</h4>
                    <div class="modal-project-links" style="display: flex; gap: 12px; margin-top: 12px; flex-wrap: wrap;">
                        ${data.links.map(link => `
                            <a href="#" class="btn btn-outline" style="font-size: 0.85rem; padding: 8px 16px; display: inline-flex; align-items: center; gap: 8px; opacity: 0.7; cursor: not-allowed; text-decoration: none;" onclick="event.preventDefault()">
                                <i class="${link.icon}"></i> ${link.label}
                            </a>
                        `).join('')}
                    </div>
                    ` : ''}
                `;
                
                // Open Modal Overlay
                projectModal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Stop scrolling
            }
        });
    });
    
    // Close Modal Trigger Handles
    function closeModal() {
        projectModal.classList.remove('open');
        document.body.style.overflow = 'auto'; // Restore scroll
    }
    
    modalCloseBtn.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeModal();
        }
    });
    
    // Close Modal on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal.classList.contains('open')) {
            closeModal();
        }
    });


    /* -----------------------------------------------------------------
      12. Contact Form Validation & Simulated Mail Sending
    ----------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const successCloseBtn = document.getElementById('success-close-btn');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameField = document.getElementById('form-name');
        const emailField = document.getElementById('form-email');
        const subjectField = document.getElementById('form-subject');
        const messageField = document.getElementById('form-message');
        
        let isValid = true;
        
        // Helper: Validate Empty Fields
        function checkEmpty(field, errorSpanId) {
            const group = field.closest('.form-group');
            if (field.value.trim() === '') {
                group.classList.add('has-error');
                isValid = false;
            } else {
                group.classList.remove('has-error');
            }
        }
        
        checkEmpty(nameField, 'error-name');
        checkEmpty(subjectField, 'error-subject');
        checkEmpty(messageField, 'error-message');
        
        // Validate Email Specifically
        const emailVal = emailField.value.trim();
        const emailGroup = emailField.closest('.form-group');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailVal === '' || !emailRegex.test(emailVal)) {
            emailGroup.classList.add('has-error');
            isValid = false;
        } else {
            emailGroup.classList.remove('has-error');
        }
        
        // Execute Submission Animation if valid
        if (isValid) {
            const formWrapper = contactForm.closest('.contact-form-wrapper');
            formWrapper.classList.add('sending-form');
            
            // Simulate Server processing lag
            setTimeout(() => {
                formWrapper.classList.remove('sending-form');
                
                // Show Custom success feedback popup modal
                successModal.classList.add('open');
                document.body.style.overflow = 'hidden';
                
                // Reset inputs
                contactForm.reset();
            }, 2000);
        }
    });
    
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
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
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

});
