/**
 * STACKLYMAX Premium Streaming JavaScript
 * Enhanced with GSAP for high-end animations and local assets
 */

// --- GSAP Plugin Registration ---
gsap.registerPlugin(ScrollTrigger);

// --- 1. Data Structure (Using Local Assets) ---

const heroData = [
    {
        badge: "Red Series",
        title: "<span>The</span> Daybreak Protocol",
        year: "2024",
        duration: "2h 15min",
        genres: ["Sci-Fi", "Action"],
        desc: "When the sun becomes the enemy, humanity's only hope lies in the shadows. A gripping survival thriller where every second of daylight is a gamble.",
        bg: "assets/169061-netflix-series-daybreak-wallpaper-70259-1920x1080px.webp"
    },
    {
        badge: "STACKLYMAX Original",
        title: "<span>Lost</span> In Space",
        year: "2024",
        duration: "1h 55min",
        genres: ["Adventure", "Sci-Fi"],
        desc: "The Robinson family's journey to Alpha Centauri is interrupted by a mysterious anomaly. Stranded on an alien planet, they must unite to survive.",
        bg: "assets/387274-netflix-series-lost-in-space-hd-wallpaper.webp"
    },
    {
        badge: "Epic Series",
        title: "<span>Kingdom</span>: Ashin",
        year: "2023",
        duration: "2h 30min",
        genres: ["History", "Horror"],
        desc: "In ancient Joseon, a mysterious plague turns the dead into monsters. One woman seeks revenge against those who betrayed her people.",
        bg: "assets/440057-netflix-kingdom-season-2-wallpaper-hd-tv-series-4k-wallpaper.webp"
    }
];

const trendingMovies = [
    { title: "The Witcher", year: "2024", duration: "2h 10m", rating: "8.5", genres: ["Fantasy", "Action"], poster: "assets/151066-the-witcher-netflix-mobile-wallpaper-4k.webp" },
    { title: "Daredevil", year: "2024", duration: "1h 45m", rating: "8.9", genres: ["Crime", "Action"], poster: "assets/219275-daredevil-netflix-movie-series-wallpaper.webp" },
    { title: "Netflix Originals", year: "2023", duration: "2h 05m", rating: "9.1", genres: ["Drama", "Mystery"], poster: "assets/26770-netflix-wallpaper.webp" },
    { title: "White Wolf", year: "2024", duration: "1h 50m", rating: "8.2", genres: ["Adventure", "Fantasy"], poster: "assets/296596-netflix-the-witcher-1440p-resolution-hd-4k-wallpaper.webp" },
    { title: "Undead Kingdom", year: "2024", duration: "2h 20m", rating: "8.8", genres: ["History", "Horror"], poster: "assets/343546-netflix-kingdom-wallpaper-hd-tv-series-4k-wallpaper-image.webp" },
    { title: "Daybreak Begins", year: "2023", duration: "1h 40m", rating: "7.5", genres: ["Sci-Fi", "Comedy"], poster: "assets/348866-daybreak-netflix-wallpaper-70263-1920x1080px.webp" },
    { title: "Alin's Journey", year: "2024", duration: "2h 15m", rating: "8.1", genres: ["Drama", "Art"], poster: "assets/alin-surdu-j5GCqQM3eYA-unsplash.webp" },
    { title: "Neon Nights", year: "2024", duration: "1h 55m", rating: "8.7", genres: ["Music", "Pop"], poster: "assets/pexels-cottonbro-8263318.webp" },
    { title: "Urban Pulse", year: "2023", duration: "2h 00m", rating: "7.9", genres: ["Documentary"], poster: "assets/pexels-cottonbro-8263322.webp" },
    { title: "Mountain Peak", year: "2024", duration: "2h 30m", rating: "9.0", genres: ["Nature", "Adventure"], poster: "assets/pexels-davidgomes-3054218.webp" },
    { title: "Hidden Soul", year: "2024", duration: "1h 50m", rating: "8.3", genres: ["Portrait", "Drama"], poster: "assets/pexels-israyosoy-30570282.webp" },
    { title: "Dark Horizon", year: "2023", duration: "2h 10m", rating: "8.4", genres: ["Thriller"], poster: "assets/143490-dark-wallpaper-netflix.webp" }
];

const faqData = [
    {
        question: "What types of movies are available on this website?",
        answer: "We offer a wide variety of movies across all popular genres, including action, comedy, drama, horror, romance, thriller, animation, and documentaries. Our collection is regularly updated with the latest releases as well as timeless classics, so there's always something new to watch."
    },
    {
        question: "Do I need an account to watch movies?",
        answer: "Yes, to ensure the best personalized experience, including watchlists and progress syncing across devices, you need to create a free account. It takes less than a minute to sign up!"
    },
    {
        question: "Is watching movies on this website free?",
        answer: "We offer both free-to-watch titles supported by minimal ads and a premium subscription for an ad-free experience, 4K streaming, and early access to blockbusters."
    },
    {
        question: "Can I watch movies on my phone or tablet?",
        answer: "Absolutely! STACKLYMAX is fully responsive and available as an app for both iOS and Android, allowing you to stream or download content on the go."
    },
    {
        question: "Are the movies safe and legal to watch?",
        answer: "Yes, 100%. STACKLYMAX is a fully licensed streaming service. We partner directly with movie studios to bring you legal, high-quality content without any safety risks."
    },
    {
        question: "How can I search for a specific movie?",
        answer: "Use the global search bar at the top right of the navigation menu. You can search by title, actor, director, or even specific keywords related to the plot."
    }
];

const catalogMovies = [
    { title: "Daybreak Protocol", desc: "A gripping survival thriller where every second of daylight is a gamble.", year: "2024", duration: "2h 45m", rating: "U/A 16+", languages: "5 Languages", poster: "assets/169061-netflix-series-daybreak-wallpaper-70259-1920x1080px.webp", isNew: true, genres: ["Sci-Fi", "Action"] },
    { title: "Lost In Space", desc: "The Robinson family's journey to Alpha Centauri is interrupted by a mysterious anomaly.", year: "2023", duration: "1h 55m", rating: "U/A 13+", languages: "3 Languages", poster: "assets/387274-netflix-series-lost-in-space-hd-wallpaper.webp", genres: ["Adventure", "Sci-Fi"] },
    { title: "Kingdom: Ashin", desc: "In ancient Joseon, a mysterious plague turns the dead into monsters.", year: "2023", duration: "1h 32m", rating: "A", languages: "2 Languages", poster: "assets/440057-netflix-kingdom-season-2-wallpaper-hd-tv-series-4k-wallpaper.webp", isNew: true, genres: ["History", "Horror"] },
    { title: "The Witcher", desc: "Geralt of Rivia, a mutated monster hunter, struggles to find his place in a world.", year: "2024", duration: "2h 10m", rating: "A", languages: "6 Languages", poster: "assets/151066-the-witcher-netflix-mobile-wallpaper-4k.webp", genres: ["Fantasy", "Action"] },
    { title: "Daredevil", desc: "A blind lawyer by day, a superhero by night fighting crime in Hell's Kitchen.", year: "2023", duration: "1h 45m", rating: "A", languages: "4 Languages", poster: "assets/219275-daredevil-netflix-movie-series-wallpaper.webp", genres: ["Action", "Crime"] },
    { title: "Daybreak Begins", desc: "Before the solar apocalypse, one boy must find his way in a changing world.", year: "2023", duration: "1h 40m", rating: "U/A 13+", languages: "2 Languages", poster: "assets/348866-daybreak-netflix-wallpaper-70263-1920x1080px.webp", genres: ["Sci-Fi", "Comedy"] },
    { title: "Neon Nights", desc: "A neon-soaked journey through the underground music scene of the future.", year: "2024", duration: "1h 55m", rating: "U/A 16+", languages: "1 Language", poster: "assets/pexels-cottonbro-8263318.webp", genres: ["Music", "Drama"] },
    { title: "Urban Pulse", desc: "Experience the rhythm of the city in this visually stunning documentary series.", year: "2023", duration: "2h 00m", rating: "U", languages: "Hindi", poster: "assets/pexels-cottonbro-8263322.webp", isNew: true, genres: ["Documentary"] },
    { title: "Hidden Soul", desc: "A quiet masterpiece exploring the depths of human connection and solitude.", year: "2024", duration: "1h 50m", rating: "U/A 16+", languages: "Tamil", poster: "assets/pexels-israyosoy-30570282.webp", genres: ["Drama", "Art"] },
    { title: "Dark Horizon", desc: "What happens when the lights go out for good? A tense psychological thriller.", year: "2023", duration: "2h 10m", rating: "A", languages: "4 Languages", poster: "assets/143490-dark-wallpaper-netflix.webp", genres: ["Thriller", "Mystery"] }
];

// --- 2. DOM Elements ---

const heroSlider = document.getElementById('hero-slider');
const heroDots = document.getElementById('hero-dots');
const trendingTrack = document.getElementById('trending-carousel');
const mainHeader = document.getElementById('main-header');
const videoModal = document.getElementById('video-modal');
const closeModal = document.getElementById('close-modal');
const modalOverlay = document.getElementById('modal-overlay');

// --- 3. Preloader Logic (Robust) ---
function removePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.classList.contains('fade-out')) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            document.body.classList.remove('loading');
            setTimeout(() => {
                preloader.remove();
            }, 800);
        }, 500); // Reduced delay for better UX
    }
}

// Fallback: Ensure it removes after 5 seconds even if 'load' fails
const preloaderFallback = setTimeout(removePreloader, 5000);

window.addEventListener('load', () => {
    clearTimeout(preloaderFallback);
    removePreloader();
});

// Immediate check if already loaded
if (document.readyState === 'complete') {
    clearTimeout(preloaderFallback);
    removePreloader();
}

// --- 4. Hero Slider Logic (GSAP Powered) ---

let currentHeroIndex = 0;
let heroInterval;

function initHeroSlider() {
    if (!heroSlider) return;

    heroSlider.innerHTML = heroData.map((slide, index) => `
        <div class="hero-slide ${index === 0 ? 'active' : ''}">
            <img src="${slide.bg}" alt="${slide.title}" class="hero-bg">
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <span class="badge-hero">${slide.badge}</span>
                <h1>
                    <div class="wave-container">
                        <span class="wave-text">${slide.title}</span>
                    </div>
                </h1>
                <div class="metadata">
                    <span><i class="fa-regular fa-calendar"></i> ${slide.year}</span>
                    <span><i class="fa-regular fa-clock"></i> ${slide.duration}</span>
                    <div class="overlay-genres">
                        ${slide.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
                    </div>
                </div>
                <p class="description">${slide.desc}</p>
                <div class="hero-btns">
                    <a href="404.html" class="btn btn-primary">Watch Now</a>
                    <a href="404.html" class="btn btn-secondary"><i class="fa-solid fa-play"></i> More Info</a>
                </div>
            </div>
            <div class="hero-animation-side">
                <div class="film-track track-1" data-speed="0.8">
                    <div class="film-strip-content"></div>
                </div>
                <div class="film-track track-2" data-speed="1.3">
                    <div class="film-strip-content"></div>
                </div>
            </div>
        </div>
    `).join('');

    heroDots.innerHTML = heroData.map((_, index) => `
        <div class="dot ${index === 0 ? 'active' : ''}" data-index="${index}"></div>
    `).join('');

    initFilmStrips();
    animateHeroSlide(0);
    startHeroRotation();

    heroDots.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            const index = parseInt(e.target.dataset.index);
            if (index !== currentHeroIndex) {
                goToHeroSlide(index);
                resetHeroRotation();
            }
        }
    });
}

function initFilmStrips() {
    const allTracks = document.querySelectorAll('.film-track');
    const assetImages = trendingMovies.map(m => m.poster);

    allTracks.forEach((trackElement) => {
        const content = trackElement.querySelector('.film-strip-content');
        const speed = parseFloat(trackElement.dataset.speed);

        const shuffled = [...assetImages].sort(() => Math.random() - 0.5);
        const displayImages = [...shuffled, ...shuffled, ...shuffled];

        displayImages.forEach(src => {
            const div = document.createElement('div');
            div.className = 'film-item';
            div.innerHTML = `<img src="${src}" alt="Movie moment">`;
            content.appendChild(div);
        });

        let yOffset = 0;
        function animate() {
            yOffset -= speed;
            const resetPoint = content.scrollHeight / 3;
            if (Math.abs(yOffset) >= resetPoint) yOffset = 0;
            content.style.transform = `translateY(${yOffset}px)`;
            requestAnimationFrame(animate);
        }
        animate();
    });
}

function animateHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    const slide = slides[index];
    const content = slide.querySelector('.hero-content');
    const elements = [
        content.querySelector('.badge-hero'),
        content.querySelector('h1'),
        content.querySelector('.metadata'),
        content.querySelector('.description'),
        content.querySelector('.hero-btns')
    ];

    gsap.fromTo(slide.querySelector('.hero-bg'),
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo(elements,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)", delay: 0.5, clearProps: "all" }
    );
}

function goToHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = heroDots.querySelectorAll('.dot');

    gsap.to(slides[currentHeroIndex], { opacity: 0, duration: 0.8 });
    slides[currentHeroIndex].classList.remove('active');
    dots[currentHeroIndex].classList.remove('active');

    currentHeroIndex = index;

    slides[currentHeroIndex].classList.add('active');
    dots[currentHeroIndex].classList.add('active');
    gsap.to(slides[currentHeroIndex], { opacity: 1, duration: 0.8 });

    animateHeroSlide(currentHeroIndex);
}

function startHeroRotation() {
    heroInterval = setInterval(() => {
        let next = (currentHeroIndex + 1) % heroData.length;
        goToHeroSlide(next);
    }, 8000);
}

function resetHeroRotation() {
    clearInterval(heroInterval);
    startHeroRotation();
}

// --- 5. Trending Carousel Logic ---

function initTrendingCarousel() {
    if (!trendingTrack) return;
    const combinedMovies = [...trendingMovies, ...trendingMovies];

    trendingTrack.innerHTML = combinedMovies.map(movie => `
        <div class="movie-card">
            <span class="rating-badge"><i class="fa-solid fa-star"></i> ${movie.rating}</span>
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="card-overlay">
                <div class="trending-actions">
                    <a href="404.html" class="trending-play"><i class="fa-solid fa-play"></i></a>
                    <a href="404.html" class="trending-add"><i class="fa-solid fa-plus"></i></a>
                </div>
                <div class="overlay-center">
                    <a href="404.html" class="play-circle play-trigger"><i class="fa-solid fa-play"></i></a>
                </div>
                <div class="overlay-bottom">
                    <h3>${movie.title}</h3>
                    <div class="overlay-info">${movie.year} • ${movie.duration}</div>
                    <div class="overlay-genres">
                        ${movie.genres.map(g => `<span class="mini-tag">${g}</span>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    const totalWidth = trendingTrack.scrollWidth / 2;
    const marquee = gsap.to(trendingTrack, {
        x: -totalWidth,
        duration: 40,
        ease: "none",
        repeat: -1
    });

    trendingTrack.addEventListener('mouseenter', () => marquee.pause());
    trendingTrack.addEventListener('mouseleave', () => marquee.play());

    trendingTrack.addEventListener('click', (e) => {
        if (e.target.closest('.play-trigger')) openPlayerModal();
    });

    // Scroll reveal for headers
    gsap.to(".badge-trending", {
        scrollTrigger: { trigger: "#trending", start: "top 80%" },
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out"
    });

    gsap.to(".section-title", {
        scrollTrigger: { trigger: "#trending", start: "top 75%" },
        opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out"
    });
}

// --- 6. FAQ Section Logic ---

function initFAQ() {
    const questions = document.querySelectorAll('.faq-item');
    const answerText = document.getElementById('faq-answer-text');

    if (!questions.length || !answerText) return;

    questions.forEach(item => {
        item.addEventListener('click', () => {
            const index = item.getAttribute('data-index');

            questions.forEach(q => {
                q.classList.remove('active');
                q.querySelector('i').className = 'fa-solid fa-plus';
            });

            item.classList.add('active');
            item.querySelector('i').className = 'fa-solid fa-minus';

            answerText.style.opacity = '0';
            setTimeout(() => {
                answerText.textContent = faqData[index].answer;
                answerText.style.opacity = '1';
            }, 300);
        });
    });
}

// --- 7. Movie Catalog Section Logic ---

function initMovieCatalog() {
    const tracks = document.querySelectorAll('.movie-track');
    const modal = document.getElementById('catalog-modal');
    const closeModal = document.getElementById('close-catalog-modal');
    const modalOverlay = document.getElementById('catalog-overlay');

    if (!tracks.length) return;

    tracks.forEach(track => {
        // Populate track
        track.innerHTML = catalogMovies.map((movie, index) => `
            <div class="cat-card" data-index="${index}">
                <div class="cat-card-img">
                    ${movie.isNew ? '<span class="catalogue-badge">NEW</span>' : ''}
                    <img src="${movie.poster}" alt="${movie.title}">
                </div>
                <div class="cat-card-body">
                    <span class="cat-genre">${movie.genres[0] || 'Action'}</span>
                    <h3 class="cat-title">${movie.title}</h3>
                    <div class="cat-meta">
                        <i class="fa-solid fa-earth-americas"></i> <span>English</span>
                    </div>
                    <div class="cat-actions">
                        <a href="404.html" class="cat-add-btn"><i class="fa-solid fa-plus"></i></a>
                        <a href="404.html" class="cat-play-btn catalog-trigger">
                            <i class="fa-solid fa-play"></i> Play Now
                        </a>
                    </div>
                </div>
            </div>
        `).join('');

        // Horizontal Drag to Scroll (Enhanced with Touch Support)
        let isDown = false;
        let startX;
        let scrollLeft;

        const startDragging = (pageX) => {
            isDown = true;
            track.classList.add('active');
            startX = pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        };

        const stopDragging = () => {
            isDown = false;
            track.classList.remove('active');
        };

        const moveDragging = (pageX) => {
            if (!isDown) return;
            const x = pageX - track.offsetLeft;
            const walk = (x - startX) * 2;
            track.scrollLeft = scrollLeft - walk;
        };

        // Mouse Events
        track.addEventListener('mousedown', (e) => startDragging(e.pageX));
        track.addEventListener('mouseleave', stopDragging);
        track.addEventListener('mouseup', stopDragging);
        track.addEventListener('mousemove', (e) => {
            if (isDown) e.preventDefault();
            moveDragging(e.pageX);
        });

        // Touch Events
        track.addEventListener('touchstart', (e) => startDragging(e.touches[0].pageX), { passive: true });
        track.addEventListener('touchend', stopDragging, { passive: true });
        track.addEventListener('touchmove', (e) => moveDragging(e.touches[0].pageX), { passive: true });

        // Transform-Origin Logic based on viewport position (Premium Pop-out)
        track.addEventListener('mouseover', (e) => {
            const card = e.target.closest('.cat-card');
            if (!card) return;

            const rect = card.getBoundingClientRect();
            const viewportWidth = window.innerWidth;
            const cardWidth = rect.width;

            if (rect.left < cardWidth) card.style.transformOrigin = 'left center';
            else if (rect.right > viewportWidth - cardWidth) card.style.transformOrigin = 'right center';
            else card.style.transformOrigin = 'center center';
        });
    });

    // --- Button-based Scrolling Logic ---
    const navButtons = document.querySelectorAll('.track-nav');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const track = document.getElementById(targetId);
            if (!track) return;

            const scrollAmount = track.clientWidth * 0.8;
            const direction = btn.classList.contains('next') ? 1 : -1;

            track.scrollBy({
                left: scrollAmount * direction,
                behavior: 'smooth'
            });
        });
    });

    // Modal Trigger
    document.addEventListener('click', (e) => {
        if (e.target.closest('.catalog-trigger')) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    if (closeModal) closeModal.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    if (modalOverlay) modalOverlay.onclick = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
}

// --- 8. Modal & Header Logic ---

function openPlayerModal() {
    videoModal.classList.add('active');
    gsap.fromTo(".modal-content",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
    );
    document.body.style.overflow = 'hidden';
}

function closePlayerModal() {
    gsap.to(".modal-content", {
        scale: 0.8, opacity: 0, duration: 0.3,
        onComplete: () => {
            videoModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

if (closeModal) closeModal.onclick = closePlayerModal;
if (modalOverlay) modalOverlay.onclick = closePlayerModal;

window.onscroll = () => {
    if (window.scrollY > 50) {
        mainHeader.classList.add('scrolled');
    } else {
        mainHeader.classList.remove('scrolled');
    }
};


// --- Initialization ---

// --- 11. Smooth Scroll & GSAP Initialization ---

function initSmoothScroll() {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.normalizeScroll(false);
    return lenis;
}

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initHeroSlider();
    initTrendingCarousel();
    initFAQ();
    initMovieCatalog();

    // Scroll reveals
    gsap.from(".cta-container", {
        scrollTrigger: {
            trigger: "#download-cta",
            start: "top 95%",
            once: true
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "all"
    });

    gsap.from(".pricing-card", {
        scrollTrigger: {
            trigger: "#pricing",
            start: "top 95%",
            once: true
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
        clearProps: "all" // Remove GSAP-applied styles after animation
    });

    gsap.from(".footer-col", {
        scrollTrigger: {
            trigger: "#main-footer",
            start: "top 95%",
            once: true
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        clearProps: "all"
    });

    // gsap.from("#main-header", { y: -100, opacity: 0, duration: 1, ease: "power4.out" });

    // Mobile Menu Implementation
    const initMobileMenu = () => {
        const toggle = document.getElementById('mobile-toggle');
        const drawer = document.getElementById('mobile-drawer');
        const closeBtn = document.getElementById('close-drawer');
        const overlay = document.getElementById('drawer-overlay');
        const mobileLinks = document.querySelectorAll('.mobile-links a');

        const toggleMenu = () => {
            drawer.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = drawer.classList.contains('active') ? 'hidden' : '';
        };

        if (toggle) toggle.addEventListener('click', toggleMenu);
        if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
        if (overlay) overlay.addEventListener('click', toggleMenu);

        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    };

    // --- Global Section Header Reveals ---
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: "top 85%",
                once: true
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // Global Staggered Reveals for Movie Sections
    const movieSections = ['#trending', '#all-movies', '#movie-catalog', '#studios'];
    movieSections.forEach(id => {
        const cards = document.querySelectorAll(`${id} .movie-card, ${id} .all-movie-card, ${id} .studio-card, ${id} .cat-card`);
        if (cards.length) {
            gsap.from(cards, {
                scrollTrigger: {
                    trigger: id,
                    start: "top 95%",
                    once: true
                },
                y: 80,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "all"
            });
        }
    });

    // Skew effect removed to avoid "shaking" feel

    // Parallax Effects
    gsap.to(".hero-bg", {
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        y: 150,
        ease: "none"
    });

    gsap.to(".cta-image-wrapper img", {
        scrollTrigger: {
            trigger: "#download-cta",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        y: -100,
        ease: "none"
    });

    initMobileMenu();
    initPremierAccess();

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Floating Animation removed

    // Magnetic / Interactive Hover Effects
    const interactiveBtns = document.querySelectorAll('.cta-link, .faq-footer-link, .btn-play-premier');
    interactiveBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, { scale: 1.05, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { scale: 1, duration: 0.3, ease: "power2.in" });
        });
    });

    // Entrance animation for FAQ footer
    gsap.from(".faq-footer-link", {
        scrollTrigger: {
            trigger: ".faq-footer",
            start: "top 95%"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Logo Animation on Load
    gsap.from(".logo", {
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 1,
        ease: "power4.out",
        clearProps: "all"
    });

});

// --- 12. Premier Access (Refined Seamless Slider) ---
function initPremierAccess() {
    const premierData = [
        {
            title: "THE WITCHER",
            desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys through a world of turmoil to find a child of prophecy.",
            duration: "2hr 15 mins",
            genre: "Action",
            bg: "assets/151066-the-witcher-netflix-mobile-wallpaper-4k.webp",
            thumb: "assets/151066-the-witcher-netflix-mobile-wallpaper-4k.webp"
        },
        {
            title: "KINGDOM",
            desc: "In a kingdom plagued by corruption and famine, a mysterious plague turns the dead into monsters. The crown prince must save his people.",
            duration: "1hr 45 mins",
            genre: "Horror",
            bg: "assets/343546-netflix-kingdom-wallpaper-hd-tv-series-4k-wallpaper-image.webp",
            thumb: "assets/343546-netflix-kingdom-wallpaper-hd-tv-series-4k-wallpaper-image.webp"
        },
        {
            title: "DAREDEVIL",
            desc: "Matt Murdock by day, Daredevil by night. The man without fear fights to keep Hell's Kitchen safe from the shadows of the Kingpin.",
            duration: "2hr 05 mins",
            genre: "Crime",
            bg: "assets/219275-daredevil-netflix-movie-series-wallpaper.webp",
            thumb: "assets/219275-daredevil-netflix-movie-series-wallpaper.webp"
        },
        {
            title: "DAYBREAK",
            desc: "High school is hell. Literally. In post-apocalyptic Glendale, a teen searches for his missing girlfriend while dodging ghoulies and tribes of jocks.",
            duration: "1hr 50 mins",
            genre: "Adventure",
            bg: "assets/169061-netflix-series-daybreak-wallpaper-70259-1920x1080px.webp",
            thumb: "assets/169061-netflix-series-daybreak-wallpaper-70259-1920x1080px.webp"
        },
        {
            title: "LOST IN SPACE",
            desc: "After crash-landing on an alien planet, the Robinson family fights against all odds to survive and escape. But they're surrounded by hidden dangers.",
            duration: "2hr 00 mins",
            genre: "Sci-Fi",
            bg: "assets/387274-netflix-series-lost-in-space-hd-wallpaper.webp",
            thumb: "assets/387274-netflix-series-lost-in-space-hd-wallpaper.webp"
        },
        {
            title: "DARK",
            desc: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.",
            duration: "2hr 20 mins",
            genre: "Mystery",
            bg: "assets/143490-dark-wallpaper-netflix.webp",
            thumb: "assets/143490-dark-wallpaper-netflix.webp"
        }
    ];

    // Clone data for absolute seamless loop (3x for safety)
    const extendedData = [...premierData, ...premierData, ...premierData];
    const dataCount = premierData.length;

    let currentIndex = dataCount; // Start at the first "real" item in the second set
    let isAnimating = false;

    const section = document.getElementById('premier-access');
    const thumbTrack = document.getElementById('premier-thumb-track');
    const titleEl = document.getElementById('premier-title');
    const descEl = document.getElementById('premier-desc');
    const durationEl = document.getElementById('premier-duration');
    const genreEl = document.getElementById('premier-genre');
    const infoBlock = document.getElementById('premier-info');
    const prevBtn = document.getElementById('premier-prev');
    const nextBtn = document.getElementById('premier-next');

    if (!section || !thumbTrack) return;

    // Background Images (only need the originals)
    premierData.forEach((item, index) => {
        const img = document.createElement('img');
        img.src = item.bg;
        img.className = `premier-bg-img ${index === 0 ? 'active' : ''}`;
        section.insertBefore(img, section.firstChild);
    });

    // Render Cloned Thumbnails
    thumbTrack.innerHTML = extendedData.map((item, index) => `
        <div class="thumb-card ${index === currentIndex ? 'active' : ''}" data-virtual-index="${index}" data-real-index="${index % dataCount}">
            <div class="thumb-card-info">
                <h3>${item.title}</h3>
                <div class="meta-row">
                    <span class="mini-badge">${item.genre}</span>
                    <span>${item.duration}</span>
                </div>
            </div>
            <div class="thumb-img">
                <img src="${item.thumb}" alt="${item.title}">
            </div>
        </div>
    `).join('');

    const bgImages = section.querySelectorAll('.premier-bg-img');
    const thumbCards = thumbTrack.querySelectorAll('.thumb-card');

    // Initial Position (Dynamic calculation)
    let cardHeight = thumbCards[0] ? thumbCards[0].offsetHeight + 20 : 140;
    gsap.set(thumbTrack, { y: -currentIndex * cardHeight });

    // Handle Resize (Responsive fix)
    window.addEventListener('resize', () => {
        cardHeight = thumbCards[0] ? thumbCards[0].offsetHeight + 20 : 140;
        gsap.set(thumbTrack, { y: -currentIndex * cardHeight });
    });

    function updateSlider(newIndex, jump = false) {
        if (isAnimating && !jump) return;
        isAnimating = true;

        const realIndex = newIndex % dataCount;
        const data = premierData[realIndex];

        // 1. Text & BG Transitions (Only if real index changed)
        if (realIndex !== (currentIndex % dataCount) || jump) {
            gsap.to(infoBlock, {
                opacity: 0, y: 20, duration: 0.3, onComplete: () => {
                    titleEl.textContent = data.title;
                    descEl.textContent = data.desc;
                    durationEl.textContent = data.duration;
                    genreEl.textContent = data.genre;
                    gsap.to(infoBlock, { opacity: 1, y: 0, duration: 0.4 });
                }
            });

            // BG Transition
            bgImages.forEach(img => img.classList.remove('active'));
            bgImages[realIndex].classList.add('active');
        }

        // 2. Thumbnail Track Transition
        currentIndex = newIndex;

        // Ensure all active classes are synced (real index matches)
        thumbCards.forEach(card => {
            const cardRealIndex = parseInt(card.dataset.realIndex);
            card.classList.toggle('active', cardRealIndex === realIndex);
        });

        gsap.to(thumbTrack, {
            y: -currentIndex * cardHeight,
            duration: jump ? 0 : 0.6,
            ease: "power2.inOut",
            onComplete: () => {
                isAnimating = false;

                // Seamless Bound check
                if (currentIndex >= dataCount * 2) {
                    currentIndex = dataCount + (currentIndex % dataCount);
                    gsap.set(thumbTrack, { y: -currentIndex * cardHeight });
                } else if (currentIndex < dataCount) {
                    currentIndex = dataCount + (currentIndex % dataCount);
                    gsap.set(thumbTrack, { y: -currentIndex * cardHeight });
                }
            }
        });
    }

    thumbTrack.addEventListener('click', (e) => {
        const card = e.target.closest('.thumb-card');
        if (card) {
            const virtualIdx = parseInt(card.dataset.virtualIndex);
            updateSlider(virtualIdx);
        }
    });

    if (prevBtn) prevBtn.onclick = () => updateSlider(currentIndex - 1);
    if (nextBtn) nextBtn.onclick = () => updateSlider(currentIndex + 1);

    // Auto-play
    setInterval(() => {
        if (!document.hidden) updateSlider(currentIndex + 1);
    }, 10000);
}
