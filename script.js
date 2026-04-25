/**
 * Professional Website JavaScript
 * Handles all interactive functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Language Switching
    const langEn = document.getElementById('lang-en');
    const langAr = document.getElementById('lang-ar');
    let currentLang = 'en';

    function switchLanguage(lang) {
        currentLang = lang;
        const elements = document.querySelectorAll('[data-en], [data-ar]');
        
        elements.forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = text;
                } else {
                    el.innerHTML = text;
                }
            }
        });

        // Update document direction and language
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        // Update button states
        if (lang === 'en') {
            langEn.classList.add('active');
            langAr.classList.remove('active');
        } else {
            langAr.classList.add('active');
            langEn.classList.remove('active');
        }

        // Store language preference
        localStorage.setItem('language', lang);
    }

    if (langEn && langAr) {
        langEn.addEventListener('click', () => switchLanguage('en'));
        langAr.addEventListener('click', () => switchLanguage('ar'));

        // Load saved language
        const savedLang = localStorage.getItem('language') || 'en';
        switchLanguage(savedLang);
    }

    // Interactive Code Examples
    const runButtons = document.querySelectorAll('.run-btn');
    runButtons.forEach(button => {
        button.addEventListener('click', function() {
            const example = this.closest('.code-example');
            const codeBlock = example.querySelector('code');
            const output = example.querySelector('.output');
            
            // Get the current language code
            const currentLang = localStorage.getItem('language') || 'en';
            const code = codeBlock.getAttribute(`data-${currentLang}`) || codeBlock.textContent;
            
            try {
                // Clear previous output
                output.innerHTML = '';
                
                // Capture console.log output
                let logs = [];
                const originalLog = console.log;
                console.log = function(...args) {
                    logs.push(args.join(' '));
                    originalLog.apply(console, args);
                };
                
                // Run the code
                const result = eval(code);
                
                // Restore console.log
                console.log = originalLog;
                
                // Display logs and result
                if (logs.length > 0) {
                    output.innerHTML = '<strong>Output:</strong><br>' + logs.join('<br>');
                } else if (result !== undefined) {
                    output.innerHTML = '<strong>Result:</strong> ' + result;
                } else {
                    output.innerHTML = '<strong>Code executed successfully!</strong>';
                }
            } catch (error) {
                output.innerHTML = '<strong>Error:</strong> ' + error.message;
            }
        });
    });

    // Interactive greeting example
    const greetBtn = document.getElementById('greetBtn');
    const userNameInput = document.getElementById('userName');
    const greetOutput = document.getElementById('greetOutput');
    
    if (greetBtn) {
        greetBtn.addEventListener('click', function() {
            const name = userNameInput.value.trim();
            if (name) {
                const currentLang = localStorage.getItem('language') || 'en';
                const greeting = currentLang === 'ar' ? 'مرحبا ' : 'Hello ';
                greetOutput.innerHTML = '<strong>' + greeting + name + '!</strong>';
            } else {
                const placeholder = currentLang === 'ar' ? 'يرجى إدخال اسمك' : 'Please enter your name';
                greetOutput.innerHTML = '<strong>' + placeholder + '</strong>';
            }
        });
    }

    // Quiz functionality
    const quizSubmit = document.querySelector('.quiz-submit');
    const quizResult = document.getElementById('quiz-result');
    
    if (quizSubmit) {
        quizSubmit.addEventListener('click', function() {
            const currentLang = localStorage.getItem('language') || 'en';
            let score = 0;
            let total = 3;
            
            // Check answers
            const q1 = document.querySelector('input[name="q1"]:checked');
            const q2 = document.querySelector('input[name="q2"]:checked');
            const q3 = document.querySelector('input[name="q3"]:checked');
            
            if (q1 && q1.value === 'a') score++;
            if (q2 && q2.value === 'b') score++;
            if (q3 && q3.value === 'b') score++;
            
            const percentage = Math.round((score / total) * 100);
            let message = '';
            
            if (currentLang === 'ar') {
                message = `نتيجتك: ${score}/${total} (${percentage}%)`;
                if (percentage === 100) message += ' - ممتاز!';
                else if (percentage >= 67) message += ' - جيد!';
                else message += ' - حاول مرة أخرى!';
            } else {
                message = `Your score: ${score}/${total} (${percentage}%)`;
                if (percentage === 100) message += ' - Excellent!';
                else if (percentage >= 67) message += ' - Good job!';
                else message += ' - Try again!';
            }
            
            quizResult.innerHTML = `<div class="quiz-score">${message}</div>`;
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking on a link
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Show success message (you can customize this)
            alert('شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.');
            
            // Reset form
            this.reset();
            
            // In a real application, you would send this data to a server
            console.log('Form submitted:', data);
        });
    }

    // Animation on scroll - Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .stat-item');
    animateElements.forEach(el => observer.observe(el));

    // Add animation CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .service-card, .portfolio-item, .stat-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .service-card.animate, .portfolio-item.animate, .stat-item.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .service-card { transition-delay: 0.1s; }
        .portfolio-item { transition-delay: 0.2s; }
        .stat-item { transition-delay: 0.1s; }
    `;
    document.head.appendChild(style);

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-item h3');
    let statsAnimated = false;

    function animateStats() {
        const statsSection = document.querySelector('.stats');
        if (!statsSection) return; // Exit if stats section doesn't exist
        
        if (statsAnimated) return;
        
        const statsPosition = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (statsPosition < windowHeight - 100) {
            statsAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target + '+';
                    }
                };
                
                updateCounter();
            });
        }
    }

    window.addEventListener('scroll', animateStats);

    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Add parallax effect to hero (optional)
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        });
    }

    // Portfolio item hover effect
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('img').style.transform = 'scale(1.1)';
        });
        item.addEventListener('mouseleave', function() {
            this.querySelector('img').style.transform = 'scale(1)';
        });
    });

    // Scroll to top button (optional enhancement)
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });

    // Preloader (optional)
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });

    // Initialize
    console.log('Website initialized successfully!');
});

