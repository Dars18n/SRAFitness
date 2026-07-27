document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & ACTIVE NAVIGATION HIGHLIGHTING
       ========================================================================== */
    const header = document.getElementById('mainHeader');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section, footer');
    
    // Sticky Header Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightNav();
    });

    // Highlight Navigation menu items on scroll
    function highlightNav() {
        let scrollPosition = window.scrollY + 120; // Offset for sticky header
        
        sections.forEach(section => {
            if (section.id) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                    navItems.forEach(item => {
                        item.classList.remove('active');
                        if (item.getAttribute('href') === `#${section.id}`) {
                            item.classList.add('active');
                        }
                    });
                }
            }
        });
    }

    /* ==========================================================================
       2. MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const menuLinks = document.querySelectorAll('.nav-menu a');

    // Toggle menu
    mobileNavToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileNavToggle.classList.toggle('active');
        // Toggle mobile drawer hamburger animation
        const bars = mobileNavToggle.querySelectorAll('.bar');
        if (mobileNavToggle.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close menu when clicking link
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileNavToggle.classList.remove('active');
            const bars = mobileNavToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    /* ==========================================================================
       3. INTERSECTION OBSERVER FOR SCROLL REVEAL
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       4. GALLERY TAB FILTERING
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.gallery-tab-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active tab button styling
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    /* ==========================================================================
       5. GALLERY LIGHTBOX MODAL
       ========================================================================== */
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.gallery-img');
            const title = item.querySelector('.gallery-img-title').innerText;
            
            lightboxModal.style.display = 'block';
            lightboxImg.src = img.src;
            lightboxCaption.innerText = title;
            document.body.style.overflow = 'hidden'; // Stop background scroll
        });
    });

    // Close Lightbox
    function closeLightbox() {
        lightboxModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable background scroll
    }

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close lightbox on click outside the image
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Close lightbox on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.style.display === 'block') {
            closeLightbox();
        }
    });

    /* ==========================================================================
       6. TESTIMONIALS CAROUSEL
       ========================================================================== */
    const track = document.getElementById('testimonialsTrack');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentIndex = 0;
    let autoPlayInterval;

    // Create dot indicators
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update active dots
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    // Nav click handlers
    nextButton.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    // Auto Play functionality
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    startAutoPlay();

    /* ==========================================================================
       7. PLAN AUTO-SELECTION UX
       ========================================================================== */
    const planButtons = document.querySelectorAll('.select-plan-btn');
    const formPlanSelect = document.getElementById('formPlan');

    planButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedPlan = btn.getAttribute('data-plan');
            if (selectedPlan && formPlanSelect) {
                formPlanSelect.value = selectedPlan;
            }
        });
    });

    /* ==========================================================================
       8. CONTACT FORM SUBMISSION TOAST HANDLER
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toastNotification');
    const toastClose = document.getElementById('toastClose');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent standard page reload

            // Extract values
            const name = document.getElementById('formName').value;
            const phone = document.getElementById('formPhone').value;
            const branch = document.getElementById('formBranch').value;
            const plan = document.getElementById('formPlan').value;

            // Log details (Frontend mockup - would send to a server/API in production)
            console.log('--- Lead Received ---');
            console.log(`Name: ${name}`);
            console.log(`Phone: ${phone}`);
            console.log(`Branch: ${branch}`);
            console.log(`Plan Chosen: ${plan || 'None'}`);

            // Display Toast notification
            toast.classList.add('show');

            // Clear input fields
            contactForm.reset();

            // Auto-hide toast after 4.5 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4500);
        });
    }

    // Close toast button click
    if (toastClose) {
        toastClose.addEventListener('click', () => {
            toast.classList.remove('show');
        });
    }
});
