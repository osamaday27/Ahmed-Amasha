const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');
const header = document.getElementById('header');
const syncHeader = () => header && header.classList.toggle('scrolled', window.scrollY > 40);
syncHeader();
window.addEventListener('scroll', () => {
  syncHeader();
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

document.querySelectorAll('.faq-item button').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.answer');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(open => {
      open.classList.remove('open');
      open.querySelector('.answer').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    formNote.textContent = 'شكرًا لتواصلك! سأرد عليك في أقرب وقت ممكن.';
    form.reset();
  });
}

const projectTitles = {
  "create-portfolio-blog-website": "Create Portfolio Blog Website",
  "snefro-factory-ecommerce": "Snefro Factory Ecommerce",
  "factory-his": "Factory HIS",
  "hospital-system": "Hospital System",
  "appnabra-education-platform": "Appnabra Education Platform",
  "neo-gym-system": "Neo Gym System",
  "neo-pos-system": "Neo POS System",
  "nile-noir-hotel": "Nile Noir Hotel",
  "pro-pre-idea-crm": "Pro-Pre Idea CRM",
  "snefro-clothing-store": "Snefro Clothing Store",
  "tawqit-education-redesign": "Tawqit Education Redesign",
  "theqa": "Theqa"
};

const modalText = {
  en: {
    extra: ' The project was built around its specific requirements using the technologies best suited to the product, with a focus on ease of use, organization and scalability.',
    shot: 'screenshot'
  },
  ar: {
    extra: ' تم تنفيذ المشروع وفق متطلباته الخاصة وباستخدام التقنيات المناسبة لطبيعة المنتج، مع التركيز على سهولة الاستخدام والتنظيم وقابلية التطوير.',
    shot: 'صورة'
  }
};

const projectModal = document.getElementById('projectModal');
const projectModalContent = document.getElementById('projectModalContent');

function openProject(slug) {
  const title = projectTitles[slug];
  // category + description come from the card, which is already in the current language
  const card = document.querySelector(`.project-card[data-project="${slug}"]`);
  if (!title || !card || !projectModal || !projectModalContent) return;
  const lang = typeof getLang === 'function' ? getLang() : 'en';
  const t = modalText[lang] || modalText.en;
  const category = card.querySelector('.project-category').innerHTML;
  const description = card.querySelector('.project-content p').innerHTML;
  const shots = Array.from({ length: 8 }, (_, index) => `
    <div class="project-shot">
      <div class="project-shot-fallback"><i class="bi bi-image"></i></div>
      <img src="assets/projects/${slug}/${index + 1}.PNG" alt="${title} - ${t.shot} ${index + 1}" loading="lazy" onerror="this.style.display='none'">
    </div>
  `).join('');
  projectModalContent.innerHTML = `
    <div class="project-modal-head">
      <span>${category}</span>
      <h2>${title}</h2>
      <p>${description}${t.extra}</p>
    </div>
    <div class="project-gallery">${shots}</div>
  `;
  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeProject() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-project]').forEach(card => {
  card.addEventListener('click', () => openProject(card.dataset.project));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProject(card.dataset.project);
    }
  });
});

document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProject));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProject();
});

// keep an open FAQ answer sized correctly after the language changes
document.addEventListener('langchange', () => {
  document.querySelectorAll('.faq-item.open .answer').forEach(a => {
    a.style.maxHeight = a.scrollHeight + 'px';
  });
});
