/**
 * Zad Academy - Student Portal Dashboard Controller (MPA PWA)
 * Coordinates Templating Engine, Turso SQLite database, and UI interactivity
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Register Service Worker for PWA (MPA)
  registerServiceWorker();

  // Initialize Session
  initUserSession();

  // Initialize DB & Load Data
  await initDashboardData();

  // Bind Events
  bindGlobalEvents();
});

let currentUser = null;
let currentSubject = 'aqeedah';
let currentWeek = 1;
let completedLessons = [];
let quizScores = {};
let currentModalLessonId = null;

/**
 * Register Service Worker for Offline PWA Support
 */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('[Zad PWA] Service Worker registered:', reg.scope))
        .catch(err => console.warn('[Zad PWA] Service Worker registration failed:', err));
    });
  }
}

/**
 * Initialize / Authenticate User Session
 */
function initUserSession() {
  const sessionStr = localStorage.getItem('zad_current_user') || localStorage.getItem('buana_current_user');
  if (sessionStr) {
    try {
      currentUser = JSON.parse(sessionStr);
    } catch (e) {
      currentUser = null;
    }
  }

  // Fallback demo user if not logged in
  if (!currentUser) {
    currentUser = {
      name: "Brother Zayd Al-Harithi",
      email: "student.male@buana-studios.com",
      gender: "male",
      avatar: "male",
      semester: 1,
      studentId: "ZAD-2026-M8492",
      progressPercent: 35
    };
    localStorage.setItem('zad_current_user', JSON.stringify(currentUser));
  }

  // Check URL parameters for subject/week
  const urlParams = new URLSearchParams(window.location.search);
  const subjParam = urlParams.get('subject');
  const weekParam = urlParams.get('week');
  if (subjParam && ZAD_DATA.subjects.some(s => s.id === subjParam)) {
    currentSubject = subjParam;
  }
  if (weekParam && !isNaN(parseInt(weekParam))) {
    currentWeek = parseInt(weekParam);
  }
}

/**
 * Load Data from Turso Cloud / Local SQLite
 */
async function initDashboardData() {
  if (window.zadDB && currentUser) {
    const userId = currentUser.studentId || currentUser.email;
    completedLessons = await window.zadDB.getCompletedLessons(userId);
    quizScores = window.zadDB.getLocalQuizScores(userId);
  }

  // Initial Render
  renderDashboard();
}

/**
 * Render Complete Page using ZadTemplate Engine
 */
function renderDashboard() {
  const appContainer = document.getElementById('zad-app-root');
  if (!appContainer) return;

  // Calculate Progress Percentage
  const subjectObj = ZAD_DATA.subjects.find(s => s.id === currentSubject) || ZAD_DATA.subjects[0];
  const subjectLessons = subjectObj.lessons || [];
  const completedInSubject = subjectLessons.filter(l => completedLessons.includes(l.id)).length;
  const progressPercent = subjectLessons.length > 0 
    ? Math.round((completedInSubject / subjectLessons.length) * 100) 
    : 0;

  // Render Header, Modals, Footer
  const headerHtml = ZadTemplate.renderHeader(currentUser, currentSubject);
  const leftSidebarHtml = ZadTemplate.renderLeftSidebar(currentWeek, progressPercent);
  const rightSidebarHtml = ZadTemplate.renderRightSidebar(currentSubject);
  const footerHtml = ZadTemplate.renderFooter();
  const tursoModalHtml = ZadTemplate.renderTursoModal();
  const videoModalHtml = ZadTemplate.renderVideoModal();

  // Render Center Lectures Feed
  const feedHeaderHtml = `
    <div class="center-feed-header">
      <div class="feed-title-col">
        <h2>${subjectObj.arabicTitle} • ${subjectObj.title}</h2>
        <p>Semester ${currentUser.semester || 1} • Week ${currentWeek} Structured Syllabus</p>
      </div>
      <div class="feed-filter-count">
        ${subjectLessons.length} Lectures Total
      </div>
    </div>
  `;

  let lecturesHtml = '';
  // Show all lessons or filter by current week if available
  const displayLessons = subjectLessons;
  displayLessons.forEach((lesson, index) => {
    const isDone = completedLessons.includes(lesson.id);
    const qScore = quizScores[lesson.id] || null;
    lecturesHtml += ZadTemplate.renderLectureCard(lesson, index, isDone, qScore);
  });

  // Assemble full HTML layout
  appContainer.innerHTML = `
    ${headerHtml}
    <main class="zad-dashboard-main">
      ${leftSidebarHtml}
      <section class="zad-center-content" id="lecture-feed-container">
        ${feedHeaderHtml}
        ${lecturesHtml}
      </section>
      ${rightSidebarHtml}
    </main>
    ${footerHtml}
    ${tursoModalHtml}
    ${videoModalHtml}
  `;

  // Attach Sub-Component Listeners
  attachComponentListeners();
}

/**
 * Attach Interactivity to Rendered Components
 */
function attachComponentListeners() {
  // Subject Pills
  document.querySelectorAll('.subject-nav-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const subj = btn.getAttribute('data-subject');
      if (subj) {
        currentSubject = subj;
        renderDashboard();
      }
    });
  });

  // Week Selector in Left Sidebar
  document.querySelectorAll('.week-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const w = parseInt(btn.getAttribute('data-week'));
      if (w) {
        currentWeek = w;
        renderDashboard();
      }
    });
  });

  // Search Filter
  const searchInput = document.getElementById('lecture-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      handleLectureSearch(e.target.value.toLowerCase().trim());
    });
  }

  // Logout Button
  const btnLogout = document.getElementById('btn-logout');
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      if (window.buanaAuth) {
        window.buanaAuth.signOut();
      } else {
        localStorage.removeItem('zad_current_user');
        localStorage.removeItem('buana_current_user');
        localStorage.removeItem('buana_active_user_v1');
        window.location.href = 'index.html?logout=success';
      }
    });
  }

  // Turso DB Modal Trigger
  const openDbBtn = document.getElementById('open-db-modal');
  if (openDbBtn) {
    openDbBtn.addEventListener('click', openTursoModal);
  }
}

/**
 * Filter Lectures on Search
 */
function handleLectureSearch(query) {
  const feed = document.getElementById('lecture-feed-container');
  if (!feed) return;

  const subjectObj = ZAD_DATA.subjects.find(s => s.id === currentSubject) || ZAD_DATA.subjects[0];
  const allLessons = subjectObj.lessons || [];

  const matched = query 
    ? allLessons.filter(l => l.title.toLowerCase().includes(query) || (l.latinTitle && l.latinTitle.toLowerCase().includes(query)) || (l.description && l.description.toLowerCase().includes(query)))
    : allLessons;

  let html = `
    <div class="center-feed-header">
      <div class="feed-title-col">
        <h2>${query ? `Search: "${query}"` : subjectObj.arabicTitle}</h2>
        <p>${matched.length} lecture(s) found</p>
      </div>
    </div>
  `;

  matched.forEach((lesson, index) => {
    const isDone = completedLessons.includes(lesson.id);
    const qScore = quizScores[lesson.id] || null;
    html += ZadTemplate.renderLectureCard(lesson, index, isDone, qScore);
  });

  feed.innerHTML = html;
}

/**
 * Toggle Lesson Complete Status
 */
window.toggleCompleteLesson = async function(lessonId) {
  const userId = currentUser.studentId || currentUser.email;
  
  if (completedLessons.includes(lessonId)) {
    completedLessons = completedLessons.filter(id => id !== lessonId);
  } else {
    completedLessons.push(lessonId);
    if (window.zadDB) {
      await window.zadDB.markLessonCompleted(userId, lessonId);
    }
  }

  localStorage.setItem(`zad_progress_${userId}`, JSON.stringify(completedLessons));
  renderDashboard();
};

/**
 * Video Player Modal Handlers
 */
window.openVideoPlayer = function(lessonId, title, videoUrl) {
  currentModalLessonId = lessonId;
  const modal = document.getElementById('video-player-modal');
  const iframe = document.getElementById('video-iframe');
  const titleEl = document.getElementById('video-modal-title');
  const markBtn = document.getElementById('modal-complete-btn');

  if (modal && iframe) {
    iframe.src = videoUrl + '?autoplay=1';
    if (titleEl) titleEl.innerText = title;
    if (markBtn) {
      const isDone = completedLessons.includes(lessonId);
      markBtn.innerText = isDone ? '✓ Lesson Completed' : 'Mark as Completed';
    }
    modal.classList.add('open');
  }
};

window.closeVideoPlayer = function() {
  const modal = document.getElementById('video-player-modal');
  const iframe = document.getElementById('video-iframe');
  if (modal && iframe) {
    iframe.src = '';
    modal.classList.remove('open');
  }
};

window.handleModalComplete = async function() {
  if (currentModalLessonId) {
    await window.toggleCompleteLesson(currentModalLessonId);
    closeVideoPlayer();
  }
};

/**
 * Turso Cloud Database Modal Handlers
 */
window.openTursoModal = function() {
  const modal = document.getElementById('turso-settings-modal');
  if (!modal) return;

  const urlInput = document.getElementById('turso-url-input');
  const tokenInput = document.getElementById('turso-token-input');
  const statusEl = document.getElementById('turso-test-status');

  if (urlInput) urlInput.value = localStorage.getItem('zad_turso_url') || '';
  if (tokenInput) tokenInput.value = localStorage.getItem('zad_turso_token') || '';

  if (statusEl && window.zadDB) {
    statusEl.innerHTML = window.zadDB.isConfigured 
      ? '<span style="color: #166534;">✓ Connected to Turso Cloud SQLite Database</span>'
      : '<span style="color: #854d0e;">Mode: Local SQLite Storage (Offline Ready)</span>';
  }

  modal.classList.add('open');
};

window.closeTursoModal = function() {
  const modal = document.getElementById('turso-settings-modal');
  if (modal) modal.classList.remove('open');
};

window.testTursoConnection = async function() {
  const url = document.getElementById('turso-url-input').value;
  const token = document.getElementById('turso-token-input').value;
  const statusEl = document.getElementById('turso-test-status');

  if (!url || !token) {
    statusEl.innerHTML = '<span style="color: #dc2626;">Please enter both Database URL and Auth Token</span>';
    return;
  }

  statusEl.innerHTML = '<span>Testing connection to Turso...</span>';
  window.zadDB.configure(url, token);
  const res = await window.zadDB.testConnection();

  if (res.success) {
    statusEl.innerHTML = '<span style="color: #166534; font-weight: 700;">✓ Success! Turso Cloud SQLite is connected and ready.</span>';
  } else {
    statusEl.innerHTML = `<span style="color: #dc2626;">Connection Failed: ${res.error}</span>`;
  }
};

window.saveTursoConfig = async function(e) {
  e.preventDefault();
  const url = document.getElementById('turso-url-input').value;
  const token = document.getElementById('turso-token-input').value;

  if (url && token) {
    await window.zadDB.configure(url, token);
    alert('Turso Cloud SQLite connection credentials saved successfully!');
  } else {
    localStorage.removeItem('zad_turso_url');
    localStorage.removeItem('zad_turso_token');
    window.zadDB.isConfigured = false;
    alert('Switched to Local SQLite Offline Storage.');
  }

  closeTursoModal();
  renderDashboard();
};

function bindGlobalEvents() {
  // ESC key to close any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVideoPlayer();
      closeTursoModal();
    }
  });
}
