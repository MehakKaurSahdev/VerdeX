/**
 * Verdex App Logic - Handles navigation and UI interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link:not(.logout-link)');
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    // Mobile Menu Toggle
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Optional: Add simple timestamp update
    const datePickerSpan = document.querySelector('.date-picker-btn span');
    if (datePickerSpan) {
        const options = { month: 'short', day: 'numeric' };
        datePickerSpan.textContent = `Today, ${new Date().toLocaleDateString('en-US', options)}`;
    }

    // INTERACTIVITY: Add 3D Tilt Effect to Cards
    const cards = document.querySelectorAll('.metric-card, .food-card, .book-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5; // max 5 deg
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            // Ensure smooth return
            card.style.transition = 'transform 0.5s ease';
            setTimeout(() => {
                card.style.transition = 'transform 0.1s ease'; // reset for smooth tracking next time
            }, 500);
        });
    });
});
