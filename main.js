document.addEventListener('DOMContentLoaded', () => {
    
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = mobileOverlay.querySelectorAll('a');

    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : 'auto';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    const langToggle = document.getElementById('lang-toggle');
    const langToggleMobile = document.getElementById('lang-toggle-mobile');
    const htmlTag = document.documentElement;
    const translatableElements = document.querySelectorAll('[data-en][data-ar]');
    
    let isArabic = localStorage.getItem('risala-lang') !== 'en';

    function setLanguage(lang) {
        isArabic = lang === 'ar';
        localStorage.setItem('risala-lang', lang);

        if (isArabic) {
            htmlTag.setAttribute('lang', 'ar');
            htmlTag.setAttribute('dir', 'rtl');
            if(langToggle) langToggle.innerText = 'EN';
            if(langToggleMobile) langToggleMobile.innerText = 'EN';
        } else {
            htmlTag.setAttribute('lang', 'en');
            htmlTag.setAttribute('dir', 'ltr');
            if(langToggle) langToggle.innerText = 'عربي';
            if(langToggleMobile) langToggleMobile.innerText = 'عربي';
        }

        translatableElements.forEach(el => {
            const text = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
            if (text) {
                el.innerHTML = text;
            }
        });
    }

    setLanguage(isArabic ? 'ar' : 'en');

    if(langToggle) {
        langToggle.addEventListener('click', () => setLanguage(isArabic ? 'en' : 'ar'));
    }
    if(langToggleMobile) {
        langToggleMobile.addEventListener('click', () => setLanguage(isArabic ? 'en' : 'ar'));
    }

    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.innerText = new Date().getFullYear();

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.feature-card, .showcase-item, .section-header, .founder-card, .download-container');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

});
