/**
 * College Website Interactions
 * Author: Antigravity AI
 * Main features: Dark mode, Carousel slider, Event countdown, Numeric count animation, Scroll reveal, 
 *                Gallery lightbox, Form validation, Local storage saving, and Toast alerts.
 */

document.addEventListener('DOMContentLoaded', () => {
    // -----------------------------------------
    // 1. PRELOADER & TIMEOUTS
    // -----------------------------------------
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            hidePreloader();
        });
        // Fallback in case load event takes too long
        setTimeout(hidePreloader, 2000);
    }

    function hidePreloader() {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => preloader.remove(), 500);
        }
    }

    // -----------------------------------------
    // 2. TOAST NOTIFICATIONS
    // -----------------------------------------
    window.showToast = function(message, type = 'success') {
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = '✔';
        if (type === 'warning') icon = '⚠';
        if (type === 'error') icon = '✖';

        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
        `;

        toastContainer.appendChild(toast);
        
        // Slide in
        setTimeout(() => toast.classList.add('show'), 50);

        // Slide out and remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    };

    // -----------------------------------------
    // 3. DARK MODE (THEME SWITCHER)
    // -----------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');

    // Initialize theme based on local storage
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
            localStorage.setItem('theme', currentTheme);
            showToast(`Switched to ${currentTheme} theme`, 'success');
        });
    }

    // -----------------------------------------
    // 4. STICKY HEADER & NAV
    // -----------------------------------------
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // -----------------------------------------
    // 5. MOBILE HAMBURGER MENU
    // -----------------------------------------
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavClose = document.getElementById('mobile-nav-close');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            mobileNav.classList.add('open');
            mobileNavOverlay.classList.add('open');
        });

        const closeMobileNav = () => {
            mobileNav.classList.remove('open');
            mobileNavOverlay.classList.remove('open');
        };

        if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
        if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', closeMobileNav);

        // Accordion for Mobile Submenus
        const mobileDropdownLinks = document.querySelectorAll('.mobile-nav-links > li > a');
        mobileDropdownLinks.forEach(link => {
            const dropdown = link.nextElementSibling;
            if (dropdown && dropdown.classList.contains('mobile-dropdown')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    link.classList.toggle('active');
                    if (dropdown.style.maxHeight) {
                        dropdown.style.maxHeight = null;
                    } else {
                        dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                    }
                });
            }
        });
    }

    // -----------------------------------------
    // 6. HERO IMAGE CAROUSEL SLIDER
    // -----------------------------------------
    const slides = document.querySelectorAll('.hero-slider .slide');
    const prevArrow = document.getElementById('slider-prev');
    const nextArrow = document.getElementById('slider-next');
    const indicatorsContainer = document.getElementById('slider-indicators');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
        // Create indicators
        slides.forEach((_, index) => {
            const ind = document.createElement('span');
            ind.className = `indicator ${index === 0 ? 'active' : ''}`;
            ind.addEventListener('click', () => goToSlide(index));
            if (indicatorsContainer) indicatorsContainer.appendChild(ind);
        });

        const indicators = document.querySelectorAll('.slider-indicators .indicator');

        function updateSlider() {
            slides.forEach((slide, idx) => {
                slide.classList.remove('active');
                if (indicators[idx]) indicators[idx].classList.remove('active');
            });
            slides[currentSlide].classList.add('active');
            if (indicators[currentSlide]) indicators[currentSlide].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateSlider();
        }

        function goToSlide(index) {
            currentSlide = index;
            updateSlider();
            resetInterval();
        }

        function startInterval() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            startInterval();
        }

        if (nextArrow) nextArrow.addEventListener('click', () => { nextSlide(); resetInterval(); });
        if (prevArrow) prevArrow.addEventListener('click', () => { prevSlide(); resetInterval(); });

        startInterval();
    }

    // -----------------------------------------
    // 7. EVENT COUNTDOWN TIMER
    // -----------------------------------------
    const countdownTarget = document.getElementById('countdown-timer');
    if (countdownTarget) {
        const targetDateStr = countdownTarget.getAttribute('data-target-date') || '2026-08-15T09:00:00';
        const targetDate = new Date(targetDateStr).getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference < 0) {
                countdownTarget.innerHTML = "<div class='timer-segment'>Event Started!</div>";
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = String(days).padStart(2, '0');
            document.getElementById('hours').innerText = String(hours).padStart(2, '0');
            document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
            document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // -----------------------------------------
    // 8. SCROLL REVEAL ANIMATIONS
    // -----------------------------------------
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // -----------------------------------------
    // 9. STATISTICS COUNT-UP COUNTER
    // -----------------------------------------
    const counterElements = document.querySelectorAll('.stat-num');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target') || '0', 10);
                const prefix = el.getAttribute('data-prefix') || '';
                const suffix = el.getAttribute('data-suffix') || '';
                const duration = 2000; // 2 seconds
                let startTimestamp = null;

                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    const currentVal = Math.floor(progress * target);
                    el.innerText = `${prefix}${currentVal}${suffix}`;
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    } else {
                        el.innerText = `${prefix}${target}${suffix}`;
                    }
                };

                window.requestAnimationFrame(step);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));

    // -----------------------------------------
    // 10. BACK TO TOP BUTTON
    // -----------------------------------------
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // -----------------------------------------
    // 11. FAQ ACCORDION
    // -----------------------------------------
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const faqItem = header.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle active on clicked item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // -----------------------------------------
    // 12. GALLERY FILTER & LIGHTBOX
    // -----------------------------------------
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentGalleryIndex = 0;
    let visibleGalleryItems = [];

    // Filter Logic
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
                updateVisibleItems();
            });
        });
    }

    function updateVisibleItems() {
        visibleGalleryItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    }

    // Initialize visible items
    updateVisibleItems();

    // Lightbox Open/Close/Cycle
    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                updateVisibleItems();
                currentGalleryIndex = visibleGalleryItems.indexOf(item);
                openLightbox();
            });
        });

        const openLightbox = () => {
            const item = visibleGalleryItems[currentGalleryIndex];
            if (!item) return;
            const imgSrc = item.querySelector('img').src;
            const imgCaption = item.getAttribute('data-title') || 'Gallery Photo';
            
            lightboxImg.src = imgSrc;
            lightboxCaption.innerText = imgCaption;
            lightbox.classList.add('open');
        };

        const closeLightbox = () => {
            lightbox.classList.remove('open');
        };

        const navigateLightbox = (dir) => {
            currentGalleryIndex = (currentGalleryIndex + dir + visibleGalleryItems.length) % visibleGalleryItems.length;
            openLightbox();
        };

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
        if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });
    }

    // -----------------------------------------
    // 13. SEARCH (COURSES, FACULTY, DEPT)
    // -----------------------------------------
    const facultySearchInput = document.getElementById('faculty-search');
    const facultyDeptFilter = document.getElementById('faculty-dept-filter');
    const facultyCards = document.querySelectorAll('.faculty-card');

    const filterFaculty = () => {
        if (!facultySearchInput && !facultyDeptFilter) return;
        const query = facultySearchInput ? facultySearchInput.value.toLowerCase().trim() : '';
        const deptFilter = facultyDeptFilter ? facultyDeptFilter.value : 'all';

        facultyCards.forEach(card => {
            const name = card.querySelector('h3').innerText.toLowerCase();
            const dept = card.getAttribute('data-dept');
            
            const matchesQuery = name.includes(query);
            const matchesDept = (deptFilter === 'all' || dept === deptFilter);

            if (matchesQuery && matchesDept) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    if (facultySearchInput) facultySearchInput.addEventListener('input', filterFaculty);
    if (facultyDeptFilter) facultyDeptFilter.addEventListener('change', filterFaculty);

    // Department Search
    const deptSearchInput = document.getElementById('dept-search');
    const deptCards = document.querySelectorAll('.dept-card');
    if (deptSearchInput) {
        deptSearchInput.addEventListener('input', () => {
            const query = deptSearchInput.value.toLowerCase().trim();
            deptCards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                const desc = card.querySelector('p').innerText.toLowerCase();
                if (title.includes(query) || desc.includes(query)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // -----------------------------------------
    // 14. LAST VIEWED DEPARTMENT RECOMMENDATION
    // -----------------------------------------
    // Set listener on department 'Learn More' buttons
    const learnMoreBtns = document.querySelectorAll('.dept-card .btn-card');
    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const deptCard = btn.closest('.dept-card');
            if (deptCard) {
                const deptName = deptCard.querySelector('h3').innerText;
                localStorage.setItem('lastViewedDept', deptName);
            }
        });
    });

    // Display recommendation on loading pages
    const recommendationBox = document.getElementById('dept-recommendation');
    if (recommendationBox) {
        const lastViewed = localStorage.getItem('lastViewedDept');
        if (lastViewed) {
            recommendationBox.style.display = 'block';
            recommendationBox.querySelector('.recommended-dept').innerText = lastViewed;
        } else {
            recommendationBox.style.display = 'none';
        }
    }

    // -----------------------------------------
    // 15. ADMISSION FORM VALIDATION & DRAFT
    // -----------------------------------------
    const admissionForm = document.getElementById('admission-form');
    if (admissionForm) {
        // Load Draft from Local Storage
        const savedDraft = localStorage.getItem('admissionDraft');
        if (savedDraft) {
            try {
                const data = JSON.parse(savedDraft);
                Object.keys(data).forEach(key => {
                    const input = admissionForm.elements[key];
                    if (input) input.value = data[key];
                });
            } catch (e) {
                console.error("Error reading admission form draft from Local Storage:", e);
            }
        }

        // Save Draft on Input
        admissionForm.addEventListener('input', () => {
            const formData = {};
            const elements = admissionForm.elements;
            for (let i = 0; i < elements.length; i++) {
                const el = elements[i];
                if (el.name && el.type !== 'submit') {
                    formData[el.name] = el.value;
                }
            }
            localStorage.setItem('admissionDraft', JSON.stringify(formData));
        });

        // Validation on Submit
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Reset errors
            admissionForm.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');

            // Name validation
            const nameInput = admissionForm.querySelector('[name="name"]');
            if (!nameInput.value.trim()) {
                showInputError(nameInput, "Full name is required");
                isValid = false;
            }

            // Email validation
            const emailInput = admissionForm.querySelector('[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showInputError(emailInput, "Please enter a valid email address");
                isValid = false;
            }

            // Phone validation
            const phoneInput = admissionForm.querySelector('[name="phone"]');
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                showInputError(phoneInput, "Please enter a valid 10-digit phone number");
                isValid = false;
            }

            // Course selection
            const courseSelect = admissionForm.querySelector('[name="course"]');
            if (!courseSelect.value) {
                showInputError(courseSelect, "Please select a course");
                isValid = false;
            }

            if (isValid) {
                showToast("✔ Admission Form Submitted Successfully", "success");
                admissionForm.reset();
                localStorage.removeItem('admissionDraft');
            } else {
                showToast("Please correct the errors in the form", "error");
            }
        });
    }

    // -----------------------------------------
    // 16. CONTACT FORM VALIDATION & DRAFT
    // -----------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        // Load Draft from Local Storage
        const savedDraft = localStorage.getItem('contactDraft');
        if (savedDraft) {
            try {
                const data = JSON.parse(savedDraft);
                Object.keys(data).forEach(key => {
                    const input = contactForm.elements[key];
                    if (input) input.value = data[key];
                });
            } catch (e) {
                console.error("Error reading contact form draft from Local Storage:", e);
            }
        }

        // Save Draft on Input
        contactForm.addEventListener('input', () => {
            const formData = {};
            const elements = contactForm.elements;
            for (let i = 0; i < elements.length; i++) {
                const el = elements[i];
                if (el.name && el.type !== 'submit') {
                    formData[el.name] = el.value;
                }
            }
            localStorage.setItem('contactDraft', JSON.stringify(formData));
        });

        // Validation on Submit
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Reset errors
            contactForm.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');

            // Name
            const nameInput = contactForm.querySelector('[name="name"]');
            if (!nameInput.value.trim()) {
                showInputError(nameInput, "Name is required");
                isValid = false;
            }

            // Email
            const emailInput = contactForm.querySelector('[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                showInputError(emailInput, "Please enter a valid email address");
                isValid = false;
            }

            // Phone
            const phoneInput = contactForm.querySelector('[name="phone"]');
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                showInputError(phoneInput, "Please enter a valid 10-digit phone number");
                isValid = false;
            }

            // Message
            const msgInput = contactForm.querySelector('[name="message"]');
            if (!msgInput.value.trim() || msgInput.value.trim().length < 10) {
                showInputError(msgInput, "Message must be at least 10 characters long");
                isValid = false;
            }

            if (isValid) {
                showToast("✔ Thank You for Contacting Us", "success");
                contactForm.reset();
                localStorage.removeItem('contactDraft');
            } else {
                showToast("Please correct the errors in the form", "error");
            }
        });
    }

    function showInputError(inputEl, errMsg) {
        const formGroup = inputEl.closest('.form-group');
        if (formGroup) {
            const errorEl = formGroup.querySelector('.form-error');
            if (errorEl) {
                errorEl.innerText = errMsg;
                errorEl.style.display = 'block';
            }
        }
    }

    // -----------------------------------------
    // 17. BROCHURE DOWNLOAD TRIGGER
    // -----------------------------------------
    const downloadBtns = document.querySelectorAll('.download-brochure-btn');
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast("✔ Brochure Download Started", "success");
            // Simulate download action
            setTimeout(() => {
                const link = document.createElement('a');
                link.href = '#';
                link.setAttribute('download', 'college-brochure.pdf');
                document.body.appendChild(link);
                // In actual staging we'd do link.click() but mock is fine for this demo
                link.remove();
            }, 1000);
        });
    });
});
