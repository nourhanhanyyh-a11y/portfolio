document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. THEME SWITCHER (DARK MODE BY DEFAULT)
    // ==========================================================================
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Retrieve theme preference from localStorage or fallback to default 'dark'
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    // Event listener for the switch button click
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    // ==========================================================================
    // 2. MOBILE MENU NAVIGATION
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu visibility
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    // Close menu when navigation links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // ==========================================================================
    // 3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Once animated, remove observer for better scroll performance
                observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Triggers slightly before element comes fully into view
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 4. ACTIVE NAVBAR LINK HIGHLIGHT ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset matches header size

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 5. BACK TO TOP BUTTON
    // ==========================================================================
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // 6. CONTACT FORM — EMAILJS INTEGRATION
    // ==========================================================================

    // -------------------------------------------------------------------
    // ⚙️  EMAILJS CONFIGURATION — Fill in your credentials from
    //     https://dashboard.emailjs.com/admin
    // -------------------------------------------------------------------
    const EMAILJS_PUBLIC_KEY = 'dRf6rka4qj4Dmtjrk';   // Account → API Keys
    const EMAILJS_SERVICE_ID = 'service_h3gj74p';   // Email Services
    const EMAILJS_TEMPLATE_ID = 'template_2litgz4';  // Email Templates
    // -------------------------------------------------------------------

    // Initialize EmailJS with your public key
    emailjs.init(EMAILJS_PUBLIC_KEY);

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalBtnHTML = submitBtn.innerHTML;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // ── Gather field values ──────────────────────────────────────────
        const nameVal = document.getElementById('form-name').value.trim();
        const emailVal = document.getElementById('form-email').value.trim();
        const subjectVal = document.getElementById('form-subject').value.trim();
        const msgVal = document.getElementById('form-message').value.trim();

        // Basic client-side guard (HTML5 `required` also fires first)
        if (!nameVal || !emailVal || !subjectVal || !msgVal) {
            showStatus('error', 'Please fill in all required fields before sending.');
            return;
        }

        // ── UI: enter loading state ──────────────────────────────────────
        setLoadingState(true);
        hideStatus();

        // ── Build template params (must match your EmailJS template vars) ─
        const templateParams = {
            from_name: nameVal,
            from_email: emailVal,
            subject: subjectVal,
            message: msgVal,
            to_email: 'nourhan.hanyy.h@gmail.com',
            reply_to: emailVal
        };

        // ── Send via EmailJS ─────────────────────────────────────────────
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(() => {
                showStatus(
                    'success',
                    `✅ Thank you, ${nameVal}! Your message has been sent successfully. I'll get back to you soon.`
                );
                contactForm.reset();
            })
            .catch((error) => {
                console.error('EmailJS error:', error);
                showStatus(
                    'error',
                    '❌ Oops! Something went wrong and your message could not be sent. Please try again or email me directly at nourhan.hanyy.h@gmail.com'
                );
            })
            .finally(() => {
                setLoadingState(false);
            });
    });

    // ── Helpers ──────────────────────────────────────────────────────────
    function setLoadingState(loading) {
        submitBtn.disabled = loading;
        submitBtn.innerHTML = loading
            ? 'Sending... <i class="fa-solid fa-spinner fa-spin icon-right"></i>'
            : originalBtnHTML;
    }

    function showStatus(type, message) {
        formStatus.className = `form-status-alert ${type}`;
        formStatus.textContent = message;
        formStatus.style.display = 'block';
        // Smooth scroll to status so user sees feedback
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function hideStatus() {
        formStatus.style.display = 'none';
        formStatus.className = 'form-status-alert';
    }
});

