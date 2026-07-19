// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
if (navMenu) {
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Package Data
const packageData = {
    'Standard': { price: 360, code: 'SSV124' },
    'Premium': { price: 540, code: 'PPV236' },
    'Deluxe': { price: 720, code: 'DDV674' },
    'Platinum': { price: 1080, code: 'PPV125' },
    'Elite': { price: 1800, code: 'EEV763' }
};

// Open Booking Form with Selected Package
function openBooking(packageName, price, code) {
    const packageSelect = document.getElementById('package');
    packageSelect.value = packageName;
    
    // Scroll to booking form
    const bookingSection = document.getElementById('booking');
    bookingSection.scrollIntoView({ behavior: 'smooth' });
}

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Honeypot Check
        const honeypot = document.getElementById('website').value;
        if (honeypot !== '') {
            console.log('Spam detected');
            return;
        }
        
        // CAPTCHA Check
        const captcha = document.getElementById('captcha').checked;
        if (!captcha) {
            alert('Please verify that you are not a robot');
            return;
        }
        
        // Get Form Data
        const packageName = document.getElementById('package').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const state = document.getElementById('state').value;
        const message = document.getElementById('message').value;
        
        // Validate
        if (!packageName || !name || !email || !phone || !date || !state) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Get Payment Code
        const paymentCode = packageData[packageName].code;
        
        // Hide Form and Show Confirmation
        document.querySelector('.booking-form').style.display = 'none';
        const confirmationMessage = document.getElementById('confirmationMessage');
        confirmationMessage.classList.remove('confirmation-hidden');
        
        // Populate Confirmation
        document.getElementById('confirmPackage').textContent = packageName + ' - $' + packageData[packageName].price;
        document.getElementById('confirmCode').textContent = paymentCode;
        
        // Simulate Email Sending
        console.log('Registration submitted:', {
            package: packageName,
            name: name,
            email: email,
            phone: phone,
            date: date,
            state: state,
            message: message,
            code: paymentCode
        });
        
        // In production, this would send to backend
        // fetch('/api/submit-booking', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // });
    });
}

// Reset Booking Form
function resetForm() {
    document.getElementById('bookingForm').reset();
    document.querySelector('.booking-form').style.display = 'block';
    document.getElementById('confirmationMessage').classList.add('confirmation-hidden');
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Honeypot Check
        const honeypot = document.getElementById('contact-website').value;
        if (honeypot !== '') {
            console.log('Spam detected');
            return;
        }
        
        // CAPTCHA Check
        const captcha = document.getElementById('contact-captcha').checked;
        if (!captcha) {
            alert('Please verify that you are not a robot');
            return;
        }
        
        // Get Form Data
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const phone = document.getElementById('contact-phone').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;
        
        // Validate
        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields');
            return;
        }
        
        console.log('Contact message submitted:', {
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message
        });
        
        // Hide Form and Show Confirmation
        document.querySelector('.contact-form').style.display = 'none';
        const contactConfirmation = document.getElementById('contactConfirmation');
        contactConfirmation.classList.remove('confirmation-hidden');
    });
}

// Reset Contact Form
function resetContactForm() {
    document.getElementById('contactForm').reset();
    document.querySelector('.contact-form').style.display = 'flex';
    document.getElementById('contactConfirmation').classList.add('confirmation-hidden');
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Set Minimum Date to Today
window.addEventListener('load', () => {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});