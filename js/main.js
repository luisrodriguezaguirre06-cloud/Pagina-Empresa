document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Scroll-driven video logic
    const heroVideo = document.getElementById('hero-video');
    const heroSection = document.getElementById('hero-section');
    
    if (heroVideo && heroSection) {
        // Pause the video so it doesn't play automatically
        heroVideo.pause();
        
        const updateVideoTime = () => {
            if (isNaN(heroVideo.duration) || !isFinite(heroVideo.duration)) return;
            
            // Calculate scroll percentage
            const scrollY = window.scrollY || window.pageYOffset;
            const heroHeight = heroSection.offsetHeight;
            
            // Let the video scrub over 1.2x the hero height
            const scrollRange = heroHeight * 1.2; 
            
            let scrollFraction = scrollY / scrollRange;
            if (scrollFraction > 1) scrollFraction = 1;
            if (scrollFraction < 0) scrollFraction = 0;
            
            // Smooth scrubbing
            requestAnimationFrame(() => {
                heroVideo.currentTime = heroVideo.duration * scrollFraction;
            });
        };
        
        window.addEventListener('scroll', updateVideoTime, { passive: true });
        heroVideo.addEventListener('loadedmetadata', updateVideoTime);
    }
});
