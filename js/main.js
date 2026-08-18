// Buana Academy Landing Page Interactions - Powered by Buana Studios
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  renderSubjects();
  renderTestimonials();
  initFAQAccordion();
  initMobileMenu();
  initVideoModal();
});

const DATA_SOURCE = () => window.BUANA_DATA || window.ZAD_DATA;

// Countdown to Next Semester
function initCountdown() {
  const countdownEl = document.getElementById('countdown-days');
  if (!countdownEl) return;

  const targetDate = new Date('August 23, 2026 00:00:00').getTime();
  
  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance <= 0) {
      countdownEl.innerText = "Active";
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    countdownEl.innerText = `${days} Days`;
  }
  
  updateTimer();
  setInterval(updateTimer, 60000 * 60); // Check periodically
}

// Render Core Subjects
function renderSubjects(filterId = 'all') {
  const container = document.getElementById('subjects-grid-container');
  const ds = DATA_SOURCE();
  if (!container || !ds) return;

  const subjects = ds.subjects;
  const filtered = filterId === 'all' 
    ? subjects 
    : subjects.filter(s => s.id === filterId);

  container.innerHTML = filtered.map(sub => `
    <div class="subject-card" style="--card-color: ${sub.color}; --card-light: ${sub.colorLight};">
      <div>
        <div class="subject-header-top">
          <div class="subject-icon-box">
            ${getSubjectIconSvg(sub.icon)}
          </div>
          <span class="subject-arabic-tag">${sub.arabicTitle}</span>
        </div>
        <h4 class="subject-card-title">${sub.title}</h4>
        <p class="subject-card-desc">${sub.shortDesc}</p>
      </div>
      <div class="subject-card-footer">
        <span class="subject-badge-pill">${sub.code} • 4 Semesters</span>
        <a href="lms.html?subject=${sub.id}" class="subject-explore-link">
          Study in LMS
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
    </div>
  `).join('');

  // Setup tab filter listeners
  const tabs = document.querySelectorAll('.subject-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-filter');
      renderSubjects(target);
    });
  });
}

// Helper SVG icons for subjects
function getSubjectIconSvg(icon) {
  switch (icon) {
    case 'mosque':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>`;
    case 'scale':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>`;
    case 'compass':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
    case 'book-open':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`;
    case 'quote-right':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>`;
    case 'heart':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`;
    case 'languages':
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`;
    default:
      return `<svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253"/></svg>`;
  }
}

// Render Testimonials
function renderTestimonials() {
  const container = document.getElementById('testimonials-grid-container');
  const ds = DATA_SOURCE();
  if (!container || !ds) return;

  const list = ds.testimonials;
  container.innerHTML = list.map(item => `
    <div class="testimonial-card">
      <div class="quote-icon-corner">“</div>
      <p class="testimonial-body">${item.quote}</p>
      <div class="testimonial-author">
        <div class="author-avatar" style="${item.avatar === 'female' ? 'background: #0d7e63;' : 'background: #13294b;'}">
          ${item.name.charAt(0)}
        </div>
        <div>
          <h5 class="author-name">${item.name}</h5>
          <span class="author-country">From ${item.country}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Interactive FAQ Accordion
function initFAQAccordion() {
  const faqContainer = document.getElementById('faq-accordion-container');
  const ds = DATA_SOURCE();
  if (!faqContainer || !ds) return;

  faqContainer.innerHTML = ds.faqs.map((faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'active' : ''}">
      <button class="faq-question-btn" type="button" aria-expanded="${idx === 0}">
        <span>${faq.question}</span>
        <span class="faq-icon-toggle">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
          </svg>
        </span>
      </button>
      <div class="faq-answer-panel">
        <div class="faq-answer-inner">${faq.answer}</div>
      </div>
    </div>
  `).join('');

  const items = faqContainer.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// Mobile Drawer Menu
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });
}

// Video Showcase Modal
function initVideoModal() {
  const previewTrigger = document.getElementById('open-video-modal');
  const modal = document.getElementById('video-modal');
  const closeBtn = document.getElementById('close-video-modal');
  
  if (!previewTrigger || !modal || !closeBtn) return;

  previewTrigger.addEventListener('click', () => {
    modal.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}
