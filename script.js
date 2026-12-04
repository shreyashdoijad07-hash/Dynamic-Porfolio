
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

// Dynamic copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();

// Cursor glow effect
const glow = document.querySelector('.cursor-glow');

window.addEventListener('pointermove', e => {
  if (glow && window.matchMedia('(pointer:fine)').matches) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
});

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project information
const projects = {
  mili: {
    kicker: '01 / AI COMPANION',
    title: 'MILI AI',
    description: 'A personal AI companion combining conversational intelligence, an expressive anime character, natural voice interaction and persistent memory.'
  },

  nexora: {
    kicker: '02 / PRODUCTIVITY',
    title: 'NEXORA',
    description: 'An intelligent life-planning platform for organizing daily routines, study sessions, workouts, habits and personal goals.'
  },

  lab: {
    kicker: '03 / EXPERIMENTS',
    title: 'Creative Lab',
    description: 'A space for creative coding, interaction design, visual experiments and emerging technologies.'
  }
};

// Project modal
const modal = document.getElementById('project-modal');

function openProject(key) {
  const p = projects[key];
  if (!p || !modal) return;

  document.getElementById('modal-kicker').textContent = p.kicker;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-description').textContent = p.description;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  document.querySelector('.modal-close').focus();
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  if (!modal) return;

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Project card interactions
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    openProject(card.dataset.project);
  });

  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProject(card.dataset.project);
    }
  });
});

// Close modal
document.querySelector('.modal-close')
  .addEventListener('click', closeProject);

document.querySelector('.modal-backdrop')
  .addEventListener('click', closeProject);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal?.classList.contains('open')) {
    closeProject();
  }
});
