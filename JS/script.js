document.addEventListener('DOMContentLoaded', () => {
    // === 1. إدارة وتفعيل الوضع الداكن (Dark Mode) ===
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // استرجاع السمة المفضلة المحفوظة مسبقاً في التخزين المحلي للمتصفح
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
    }

    // تبديل السمة عند النقر على الزر وحفظها
    themeToggleBtn?.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // === 2. التحكم بشريط التنقل (يختفي عند التمرير للأسفل ويظهر عند الصعود) ===
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    const scrollThreshold = 10; // الحد الأدنى من التمرير بالبكسل لتنشيط الحركة

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        if (currentScroll > 80) {
            if (currentScroll > lastScrollTop) {
                // تمرير للأسفل -> إخفاء شريط التنقل
                header?.classList.add('header-hidden');
            } else if (lastScrollTop - currentScroll > scrollThreshold) {
                // تمرير للأعلى -> إظهار شريط التنقل
                header?.classList.remove('header-hidden');
            }
        } else {
            // البقاء قريباً من القمة -> إظهار شريط التنقل
            header?.classList.remove('header-hidden');
        }

        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    });

    // === 3. تتبع موضع التمرير وتحديث الرابط النشط (Scroll Spy) ===
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    window.addEventListener('scroll', () => {
        let activeId = '';
        const scrollPosition = window.scrollY + 120; // إزاحة لحساب ارتفاع الهيدر

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                activeId = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${activeId}`) {
                link.classList.add('active');
            }
        });
    });

    // === 4. الترجمة وتعدد اللغات (i18n) ===
    const langToggleBtn = document.getElementById('lang-toggle');
    const htmlTag = document.documentElement;
    
    // الدالة المسؤولة عن تغيير نصوص الصفحة
    function setLanguage(lang) {
        // تغيير اتجاه الصفحة
        htmlTag.setAttribute('lang', lang);
        htmlTag.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // تحديث نص الزر
        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
        }

        // تغيير جميع النصوص المربوطة بخاصية data-i18n
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    // استرجاع لغة المستخدم من التخزين المحلي، أو استخدام العربية افتراضياً
    let currentLang = localStorage.getItem('lang') || 'ar';
    setLanguage(currentLang);

    // عند النقر على زر تبديل اللغة
    langToggleBtn?.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('lang', currentLang);
        setLanguage(currentLang);
    });
});
