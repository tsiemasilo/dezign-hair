// ==========================================
// DEZIGN HAIR - MODERN SALON WEBSITE 2024
// Enhanced JavaScript for Luxe Experience
// ==========================================

// DOM Content Loaded - Initialize Everything
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeGallery();
    initializeAnimations();
    initializeBookingSystem();
    initializeInteractiveFeatures();
    initializeScrollEffects();
    
    console.log('🎨 Dezign Hair website initialized with luxe features');
});

// ==========================================
// NAVIGATION SYSTEM
// ==========================================

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Mobile menu toggle with animation
    hamburger?.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = hamburger.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (hamburger.classList.contains('active')) {
                if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                span.style.transform = '';
                span.style.opacity = '';
            }
        });
    });
    
    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Reset hamburger animation
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = '';
                span.style.opacity = '';
            });
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// ==========================================
// GALLERY TABS SYSTEM
// ==========================================

function initializeGallery() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const galleryTabs = document.querySelectorAll('.gallery-tab');
    
    // Tab switching functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            galleryTabs.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding tab with fade effect
            const targetTabElement = document.getElementById(targetTab);
            if (targetTabElement) {
                // Add fade-out effect
                galleryTabs.forEach(tab => {
                    tab.style.opacity = '0';
                    setTimeout(() => {
                        tab.classList.remove('active');
                    }, 150);
                });
                
                // Add fade-in effect to target tab
                setTimeout(() => {
                    targetTabElement.classList.add('active');
                    targetTabElement.style.opacity = '1';
                }, 200);
            }
            
            // Track gallery interactions
            console.log(`Gallery tab switched to: ${targetTab}`);
        });
    });
    
    // Gallery item interactions
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        // Add click event for potential lightbox functionality
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('.gallery-overlay h4')?.textContent;
            console.log(`Gallery item clicked: ${title}`, img?.src);
            
            // Add ripple effect
            createRippleEffect(this, event);
        });
        
        // Enhanced hover effects
        item.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(0)';
                overlay.style.opacity = '1';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(100%)';
                overlay.style.opacity = '0';
            }
        });
    });
}

// ==========================================
// SMOOTH SCROLLING & NAVIGATION
// ==========================================

function initializeScrollEffects() {
    // Enhanced smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add active state to clicked link
                document.querySelectorAll('.nav-menu a').forEach(link => 
                    link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Header scroll effects with glassmorphism
    const header = document.querySelector('.header');
    let isScrolled = false;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100 && !isScrolled) {
            header.classList.add('scrolled');
            isScrolled = true;
        } else if (scrollTop <= 100 && isScrolled) {
            header.classList.remove('scrolled');
            isScrolled = false;
        }
        
        // Parallax effect for hero section
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground && scrollTop < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrollTop * 0.3}px)`;
        }
    });
    
    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// BOOKING SYSTEM ENHANCEMENTS
// ==========================================

function initializeBookingSystem() {
    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    // Enhanced form submission with better UX
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const bookingData = {};
            
            formData.forEach((value, key) => {
                bookingData[key] = value;
            });
            
            // Enhanced validation
            if (!validateBookingForm(bookingData)) {
                return;
            }
            
            // Show enhanced loading state
            const submitBtn = document.querySelector('.submit-btn');
            const originalContent = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span class="loading"></span> Processing Request...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Simulate API call with realistic delay
            try {
                await processBooking(bookingData);
                
                // Success animation
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '';
                    submitBtn.disabled = false;
                }, 3000);
                
            } catch (error) {
                // Error state
                submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Try Again';
                submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalContent;
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '';
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    }
    
    // Service selection from pricing cards
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3')?.textContent;
            const serviceSelect = document.getElementById('serviceType');
            const bookingSection = document.getElementById('booking');
            
            // Updated service mapping with nail services
            const serviceMap = {
                'Hair Cut & Styling': 'cut-style',
                'Hair Colouring': 'colouring',
                'Hair Treatments': 'treatment',
                'Blowdry & Styling': 'blowdry',
                'Chemical Services': 'chemical',
                'Men\'s Grooming': 'mens-grooming',
                'Nail Services': 'nail-services'
            };
            
            if (serviceMap[serviceName] && serviceSelect) {
                serviceSelect.value = serviceMap[serviceName];
                
                // Visual feedback
                serviceSelect.style.borderColor = 'var(--blush-pink)';
                serviceSelect.style.boxShadow = '0 0 0 3px rgba(232, 165, 165, 0.2)';
                
                setTimeout(() => {
                    serviceSelect.style.borderColor = '';
                    serviceSelect.style.boxShadow = '';
                }, 2000);
            }
            
            // Smooth scroll to booking with offset
            if (bookingSection) {
                const headerOffset = 100;
                const elementPosition = bookingSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Add ripple effect
            createRippleEffect(this, event);
        });
    });
}

// Enhanced form validation
function validateBookingForm(data) {
    const requiredFields = [
        'customerName', 'customerPhone', 'customerEmail', 
        'serviceType', 'appointmentDate', 'appointmentTime'
    ];
    
    const missingFields = requiredFields.filter(field => 
        !data[field] || data[field].trim() === ''
    );
    
    if (missingFields.length > 0) {
        showBookingResult('Please complete all required fields to proceed.', 'error');
        highlightMissingFields(missingFields);
        return false;
    }
    
    // Enhanced email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(data.customerEmail)) {
        showBookingResult('Please enter a valid email address (e.g., name@example.com).', 'error');
        return false;
    }
    
    // Enhanced phone validation for South African numbers
    const phoneRegex = /^(\+27|0)[0-9]{9}$/;
    const cleanPhone = data.customerPhone.replace(/[\s\-\(\)]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showBookingResult('Please enter a valid South African phone number.', 'error');
        return false;
    }
    
    // Date validation
    const selectedDate = new Date(data.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showBookingResult('Please select a future date for your appointment.', 'error');
        return false;
    }
    
    // Weekend validation (Sunday closed)
    if (selectedDate.getDay() === 0) {
        showBookingResult('We are closed on Sundays. Please select another date.', 'error');
        return false;
    }
    
    return true;
}

// Process booking with enhanced messaging
async function processBooking(bookingData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const serviceNames = {
                    'cut-style': 'Hair Cut & Styling',
                    'colouring': 'Hair Colouring',
                    'treatment': 'Hair Treatment',
                    'blowdry': 'Blowdry & Styling',
                    'chemical': 'Chemical Services',
                    'mens-grooming': "Men's Grooming",
                    'nail-services': 'Nail Services'
                };
                
                const serviceName = serviceNames[bookingData.serviceType] || bookingData.serviceType;
                const appointmentDate = new Date(bookingData.appointmentDate)
                    .toLocaleDateString('en-ZA', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                
                const message = `
                    <div style="text-align: center; padding: 20px;">
                        <i class="fas fa-calendar-check" style="font-size: 3rem; color: var(--gold); margin-bottom: 15px;"></i>
                        <h3 style="color: var(--charcoal); margin-bottom: 15px;">Booking Request Received!</h3>
                        <p style="margin-bottom: 20px;">Thank you, <strong>${bookingData.customerName}</strong>! We've received your appointment request.</p>
                        
                        <div style="background: rgba(232, 165, 165, 0.1); padding: 15px; border-radius: 10px; margin: 20px 0;">
                            <p><strong>Service:</strong> ${serviceName}</p>
                            <p><strong>Date:</strong> ${appointmentDate}</p>
                            <p><strong>Time:</strong> ${bookingData.appointmentTime}</p>
                        </div>
                        
                        <p style="margin-bottom: 15px;">We'll contact you at <strong>${bookingData.customerPhone}</strong> to confirm your appointment.</p>
                        
                        <div style="background: var(--ivory-dark); padding: 15px; border-radius: 10px; font-size: 0.9rem;">
                            <strong>Contact us directly:</strong><br>
                            📞 011 622 7830<br>
                            💬 078 367 4466 (WhatsApp)<br>
                            ✉️ dezignhair@gmail.com
                        </div>
                    </div>
                `;
                
                showBookingResult(message, 'success');
                
                // Reset form with animation
                const form = document.getElementById('bookingForm');
                form.style.opacity = '0.7';
                form.reset();
                setTimeout(() => {
                    form.style.opacity = '1';
                }, 300);
                
                // Store booking data
                generateBookingSummary(bookingData, serviceName, appointmentDate);
                
                resolve();
            } catch (error) {
                reject(error);
            }
        }, 2000);
    });
}

// Highlight missing form fields
function highlightMissingFields(missingFields) {
    missingFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.style.borderColor = '#ef4444';
            field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
            
            setTimeout(() => {
                field.style.borderColor = '';
                field.style.boxShadow = '';
            }, 3000);
        }
    });
}

// Enhanced booking result display
function showBookingResult(message, type) {
    const resultDiv = document.getElementById('bookingResult');
    if (!resultDiv) return;
    
    resultDiv.innerHTML = message;
    resultDiv.className = `booking-result ${type}`;
    resultDiv.style.display = 'block';
    resultDiv.style.opacity = '0';
    resultDiv.style.transform = 'translateY(20px)';
    
    // Animate in
    setTimeout(() => {
        resultDiv.style.opacity = '1';
        resultDiv.style.transform = 'translateY(0)';
    }, 10);
    
    // Scroll to result
    setTimeout(() => {
        resultDiv.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
    
    // Auto-hide error messages
    if (type === 'error') {
        setTimeout(() => {
            resultDiv.style.opacity = '0';
            setTimeout(() => {
                resultDiv.style.display = 'none';
            }, 300);
        }, 8000);
    }
}

// Generate enhanced booking summary
function generateBookingSummary(data, serviceName, formattedDate) {
    const booking = {
        id: 'DH-' + Date.now().toString(36).toUpperCase(),
        timestamp: new Date().toISOString(),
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
        salon: {
            name: 'Dezign Hair',
            location: '71c Langerman Drive, Kensington',
            phone: '011 622 7830',
            whatsapp: '078 367 4466'
        }
    };
    
    console.log('📅 New Booking Created:', booking);
    
    // Store locally with expiry (30 days)
    try {
        const bookings = JSON.parse(localStorage.getItem('dezign-bookings') || '[]');
        bookings.push(booking);
        
        // Keep only last 50 bookings
        if (bookings.length > 50) {
            bookings.splice(0, bookings.length - 50);
        }
        
        localStorage.setItem('dezign-bookings', JSON.stringify(bookings));
    } catch (error) {
        console.warn('Could not save booking to localStorage:', error);
    }
    
    return booking;
}

// ==========================================
// INTERACTIVE FEATURES & ANIMATIONS
// ==========================================

function initializeInteractiveFeatures() {
    // Testimonial card interactions
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
            this.style.boxShadow = '0 20px 40px rgba(44, 44, 44, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
        
        // Add entrance animation delay
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Contact card interactions with enhanced effects
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.addEventListener('click', function() {
            createRippleEffect(this, event);
            
            const link = this.querySelector('a');
            if (link) {
                // Add slight delay for ripple effect
                setTimeout(() => {
                    link.click();
                }, 150);
            }
        });
    });
    
    // Enhanced hero stats counter animation
    animateCounters();
    
    // Pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-12px) rotateX(5deg)';
                this.style.boxShadow = '0 25px 50px rgba(44, 44, 44, 0.25)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = '';
                this.style.boxShadow = '';
            }
        });
    });
}

// Animated counter for hero stats
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                let numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
                
                if (isNaN(numericValue)) return;
                
                let currentValue = 0;
                const increment = numericValue / 60; // 60 frames for 1 second
                const suffix = finalValue.includes('+') ? '+' : 
                             finalValue.includes('.') ? '' : '';
                
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        target.textContent = finalValue;
                        clearInterval(timer);
                    } else {
                        const displayValue = Math.floor(currentValue);
                        target.textContent = displayValue + suffix;
                    }
                }, 16); // ~60fps
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Create ripple effect for interactive elements
function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(232, 165, 165, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
    `;
    
    // Add ripple animation keyframes if not exists
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                0% { transform: scale(0); opacity: 1; }
                100% { transform: scale(2); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = element.style.position || 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ==========================================
// ADVANCED ANIMATIONS & OBSERVERS
// ==========================================

function initializeAnimations() {
    // Enhanced Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add stagger effect for grid items
                if (entry.target.classList.contains('pricing-card') ||
                    entry.target.classList.contains('gallery-item') ||
                    entry.target.classList.contains('testimonial-card')) {
                    
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll(`
        .pricing-card, .testimonial-card, .gallery-item, 
        .contact-card, .hero-stats, .section-header
    `);
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        scrollObserver.observe(el);
    });
    
    // CSS for animation classes
    if (!document.querySelector('#scroll-animations')) {
        const style = document.createElement('style');
        style.id = 'scroll-animations';
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function for performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================
// ANALYTICS & TRACKING (Optional)
// ==========================================

// Track user interactions for analytics
function trackInteraction(category, action, label = '') {
    console.log(`📊 Analytics: ${category} - ${action}`, label);
    
    // Integration point for Google Analytics, Facebook Pixel, etc.
    // gtag('event', action, {
    //     event_category: category,
    //     event_label: label
    // });
}

// Track gallery usage
document.addEventListener('click', function(e) {
    if (e.target.matches('.tab-btn')) {
        trackInteraction('Gallery', 'Tab Switch', e.target.textContent);
    }
    
    if (e.target.matches('.pricing-card, .pricing-card *')) {
        const card = e.target.closest('.pricing-card');
        const serviceName = card?.querySelector('h3')?.textContent;
        trackInteraction('Pricing', 'Service Click', serviceName);
    }
});

// ==========================================
// ERROR HANDLING & FALLBACKS
// ==========================================

// Global error handler for graceful degradation
window.addEventListener('error', function(event) {
    console.warn('🚨 JavaScript Error:', event.error);
    
    // Fallback for critical functionality
    if (event.error.message.includes('gallery') || 
        event.error.message.includes('tab')) {
        
        // Ensure at least one gallery tab is visible
        const firstTab = document.querySelector('.gallery-tab');
        if (firstTab) {
            firstTab.classList.add('active');
            firstTab.style.display = 'block';
            firstTab.style.opacity = '1';
        }
    }
});

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

// Keyboard navigation for gallery tabs
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('tab-btn')) {
        const tabs = Array.from(document.querySelectorAll('.tab-btn'));
        const currentIndex = tabs.indexOf(e.target);
        
        let newIndex = currentIndex;
        
        switch(e.key) {
            case 'ArrowLeft':
                newIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
                break;
            case 'ArrowRight':
                newIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
                break;
            case 'Home':
                newIndex = 0;
                break;
            case 'End':
                newIndex = tabs.length - 1;
                break;
        }
        
        if (newIndex !== currentIndex) {
            e.preventDefault();
            tabs[newIndex].focus();
            tabs[newIndex].click();
        }
    }
});

// Reduced motion preferences
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.documentElement.style.setProperty('--transition-smooth', '0s');
    document.documentElement.style.setProperty('--transition-bounce', '0s');
}

console.log('✨ Dezign Hair - Luxe website fully loaded and enhanced!');