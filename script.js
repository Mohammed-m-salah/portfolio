// ===== Translations (i18n) =====
const translations = {
    ar: {
        'nav.home': 'الرئيسية',
        'nav.about': 'من أنا',
        'nav.skills': 'المهارات',
        'nav.experience': 'الخبرة',
        'nav.projects': 'المشاريع',
        'nav.contact': 'تواصل معي',
        'hero.greeting': 'مرحباً، أنا',
        'hero.name': 'محمد صلاح',
        'hero.title_label': 'أنا',
        'hero.description': 'مطور تطبيقات موبايل متخصص في Flutter، أبني تطبيقات احترافية بتصميم جذاب وأداء عالي',
        'hero.btn_projects': 'مشاريعي',
        'hero.btn_contact': 'تواصل معي',
        'hero.scroll': 'اسحب للأسفل',
        'about.tag': '<من أنا />',
        'about.title': 'نبذة عني',
        'about.exp_text': 'سنوات خبرة',
        'about.role': 'مطور تطبيقات Flutter',
        'about.p1': 'أنا محمد صلاح، مطور تطبيقات موبايل متخصص في Flutter و Dart. طالب علوم حاسوب شغوف ببناء تطبيقات احترافية تجمع بين التصميم الجذاب والأداء العالي.',
        'about.p2': 'أعمل على تطوير تطبيقات متكاملة باستخدام أحدث التقنيات مثل Firebase و Supabase مع التركيز على تجربة المستخدم وجودة الكود.',
        'about.stat1': 'مشروع مكتمل',
        'about.stat2': 'عميل سعيد',
        'about.stat3': 'سنة خبرة',
        'about.btn_contact': 'تواصل معي',
        'skills.tag': '<المهارات />',
        'skills.title': 'مهاراتي التقنية',
        'exp.tag': '<الخبرة />',
        'exp.title': 'الخبرة العملية',
        'exp.subtitle': 'الشركات التي عملت معها',
        'exp.shella_role': 'مطور Flutter واختبار جودة (QA)',
        'exp.shella_company': 'شلة (Shella)',
        'exp.shella_period': 'أكتوبر 2025 – يوليو 2026 · 9 شهور',
        'exp.shella_type': 'عن بُعد · دوام كامل',
        'exp.shella_desc': 'عملت على أكثر من تطبيق خلال هذه الفترة. بدأت ببناء تطبيق توصيل من الصفر — تطبيق واحد يجمع السائق والراكب للرحلات والطلبات. كما طوّرت تطبيق شلة فود المرتبط بتطبيق توصيل آخر وتطبيق للمتاجر، بحيث يضيف التاجر بضاعته في الماركت ويستطيع الزبون الطلب وتجهيز طلبه.',
        'projects.tag': '<المشاريع />',
        'projects.title': 'أعمالي المميزة',
        'projects.subtitle': 'مجموعة من المشاريع التي عملت عليها بشغف واحترافية',
        'project.featured': 'مميز',
        'project.details': 'التفاصيل',
        'project.github': 'GitHub',
        'project.demo_title': 'تواصل للعرض',
        'project.download': 'تحميل من Google Play',
        'project.playstore_title': 'حمّل التطبيق من Google Play',
        'project.website': 'زيارة الموقع',
        'project.website_title': 'زيارة الموقع التعريفي',
        'project.live': 'جرّب الموقع',
        'project.live_title': 'جرّب الموقع مباشرة',
        'saj.title': 'SAJ صاج - موقع طلب برغر',
        'saj.desc': 'موقع لمطعم سماش برغر بتصميم حديث (مشروع شخصي): أنيميشن مع السكرول يعرض مراحل تحضير البرغر، أداة «اصنع برغرك» بمعاينة حية وحساب السعر، سلة طلبات، وإرسال الطلب على واتساب مع الطلب المسبق حسب الدوام',
        'vshape.title': 'V-Shape - وجبات صحية',
        'vshape.desc': 'تطبيق وجبات صحية ومتابعة النظام الغذائي لعميل في السعودية: اشتراكات وجبات بأيام توصيل وعنوان لكل يوم، متابعة السعرات والعناصر الغذائية، تحديد العنوان على الخريطة، والدفع بمدى وفيزا وماستركارد. شاركت في تطويره ضمن فريق العمل',
        'shella.title': 'Shella Food - متجر متعدد التجار',
        'shella.desc': 'تطبيق عميل لمنصّة توصيل متعدّدة التجار تجمع عدة وحدات: مطاعم، بقالة، صيدلية، ومتاجر إلكترونية وطرود. يشمل سلة شراء ودفع MyFatoorah، محفظة إلكترونية، تتبّع الطلبات على الخريطة، إشعارات فورية، ودعم كامل للعربية والإنجليزية',
        'store.title': 'Store App - متجر سلة في تطبيق',
        'store.desc': 'تطبيق Flutter يحوّل متجر التاجر على سلة إلى تطبيق أندرويد وآيفون باسمه. المتجر يشتغل داخل WebView، وفوقه شريط تنقل وأقسام وبحث أصلية، وجسر JavaScript يخفي واجهة الويب ويزامن عنوان الصفحة وعدد السلة مع التطبيق. يضيف الإشعارات كقناة تسويق للتاجر (موافقة، تنبيه داخل التطبيق، صندوق إشعارات) جاهزة للربط مع Firebase. مبني بـ Clean Architecture و Cubit، ومصمَّم ليدعم متاجر زد بإضافة جسر خاص بها',
        'nw.title': 'nwDlivre - توصيل وتنقل',
        'nw.desc': 'منصة متكاملة للتوصيل والتنقل تدعم عدة أدوار: الراكب، السائق، مندوب التوصيل. تشمل تتبع مباشر على الخريطة، محفظة رقمية، نظام دفع MyFatoorah، مكالمات صوتية، ودعم العربية والإنجليزية',
        'wisaal.title': 'Wisaal - تواصل اجتماعي',
        'wisaal.desc': 'تطبيق تواصل اجتماعي متكامل يشبه واتساب، يدعم الدردشة الفورية، رسائل صوتية، مكالمات صوتية، مجموعات، مشاركة الصور والملفات، مع دعم العمل بدون إنترنت والمزامنة التلقائية',
        'ecom.title': 'E-Commerce App - متجر إلكتروني',
        'ecom.desc': 'تطبيق متجر إلكتروني متكامل مع تصفح المنتجات، تصنيفات، سلة مشتريات، نظام دفع، ملف شخصي، تسجيل بـ Google، ودعم الوضع الداكن والفاتح',
        'contact.tag': '<تواصل />',
        'contact.title': 'تواصل معي',
        'contact.subtitle': 'هل لديك مشروع؟ دعنا نعمل معاً!',
        'contact.email_label': 'البريد الإلكتروني',
        'contact.wa_label': 'واتساب',
        'contact.loc_label': 'الموقع',
        'contact.loc_value': 'فلسطين - غزة',
        'form.name': 'الاسم الكامل',
        'form.email': 'البريد الإلكتروني',
        'form.subject': 'الموضوع',
        'form.message': 'رسالتك...',
        'form.submit': 'إرسال عبر واتساب',
        'form.sent': 'فتحنا واتساب، اضغط إرسال هناك',
        'form.hint': 'سيفتح واتساب ورسالتك جاهزة، فقط اضغط إرسال.',
        'wa.hello': 'مرحباً محمد، أنا',
        'wa.email': 'البريد',
        'wa.subject': 'الموضوع',
        'footer.made': 'صُنع بـ',
        'footer.by': 'بواسطة محمد صلاح © 2026'
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.experience': 'Experience',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'hero.greeting': "Hi, I'm",
        'hero.name': 'Mohammed Salah',
        'hero.title_label': "I'm a",
        'hero.description': 'A mobile app developer specialized in Flutter, building professional apps with attractive design and high performance',
        'hero.btn_projects': 'My Projects',
        'hero.btn_contact': 'Contact Me',
        'hero.scroll': 'Scroll Down',
        'about.tag': '<about />',
        'about.title': 'About Me',
        'about.exp_text': 'Years Experience',
        'about.role': 'Flutter App Developer',
        'about.p1': "I'm Mohammed Salah, a mobile app developer specialized in Flutter and Dart. A passionate Computer Science student who loves building professional apps that combine attractive design with high performance.",
        'about.p2': 'I develop complete apps using the latest technologies like Firebase and Supabase, focusing on user experience and code quality.',
        'about.stat1': 'Completed Projects',
        'about.stat2': 'Happy Clients',
        'about.stat3': 'Years of Experience',
        'about.btn_contact': 'Contact Me',
        'skills.tag': '<skills />',
        'skills.title': 'My Technical Skills',
        'exp.tag': '<experience />',
        'exp.title': 'Work Experience',
        'exp.subtitle': "Companies I've worked with",
        'exp.shella_role': 'Flutter Developer & QA Testing',
        'exp.shella_company': 'Shella',
        'exp.shella_period': 'Oct 2025 – Jul 2026 · 9 months',
        'exp.shella_type': 'Remote · Full-time',
        'exp.shella_desc': 'Worked on multiple apps during this period. Started by building a delivery app from scratch — a single app combining driver and rider for trips and orders. Also developed the Shella Food app, integrated with another delivery app and a merchants app, where a vendor adds products to the market and customers can place and receive prepared orders.',
        'projects.tag': '<projects />',
        'projects.title': 'My Featured Work',
        'projects.subtitle': 'A collection of projects I built with passion and professionalism',
        'project.featured': 'Featured',
        'project.details': 'Details',
        'project.github': 'GitHub',
        'project.demo_title': 'Contact for a demo',
        'project.download': 'Get it on Google Play',
        'project.playstore_title': 'Download the app on Google Play',
        'project.website': 'Visit Website',
        'project.website_title': 'Visit the landing website',
        'project.live': 'Try it live',
        'project.live_title': 'Try the live website',
        'saj.title': 'SAJ - Burger Ordering Website',
        'saj.desc': 'A modern smash-burger restaurant website (personal project): a scroll-driven animation of how the burger is made, a "build your own burger" tool with a live preview and pricing, a cart, and WhatsApp checkout with pre-ordering by opening hours.',
        'vshape.title': 'V-Shape - Healthy Meals',
        'vshape.desc': 'A healthy-meals and diet-tracking app for a Saudi client: meal subscriptions with chosen delivery days and an address per day, calorie and macro tracking, map-based address picking, and payment via Mada, Visa and Mastercard. Built as part of the development team.',
        'shella.title': 'Shella Food - Multi-Vendor Store',
        'shella.desc': 'A customer app for a multi-vendor delivery platform combining several modules: restaurants, groceries, pharmacy, e-commerce and parcels. Includes a cart with MyFatoorah payment, an e-wallet, live order tracking on the map, push notifications, and full Arabic/English support.',
        'store.title': 'Store App - Salla Store as a Mobile App',
        'store.desc': 'A Flutter app that turns a merchant\'s Salla store into an Android and iOS app under their own brand. The store runs inside a WebView, wrapped with native navigation, categories and search, and a JavaScript bridge hides the web chrome and syncs the page title and cart count with the app. Adds push notifications as a marketing channel for the merchant (consent, in-app banner, inbox), ready to plug into Firebase. Built with Clean Architecture and Cubit, and designed to support Zid stores by adding a dedicated bridge.',
        'nw.title': 'nwDlivre - Delivery & Mobility',
        'nw.desc': 'An integrated delivery and mobility platform supporting multiple roles: rider, driver, and courier. Includes live map tracking, a digital wallet, MyFatoorah payment, voice calls, and Arabic/English support.',
        'wisaal.title': 'Wisaal - Social Chat',
        'wisaal.desc': 'A complete social chat app similar to WhatsApp, supporting instant messaging, voice messages, voice calls, groups, sharing photos and files, with offline support and automatic sync.',
        'ecom.title': 'E-Commerce App',
        'ecom.desc': 'A complete e-commerce app with product browsing, categories, shopping cart, payment system, profile, Google sign-in, and dark/light mode support.',
        'contact.tag': '<contact />',
        'contact.title': 'Contact Me',
        'contact.subtitle': "Have a project? Let's work together!",
        'contact.email_label': 'Email',
        'contact.wa_label': 'WhatsApp',
        'contact.loc_label': 'Location',
        'contact.loc_value': 'Palestine - Gaza',
        'form.name': 'Full Name',
        'form.email': 'Email',
        'form.subject': 'Subject',
        'form.message': 'Your message...',
        'form.submit': 'Send via WhatsApp',
        'form.sent': 'WhatsApp opened, tap send there',
        'form.hint': 'WhatsApp will open with your message ready. Just tap send.',
        'wa.hello': "Hi Mohammed, I'm",
        'wa.email': 'Email',
        'wa.subject': 'Subject',
        'footer.made': 'Made with',
        'footer.by': 'by Mohammed Salah © 2026'
    }
};

const typewriterTitles = {
    ar: ['مطور Flutter', 'مطور تطبيقات موبايل', 'مطور Dart', 'مبرمج شغوف'],
    en: ['Flutter Developer', 'Mobile App Developer', 'Dart Developer', 'Passionate Coder']
};

let currentLang = localStorage.getItem('lang') || 'ar';

function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-en', lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) el.title = dict[key];
    });

    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'ع';

    // Reset typewriter to the new language
    titleIndex = 0;
    charIndex = 0;
    isDeleting = false;

    localStorage.setItem('lang', lang);
}

// ===== Typewriter Effect =====
const typewriter = document.getElementById('typewriter');
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const titles = typewriterTitles[currentLang];
    const current = titles[titleIndex];
    if (isDeleting) {
        typewriter.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriter.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 500;
    }

    setTimeout(type, speed);
}

type();

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Menu =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== Active Nav Link =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
});

// ===== Scroll Animations =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('animated');
            }, delay);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ===== Skill Bars Animation =====
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-progress').forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-grid').forEach(el => skillObserver.observe(el));

// ===== Counter Animation =====
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-number').forEach(counter => {
                const target = parseInt(counter.dataset.count);
                let current = 0;
                const step = Math.max(1, Math.floor(target / 40));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    counter.textContent = current;
                }, 40);
            });
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.about-stats').forEach(el => counterObserver.observe(el));

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== Particles =====
const particlesContainer = document.getElementById('particles');
function createParticles() {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 6 + 4) + 's';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// ===== Project Sliders =====
document.querySelectorAll('[data-slider]').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const dots = slider.querySelectorAll('.dot');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    const totalSlides = track.children.length;
    let current = 0;
    let autoSlide;

    function goTo(index) {
        current = (index + totalSlides) % totalSlides;
        // Track is forced to LTR in CSS, so move it left by current index (direction-independent)
        track.style.transform = `translateX(${current * -100}%)`;
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current - 1); resetAuto(); });
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current + 1); resetAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', (e) => { e.stopPropagation(); goTo(i); resetAuto(); }));

    function resetAuto() {
        clearInterval(autoSlide);
        autoSlide = setInterval(() => goTo(current + 1), 4000);
    }

    autoSlide = setInterval(() => goTo(current + 1), 4000);
});

// ===== Contact Form → WhatsApp =====
const WHATSAPP_NUMBER = '972593491615';
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = translations[currentLang];
    const val = id => document.getElementById(id).value.trim();
    const lines = [`${t['wa.hello']} ${val('name')}`, `${t['wa.email']}: ${val('email')}`];
    if (val('subject')) lines.push(`${t['wa.subject']}: ${val('subject')}`);
    lines.push('', val('message'));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    // ('noopener' would make window.open return null, so detach the opener by hand)
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // popup blocked: open WhatsApp in this tab

    const btn = e.target.querySelector('button');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<i class="fas fa-check"></i> <span>${t['form.sent']}</span>`;
    btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
    }, 4000);
});

// ===== Smooth scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Language Toggle =====
const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
}

// Apply the saved (or default) language on load
applyLanguage(currentLang);
