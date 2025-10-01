// ISI DARI SCRIPT.JS ANDA SEBELUMNYA
document.addEventListener('DOMContentLoaded', () => {
    
    // --- FUNGSI NAVIGASI AKTIF SAAT SCROLL ---
    const sections = document.querySelectorAll('.main-section');
    const navLinks = document.querySelectorAll('#nav-menu .nav-link');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentSectionId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === currentSectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.5 });
    sections.forEach(section => navObserver.observe(section));

    // --- FUNGSI ANIMASI SAAT SCROLL ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.2 });
    animatedElements.forEach(el => animationObserver.observe(el));

    // --- ANIMASI STAGGER UNTUK SKILLS, PROJECT DAN SERTIFIKAT ---
    const portfolioItems = document.querySelectorAll('.skill-item, .project-item, .sertifikat-item');
    portfolioItems.forEach((item, index) => {
        item.style.setProperty('--animation-delay', `${index * 0.15}s`);
    });

    // --- ANIMASI LETTER REVEAL ---
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        if (heroTitle.querySelector('.letter') === null) {
            heroTitle.innerHTML = heroTitle.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
        }
        
        anime.timeline({loop: false})
            .add({
                targets: '.hero-title',
                opacity: [0, 1],
                duration: 100,
                easing: "easeOutExpo",
            })
            .add({
                targets: '.hero-title .letter',
                opacity: [0, 1],
                translateY: [40, 0],
                translateZ: 0,
                easing: "easeOutExpo",
                duration: 1200,
                delay: (el, i) => 300 + 40 * i
            });
    }
    
    // --- INISIALISASI EFEK TILT ---
    VanillaTilt.init(document.querySelectorAll(".skill-item, .project-item, .sertifikat-item"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
    });

    // --- INISIALISASI EFEK PARTIKEL ---
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 100,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#CFB53B" // Warna emas
                },
                "shape": {
                    "type": "circle",
                },
                "opacity": {
                    "value": 0.6,
                    "random": true,
                },
                "size": {
                    "value": 3,
                    "random": true,
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#CFB53B",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "repulse" // Partikel menjauh dari kursor
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push" // Menambah partikel saat di-klik
                    },
                    "resize": true
                },
                "modes": {
                    "repulse": {
                        "distance": 100, // Jarak efek gelombang
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                }
            },
            "retina_detect": true
        });
    }
    
    // --- FUNGSI MENU MOBILE ---
    const mobileNavToggle = document.querySelector('#mobile-nav-toggle');
    const body = document.querySelector('body');
    if (mobileNavToggle) {
        mobileNavToggle.addEventListener('click', () => {
            body.classList.toggle('sidebar-mobile-active');
            const toggleIcon = mobileNavToggle.querySelector('i');
            if (body.classList.contains('sidebar-mobile-active')) {
                toggleIcon.classList.remove('fa-bars');
                toggleIcon.classList.add('fa-xmark');
            } else {
                toggleIcon.classList.remove('fa-xmark');
                toggleIcon.classList.add('fa-bars');
            }
        });
    }

    // Tutup menu mobile saat link di-klik
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (body.classList.contains('sidebar-mobile-active')) {
                    body.classList.remove('sidebar-mobile-active');
                    const toggleIcon = mobileNavToggle.querySelector('i');
                    toggleIcon.classList.remove('fa-xmark');
                    toggleIcon.classList.add('fa-bars');
                }
            });
        });
    }
});