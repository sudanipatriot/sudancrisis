// Counter Animation Function
function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // Animation duration in milliseconds
    const steps = 100; // Number of steps in the animation
    const stepDuration = duration / steps;
    let current = 0;

    const increment = target / steps;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('en-US', {
                minimumFractionDigits: target % 1 === 0 ? 0 : 1,
                maximumFractionDigits: 1
            });
            clearInterval(timer);
        } else {
            element.textContent = current.toLocaleString('en-US', {
                minimumFractionDigits: target % 1 === 0 ? 0 : 1,
                maximumFractionDigits: 1
            });
        }
    }, stepDuration);
}

// Intersection Observer for Counter Animation
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all counter elements
document.querySelectorAll('.counter, #donationCounter').forEach(counter => {
    observer.observe(counter);
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Random donation amount increment (for demonstration)
setInterval(() => {
    const donationCounter = document.getElementById('donationCounter');
    const currentAmount = parseInt(donationCounter.textContent.replace(/,/g, ''));
    const newAmount = currentAmount + Math.floor(Math.random() * 100);
    donationCounter.textContent = newAmount.toLocaleString('en-US');
}, 5000);