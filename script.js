document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll-based Navbar Styling
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    // Observe elements with reveal classes
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    revealElements.forEach(el => scrollObserver.observe(el));

    // 3. Counter Animation for Stats
    const statsObserverOptions = {
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-num');
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-val');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCounter();
                });
                observer.unobserve(entry.target);
            }
        });
    }, statsObserverOptions);

    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }

    // 4. Booking Modal Logic
    const bookingModal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-btn');
    const bookingForm = document.getElementById('bookingForm');

    // Open modal on links with btn-book class
    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            bookingModal.classList.add('show');
        });
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            bookingModal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('show');
        }
    });

    // Parse WhatsApp Message
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const vehicle = document.getElementById('vehicle').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;

            // Construct WhatsApp message
            const message = `Hello Blue Bubble Auto Spa! I would like to book a spot.\n\n*Details:*\n- Name: ${name}\n- Vehicle Model: ${vehicle}\n- Service Required: ${service}\n- Preferred Date: ${date}\n\nPlease confirm availability.`;
            
            // The phone number we received in the spec: 098664 42244 -> +91 9866442244
            const whatsappNumber = '919866442244';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Clean up modal
            bookingModal.classList.remove('show');
            bookingForm.reset();
        });
    }
});

