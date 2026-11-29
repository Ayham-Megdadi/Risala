document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Language Toggle Logic (AR / EN)
    const langToggle = document.getElementById('lang-toggle');
    const htmlTag = document.documentElement;
    const translatableElements = document.querySelectorAll('[data-en][data-ar]');
    
    let isArabic = true;

    langToggle.addEventListener('click', () => {
        isArabic = !isArabic;
        
        if (isArabic) {
            htmlTag.setAttribute('lang', 'ar');
            htmlTag.setAttribute('dir', 'rtl');
            langToggle.innerText = 'EN';
            document.body.style.fontFamily = 'var(--font-ar)';
        } else {
            htmlTag.setAttribute('lang', 'en');
            htmlTag.setAttribute('dir', 'ltr');
            langToggle.innerText = 'عربي';
            document.body.style.fontFamily = 'var(--font-en)';
        }

        // Translate all elements
        translatableElements.forEach(el => {
            const text = isArabic ? el.getAttribute('data-ar') : el.getAttribute('data-en');
            if (text) {
                el.innerHTML = text;
            }
        });
    });

    // 3. Dynamic Year in Footer
    document.getElementById('year').innerText = new Date().getFullYear();
});