const weightInput = document.querySelector('input[type="range"]');
const weightVal = document.getElementById('weightVal');
const dozaVal = document.getElementById('dose-output');

if (weightInput) {
    weightInput.addEventListener('input', (e) => {
        if (weightVal) weightVal.textContent = e.target.value;
        updateDose();
    });
}

const goalContainer = document.getElementById('goal-buttons-container');
const goalButtons = goalContainer ? goalContainer.querySelectorAll('button') : [];
let currentGoal = 0; // 0: Mushak massasi, 1: Vazn yo'qotish, 2: Chidamlilik

goalButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        // Reset all buttons
        goalButtons.forEach(b => {
            b.classList.remove('bg-zinc-900', 'text-white');
            b.classList.add('hover:bg-zinc-100');
        });
        // Set active button
        btn.classList.add('bg-zinc-900', 'text-white');
        btn.classList.remove('hover:bg-zinc-100');
        currentGoal = index;
        updateDose();
    });
});

function updateDose() {
    if (!weightInput || !dozaVal) return;
    const weight = parseInt(weightInput.value);
    let dose = 1;
    if (currentGoal === 0) {
        dose = (weight * 2) / 30; // approx 30g protein per scoop
    } else if (currentGoal === 1) {
        dose = (weight * 1.5) / 30;
    } else {
        dose = (weight * 1.2) / 30;
    }
    // Round to nearest 0.5
    dose = Math.round(dose * 2) / 2;
    dose = Math.max(1, Math.min(dose, 6)); // Between 1 and 6
    dozaVal.textContent = dose.toFixed(1) + ' QOSHIQ';
}

updateDose();

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (mobileMenuBtn && closeMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
    });

    closeMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
        });
    });
}

// Navigation Active State Logic
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

function setActiveLink(id) {
    navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('text-amber-500', 'border-amber-500');
            link.classList.remove('text-zinc-900', 'dark:text-zinc-400', 'border-transparent');
        } else {
            link.classList.remove('text-amber-500', 'border-amber-500');
            link.classList.add('text-zinc-900', 'dark:text-zinc-400', 'border-transparent');
        }
    });
}

const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Adjusted to trigger earlier when scrolling down
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

