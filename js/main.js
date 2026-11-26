const pageLang = ['uz', 'ru', 'en', 'tr'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'uz';

const heroSlides = {
    uz: [
        {
            badge: "ZAMONAVIY TEXNOLOGIYALAR",
            title: "ELBIM ELEKTRONIK",
            subtitle: "2008-yildan beri malakali xodimlari va keng ko'lamli yetkazib beruvchilar tarmog'i yordamida mijozlarga sifatli elektronika mahsulotlari va servis xizmatlarini taqdim etadi.",
            img: "/img/elbim-panel.webp",
            alt: "ELBIM Elektronik — Toshkentdagi elektronika va servis markazi"
        },
        {
            badge: "YANGI IMKONIYATLAR SARI",
            title: "ELBIM TEXTILE TECHNOLOGY",
            subtitle: "Erkaklar va ayollar shimlari, zamonaviy matolar, tekstil materiallari hamda matraslar savdosi bilan shug‘ullanuvchi ishonchli tekstil yo‘nalishi.",
            img: "/img/matral-logo2.webp",
            alt: "ELBIM Textile Technology — matolar, shimlar va matraslar"
        },
        {
            badge: "ISHONCHLI HAMKORLIK",
            title: "ELBIM GROUP",
            subtitle: "Savdo, tekstil, texnologik yechimlar va ta’lim loyihalarini birlashtiruvchi O‘zbekistondagi ko‘p tarmoqli biznes guruhi.",
            img: "/img/elbim-panel-office.webp",
            alt: "ELBIM GROUP — Toshkent bosh ofisi va biznes yo'nalishlari"
        }
    ],
    ru: [
        {
            badge: "СОВРЕМЕННЫЕ ТЕХНОЛОГИИ",
            title: "ELBIM ELEKTRONIK",
            subtitle: "С 2008 года поставляет качественную электронику и оказывает надёжные сервисные услуги в Узбекистане благодаря опытной команде и широкой сети поставщиков.",
            img: "/img/elbim-panel.webp",
            alt: "ELBIM Elektronik — поставка электроники и сервис в Ташкенте"
        },
        {
            badge: "К НОВЫМ ВОЗМОЖНОСТЯМ",
            title: "ELBIM TEXTILE TECHNOLOGY",
            subtitle: "Надёжный поставщик мужских и женских брюк, современных тканей, текстильных материалов и матрасов высокого качества для B2B и розничных клиентов.",
            img: "/img/matral-logo2.webp",
            alt: "ELBIM Textile Technology — ткани, брюки и матрасы"
        },
        {
            badge: "НАДЁЖНОЕ ПАРТНЁРСТВО",
            title: "ELBIM GROUP",
            subtitle: "Многопрофильная группа компаний в Ташкенте, развивающая торговлю, текстиль, технологические решения и образовательные проекты ELBIM Education.",
            img: "/img/elbim-panel-office.webp",
            alt: "ELBIM GROUP — главный офис в Ташкенте"
        }
    ],
    en: [
        {
            badge: "MODERN TECHNOLOGIES",
            title: "ELBIM ELEKTRONIK",
            subtitle: "Delivering quality electronic products and reliable maintenance services since 2008 across Tashkent and Uzbekistan through an experienced team and trusted supplier network.",
            img: "/img/elbim-panel.webp",
            alt: "ELBIM Elektronik — electronics supply and service center in Tashkent"
        },
        {
            badge: "TOWARD NEW OPPORTUNITIES",
            title: "ELBIM TEXTILE TECHNOLOGY",
            subtitle: "Supplying men's and women's trousers, modern fabrics, textile materials, and quality mattresses tailored to B2B and retail requirements.",
            img: "/img/matral-logo2.webp",
            alt: "ELBIM Textile Technology — fabrics, trousers, and mattresses"
        },
        {
            badge: "RELIABLE PARTNERSHIP",
            title: "ELBIM GROUP",
            subtitle: "A multi-industry business group in Uzbekistan developing trade, textiles, technology solutions, and ELBIM Education programs.",
            img: "/img/elbim-panel-office.webp",
            alt: "ELBIM GROUP — corporate headquarters in Tashkent"
        }
    ],
    tr: [
        {
            badge: "MODERN TEKNOLOJİLER",
            title: "ELBIM ELEKTRONIK",
            subtitle: "2008 yılından bu yana nitelikli ekibi ve geniş tedarikçi ağıyla Özbekistan'da kaliteli elektronik ürünler ve güvenilir teknik servis sunmaktadır.",
            img: "/img/elbim-panel.webp",
            alt: "ELBIM Elektronik — Taşkent elektronik satış ve servis merkezi"
        },
        {
            badge: "YENİ FIRSATLARA DOĞRU",
            title: "ELBIM TEXTILE TECHNOLOGY",
            subtitle: "Erkek ve kadın pantolonları, modern kumaşlar, tekstil malzemeleri ve kaliteli yatak çeşitleri ile B2B ve perakende çözümler sunar.",
            img: "/img/matral-logo2.webp",
            alt: "ELBIM Textile Technology — kumaş, pantolon ve yataklar"
        },
        {
            badge: "GÜVENİLİR İŞ BİRLİĞİ",
            title: "ELBIM GROUP",
            subtitle: "Ticaret, tekstil, teknolojik çözümler ve ELBIM Education eğitim projelerini geliştiren Özbekistan merkezli şirketler grubu.",
            img: "/img/elbim-panel-office.webp",
            alt: "ELBIM GROUP — Taşkent merkez ofisi"
        }
    ]
};

const gallerySlides = [
    { src: "/img/elbim-panel.webp", alt: "ELBIM GROUP — texnologik markaz va ko'rgazma zali" },
    { src: "/img/elbim-panel-office.webp", alt: "ELBIM GROUP — Toshkentdagi bosh ofis binosi" },
    { src: "/img/group.webp", alt: "ELBIM GROUP — jamoa va B2B hamkorlik loyihalari" }
];

const aboutSlides = [
    { src: "/img/elbim-panel-office.webp", alt: "ELBIM GROUP ofis va ish jarayoni" },
    { src: "/img/matral-logo2.webp", alt: "ELBIM Textile Technology mahsulotlari" },
    { src: "/img/matral-logo.webp", alt: "ELBIM Textile Technology brendi" },
    { src: "/img/elbim-panel.webp", alt: "ELBIM Elektronik xizmat ko'rsatish bo'limi" }
];

const partnerSlides = [
    [
        { name: "UZTEXTILE", style: "font-black text-slate-700 tracking-wider text-base" },
        { name: "UZBEKISTAN", style: "font-bold text-elbimBlue-500 tracking-tight text-sm" },
        { name: "SAMSUNG", style: "font-black text-elbimDarkBlue-500 text-lg tracking-widest" },
        { name: "HP", style: "font-bold text-slate-800 text-xl italic" },
        { name: "Microsoft", icon: "fa-brands fa-microsoft text-sky-500", style: "font-semibold text-slate-700 text-sm flex items-center gap-1" },
        { name: "Google", icon: "fa-brands fa-google text-red-500", style: "font-bold text-slate-700 text-lg flex items-center gap-1" }
    ],
    [
        { name: "LG", style: "font-black text-red-600 text-xl tracking-wider" },
        { name: "SONY", style: "font-black text-black text-lg tracking-widest" },
        { name: "DELL", style: "font-bold text-elbimBlue-600 text-lg tracking-tight" },
        { name: "LENOVO", style: "font-black text-red-700 text-base" },
        { name: "ASUS", style: "font-bold text-elbimDarkBlue-500 text-base" },
        { name: "APPLE", icon: "fa-brands fa-apple text-slate-800", style: "font-bold text-slate-800 text-lg flex items-center gap-1" }
    ],
    [
        { name: "HUAWEI", style: "font-bold text-red-600 text-base" },
        { name: "XIAOMI", style: "font-bold text-orange-500 text-base" },
        { name: "CANON", style: "font-bold text-red-700 text-lg" },
        { name: "PHILIPS", style: "font-black text-elbimBlue-600 text-base" },
        { name: "BOSCH", style: "font-black text-slate-800 text-base" },
        { name: "PANASONIC", style: "font-bold text-elbimDarkBlue-500 text-sm" }
    ]
];

let currentHeroIndex = 0;
let currentGalleryIndex = 0;
let currentAboutIndex = 0;
let currentPartnerIndex = 0;

function setHeroSlide(index) {
    const slides = heroSlides[pageLang] || heroSlides.uz;
    currentHeroIndex = ((index % slides.length) + slides.length) % slides.length;
    const slideData = slides[currentHeroIndex];

    const bgImg = document.getElementById('hero-bg-img');
    const badge = document.getElementById('hero-badge');
    const title = document.getElementById('hero-slide-title');
    const subtitle = document.getElementById('hero-subtitle');
    if (!bgImg || !badge || !title || !subtitle) return;

    bgImg.style.opacity = '0';
    title.style.opacity = '0';
    subtitle.style.opacity = '0';

    setTimeout(() => {
        bgImg.src = slideData.img;
        bgImg.alt = slideData.alt;
        badge.innerText = slideData.badge;
        title.innerText = slideData.title;
        subtitle.innerText = slideData.subtitle;

        bgImg.style.opacity = '0.4';
        title.style.opacity = '1';
        subtitle.style.opacity = '1';
    }, 180);

    document.querySelectorAll('.hero-dot').forEach((dot, idx) => {
        dot.className = idx === currentHeroIndex
            ? "hero-dot w-3 h-3 rounded-full bg-elbimBlue-500 transition-all shadow-lg shadow-elbimBlue-500/50"
            : "hero-dot w-2.5 h-2.5 rounded-full bg-slate-600 hover:bg-slate-300 transition-all";
    });
}

function setGallerySlide(index) {
    currentGalleryIndex = ((index % gallerySlides.length) + gallerySlides.length) % gallerySlides.length;
    const mainImg = document.getElementById('gallery-main-img');
    if (!mainImg) return;

    mainImg.style.opacity = '0';
    setTimeout(() => {
        mainImg.src = gallerySlides[currentGalleryIndex].src;
        mainImg.alt = gallerySlides[currentGalleryIndex].alt;
        mainImg.style.opacity = '1';
    }, 150);

    document.querySelectorAll('.gallery-thumb').forEach((thumb, idx) => {
        if (idx === currentGalleryIndex) {
            thumb.classList.remove('border-transparent', 'opacity-60');
            thumb.classList.add('border-elbimBlue-500', 'opacity-100');
        } else {
            thumb.classList.remove('border-elbimBlue-500', 'opacity-100');
            thumb.classList.add('border-transparent', 'opacity-60');
        }
    });

    document.querySelectorAll('.gallery-dot').forEach((dot, idx) => {
        dot.className = idx === currentGalleryIndex
            ? "gallery-dot w-2.5 h-2.5 rounded-full bg-elbimBlue-500 transition-all cursor-pointer"
            : "gallery-dot w-2 h-2 rounded-full bg-slate-600 transition-all cursor-pointer";
    });
}

function changeGallerySlide(direction) {
    setGallerySlide(currentGalleryIndex + direction);
}

function setAboutSlide(index) {
    currentAboutIndex = ((index % aboutSlides.length) + aboutSlides.length) % aboutSlides.length;
    const img = document.getElementById('about-carousel-img');
    if (!img) return;

    img.style.opacity = '0';
    setTimeout(() => {
        img.src = aboutSlides[currentAboutIndex].src;
        img.alt = aboutSlides[currentAboutIndex].alt;
        img.style.opacity = '1';
    }, 150);

    document.querySelectorAll('.about-dot').forEach((dot, idx) => {
        dot.className = idx === currentAboutIndex
            ? "about-dot w-2.5 h-2.5 rounded-full bg-elbimBlue-500 transition-all cursor-pointer"
            : "about-dot w-2 h-2 rounded-full bg-slate-300 transition-all cursor-pointer";
    });
}

function changeAboutSlide(direction) {
    setAboutSlide(currentAboutIndex + direction);
}

function setPartnerSlide(index) {
    currentPartnerIndex = ((index % partnerSlides.length) + partnerSlides.length) % partnerSlides.length;
    const container = document.getElementById('partner-logos-container');
    if (!container) return;

    container.style.opacity = '0';
    setTimeout(() => {
        const partners = partnerSlides[currentPartnerIndex];
        container.innerHTML = partners.map(p => `
            <div class="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center hover:shadow-md transition-all hover:border-elbimBlue-200">
                <span class="${p.style}">
                    ${p.icon ? `<i class="${p.icon}" aria-hidden="true"></i>` : ''} ${p.name}
                </span>
            </div>
        `).join('');
        container.style.opacity = '1';
    }, 150);

    document.querySelectorAll('.partner-dot').forEach((dot, idx) => {
        dot.className = idx === currentPartnerIndex
            ? "partner-dot w-2.5 h-2.5 rounded-full bg-elbimBlue-500 transition-all cursor-pointer"
            : "partner-dot w-2 h-2 rounded-full bg-slate-300 transition-all cursor-pointer";
    });
}

function openImageModal(imgSrc, imgAlt) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img-element');
    if (!modal || !modalImg) return;
    modalImg.src = imgSrc;
    modalImg.alt = imgAlt || "ELBIM GROUP galereya rasmi";
    modal.classList.remove('hidden');
}

function closeImageModal() {
    const modal = document.getElementById('image-modal');
    if (modal) modal.classList.add('hidden');
}

function toggleLangDropdownMobile() {
    const bar = document.getElementById('mobile-lang-bar');
    if (bar) bar.classList.toggle('hidden');
}

window.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-menu-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isHidden = langDropdown.classList.toggle('hidden');
            langBtn.setAttribute('aria-expanded', String(!isHidden));
        });
        document.addEventListener('click', () => {
            langDropdown.classList.add('hidden');
            langBtn.setAttribute('aria-expanded', 'false');
        });
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.toggle('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        });
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const imageModal = document.getElementById('image-modal');
    if (imageModal) {
        imageModal.addEventListener('click', (e) => {
            if (e.target.id === 'image-modal') closeImageModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeImageModal();
        });
    }

    const heroPrev = document.getElementById('hero-prev');
    const heroNext = document.getElementById('hero-next');
    if (heroPrev && heroNext) {
        heroPrev.addEventListener('click', () => setHeroSlide(currentHeroIndex - 1));
        heroNext.addEventListener('click', () => setHeroSlide(currentHeroIndex + 1));
        setInterval(() => setHeroSlide(currentHeroIndex + 1), 6000);
    }

    if (document.getElementById('gallery-main-img')) {
        setInterval(() => setGallerySlide(currentGalleryIndex + 1), 5000);
    }

    if (document.getElementById('partner-logos-container')) {
        setInterval(() => setPartnerSlide(currentPartnerIndex + 1), 7000);
    }
});
