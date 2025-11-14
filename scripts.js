// Add interactive hover effects to tech badges
document.querySelectorAll('.tech-badge').forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    badge.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = width + '%';
        }, 500);
    });
}

// Animate specialty cards and CTA section on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            if (entry.target.classList.contains('skills-section')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.specialty-card, .skills-section, .cta-section').forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(element);
});

// Navigation interactions (if nav-links are added later)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.textContent.trim();
        const notification = document.createElement('div');
        notification.textContent = `Navigating to ${section} section`;
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #ffd700, #ffed4e);
            color: #0a0a0a;
            padding: 20px 30px;
            border-radius: 15px;
            font-size: 1.2rem;
            font-weight: 600;
            box-shadow: 0 10px 30px rgba(255,215,0,0.3);
            z-index: 1000;
            animation: popIn 0.5s ease;
        `;
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'popOut 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }, 2000);
    });
});

// Enhanced particle system
function createParticle() {
    const particle = document.createElement('div');
    const size = Math.random() * 6 + 2;
    const isGolden = Math.random() > 0.7;
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: ${isGolden ? 'rgba(255,215,0,0.6)' : 'rgba(255,255,255,0.3)'};
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        box-shadow: 0 0 ${size * 2}px ${isGolden ? 'rgba(255,215,0,0.5)' : 'rgba(255,255,255,0.2)'};
        animation: particleFloat ${8 + Math.random() * 12}s linear forwards;
    `;
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 20000);
}

function createStarField() {
    for(let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: rgba(255,215,0,0.8);
            border-radius: 50%;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite alternate;
            z-index: -1;
        `;
        document.body.appendChild(star);
    }
}

setInterval(createParticle, 1500);
createStarField();

// Add mouse trail effect
let mouseTrail = [];
document.addEventListener('mousemove', (e) => {
    if(mouseTrail.length > 10) {
        mouseTrail.shift().remove();
    }
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, rgba(255,215,0,0.8), transparent);
        border-radius: 50%;
        left: ${e.clientX - 3}px;
        top: ${e.clientY - 3}px;
        pointer-events: none;
        z-index: 9999;
        animation: pulse 1s ease-out forwards;
    `;
    document.body.appendChild(trail);
    mouseTrail.push(trail);
    setTimeout(() => {
        if(trail.parentNode) trail.remove();
    }, 1000);
});