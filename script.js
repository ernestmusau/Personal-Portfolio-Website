// Portfolio Website JavaScript
class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupSmoothScrolling();
        this.setupScrollAnimations();
        this.setupThemeToggle();
        this.setupContactForm();
        this.setupTypewriterEffect();
        this.setupProjectFilter();
        this.setupMobileMenu();
    }

    // Mobile Menu Toggle
    setupMobileMenu() {
        const menuToggle = document.createElement('button');
        menuToggle.innerHTML = '☰';
        menuToggle.className = 'mobile-menu-toggle';
        document.querySelector('.nav-container').appendChild(menuToggle);

        const navLinks = document.querySelector('.nav-links');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu when clicking on links
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.innerHTML = '☰';
            });
        });
    }

    // Active Navigation
    setupNavigation() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.7
        });

        sections.forEach(section => observer.observe(section));
    }

    // Smooth Scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Scroll Animations
    setupScrollAnimations() {
        const animateOnScroll = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        };

        const scrollObserver = new IntersectionObserver(animateOnScroll, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe elements for animation
        document.querySelectorAll('.project-card, .about-content, .hero-content').forEach(el => {
            el.classList.add('animate-on-scroll');
            scrollObserver.observe(el);
        });
    }

    // Theme Toggle
    setupThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '🌙';
        themeToggle.className = 'theme-toggle';
        document.querySelector('.nav-container').appendChild(themeToggle);

        // Check for saved theme or prefer-color-scheme
        const savedTheme = localStorage.getItem('theme') || 
                          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.setTheme(savedTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(newTheme);
        });
    }

    setTheme(theme) {
        const themeToggle = document.querySelector('.theme-toggle');
        
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '☀️';
            themeToggle.title = 'Switch to light mode';
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '🌙';
            themeToggle.title = 'Switch to dark mode';
        }
        
        localStorage.setItem('theme', theme);
    }

    // Typewriter Effect
    setupTypewriterEffect() {
        const heroTitle = document.querySelector('.hero-content h1');
        if (!heroTitle) return;

        const text = heroTitle.innerHTML;
        const highlightedText = text.match(/<span class="highlight">(.*?)<\/span>/);
        
        if (highlightedText) {
            const beforeHighlight = text.split('<span')[0];
            const highlightText = highlightedText[1];
            const afterHighlight = text.split('</span>')[1];

            heroTitle.innerHTML = '';
            
            this.typeWriter(heroTitle, beforeHighlight, 0, () => {
                const highlightSpan = document.createElement('span');
                highlightSpan.className = 'highlight';
                heroTitle.appendChild(highlightSpan);
                
                this.typeWriter(highlightSpan, highlightText, 0, () => {
                    this.typeWriter(heroTitle, afterHighlight, 0);
                });
            });
        }
    }

    typeWriter(element, text, i, callback) {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            setTimeout(() => this.typeWriter(element, text, i + 1, callback), 100);
        } else if (callback) {
            callback();
        }
    }

    // Project Filter System
    setupProjectFilter() {
        const projects = [
            {
                title: "E-Commerce Website",
                description: "A full-stack e-commerce platform with React and Node.js",
                technologies: ["React", "Node.js", "MongoDB", "Express"],
                category: "fullstack",
                github: "https://github.com/ernestmusau/ecommerce",
                live: "https://github.com/ernestmusau"
            },
            {
                title: "Weather Dashboard",
                description: "Real-time weather application with forecast data",
                technologies: ["JavaScript", "API", "CSS3"],
                category: "frontend",
                github: "https://github.com/ernestmusau/weather-app",
                live: "https://github.com/ernestmusau"
            },
            {
                title: "Task Management API",
                description: "RESTful API for task management with authentication",
                technologies: ["Node.js", "Express", "JWT", "MongoDB"],
                category: "backend",
                github: "https://github.com/ernestmusau/task-api",
                live: "https://github.com/ernestmusau"
            },
            {
                title: "Mobile Fitness App",
                description: "Cross-platform fitness tracking application",
                technologies: ["React Native", "Firebase", "Redux"],
                category: "mobile",
                github: "https://github.com/ernestmusau/fitness-app",
                live: "https://github.com/ernestmusau"
            }
        ];

        this.renderProjects(projects);
        this.createFilterButtons(projects);
    }

    renderProjects(projects) {
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = projects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-stack">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                        </svg>
                        Code
                    </a>
                    ${project.live ? `
                    <a href="${project.live}" target="_blank" class="project-link live-demo">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M10.5 8a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
                            <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8zm8 3.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"/>
                        </svg>
                        Live Demo
                    </a>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    createFilterButtons(projects) {
        const categories = ['all', ...new Set(projects.map(project => project.category))];
        const projectsSection = document.querySelector('#projects');
        
        const filterHTML = `
            <div class="project-filters">
                ${categories.map(category => `
                    <button class="filter-btn ${category === 'all' ? 'active' : ''}" 
                            data-filter="${category}">
                        ${category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                `).join('')}
            </div>
        `;

        const projectsGrid = document.querySelector('.projects-grid');
        projectsGrid.insertAdjacentHTML('beforebegin', filterHTML);

        // Add filter functionality
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter projects
                const filter = btn.dataset.filter;
                const projectCards = document.querySelectorAll('.project-card');

                projectCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => card.style.opacity = '1', 50);
                    } else {
                        card.style.opacity = '0';
                        setTimeout(() => card.style.display = 'none', 300);
                    }
                });
            });
        });
    }

    // Contact Form Handler
    setupContactForm() {
        const contactForm = document.createElement('form');
        contactForm.className = 'contact-form';
        contactForm.innerHTML = `
            <div class="form-group">
                <input type="text" name="name" placeholder="Your Name" required>
            </div>
            <div class="form-group">
                <input type="email" name="email" placeholder="Your Email" required>
            </div>
            <div class="form-group">
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" class="btn primary">Send Message</button>
        `;

        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            const contactLinks = contactSection.querySelector('.contact-links');
            contactSection.insertBefore(contactForm, contactLinks);
        }

        contactForm.addEventListener('submit', this.handleFormSubmit);
    }

    handleFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // In a real application, you would send this to your backend
        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            e.target.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
}

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});

// Additional utility functions
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format date
    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Copy to clipboard
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error('Failed to copy text: ', err);
            return false;
        }
    }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Portfolio;
}