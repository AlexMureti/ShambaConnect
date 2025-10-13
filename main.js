// Shamba Connect - Main JavaScript File
// Interactive functionality for urban agriculture website

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    initializeAnimations();
    initializeInteractiveComponents();
    initializeScrollEffects();
    initializeNavigation();
});

// Animation initialization
function initializeAnimations() {
    // Impact counter animations
    const counters = document.querySelectorAll('.impact-counter');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Typewriter effect for hero text
    if (typeof Typed !== 'undefined') {
        const heroTyped = document.querySelector('.hero-typed');
        if (heroTyped) {
            new Typed('.hero-typed', {
                strings: [
                    'From Personal Health Crisis to Community Transformation',
                    'Growing Safe Food for Healthy Families',
                    'Transforming Urban Spaces Into Food Paradises'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }
}

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Interactive components
function initializeInteractiveComponents() {
    // Garden Builder
    initializeGardenBuilder();

    // Service cards hover effects
    initializeServiceCards();

    // Timeline interactions
    initializeTimeline();

    // Form handling
    initializeForms();

    // Image galleries
    initializeGalleries();
}

// Garden Builder functionality
function initializeGardenBuilder() {
    const builder = document.getElementById('garden-builder');
    if (!builder) return;

    const spaceTypes = document.querySelectorAll('.space-type');
    const gardenTypes = document.querySelectorAll('.garden-type');
    const plantOptions = document.querySelectorAll('.plant-option');
    const previewArea = document.querySelector('.garden-preview');
    const costDisplay = document.querySelector('.cost-display');

    let selectedSpace = null;
    let selectedGardens = [];
    let selectedPlants = [];

    // Pricing data
    const pricing = {
        spaces: {
            balcony: 0,
            backyard: 5000,
            rooftop: 8000,
            school: 12000
        },
        gardens: {
            vertical: 4500,
            raised: 3500,
            sack: 1500,
            rabbit: 8000
        },
        plants: {
            vegetables: 500,
            herbs: 300,
            fruits: 800,
            indigenous: 600
        }
    };

    // Space type selection
    spaceTypes.forEach(space => {
        space.addEventListener('click', () => {
            spaceTypes.forEach(s => s.classList.remove('selected'));
            space.classList.add('selected');
            selectedSpace = space.dataset.space;
            updatePreview();
            updateCost();
        });
    });

    // Garden type selection
    gardenTypes.forEach(garden => {
        garden.addEventListener('click', () => {
            garden.classList.toggle('selected');
            const gardenType = garden.dataset.garden;

            if (garden.classList.contains('selected')) {
                if (!selectedGardens.includes(gardenType)) {
                    selectedGardens.push(gardenType);
                }
            } else {
                selectedGardens = selectedGardens.filter(g => g !== gardenType);
            }

            updatePreview();
            updateCost();
        });
    });

    // Plant selection
    plantOptions.forEach(plant => {
        plant.addEventListener('click', () => {
            plant.classList.toggle('selected');
            const plantType = plant.dataset.plant;

            if (plant.classList.contains('selected')) {
                if (!selectedPlants.includes(plantType)) {
                    selectedPlants.push(plantType);
                }
            } else {
                selectedPlants = selectedPlants.filter(p => p !== plantType);
            }

            updatePreview();
            updateCost();
        });
    });

    function updatePreview() {
        if (!previewArea) return;

        previewArea.innerHTML = '';

        if (selectedSpace) {
            const spaceElement = document.createElement('div');
            spaceElement.className = `preview-space preview-${selectedSpace}`;
            spaceElement.innerHTML = `<h4>${selectedSpace.charAt(0).toUpperCase() + selectedSpace.slice(1)} Space</h4>`;
            previewArea.appendChild(spaceElement);
        }

        selectedGardens.forEach(garden => {
            const gardenElement = document.createElement('div');
            gardenElement.className = `preview-garden preview-${garden}`;
            gardenElement.innerHTML = `<span>${garden.charAt(0).toUpperCase() + garden.slice(1)} Garden</span>`;
            previewArea.appendChild(gardenElement);
        });

        selectedPlants.forEach(plant => {
            const plantElement = document.createElement('div');
            plantElement.className = `preview-plant preview-${plant}`;
            plantElement.innerHTML = `<span>${plant.charAt(0).toUpperCase() + plant.slice(1)}</span>`;
            previewArea.appendChild(plantElement);
        });
    }

    function updateCost() {
        if (!costDisplay) return;

        let totalCost = 0;

        if (selectedSpace && pricing.spaces[selectedSpace]) {
            totalCost += pricing.spaces[selectedSpace];
        }

        selectedGardens.forEach(garden => {
            if (pricing.gardens[garden]) {
                totalCost += pricing.gardens[garden];
            }
        });

        selectedPlants.forEach(plant => {
            if (pricing.plants[plant]) {
                totalCost += pricing.plants[plant];
            }
        });

        costDisplay.textContent = `KES ${totalCost.toLocaleString()}`;

        // Update booking form
        const bookingForm = document.querySelector('.booking-form');
        if (bookingForm) {
            const costInput = bookingForm.querySelector('input[name="estimated_cost"]');
            if (costInput) {
                costInput.value = totalCost;
            }
        }
    }
}

// Service cards hover effects
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 12px 24px rgba(45, 80, 22, 0.15)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 4px 12px rgba(45, 80, 22, 0.1)';
        });
    });
}

// Timeline functionality
function initializeTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// Form handling
function initializeForms() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);

        // Add validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    });
}

function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();

    // Remove existing error styling
    field.classList.remove('error');

    // Validate based on field type
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Please enter a valid email address');
    } else if (field.required && !value) {
        showFieldError(field, 'This field is required');
    } else if (field.type === 'tel' && value && !isValidPhone(value)) {
        showFieldError(field, 'Please enter a valid phone number');
    }
}

function showFieldError(field, message) {
    field.classList.add('error');

    // Remove existing error message
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }

    // Add new error message
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(e) {
    const field = e.target;
    field.classList.remove('error');

    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\+]?[1-9][\d]{0,15}$/.test(phone.replace(/\s/g, ''));
}

// Gallery functionality
function initializeGalleries() {
    const galleries = document.querySelectorAll('.image-gallery');

    galleries.forEach(gallery => {
        const images = gallery.querySelectorAll('img');

        images.forEach(img => {
            img.addEventListener('click', () => {
                openLightbox(img.src, img.alt);
            });
        });
    });
}

function openLightbox(src, alt) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox-close">&times;</button>
        </div>
    `;

    document.body.appendChild(lightbox);

    // Close on click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
            document.body.removeChild(lightbox);
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            if (document.body.contains(lightbox)) {
                document.body.removeChild(lightbox);
            }
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Scroll effects
function initializeScrollEffects() {
    // Parallax effect for hero sections
    const heroes = document.querySelectorAll('.hero-section');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        heroes.forEach(hero => {
            const rate = scrolled * -0.5;
            const heroImage = hero.querySelector('.hero-image');
            if (heroImage) {
                heroImage.style.transform = `translateY(${rate}px)`;
            }
        });
    });

    // Fade in animations for sections
    const sections = document.querySelectorAll('.fade-in-section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-animate');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Navigation functionality
function initializeNavigation() {
    const nav = document.querySelector('.main-nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            nav.classList.toggle('nav-open');
        });
    }

    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }

            // Close mobile menu
            nav.classList.remove('nav-open');
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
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
}

// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');

    navToggle.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('show');
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('show');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (event) {
        const isClickInside = mobileMenu.contains(event.target) || navToggle.contains(event.target);
        if (!isClickInside && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('show');
        }
    });
});

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Initialize charts if ECharts is available
function initializeCharts() {
    if (typeof echarts === 'undefined') return;

    // Impact growth chart
    const impactChart = document.getElementById('impact-chart');
    if (impactChart) {
        const chart = echarts.init(impactChart);

        const option = {
            title: {
                text: 'Gardens Installed Over Time',
                textStyle: {
                    color: '#2D5016',
                    fontSize: 18,
                    fontWeight: 'bold'
                }
            },
            tooltip: {
                trigger: 'axis',
                backgroundColor: '#F5F5DC',
                borderColor: '#2D5016',
                textStyle: {
                    color: '#2C2C2C'
                }
            },
            xAxis: {
                type: 'category',
                data: ['2018', '2019', '2020', '2021', '2022', '2023'],
                axisLine: {
                    lineStyle: {
                        color: '#4A7C59'
                    }
                }
            },
            yAxis: {
                type: 'value',
                axisLine: {
                    lineStyle: {
                        color: '#4A7C59'
                    }
                }
            },
            series: [{
                data: [50, 180, 350, 520, 800, 1200],
                type: 'line',
                smooth: true,
                lineStyle: {
                    color: '#2D5016',
                    width: 3
                },
                itemStyle: {
                    color: '#4A7C59'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(74, 124, 89, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(74, 124, 89, 0.1)'
                        }]
                    }
                }
            }]
        };

        chart.setOption(option);

        // Responsive chart
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }
}

// Call chart initialization after DOM load
document.addEventListener('DOMContentLoaded', initializeCharts);