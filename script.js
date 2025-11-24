// Initialize Lucide Icons
lucide.createIcons();

// DOM Elements
const header = document.getElementById('main-header');
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');
const contactForm = document.getElementById('contact-form');

// Header Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('bg-primary/80', 'backdrop-blur-xl', 'shadow-lg', 'border-slate-800');
        header.classList.remove('border-transparent', 'py-6');
        header.classList.add('py-4');
    } else {
        header.classList.remove('bg-primary/80', 'backdrop-blur-xl', 'shadow-lg', 'border-slate-800', 'py-4');
        header.classList.add('border-transparent', 'py-6');
    }
});

// Mobile Menu Toggle
if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            mobileMenu.classList.add('hidden');
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });
}

// Close Mobile Menu on Link Click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});

// Contact Form Handling (Demo)
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = `<i data-lucide="check" class="w-5 h-5"></i> Sent!`;
        lucide.createIcons();
        btn.classList.add('bg-green-600');
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove('bg-green-600');
            lucide.createIcons();
            contactForm.reset();
        }, 3000);
    });
}

// Re-initialize icons on dynamic updates if needed
window.addEventListener('resize', () => {
    lucide.createIcons();
});