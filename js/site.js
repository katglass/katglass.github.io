document.addEventListener('DOMContentLoaded', () => {
    const menuButton = document.querySelector('.nav-toggle');
    const navigation = document.querySelector('.nav');

    if (menuButton && navigation) {
        menuButton.addEventListener('click', () => {
            const isOpen = navigation.classList.toggle('is-open');
            menuButton.setAttribute('aria-expanded', String(isOpen));
        });
    }

    document.querySelectorAll('.text-link[aria-controls]').forEach((toggle) => {
        const section = document.getElementById(toggle.getAttribute('aria-controls'));
        if (!section) {
            return;
        }

        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

            if (!isExpanded) {
                document.querySelectorAll('.text-link[aria-controls]').forEach((otherToggle) => {
                    if (otherToggle === toggle) {
                        return;
                    }

                    const otherSection = document.getElementById(
                        otherToggle.getAttribute('aria-controls')
                    );
                    if (otherSection) {
                        otherSection.hidden = true;
                        otherToggle.setAttribute('aria-expanded', 'false');
                    }
                });
            }

            toggle.setAttribute('aria-expanded', String(!isExpanded));
            section.hidden = isExpanded;
        });
    });

    if (window.jQuery && jQuery.fn.slicknav) {
        jQuery('.primary-menu').slicknav({
            prependTo: '.mobile-menu',
            label: 'MENU'
        });
        if (menuButton) {
            menuButton.hidden = true;
        }
    }

    const categoryLinks = document.querySelectorAll('[data-gallery-category]');
    const categoryIds = ['boogie', 'craftmas', 'misc'];

    categoryLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            const selectedCategory = link.dataset.galleryCategory;
            categoryIds.forEach((categoryId) => {
                const category = document.getElementById(categoryId);
                if (category) {
                    category.hidden = categoryId !== selectedCategory;
                }
            });

            categoryLinks.forEach((categoryLink) => {
                categoryLink.removeAttribute('aria-current');
            });
            link.setAttribute('aria-current', 'true');
        });
    });

    const mediaByYear = {
        2024: [],
        2025: [],
        2026: [
            'BJCard.png',
            'BoogieBashTitle.png',
            'BrownbeardCard.png',
            'EvilbelCard.png',
            'Freakbert_Transparent.PNG',
            'GoopLabSticker.jpeg',
            'Goopling4690Card.png',
            'JuniorCard.png',
            'LeviathanCard.png',
            'SkippyJeanCard.png',
            'crazypinata.jpg',
            'goopling.png',
            'slime.JPEG'
        ]
    };

    const setupYearGallery = ({
        eventName,
        galleryId,
        mediaBasePath,
        mediaByYear,
        yearLinksSelector
    }) => {
        const yearLinks = document.querySelectorAll(yearLinksSelector);
        const gallery = document.querySelector(`#${galleryId}`);

        if (!gallery || yearLinks.length === 0) {
            return;
        }

        const renderGallery = (year) => {
            const files = mediaByYear[year];
            gallery.textContent = '';
            gallery.setAttribute('aria-label', `${eventName} ${year} image gallery`);
            gallery.classList.toggle('is-empty', files.length === 0);

            if (files.length === 0) {
                const message = document.createElement('p');
                message.textContent = `No ${eventName} images are available for ${year} yet.`;
                gallery.append(message);
                return;
            }

            const grid = document.createElement('div');
            grid.className = 'year-media-grid';

            files.forEach((file) => {
                const image = document.createElement('img');
                const name = file.replace(/\.[^.]+$/, '');
                const label = name
                    .replace(/([a-z])([A-Z])/g, '$1 $2')
                    .replace(/[_-]+/g, ' ');

                image.src = `${mediaBasePath}/${year}/${file}`;
                image.alt = `${eventName} ${year}: ${label}`;
                grid.append(image);
            });

            gallery.append(grid);
        };

        yearLinks.forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                renderGallery(link.dataset.galleryYear);
                yearLinks.forEach((yearLink) => yearLink.removeAttribute('aria-current'));
                link.setAttribute('aria-current', 'true');
            });
        });

        renderGallery('2026');
    };

    setupYearGallery({
        eventName: 'Boogie Bash',
        galleryId: 'boogie-media-gallery',
        mediaBasePath: 'media/boogie-bash',
        mediaByYear,
        yearLinksSelector: '#boogie .year-gallery-links a'
    });

    setupYearGallery({
        eventName: 'Craftmas',
        galleryId: 'craftmas-media-gallery',
        mediaBasePath: 'media/craftmas',
        mediaByYear: {
            2024: [],
            2025: [
                '2025-12-09_21.26.18....png',
                '2025-12-09_21.27.59...png',
                '2025-12-09_21.32.37.png',
                '2025-12-16_19.50.00....png',
                '2025-12-18_21.12.53.png',
                '2025-12-19_21.57.33.png',
                '2025-12-19_22.06.01.png',
                '2025-12-19_22.16.53.png',
                '2025-12-19_22.16.55.png',
                '2025-12-19_23.19.20.png',
                '2025-12-19_23.31.47.png',
                '2025-12-19_23.52.09.png',
                '2025-12-19_23.52.14.png',
                '2025-12-25_15.27.09.png',
                '2025-12-25_15.41.51.png',
                '2025-12-25_16.00.28.png',
                '2025-12-25_16.42.56.png',
                '2025-12-25_16.42.57.png',
                '2025-12-25_16.48.30.png',
                '2025-12-25_16.51.54.png',
                '2025-12-25_16.52.30.png',
                '2025-12-25_16.52.32.png',
                '2025-12-25_16.57.54.png',
                '2025-12-25_17.01.35.png',
                '2025-12-25_17.01.38.png',
                '2025-12-25_17.05.44.png',
                '2025-12-25_17.05.51.png',
                '2025-12-25_17.06.19.png',
                '2025-12-25_17.06.49.png',
                '2025-12-25_17.06.57.png',
                '2025-12-25_17.06.59.png',
                '2025-12-25_17.07.05.png',
                '2025-12-25_17.07.09.png',
                '2025-12-25_17.07.11.png',
                '2025-12-25_17.08.39.png',
                '2025-12-25_17.08.42....png'
            ],
            2026: []
        },
        yearLinksSelector: '#craftmas .year-gallery-links a'
    });

    const lightbox = document.querySelector('.lightbox');
    const lightboxImage = document.querySelector('#lightbox-image');

    if (!lightbox || !lightboxImage) {
        return;
    }

    const previousButton = lightbox.querySelector('.lightbox-previous');
    const nextButton = lightbox.querySelector('.lightbox-next');
    const closeButton = lightbox.querySelector('.lightbox-close');
    const position = lightbox.querySelector('.lightbox-position');
    let activeImages = [];
    let activeIndex = 0;

    const showActiveImage = () => {
        const image = activeImages[activeIndex];
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        position.textContent = `${activeIndex + 1} of ${activeImages.length}`;
    };

    const moveImage = (direction) => {
        activeIndex = (activeIndex + direction + activeImages.length) % activeImages.length;
        showActiveImage();
    };

    document.querySelectorAll('.year-gallery-display').forEach((gallery) => {
        gallery.addEventListener('click', (event) => {
            const clickedImage = event.target.closest('.year-media-grid img');
            if (!clickedImage) {
                return;
            }

            activeImages = Array.from(gallery.querySelectorAll('.year-media-grid img'));
            activeIndex = activeImages.indexOf(clickedImage);
            lightbox.classList.toggle('boogie-lightbox', gallery.id === 'boogie-media-gallery');
            showActiveImage();
            lightbox.showModal();
        });
    });

    previousButton.addEventListener('click', () => moveImage(-1));
    nextButton.addEventListener('click', () => moveImage(1));
    closeButton.addEventListener('click', () => lightbox.close());

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (!lightbox.open) {
            return;
        }
        if (event.key === 'ArrowLeft') {
            moveImage(-1);
        } else if (event.key === 'ArrowRight') {
            moveImage(1);
        } else if (event.key === 'Escape') {
            lightbox.close();
        }
    });
});