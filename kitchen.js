/**
 * Kitchen Max Hero Animation
 * Vanilla JS Infinite Vertical Scroll with Parallax
 */

const assetImages = [
    "assets/143490-dark-wallpaper-netflix.webp",
    "assets/151066-the-witcher-netflix-mobile-wallpaper-4k.webp",
    "assets/169061-netflix-series-daybreak-wallpaper-70259-1920x1080px.webp",
    "assets/219275-daredevil-netflix-movie-series-wallpaper.webp",
    "assets/250221-bored-of-waiting-so-heres-some-wallpaper-for-yo-all.webp",
    "assets/26770-netflix-wallpaper.webp",
    "assets/296596-netflix-the-witcher-1440p-resolution-hd-4k-wallpaper.webp",
    "assets/343546-netflix-kingdom-wallpaper-hd-tv-series-4k-wallpaper-image.webp",
    "assets/348866-daybreak-netflix-wallpaper-70263-1920x1080px.webp",
    "assets/387274-netflix-series-lost-in-space-hd-wallpaper.webp",
    "assets/440057-netflix-kingdom-season-2-wallpaper-hd-tv-series-4k-wallpaper.webp",
    "assets/alin-surdu-j5GCqQM3eYA-unsplash.webp",
    "assets/pexels-cottonbro-8263318.webp",
    "assets/pexels-cottonbro-8263322.webp",
    "assets/pexels-davidgomes-3054218.webp"
];

function initFilmStrips() {
    const tracks = [
        { id: 'track-1', speed: 0.5, images: assetImages.slice(0, 5) },
        { id: 'track-2', speed: 1.2, images: assetImages.slice(5, 10) },
        { id: 'track-3', speed: 0.8, images: assetImages.slice(10, 15) }
    ];

    tracks.forEach(trackConfig => {
        const trackElement = document.getElementById(trackConfig.id);
        const content = trackElement.querySelector('.film-strip-content');

        // Create initial items
        const fragment = document.createDocumentFragment();
        // Clone twice for seamless loop
        const displayImages = [...trackConfig.images, ...trackConfig.images, ...trackConfig.images];

        displayImages.forEach(src => {
            const div = document.createElement('div');
            div.className = 'film-item';
            div.innerHTML = `<img src="${src}" alt="Culinary inspiration">`;
            fragment.appendChild(div);
        });

        content.appendChild(fragment);

        // Animation logic
        let yOffset = 0;

        function animate() {
            yOffset -= trackConfig.speed;

            // Check if we've scrolled past one set of images
            // A precise calculation would be content.scrollHeight / 3
            // But we can simplify by checking a reset point
            const resetPoint = content.scrollHeight / 3;

            if (Math.abs(yOffset) >= resetPoint) {
                yOffset = 0;
            }

            content.style.transform = `translateY(${yOffset}px)`;
            requestAnimationFrame(animate);
        }

        animate();
    });
}

document.addEventListener('DOMContentLoaded', initFilmStrips);
