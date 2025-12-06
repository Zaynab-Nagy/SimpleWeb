document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Check if the link is an internal anchor on the same page
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
            // For external links (to other HTML pages), let default behavior happen
        });
    });

    // Simple form submission feedback for the contact page
    const contactForm = document.querySelector('#contact-form form');
    const customDialog = document.getElementById('custom-thank-you-dialog');
    const closeDialogBtn = document.querySelector('.dialog-close-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual form submission for this demo
            customDialog.style.display = 'flex'; // Show the custom dialog
            this.reset(); // Clear the form fields
        });
    }

    if (closeDialogBtn) {
        closeDialogBtn.addEventListener('click', () => {
            customDialog.style.display = 'none'; // Hide the custom dialog
        });
    }
});
