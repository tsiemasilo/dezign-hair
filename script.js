// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Set minimum date to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('appointmentDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
});

// Form submission handling
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const bookingData = {};
    
    formData.forEach((value, key) => {
        bookingData[key] = value;
    });
    
    // Validate form
    if (!validateBookingForm(bookingData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    // Simulate form submission (in a real app, this would send to a server)
    setTimeout(() => {
        processBooking(bookingData);
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

function validateBookingForm(data) {
    const requiredFields = ['customerName', 'customerPhone', 'customerEmail', 'serviceType', 'appointmentDate', 'appointmentTime'];
    const missingFields = [];
    
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            missingFields.push(field);
        }
    });
    
    if (missingFields.length > 0) {
        showBookingResult('Please fill in all required fields.', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.customerEmail)) {
        showBookingResult('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Validate phone number (basic validation)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.customerPhone)) {
        showBookingResult('Please enter a valid phone number.', 'error');
        return false;
    }
    
    // Check if date is not in the past
    const selectedDate = new Date(data.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showBookingResult('Please select a future date for your appointment.', 'error');
        return false;
    }
    
    return true;
}

function processBooking(bookingData) {
    // In a real application, this would send the data to a server
    // For demo purposes, we'll just show a success message
    
    const serviceNames = {
        'cut-style': 'Hair Cut & Styling',
        'colouring': 'Hair Colouring',
        'treatment': 'Hair Treatment',
        'blowdry': 'Blowdry & Styling',
        'chemical': 'Chemical Services',
        'mens-grooming': "Men's Grooming"
    };
    
    const serviceName = serviceNames[bookingData.serviceType] || bookingData.serviceType;
    const appointmentDate = new Date(bookingData.appointmentDate).toLocaleDateString('en-ZA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const message = `
        Thank you, ${bookingData.customerName}! Your appointment request has been received.
        
        Service: ${serviceName}
        Date: ${appointmentDate}
        Time: ${bookingData.appointmentTime}
        
        We will contact you at ${bookingData.customerPhone} to confirm your appointment.
        
        You can also reach us directly:
        • Phone: 011 622 7830
        • WhatsApp: 078 367 4466
        • Email: dezignhair@gmail.com
    `;
    
    showBookingResult(message, 'success');
    
    // Reset the form
    document.getElementById('bookingForm').reset();
    
    // Generate booking summary for potential integration
    generateBookingSummary(bookingData, serviceName, appointmentDate);
}

function showBookingResult(message, type) {
    const resultDiv = document.getElementById('bookingResult');
    resultDiv.innerHTML = message.replace(/\n/g, '<br>');
    resultDiv.className = `booking-result ${type}`;
    resultDiv.style.display = 'block';
    
    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-hide after 10 seconds for error messages
    if (type === 'error') {
        setTimeout(() => {
            resultDiv.style.display = 'none';
        }, 10000);
    }
}

function generateBookingSummary(data, serviceName, formattedDate) {
    // This function could be used to integrate with booking systems, calendars, etc.
    const booking = {
        id: 'BOOK-' + Date.now(),
        customer: {
            name: data.customerName,
            phone: data.customerPhone,
            email: data.customerEmail
        },
        service: {
            type: data.serviceType,
            name: serviceName
        },
        appointment: {
            date: data.appointmentDate,
            time: data.appointmentTime,
            formattedDate: formattedDate
        },
        specialRequests: data.specialRequests || '',
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    // In a real application, this would be sent to a database or booking system
    console.log('Booking Summary:', booking);
    
    // Store locally for demo purposes
    const bookings = JSON.parse(localStorage.getItem('dezign-bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('dezign-bookings', JSON.stringify(bookings));
}

// Contact form interactions
document.querySelectorAll('.contact-item a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Track phone calls in analytics if needed
        console.log('Phone call initiated to:', this.href);
    });
});

document.querySelectorAll('.contact-item a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Track email opens in analytics if needed
        console.log('Email client opened for:', this.href);
    });
});

// WhatsApp integration
document.querySelectorAll('.contact-item a[href^="https://wa.me/"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Track WhatsApp interactions in analytics if needed
        console.log('WhatsApp opened for:', this.href);
    });
});

// Service card interactions
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        // Auto-fill service selection when clicking on service card
        const serviceName = this.querySelector('h3').textContent;
        const bookingSection = document.getElementById('booking');
        const serviceSelect = document.getElementById('serviceType');
        
        // Map service names to select values
        const serviceMap = {
            'Hair Cut & Styling': 'cut-style',
            'Hair Colouring': 'colouring',
            'Hair Treatments': 'treatment',
            'Blowdry & Styling': 'blowdry',
            'Chemical Services': 'chemical',
            "Men's Grooming": 'mens-grooming'
        };
        
        if (serviceMap[serviceName]) {
            serviceSelect.value = serviceMap[serviceName];
        }
        
        // Scroll to booking section
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        
        // Highlight the service field briefly
        serviceSelect.style.borderColor = '#d4a574';
        serviceSelect.style.boxShadow = '0 0 10px rgba(212, 165, 116, 0.3)';
        
        setTimeout(() => {
            serviceSelect.style.borderColor = '';
            serviceSelect.style.boxShadow = '';
        }, 2000);
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(44, 24, 16, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #2c1810 0%, #8b4513 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .contact-item, .booking-form');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});