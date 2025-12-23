document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.querySelector('.material-icons').textContent = 
            nav.classList.contains('active') ? 'close' : 'menu';
    });

    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.querySelector('.material-icons').textContent = 'menu';
        });
    });

    // Form elements
    const form = document.getElementById('letter-form');
    const template = document.getElementById('template');
    const sender = document.getElementById('sender');
    const recipient = document.getElementById('recipient');
    const subject = document.getElementById('subject');
    const date = document.getElementById('date');
    const notes = document.getElementById('notes');
    const generateBtn = document.getElementById('generate-btn');
    const preview = document.getElementById('letter-preview');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');

    // Set default date
    if (!date.value) {
        date.value = new Date().toISOString().split('T')[0];
    }

    generateBtn.addEventListener('click', () => {
        if (!template.value || !sender.value.trim() || !recipient.value.trim() || !subject.value.trim()) {
            alert('Please fill all required fields.');
            return;
        }

        const today = new Date(date.value).toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

        let letter = `                                                                 ${today}

${sender.value.trim()}
[Your Full Address]
[City, State]

${recipient.value.trim()}
[Recipient Address]
[City, State]

Dear Sir/Madam,

**SUBJECT: ${subject.value.trim().toUpperCase()}**

${notes.value.trim() || 'Please provide additional details in the notes field above.'}

Yours faithfully,

${sender.value.trim()}`;

        // Customize per template
        if (template.value === 'office-memo') {
            letter = `                             OFFICE MEMORANDUM

From: ${sender.value.trim()}
To:   ${recipient.value.trim()}
Date: ${today}
Subject: ${subject.value.trim()}

${notes.value.trim() || 'Memo content...'}`;
        }

        preview.innerText = letter;
        document.getElementById('preview-container').style.display = 'block';
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(preview.innerText)
            .then(() => alert('Letter copied to clipboard!'));
    });

    downloadBtn.addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
            unit: 'pt',
            format: 'a4'
        });

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const text = preview.innerText;
        const splitText = doc.splitTextToSize(text, 470);
        doc.text(splitText, 70, 80);

        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text('Generated with Official Letter & Application Generator', 70, 780);

        doc.save('official-letter.pdf');
    });
});

// Premium unlock simulation (after Paystack redirect)
if (window.location.search.includes('premium=success')) {
    localStorage.setItem('premiumUnlocked', 'true');
    alert('Premium unlocked successfully! Enjoy watermark-free PDFs and extra features.');
    // Clean URL
    history.replaceState(null, null, window.location.pathname);
}

// Check premium status (use in downloadBtn logic later if you expand)
const isPremium = localStorage.getItem('premiumUnlocked') === 'true';


// Add this block at the end of your existing script.js

// =========================================
// Premium Unlock Logic (Paystack redirect)
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    // Check for successful payment redirect
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('premium') && urlParams.get('premium') === 'success') {
        // Mark user as premium (client-side storage)
        localStorage.setItem('premiumUnlocked', 'true');
        
        // Show success message (you can replace alert with a nice toast/modal later)
        alert('Payment successful! Premium features are now unlocked.\nEnjoy watermark-free PDFs and extra templates!');
        
        // Clean URL (remove query parameters)
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Check if user is already premium
    const isPremium = localStorage.getItem('premiumUnlocked') === 'true';

    // Example: Hide "Pay" buttons if already unlocked (optional)
    if (isPremium) {
        document.querySelectorAll('.premium-btn, .btn-pay').forEach(btn => {
            btn.style.display = 'none';
        });
        
        // Optional: Show a badge or message
        // document.querySelector('.premium-cta').innerHTML += '<p class="premium-active">Premium Active ✓</p>';
    }

    // Optional: Modify PDF download to remove watermark if premium
    // (add this inside your existing downloadBtn event listener)
    /*
    downloadBtn.addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        // ... your existing PDF code ...
        
        if (!isPremium) {
            doc.setTextColor(200);
            doc.setFontSize(9);
            doc.text('Generated with Official Letter Generator - Free Version', 70, 780);
        }
        
        doc.save('letter.pdf');
    });
    */
});


// =========================================
// Back to Top Button + Smooth Scroll
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    const backToTopBtn = document.getElementById('back-to-top');

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {  // Show after scrolling 300px
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Optional: Make all internal nav links smooth scroll (already enabled via CSS, but this adds active class)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                
                // Optional: Add active class to nav link
                document.querySelectorAll('.nav-list a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
});

// Scroll Progress Bar
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.getElementById('progress-bar');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (scrollHeight > 0) {
            const scrolled = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = scrolled + '%';
        }
    });
});