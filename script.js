// ==========================================
// ASTRONOMY EXPLORER - INTERACTIVE FEATURES
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializePlanetCards();
    initializeConstellations();
    initializeEventListeners();
    startAnimations();
});

/**
 * Initialize navigation between sections
 */
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sectionId = button.getAttribute('data-section');
            switchSection(sectionId, button);
        });
    });
}

/**
 * Switch between different sections
 */
function switchSection(sectionId, clickedButton) {
    // Remove active class from all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to selected section and button
    document.getElementById(sectionId).classList.add('active');
    clickedButton.classList.add('active');
    
    // Trigger animation
    animateSectionEntry();
}

/**
 * Animate section entry
 */
function animateSectionEntry() {
    const activeSection = document.querySelector('.section.active');
    const cards = activeSection.querySelectorAll('.card, .planet-card, .constellation-card, .event-card');
    
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = 'fadeIn 0.5s ease-in-out forwards';
            card.style.animationDelay = `${index * 0.1}s`;
        }, 10);
    });
}

/**
 * Initialize planet card interactions
 */
function initializePlanetCards() {
    const planetCards = document.querySelectorAll('.planet-card');
    
    planetCards.forEach(card => {
        card.addEventListener('click', () => {
            const details = card.querySelector('.planet-details');
            const isHidden = details.classList.contains('hidden');
            
            // Hide all other details
            document.querySelectorAll('.planet-details').forEach(d => {
                d.classList.add('hidden');
            });
            
            // Toggle current details
            if (isHidden) {
                details.classList.remove('hidden');
                details.style.animation = 'slideDown 0.3s ease-out';
            }
        });
    });
}

/**
 * Initialize constellation interactions
 */
function initializeConstellations() {
    const constellationCards = document.querySelectorAll('.constellation-card');
    
    constellationCards.forEach(card => {
        const learnBtn = card.querySelector('.learn-btn');
        
        learnBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showConstellationInfo(card);
        });
    });
}

/**
 * Show constellation information
 */
function showConstellationInfo(card) {
    const constellationName = card.querySelector('h3').textContent;
    alert(`Exploring ${constellationName}...\n\nMore detailed information coming soon!`);
}

/**
 * Initialize general event listeners
 */
function initializeEventListeners() {
    // Add hover effects
    addHoverEffects();
    
    // Add scroll animations
    observeScrollAnimations();
}

/**
 * Add hover effects to interactive elements
 */
function addHoverEffects() {
    const interactiveElements = document.querySelectorAll('.card, .planet-card, .constellation-card, .event-card');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = this.classList.contains('planet-card') 
                ? 'translateY(-15px)' 
                : 'translateY(-10px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Observe scroll animations
 */
function observeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.card, .planet-card').forEach(element => {
        observer.observe(element);
    });
}

/**
 * Start automatic animations
 */
function startAnimations() {
    // Animate orbit positions
    animateOrbits();
    
    // Pulse sun
    pulseSun();
    
    // Twinkle stars
    twinkleStars();
}

/**
 * Animate planetary orbits
 */
function animateOrbits() {
    const orbits = document.querySelectorAll('.orbit');
    
    orbits.forEach((orbit, index) => {
        const duration = 8 + (index * 2);
        orbit.style.animationDuration = `${duration}s`;
    });
}

/**
 * Pulse sun animation
 */
function pulseSun() {
    const sun = document.querySelector('.sun');
    
    setInterval(() => {
        sun.style.animation = 'sun-pulse 3s ease-in-out infinite';
    }, 3000);
}

/**
 * Twinkle stars animation
 */
function twinkleStars() {
    const starsBackground = document.querySelector('.stars-background');
    
    if (starsBackground) {
        setInterval(() => {
            const opacity = Math.random() * 0.5 + 0.5;
            starsBackground.style.opacity = opacity;
        }, 2000);
    }
}

/**
 * Get astronomical data (can be expanded with real API)
 */
function getAstronomicalData() {
    return {
        planets: [
            {
                name: 'Mercury',
                distance: '57.9M km',
                diameter: '4,879 km',
                dayLength: '59 Earth days'
            },
            {
                name: 'Venus',
                distance: '108.2M km',
                diameter: '12,104 km',
                temperature: '464°C'
            },
            {
                name: 'Earth',
                distance: '149.6M km',
                diameter: '12,742 km',
                moons: '1'
            },
            {
                name: 'Mars',
                distance: '227.9M km',
                diameter: '6,779 km',
                moons: '2'
            },
            {
                name: 'Jupiter',
                distance: '778.5M km',
                diameter: '139,820 km',
                moons: '95'
            },
            {
                name: 'Saturn',
                distance: '1,434M km',
                diameter: '116,460 km',
                moons: '146'
            }
        ],
        constellations: [
            {
                name: 'Orion',
                description: 'The Hunter',
                visibility: 'Winter months',
                brightness: 'High'
            },
            {
                name: 'Ursa Major',
                description: 'The Great Bear',
                visibility: 'Circumpolar',
                brightness: 'Medium'
            },
            {
                name: 'Cassiopeia',
                description: 'The Queen',
                visibility: 'Circumpolar',
                brightness: 'Medium'
            },
            {
                name: 'Pegasus',
                description: 'The Winged Horse',
                visibility: 'Autumn',
                brightness: 'Medium'
            }
        ]
    };
}

/**
 * Format large numbers
 */
function formatNumber(num) {
    return num.toLocaleString('en-US');
}

/**
 * Keyboard navigation support
 */
document.addEventListener('keydown', (e) => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const activeButton = document.querySelector('.nav-btn.active');
    let currentIndex = Array.from(navButtons).indexOf(activeButton);
    
    if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % navButtons.length;
        navButtons[currentIndex].click();
    } else if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + navButtons.length) % navButtons.length;
        navButtons[currentIndex].click();
    }
});

/**
 * Responsive adjustments
 */
function handleResponsive() {
    if (window.innerWidth < 768) {
        document.querySelector('.solar-system').style.transform = 'scale(0.7)';
    } else {
        document.querySelector('.solar-system').style.transform = 'scale(1)';
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

/**
 * Export astronomical data
 */
console.log('Astronomy Explorer initialized!');
console.log('Available data:', getAstronomicalData());