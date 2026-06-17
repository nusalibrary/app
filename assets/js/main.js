// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Theme Switcher Logic
    const themeSwitch = document.getElementById('theme-switch');
    if (themeSwitch) {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Defaulting to dark as requested for VisionOS style, but respecting saved preference
        const currentTheme = savedTheme ? savedTheme : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        themeSwitch.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = theme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            updateParticlesTheme(newTheme);
        });
    }

    // Set Active Nav Link
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Navbar Shrink on Scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Initialize Animations
    initParticles();
    initScrollObserver();
});

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-switch i');
    if (icon) {
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }
}

// 3D Magnetic Tilt Effect
function initTilt() {
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".book-card"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });
        
        VanillaTilt.init(document.querySelectorAll(".stat-card"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.1
        });
        
        VanillaTilt.init(document.querySelectorAll(".login-card"), {
            max: 5,
            speed: 400,
            glare: true,
            "max-glare": 0.1
        });
    }
}

// Fade Up Scroll Animation
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });
}

// Particles Background
function initParticles() {
    if (typeof tsParticles !== 'undefined') {
        loadParticlesConfig(document.documentElement.getAttribute('data-theme') || 'dark');
    }
}

function updateParticlesTheme(theme) {
    if (typeof tsParticles !== 'undefined') {
        const container = tsParticles.domItem(0);
        if (container) container.destroy();
        loadParticlesConfig(theme);
    }
}

function loadParticlesConfig(theme) {
    const color = theme === 'dark' ? "#ffffff" : "#0a1710";
    const opacity = theme === 'dark' ? 0.3 : 0.1;
    
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        particles: {
            color: { value: color },
            links: {
                color: color,
                distance: 150,
                enable: true,
                opacity: opacity,
                width: 1
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: false,
                straight: false,
                outModes: "out"
            },
            number: {
                density: { enable: true, area: 800 },
                value: 40
            },
            opacity: { value: opacity },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } }
        },
        detectRetina: true
    });
}
