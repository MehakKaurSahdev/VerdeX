/**
 * Verdex App Logic - Handles navigation and UI interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link:not(.logout-link)');
    const viewSections = document.querySelectorAll('.view-section');
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    // Make navigation links interactive
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');

            // Find the target view ID
            const targetId = link.getAttribute('data-target');
            
            if (targetId) {
                // Hide all views
                viewSections.forEach(view => {
                    view.classList.remove('active');
                });
                
                // Show the target view
                const targetView = document.getElementById(targetId);
                if (targetView) {
                    targetView.classList.add('active');
                }
            }

            // If on mobile, close sidebar after clicking
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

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
