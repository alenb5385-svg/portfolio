/* ==========================================================================
   ALEN BABU — Portfolio Interactive Script
   Easy-to-update project data, animations, navigation, and form handling.
   ========================================================================== */

/**
 * 1. PROJECTS DATA
 * Add new projects to this array as you build them.
 * Each object automatically renders as a styled project card.
 */
const projectsData = [
  {
    title: 'Small Website Creation',
    description:
      'A website development project that demonstrates my interest in creating websites and applying my technical knowledge to practical work.',
    technologies: ['[Add Technologies Used]'],
    liveUrl: '#projects', // Replace with live project URL
    githubUrl: '#projects', // Replace with GitHub repository URL
    hasScreenshot: false
  }
];

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projectsData
    .map(
      (project) => `
      <article class="project-card glass-card reveal visible">
        <div class="project-media" role="img" aria-label="Screenshot placeholder for ${project.title}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <span>Project Screenshot Placeholder</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-tech" aria-label="Technologies used">
            ${project.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-actions">
            <a href="${project.liveUrl}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
              View Project
            </a>
            <a href="${project.githubUrl}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/**
 * 2. NAVBAR & MOBILE MENU
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/**
 * 3. SCROLL REVEAL ANIMATIONS
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * 4. RESUME DOWNLOAD HANDLER
 * Replace `resumeFilePath` with your actual PDF path once uploaded.
 */
function initResumeDownload() {
  const downloadBtn = document.getElementById('downloadResumeBtn');
  const resumeNote = document.getElementById('resumeNote');

  if (!downloadBtn || !resumeNote) return;

  downloadBtn.addEventListener('click', () => {
    // When you add your PDF, e.g. 'assets/ALEN_BABU_Resume.pdf', trigger download here.
    resumeNote.textContent =
      'Resume placeholder: Add your PDF file at assets/ALEN_BABU_Resume.pdf and link it in script.js.';
  });
}

/**
 * 5. CONTACT FORM HANDLER
 * Configured with client-side validation.
 * To receive real emails, connect a form backend such as Formspree, Web3Forms, or EmailJS.
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please fill in all fields before sending.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid email address.';
      return;
    }

    // Example Formspree integration:
    // Replace YOUR_FORM_ID with your actual Formspree endpoint ID.
    // const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', { ... });

    statusEl.classList.add('success');
    statusEl.textContent =
      'Thank you for your message! (Demo mode: connect Formspree or EmailJS in script.js to receive live emails.)';
    form.reset();
  });
}

/**
 * 6. INITIALIZE
 */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initNavigation();
  initScrollReveal();
  initResumeDownload();
  initContactForm();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
