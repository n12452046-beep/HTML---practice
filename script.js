// Testimonials slider
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
const dots = Array.from(document.querySelectorAll('#testimonialDots span'));

if (track && prevBtn && nextBtn) {
    const cards = Array.from(track.querySelectorAll('.testimonial-card'));

    const getStep = () => cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cards[0].offsetWidth;

    const updateDots = () => {
        const step = getStep() || 1;
        const index = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / step)));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    };

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getStep(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getStep(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateDots);
    window.addEventListener('resize', updateDots);
    updateDots();
}

// Contact form
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const status = contactForm.querySelector('.form-status');
        if (status) {
            status.textContent = 'Thanks! Your message has been sent.';
        }

        contactForm.reset();
    });
}

// Newsletter form
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const button = newsletterForm.querySelector('button');
        if (button) {
            const originalText = button.textContent;
            button.textContent = 'Subscribed!';
            setTimeout(() => {
                button.textContent = originalText;
            }, 2500);
        }

        newsletterForm.reset();
    });
}
