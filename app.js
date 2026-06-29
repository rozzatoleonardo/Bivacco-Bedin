document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. SCROLL EFFECT ON HEADER
       ========================================================================== */
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = navMenu.querySelectorAll('a');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        mobileToggle.classList.toggle('active');
        
        // Accessibility
        const isOpen = navMenu.classList.contains('open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`#nav-menu a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    /* ==========================================================================
       3. HERO BACKGROUND PARALLAX
       ========================================================================== */
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroBg && scrolled <= window.innerHeight) {
            heroBg.style.transform = `scale(${1.04 + scrolled * 0.0001}) translateY(${scrolled * 0.08}px)`;
        }
    });

    /* ==========================================================================
       4. ROUTE SWITCHER TABS (CAI 765 & CAI 764)
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.route-tab');
    const routeDetails = document.querySelectorAll('.route-detail');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetRoute = button.getAttribute('data-route');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active to current
            button.classList.add('active');
            
            // Hide all details
            routeDetails.forEach(detail => detail.classList.remove('active'));
            // Show target detail
            const activeDetail = document.getElementById(targetRoute);
            if (activeDetail) {
                activeDetail.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       5. INTERACTIVE PACKING CHECKLIST
       ========================================================================== */
    const checklistItems = document.querySelectorAll('#alpine-checklist input[type="checkbox"]');
    const progressPercent = document.getElementById('progress-percent');
    const progressBar = document.getElementById('progress-bar');
    const resetBtn = document.getElementById('reset-checklist');

    // Load initial state from LocalStorage
    function loadChecklistState() {
        let savedState = JSON.parse(localStorage.getItem('bedin_checklist_v2')) || {};
        checklistItems.forEach(item => {
            const itemId = item.getAttribute('data-id');
            if (savedState[itemId] !== undefined) {
                item.checked = savedState[itemId];
            }
        });
        updateProgress();
    }

    // Save current state to LocalStorage
    function saveChecklistState() {
        let state = {};
        checklistItems.forEach(item => {
            const itemId = item.getAttribute('data-id');
            state[itemId] = item.checked;
        });
        localStorage.setItem('bedin_checklist_v2', JSON.stringify(state));
        updateProgress();
    }

    // Calculate and update progress UI
    function updateProgress() {
        const total = checklistItems.length;
        const checked = Array.from(checklistItems).filter(item => item.checked).length;
        const percent = Math.round((checked / total) * 100);
        
        progressPercent.textContent = `${percent}%`;
        progressBar.style.width = `${percent}%`;
    }

    // Checklist Event Listeners
    checklistItems.forEach(item => {
        item.addEventListener('change', saveChecklistState);
    });

    resetBtn.addEventListener('click', () => {
        checklistItems.forEach(item => {
            item.checked = false;
        });
        saveChecklistState();
    });

    loadChecklistState();

    /* ==========================================================================
       6. ALPINE WEATHER & SNOW COVER SIMULATOR
       ========================================================================== */
    const refreshWeatherBtn = document.getElementById('refresh-weather');
    const weatherUpdateTime = document.getElementById('weather-update-time');
    
    if (refreshWeatherBtn) {
        // Weather states mapping (including snow cover conditions)
        const weatherConditions = [
        {
            name: "Soleggiato Estivo",
            status: "Sicuro",
            statusClass: "green-badge",
            temp: "14°C",
            min: "6°",
            max: "16°",
            snow: "0 cm (Assente, roccia pulita)",
            wind: "12 km/h NE",
            humidity: "45%",
            pressure: "1018 hPa",
            uv: "Alto (8/10)",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M22 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
        },
        {
            name: "Instabilità / Tempesta",
            status: "Pericolo",
            statusClass: "red-badge",
            temp: "2°C",
            min: "-2°",
            max: "5°",
            snow: "8 cm (Neve fresca in accumulo, rocce ghiacciate)",
            wind: "55 km/h NW (Raffiche 80km/h)",
            humidity: "95%",
            pressure: "992 hPa",
            uv: "Nullo (0/10)",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19A3.5 3.5 0 0 0 13 15.7a5 5 0 0 0-9.6 1.3 4 4 0 0 0-1.4 7.6H17.5a4.5 4.5 0 0 0 0-9Z"/><path d="m13 17-4 6h3s-1 1-1 3l4-5h-3s1-1 1-4Z"/></svg>`
        },
        {
            name: "Condizioni Primaverili / Innevamento",
            status: "Alpinistico",
            statusClass: "yellow-badge",
            temp: "-4°C",
            min: "-9°",
            max: "-1°",
            snow: "140 cm (Innevamento continuo, ramponi & piccozza obbligatori)",
            wind: "28 km/h N",
            humidity: "50%",
            pressure: "1014 hPa",
            uv: "Medio (5/10)",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="m17 5-5-3-5 3"/><path d="m17 19-5 3-5-3"/><path d="M2 12h20"/><path d="m5 7 3 5-3 5"/><path d="m19 7-3 5 3 5"/></svg>`
        },
        {
            name: "Nebbia Umida",
            status: "Cautela",
            statusClass: "yellow-badge",
            temp: "6°C",
            min: "3°",
            max: "9°",
            snow: "0 cm (Assente, roccia bagnata e scivolosa)",
            wind: "15 km/h E",
            humidity: "98%",
            pressure: "1007 hPa",
            uv: "Basso (2/10)",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16"/><path d="M4 14h16"/><path d="M4 18h16"/><path d="M12 2v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></svg>`
        }
    ];

    function updateWeatherUI(condition) {
        const statusBadge = document.getElementById('meteo-status');
        const currTemp = document.getElementById('curr-temp');
        const minTemp = document.getElementById('min-temp');
        const maxTemp = document.getElementById('max-temp');
        const snowThickness = document.getElementById('snow-thickness');
        const wind = document.getElementById('meteo-wind');
        const humidity = document.getElementById('meteo-hum');
        const pressure = document.getElementById('meteo-press');
        const uv = document.getElementById('meteo-uv');
        const iconContainer = document.getElementById('weather-icon');
        
        // Remove existing badge classes
        statusBadge.className = 'meteo-status-badge';
        statusBadge.classList.add(condition.statusClass);
        statusBadge.textContent = condition.status;
        
        currTemp.textContent = condition.temp;
        minTemp.textContent = condition.min;
        maxTemp.textContent = condition.max;
        snowThickness.textContent = condition.snow;
        wind.textContent = condition.wind;
        humidity.textContent = condition.humidity;
        pressure.textContent = condition.pressure;
        uv.textContent = condition.uv;
        
        iconContainer.innerHTML = condition.icon;
        
        // Update timestamp
        const now = new Date();
        const timeStr = now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
        weatherUpdateTime.textContent = `Ultimo aggiornamento: Oggi, ${timeStr}`;
    }

        refreshWeatherBtn.addEventListener('click', () => {
            // Add loading visual cue
            refreshWeatherBtn.disabled = true;
            refreshWeatherBtn.textContent = 'Interrogazione Sensori...';
            
            setTimeout(() => {
                const randomIndex = Math.floor(Math.random() * weatherConditions.length);
                updateWeatherUI(weatherConditions[randomIndex]);
                
                refreshWeatherBtn.disabled = false;
                refreshWeatherBtn.textContent = 'Aggiorna Dati Sensori';
            }, 800);
        });
    }



    /* ==========================================================================
       8. IMMERSIVE LIGHTBOX GALLERY
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightbox = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    function openImageInLightbox(src, alt) {
        lightbox.style.display = 'block';
        lightboxImg.src = src;
        lightboxCaption.textContent = alt;
        document.body.style.overflow = 'hidden'; // Disable scroll on main body
    }

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            openImageInLightbox(img.src, img.alt);
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === closeLightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    /* ==========================================================================
       9. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        revealObserver.observe(el);
    });
});
