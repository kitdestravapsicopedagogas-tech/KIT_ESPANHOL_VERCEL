document.addEventListener('DOMContentLoaded', () => {

    // Sparkles Animation
    const sparklesContainer = document.getElementById('sparkles-container');
    const sparkleCount = 50; // Increased count for better effect

    if (sparklesContainer) {
        function createSparkle() {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');

            const size = Math.random() * 3 + 1; // 1px to 4px
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;

            sparkle.style.left = `${Math.random() * 100}%`;

            const duration = Math.random() * 5 + 3; // 3s to 8s
            sparkle.style.animationDuration = `${duration}s`;

            const delay = Math.random() * 5;
            sparkle.style.animationDelay = `${delay}s`;

            sparklesContainer.appendChild(sparkle);
        }

        for (let i = 0; i < sparkleCount; i++) {
            createSparkle();
        }
    }

    // 3D Tilt Effect for Material Cards and Hero Tablet
    const cards = document.querySelectorAll('.material-card, .tilt-3d');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation based on mouse position
            // Center of card is (0,0) rotation
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset transform
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .slide-in-left, .section-title, .material-card, .step-card, .testimonial-card, .bonus-item, .offer-box, .card-pain');

    animatedElements.forEach(el => {
        // Add base class if not present (helper for existing elements)
        if (!el.classList.contains('slide-in-left')) {
            el.classList.add('animate-on-scroll');
        }
        observer.observe(el);
    });

    // --- Sticky CTA Logic ---
    const stickyCTA = document.querySelector('.mobile-sticky-cta');
    const heroSection = document.querySelector('.hero');

    if (stickyCTA && heroSection) {
        window.addEventListener('scroll', () => {
            const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

            // Show sticky CTA when user scrolls past hero
            if (window.scrollY > heroBottom - 200) {
                stickyCTA.classList.add('visible');
            } else {
                stickyCTA.classList.remove('visible');
            }
        });
    }

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Particle System ---
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 50; // Adjusted count

    if (particlesContainer) {
        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Random size (small)
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Initial position
            resetParticle(particle);

            particlesContainer.appendChild(particle);

            // Animate
            animateParticle(particle);
        }

        function resetParticle(particle) {
            // Random position
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;

            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.opacity = '0';

            return {
                x: posX,
                y: posY
            };
        }

        function animateParticle(particle) {
            // Initial position
            const pos = resetParticle(particle);

            // Random animation properties
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 5;

            // Animate with GSAP-like timing
            setTimeout(() => {
                particle.style.transition = `all ${duration}s linear`;
                particle.style.opacity = Math.random() * 0.3 + 0.1;

                // Move in a slight direction
                const moveX = pos.x + (Math.random() * 20 - 10);
                const moveY = pos.y - Math.random() * 30; // Move upwards

                particle.style.left = `${moveX}%`;
                particle.style.top = `${moveY}%`;

                // Reset after animation completes
                setTimeout(() => {
                    animateParticle(particle);
                }, duration * 1000);
            }, delay * 1000);
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            createParticle();
        }

        // Mouse interaction
        document.addEventListener('mousemove', (e) => {
            // Only if hero is visible
            const hero = document.querySelector('.hero');
            if (!hero) return;
            
            const rect = hero.getBoundingClientRect();
            if (e.clientY > rect.bottom) return; // Stop if outside hero

            // Create particles at mouse position
            const mouseX = (e.clientX / window.innerWidth) * 100;
            const mouseY = (e.clientY / window.innerHeight) * 100;

            // Create temporary particle
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Small size
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Position at mouse
            particle.style.left = `${mouseX}%`;
            particle.style.top = `${mouseY}%`;
            particle.style.opacity = '0.6';

            particlesContainer.appendChild(particle);

            // Animate outward
            setTimeout(() => {
                particle.style.transition = 'all 2s ease-out';
                particle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
                particle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
                particle.style.opacity = '0';

                // Remove after animation
                setTimeout(() => {
                    particle.remove();
                }, 2000);
            }, 10);

            // Subtle movement of gradient spheres
            const spheres = document.querySelectorAll('.gradient-sphere');
            const moveX = (e.clientX / window.innerWidth - 0.5) * 20;
            const moveY = (e.clientY / window.innerHeight - 0.5) * 20;

            spheres.forEach(sphere => {
                // Add to existing animation transform if possible, or just translate
                // Simple parallax for now
                sphere.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

});
