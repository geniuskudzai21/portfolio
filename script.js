
// Initialize Lucide Icons
if (typeof lucide !== 'undefined') lucide.createIcons();

// Set current year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-50');

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Something went wrong. Please try again.');
        }
    } catch (error) {
        alert('Error sending message. Please try again.');
    }

    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    submitBtn.classList.remove('opacity-50');
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('px-8', 'pt-2');
        const navContent = navbar.querySelector('div');
        navContent.classList.remove('mt-4', 'mx-4');
        navContent.classList.add('rounded-none', 'border-none', 'bg-dark-bg/80');
    } else {
        navbar.classList.remove('px-8', 'pt-2');
        const navContent = navbar.querySelector('div');
        navContent.classList.add('mt-4', 'mx-4');
        navContent.classList.remove('rounded-none', 'border-none', 'bg-dark-bg/80');
    }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksContainer = navbar.querySelector('.hidden.md\\:flex');

mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = navLinksContainer.classList.contains('flex');

    if (isExpanded) {
        navLinksContainer.classList.replace('flex', 'hidden');
        navLinksContainer.classList.remove('flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'p-6', 'glassmorphism', 'mt-2', 'space-y-4', 'space-x-0');
    } else {
        navLinksContainer.classList.replace('hidden', 'flex');
        navLinksContainer.classList.add('flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'p-6', 'glassmorphism', 'mt-2', 'space-y-4', 'space-x-0');
    }
});

// Close mobile menu on link click
navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
            navLinksContainer.classList.replace('flex', 'hidden');
            navLinksContainer.classList.remove('flex-col', 'absolute', 'top-full', 'left-0', 'w-full', 'p-6', 'glassmorphism', 'mt-2', 'space-y-4', 'space-x-0');
        }
    });
});

// Neural Network Background Points
const container = document.getElementById('neural-container');
const dots = [];
const dotCount = window.innerWidth < 768 ? 20 : 50;

if (container) {
    for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'neural-dot opacity-20';
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        dot.style.left = `${x}%`;
        dot.style.top = `${y}%`;
        container.appendChild(dot);
        dots.push({ el: dot, x, y, vx: (Math.random() - 0.5) * 0.05, vy: (Math.random() - 0.5) * 0.05 });
    }
}

function animateDots() {
    dots.forEach(dot => {
        dot.x += dot.vx;
        dot.y += dot.vy;

        if (dot.x < 0 || dot.x > 100) dot.vx *= -1;
        if (dot.y < 0 || dot.y > 100) dot.vy *= -1;

        dot.el.style.left = `${dot.x}%`;
        dot.el.style.top = `${dot.y}%`;
    });
    requestAnimationFrame(animateDots);
}
animateDots();

// Reveal Animations on Scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, .group').forEach(el => {
    el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-1000');
    observer.observe(el);
});

// Section Navigation Active State
const sectionNavButtons = document.querySelectorAll('.section-nav-btn');
const mobileNavButtons = document.querySelectorAll('.mobile-nav-btn');
const allNavButtons = [...sectionNavButtons, ...mobileNavButtons];
const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'certificates', 'contact'];

function updateActiveSection() {
    let current = '';
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 150 && rect.bottom >= 150) {
                current = sectionId;
            }
        }
    });

    allNavButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.section === current) {
            btn.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveSection);
updateActiveSection();

// Persistent Floating Tech Stack Logic
const techStack = [
    { icon: 'code-2', label: 'Tailwind' },
    { icon: 'layers', label: 'React' },
    { icon: 'database', label: 'Node.js' },
    { icon: 'cpu', label: 'Python' },
    { icon: 'terminal', label: 'TypeScript' },
    { icon: 'git-branch', label: 'Git' }
];

const floatContainer = document.getElementById('tech-float-container');

techStack.forEach((tech, index) => {
    const el = document.createElement('div');
    el.className = 'absolute flex flex-col items-center text-ai-cyan/50 transition-opacity duration-1000';
    el.innerHTML = `
        <i data-lucide="${tech.icon}" class="w-8 h-8 md:w-10 md:h-10"></i>
        <span class="text-[10px] uppercase font-bold mt-1 tracking-widest">${tech.label}</span>
    `;
    floatContainer.appendChild(el);

    // Initial random position - spread across the bottom area
    let x = Math.random() * 90 + 5;
    let y = Math.random() * 70 + 10;
    let angle = Math.random() * Math.PI * 2;
    let speed = 0.008 + Math.random() * 0.015;

    function move() {
        angle += speed;
        const finalX = x + Math.cos(angle) * 8;
        const finalY = y + Math.sin(angle) * 8;

        // Keep within bounds
        if (finalX < 0 || finalX > 95) {
            x = Math.random() * 90 + 5;
        }
        if (finalY < 0 || finalY > 90) {
            y = Math.random() * 70 + 10;
        }

        el.style.left = `${Math.max(2, Math.min(93, x + Math.cos(angle) * 8))}%`;
        el.style.top = `${Math.max(5, Math.min(85, y + Math.sin(angle) * 8))}%`;

        // Subtle opacity
        el.style.opacity = 0.25 + (Math.sin(angle) * 0.1);

        requestAnimationFrame(move);
    }
    move();
});
if (typeof lucide !== 'undefined') lucide.createIcons(); // Re-init for injected icons

// Certificate Modal Functions
function openCertModal(imgSrc) {
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    modalImg.src = imgSrc;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    const modal = document.getElementById('cert-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Project Detail Modal
const projectData = {
    gradelytics: {
        title: 'Gradelytics',
        image: 'assets/gradelytics.JPG',
        accent: 'ai-cyan',
        tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'Supabase', 'Google Gemini', 'NVIDIA API', 'Vercel Serverless Functions'],
        links: [
            { label: 'Live App', url: 'https://gradelytics.space', icon: 'external-link' }
        ],
        description: `Gradelytics is an AI-powered web app I built to help students track their grades and understand their academic progress. Students can upload a results screenshot to import their marks, explore performance charts, predict their next semester average, and get personalised study advice from an AI chat assistant.

Tech stack — HTML, CSS, JavaScript, Chart.js, Supabase (PostgreSQL and Auth), Google Gemini, NVIDIA API, and Vercel Serverless Functions. The app is live at gradelytics.space.`
    },
    fulcrum: {
        title: 'Fulcrum Safety Wear',
        image: 'assets/fulcrum.JPG',
        accent: 'ai-violet',
        tech: ['Next.js', 'Supabase', 'Paynow'],
        links: [
            { label: 'Live Store', url: 'https://fulcrumindustrial.co.zw', icon: 'external-link' }
        ],
        description: `Fulcrum Safety Wear is an e-commerce storefront I built for a safety wear supplier. Customers can browse products, create an account, sync their cart across devices, and pay via EcoCash, Zimswitch, or Innbucks through Paynow.

Tech stack — Next.js, Supabase, and Paynow. The store is live at fulcrumindustrial.co.zw.`
    },
    city: {
        title: 'City of Mutare Digital ID',
        image: 'assets/city.png',
        accent: 'ai-indigo',
        tech: ['Python', 'Flask', 'SQLite', 'JavaScript', 'Jinja2', 'Bootstrap', 'Chart.js', 'face_recognition (dlib)', 'Llama 3.3 70B via Groq with OpenRouter fallback'],
        links: [],
        description: `City of Mutare Digital ID is a facial recognition access control and visitor management system I built for the City of Mutare Municipal Council. Staff can verify employee identities in real time, log visits, and track devices across seven municipal centres. An AI assistant lets authorised staff query attendance and visit records in plain language.

Tech stack — Python, Flask, SQLite, JavaScript, Jinja2, Bootstrap, Chart.js, face_recognition (dlib), and Llama 3.3 70B via Groq with OpenRouter fallback. This system runs locally.`
    },
    urban: {
        title: 'Urban Wheels',
        image: 'assets/urban.JPG',
        accent: 'ai-cyan',
        tech: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
        links: [
            { label: 'Live Site', url: 'https://urbanwheels.co.zw', icon: 'external-link' }
        ],
        description: `Urban Wheels is a car sales website I built to help buyers browse and search available vehicles. The site includes an admin dashboard where staff can upload vehicle photos and add, edit, or remove listings.

Tech stack — HTML, CSS, JavaScript, and Supabase (database and image storage). The site is live at urbanwheels.co.zw.`
    },
    clearoptics: {
        title: 'Clearoptics',
        image: 'assets/clearoptics.JPG',
        accent: 'ai-violet',
        tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
        links: [
            { label: 'Live Site', url: 'https://clearoptics.co.zw', icon: 'external-link' }
        ],
        description: `Clearoptics is a website I built for an optometry clinic in Masvingo, Zimbabwe. It helps patients explore eye care services and prescription eyewear, check accepted medical aid providers, and contact the clinic to book an appointment.

Tech stack — HTML, Tailwind CSS, and JavaScript. The site is live at clearoptics.co.zw.`
    },
    analyzer: {
        title: 'Intelligent Chat Analyzer',
        image: 'assets/analyzer.JPG',
        accent: 'ai-indigo',
        tech: ['HTML', 'Tailwind CSS', 'JavaScript', 'Express', 'MongoDB', 'Vercel', 'Render'],
        links: [
            { label: 'Live App', url: 'https://chatanalysis-zzdj.onrender.com', icon: 'external-link' }
        ],
        description: `Intelligent Chat Analyzer turns WhatsApp, Telegram, and Facebook chat exports into clear, actionable insights. Upload a .txt export of up to 10MB, choose an analysis period, and the app reveals who is most active, who sends the most messages, and who comes across as the most caring and positive in the conversation.

Beyond raw message counts, it surfaces participation patterns, sentiment, and standout contributors, giving a richer picture of group dynamics and communication habits.

Tech stack — HTML, Tailwind CSS, JavaScript, Express, and MongoDB. Built in 2025, hosted on Vercel & Render, and live at chatanalysis-zzdj.onrender.com.`
    }
};

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = Object.entries(projectData).map(([key, project], index) => {
        const badgeClass = 'px-1.5 py-0.5 glassmorphism rounded text-[8px] font-bold uppercase tracking-tight text-slate-400';
        const badges = project.tech.map(t => `<span class="${badgeClass}">${t}</span>`).join('');
        const paragraphs = project.description.split('\n\n').map(p =>
            `<p class="text-[11px] leading-snug text-slate-300">${p.trim()}</p>`
        ).join('');
        const footerLink = project.links.length
            ? `<a href="${project.links[0].url}" target="_blank" class="ml-auto flex items-center space-x-1 text-[10px] font-bold text-slate-300 hover:text-${project.accent} transition-colors">
                    <span>${project.links[0].label}</span>
                    <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
               </a>`
            : `<span class="ml-auto flex items-center space-x-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <i data-lucide="monitor" class="w-3.5 h-3.5"></i>
                    <span>Runs locally</span>
               </span>`;

        return `
            <div class="project-flip h-80" data-project="${key}">
                <div class="project-flip-inner">
                    <div class="project-face glassmorphism border-white/5">
                        <div class="aspect-[2.5/1] bg-slate-950/40 overflow-hidden relative">
                            <img src="${project.image}" alt="${project.title}" class="w-full h-full object-contain p-2">
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                        </div>
                        <div class="p-4 pb-14 space-y-2">
                            <div class="flex items-start justify-between gap-2">
                                <h4 class="text-base font-bold text-white leading-tight">${project.title}</h4>
                                <span class="text-[9px] font-bold uppercase tracking-widest text-slate-500">${String(index + 1).padStart(2, '0')}</span>
                            </div>
                            <div class="flex flex-wrap gap-1">${badges}</div>
                        </div>
                    </div>
                    <div class="project-face project-back glassmorphism border-${project.accent}/30 p-4 pb-14 space-y-2 overflow-y-auto">
                        <div class="flex items-center justify-between gap-2">
                            <h4 class="text-sm font-bold text-white leading-tight">${project.title}</h4>
                            <span class="h-1.5 w-1.5 rounded-full bg-${project.accent} shadow-[0_0_10px_#74ee22] flex-shrink-0"></span>
                        </div>
                        <div class="space-y-2">${paragraphs}</div>
                    </div>
                </div>
                <div class="absolute inset-x-0 bottom-0 z-20 flex items-center px-4 py-2.5 border-t border-white/10 bg-slate-950/70 backdrop-blur-xl rounded-b-3xl">
                    ${footerLink}
                </div>
            </div>
        `;
    }).join('');
}

renderProjects();
if (typeof lucide !== 'undefined') lucide.createIcons();

function openProjectModal(projectKey) {
    const project = projectData[projectKey];
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const content = document.getElementById('project-modal-content');

    const techBadges = project.tech.map(t =>
        `<span class="px-3 py-1.5 glassmorphism rounded-lg text-[11px] font-bold uppercase tracking-tight text-slate-400">${t}</span>`
    ).join('');

    const links = project.links.map(l =>
        `<a href="${l.url}" target="_blank" class="flex items-center space-x-2 px-4 py-2.5 glassmorphism rounded-xl text-sm font-bold text-slate-300 hover:text-${project.accent} hover:border-${project.accent}/30 transition-all">
            <i data-lucide="${l.icon}" class="w-4 h-4"></i>
            <span>${l.label}</span>
        </a>`
    ).join('');

    const linksSection = links
        ? `<div class="flex flex-wrap gap-3 pt-4 border-t border-white/5">
                ${links}
            </div>`
        : '';

    const paragraphs = project.description.split('\n\n').map(p =>
        `<p class="text-slate-300 text-sm leading-relaxed">${p.trim()}</p>`
    ).join('');

    content.innerHTML = `
        <div class="relative rounded-xl overflow-hidden aspect-video bg-slate-950/40">
            <img src="${project.image}" alt="${project.title}" class="w-full h-full object-contain p-4">
        </div>
        <div class="space-y-6">
            <div class="space-y-3">
                <h3 class="text-2xl md:text-3xl font-bold text-white font-heading">${project.title}</h3>
                <div class="flex flex-wrap gap-2">${techBadges}</div>
            </div>
            <div class="space-y-4">
                ${paragraphs}
            </div>
            ${linksSection}
        </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCertModal();
        closeProjectModal();
    }
});

document.addEventListener('click', function(e) {
    const flipCard = e.target.closest('.project-flip');
    if (flipCard && !e.target.closest('a') && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        flipCard.classList.toggle('is-flipped');
    }
});