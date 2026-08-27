// Buana Academy LMS Platform Logic - Powered by Buana Studios
// Comprehensive TOAFL & TOEFL Immersive Evaluation Framework

let currentUser = null;
let currentSubject = null;
let currentLesson = null;
let currentQuiz = null;

const DATA_SOURCE = () => window.BUANA_DATA || window.ZAD_DATA;

document.addEventListener('DOMContentLoaded', () => {
  initCurrentUser();
  initNavigation();
  initPrayerTimes();
  handleUrlRouting();
  renderDashboard();
  renderCoursesList();
  initNotesEditor();
  initForum();
  initQuizFilterTabs();
});

// 1. User Session Initialization & Language Fluency
function initCurrentUser() {
  const stored = localStorage.getItem('buana_current_user') || localStorage.getItem('zad_current_user');
  if (stored) {
    try {
      currentUser = JSON.parse(stored);
    } catch (e) {
      currentUser = null;
    }
  }

  const ds = DATA_SOURCE();
  if (!currentUser && ds) {
    currentUser = ds.demoStudents[0]; // Default to Brother Zayd
    localStorage.setItem('buana_current_user', JSON.stringify(currentUser));
  }

  // Ensure TOAFL & TOEFL scores exist
  if (currentUser && !currentUser.toaflScore) currentUser.toaflScore = 520;
  if (currentUser && !currentUser.toeflScore) currentUser.toeflScore = 105;
  if (currentUser && !currentUser.languageLevel) currentUser.languageLevel = "CEFR B2 (Upper-Intermediate)";

  updateUserUI();
}

function updateUserUI() {
  if (!currentUser) return;

  // Header & Sidebar
  const nameEl = document.getElementById('user-name-display');
  const idEl = document.getElementById('user-id-display');
  const avatarEl = document.getElementById('user-avatar-display');

  if (nameEl) nameEl.innerText = currentUser.name;
  if (idEl) idEl.innerText = `${currentUser.studentId} • Sem ${currentUser.semester}`;
  if (avatarEl) {
    avatarEl.innerText = currentUser.name.charAt(0);
    avatarEl.style.background = currentUser.gender === 'female' ? '#0d7e63' : '#13294b';
  }

  // Dashboard Language Proficiency Meters
  const toaflVal = document.getElementById('dash-toafl-val');
  const toaflFill = document.getElementById('dash-toafl-fill');
  const toeflVal = document.getElementById('dash-toefl-val');
  const toeflFill = document.getElementById('dash-toefl-fill');
  const cefrPill = document.getElementById('dash-cefr-pill');

  if (toaflVal) toaflVal.innerText = `${currentUser.toaflScore} / 600`;
  if (toaflFill) toaflFill.style.width = `${Math.min(100, Math.round((currentUser.toaflScore / 600) * 100))}%`;
  
  if (toeflVal) toeflVal.innerText = `${currentUser.toeflScore} / 120`;
  if (toeflFill) toeflFill.style.width = `${Math.min(100, Math.round((currentUser.toeflScore / 120) * 100))}%`;

  if (cefrPill) cefrPill.innerText = currentUser.languageLevel || "CEFR B2 (Upper-Intermediate)";

  // Certificate Endorsements
  const certNameEl = document.getElementById('cert-student-name');
  const certIdEl = document.getElementById('cert-student-id');
  const certToafl = document.getElementById('cert-toafl-score');
  const certToefl = document.getElementById('cert-toefl-score');

  if (certNameEl) certNameEl.innerText = currentUser.name;
  if (certIdEl) certIdEl.innerText = `Verified ID: ${currentUser.studentId}`;
  if (certToafl) certToafl.innerText = `Score: ${currentUser.toaflScore}/600 (${getCefrLabel(currentUser.toaflScore, 600)})`;
  if (certToefl) certToefl.innerText = `Score: ${currentUser.toeflScore}/120 (${getCefrLabel(currentUser.toeflScore, 120)})`;
}

function getCefrLabel(score, max) {
  const pct = score / max;
  if (pct >= 0.9) return "C1 Scholarly";
  if (pct >= 0.75) return "B2 Upper-Intermediate";
  if (pct >= 0.6) return "B1 Intermediate";
  return "A2 Foundational";
}

// 2. SPA View Switching
function initNavigation() {
  const navBtns = document.querySelectorAll('[data-view-target]');
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = btn.getAttribute('data-view-target');
      switchView(targetView);

      // Close mobile sidebar if open
      document.querySelector('.lms-sidebar')?.classList.remove('open');
    });
  });

  // Mobile menu toggle
  document.getElementById('mobile-sidebar-toggle')?.addEventListener('click', () => {
    document.querySelector('.lms-sidebar')?.classList.toggle('open');
  });

  // Logout Handler
  document.getElementById('btn-logout')?.addEventListener('click', (e) => {
    e.preventDefault();
    if (window.buanaAuth) {
      window.buanaAuth.signOut();
    } else {
      localStorage.removeItem('buana_current_user');
      localStorage.removeItem('zad_current_user');
      localStorage.removeItem('buana_active_user_v1');
      window.location.href = 'index.html?logout=success';
    }
  });
}

function switchView(viewName) {
  // Update sidebar active class
  document.querySelectorAll('.lms-nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.querySelector(`[data-view-target="${viewName}"]`)) {
      item.classList.add('active');
    }
  });

  // Update view containers
  document.querySelectorAll('.lms-view-section').forEach(sec => sec.classList.remove('active'));
  const activeSec = document.getElementById(`view-${viewName}`);
  if (activeSec) {
    activeSec.classList.add('active');
  }

  // Update breadcrumb
  const breadcrumb = document.getElementById('topbar-breadcrumb');
  if (breadcrumb) {
    const titles = {
      dashboard: "Student Dashboard & Language Proficiency",
      courses: "My 7 Core Subjects",
      classroom: "Lecture Classroom & Video Player",
      quizzes: "Assessments & TOAFL/TOEFL Immersion",
      schedule: "Academic Calendar & Timetable",
      forum: "Discussion Forum & Scholar Q&A",
      certificate: "Graduation Certificate Verification"
    };
    breadcrumb.innerText = titles[viewName] || "Buana LMS Portal";
  }
}

// 3. URL Parameter Routing
function handleUrlRouting() {
  const urlParams = new URLSearchParams(window.location.search);
  const subjectId = urlParams.get('subject');
  const action = urlParams.get('action');

  if (action === 'certificate') {
    switchView('certificate');
  } else if (subjectId) {
    openClassroomForSubject(subjectId);
  } else {
    switchView('dashboard');
  }
}

// 4. Prayer Times & Hijri Date Simulation
function initPrayerTimes() {
  const hijriEl = document.getElementById('hijri-date-text');
  const prayerEl = document.getElementById('current-prayer-text');

  if (hijriEl) {
    hijriEl.innerText = "Safar 1448 AH";
  }
  if (prayerEl) {
    const prayers = ["Fajr 04:38 AM", "Dhuhr 12:15 PM", "Asr 03:35 PM", "Maghrib 06:12 PM", "Isha 07:28 PM"];
    const current = prayers[Math.floor(Math.random() * prayers.length)];
    prayerEl.innerText = `Next: ${current}`;
  }
}

// 5. Render Dashboard
function renderDashboard() {
  const ds = DATA_SOURCE();
  if (!ds) return;
  const listContainer = document.getElementById('dash-enrolled-courses');
  if (!listContainer) return;

  const subjects = ds.subjects;
  listContainer.innerHTML = subjects.map(sub => `
    <div class="enrolled-course-item" style="--course-color: ${sub.color};">
      <div class="enrolled-course-info">
        <span class="course-code-tag">${sub.code}</span>
        <div>
          <h5 class="course-item-title">${sub.title}</h5>
          <span class="course-item-arabic">${sub.arabicTitle}</span>
        </div>
      </div>
      <button class="btn btn-navy btn-sm" onclick="openClassroomForSubject('${sub.id}')">
        Open Lesson
      </button>
    </div>
  `).join('');
}

// 6. Render Full Courses Grid
function renderCoursesList() {
  const ds = DATA_SOURCE();
  if (!ds) return;
  const gridContainer = document.getElementById('courses-view-grid');
  if (!gridContainer) return;

  const subjects = ds.subjects;
  gridContainer.innerHTML = subjects.map(sub => `
    <div class="subject-card" style="--card-color: ${sub.color}; --card-light: ${sub.colorLight};">
      <div>
        <div class="subject-header-top">
          <div class="subject-icon-box">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
          </div>
          <span class="subject-arabic-tag">${sub.arabicTitle}</span>
        </div>
        <h4 class="subject-card-title">${sub.title}</h4>
        <p class="subject-card-desc">${sub.fullDesc}</p>
      </div>
      <div class="subject-card-footer">
        <span class="subject-badge-pill">${sub.semesters[0].modules.length} Lessons • Sem 1</span>
        <button class="btn btn-primary btn-sm" onclick="openClassroomForSubject('${sub.id}')">
          Enter Classroom
        </button>
      </div>
    </div>
  `).join('');
}

// 7. Open Classroom for a Specific Subject
window.openClassroomForSubject = function(subjectId) {
  const ds = DATA_SOURCE();
  if (!ds) return;
  const sub = ds.subjects.find(s => s.id === subjectId);
  if (!sub) return;

  currentSubject = sub;
  const defaultLesson = sub.semesters[0].modules[0];
  switchView('classroom');
  loadLesson(defaultLesson);
  renderSyllabusList();
};

function loadLesson(lesson) {
  currentLesson = lesson;
  const titleEl = document.getElementById('classroom-lesson-title');
  const descEl = document.getElementById('lesson-desc-text');
  const durEl = document.getElementById('classroom-lesson-duration');
  const completeBtn = document.getElementById('btn-mark-completed');
  const notesArea = document.getElementById('student-lesson-notes');

  if (titleEl) titleEl.innerText = `${currentSubject.title}: ${lesson.title}`;
  if (descEl) {
    descEl.innerHTML = `
      <p style="margin-bottom: 1rem;">${lesson.description}</p>
      <div style="background:#faf8ff; border:1px solid #e9d5ff; border-radius:8px; padding:0.85rem; margin-bottom:0.75rem;">
        <strong style="color:#9333ea;">📖 TOAFL Arabic Focus:</strong> ${lesson.toaflFocus || "Grammatical inflection, root word derivations, and classical texts."}
      </div>
      <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:0.85rem;">
        <strong style="color:#2563eb;">🌐 TOEFL Academic English Focus:</strong> ${lesson.toeflFocus || "Theological nomenclature, syntactical clarity, and scholarly discourse."}
      </div>
    `;
  }
  if (durEl) durEl.innerText = `Duration: ${lesson.duration}`;

  // Update Action Bar buttons for this lesson
  const btnSubj = document.getElementById('btn-launch-lesson-test');
  const btnToafl = document.getElementById('btn-launch-toafl-test');
  const btnToefl = document.getElementById('btn-launch-toefl-test');

  if (btnSubj) {
    btnSubj.onclick = () => startQuiz(lesson.id);
  }
  if (btnToafl) {
    const toaflKey = `toafl-${lesson.id}`;
    btnToafl.onclick = () => startQuiz(DATA_SOURCE().quizzes[toaflKey] ? toaflKey : 'toafl-aqd-1-1');
  }
  if (btnToefl) {
    const toeflKey = `toefl-${lesson.id}`;
    btnToefl.onclick = () => startQuiz(DATA_SOURCE().quizzes[toeflKey] ? toeflKey : 'toefl-aqd-1-1');
  }

  // Check if completed in student profile
  const isCompleted = currentUser.completedLessons.includes(lesson.id);
  if (completeBtn) {
    completeBtn.innerText = isCompleted ? "✓ Completed" : "Mark as Completed";
    completeBtn.className = isCompleted ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
  }

  // Load notes from localStorage
  if (notesArea) {
    const savedNotes = localStorage.getItem(`buana_notes_${lesson.id}`) || "";
    notesArea.value = savedNotes;
  }
}

function renderSyllabusList() {
  if (!currentSubject) return;
  const syllabusList = document.getElementById('classroom-syllabus-list');
  if (!syllabusList) return;

  const modules = currentSubject.semesters[0].modules;
  syllabusList.innerHTML = modules.map(m => {
    const isCompleted = currentUser.completedLessons.includes(m.id);
    const isActive = currentLesson && currentLesson.id === m.id;

    return `
      <div class="syllabus-lesson-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" onclick="selectSyllabusLesson('${m.id}')">
        <div class="lesson-status-icon">
          ${isCompleted ? '✓' : ''}
        </div>
        <div>
          <div class="lesson-item-title">${m.title}</div>
          <div class="lesson-item-dur">${m.duration} • Includes TOAFL & TOEFL Drills</div>
        </div>
      </div>
    `;
  }).join('');
}

window.selectSyllabusLesson = function(lessonId) {
  if (!currentSubject) return;
  const lesson = currentSubject.semesters[0].modules.find(m => m.id === lessonId);
  if (lesson) {
    loadLesson(lesson);
    renderSyllabusList();
  }
};

// 8. Notes Editor
function initNotesEditor() {
  const saveBtn = document.getElementById('btn-save-notes');
  const notesArea = document.getElementById('student-lesson-notes');

  if (saveBtn && notesArea) {
    saveBtn.addEventListener('click', () => {
      if (!currentLesson) return;
      localStorage.setItem(`buana_notes_${currentLesson.id}`, notesArea.value);
      alert('Personal lecture notes saved successfully to Buana profile!');
    });
  }

  // Mark Completed Button
  const completeBtn = document.getElementById('btn-mark-completed');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      if (!currentLesson) return;
      const idx = currentUser.completedLessons.indexOf(currentLesson.id);
      if (idx > -1) {
        currentUser.completedLessons.splice(idx, 1);
      } else {
        currentUser.completedLessons.push(currentLesson.id);
      }
      localStorage.setItem('buana_current_user', JSON.stringify(currentUser));
      loadLesson(currentLesson);
      renderSyllabusList();
      updateUserUI();
    });
  }
}

// 9. Interactive Quiz & TOAFL / TOEFL Engine
window.startQuiz = function(quizKey) {
  const ds = DATA_SOURCE();
  if (!ds || !ds.quizzes[quizKey]) {
    // Fallback
    quizKey = 'aqd-1-1';
  }
  currentQuiz = ds.quizzes[quizKey];
  switchView('quizzes');

  const quizCard = document.getElementById('quiz-active-card');
  const resultCard = document.getElementById('quiz-results-container');
  if (!quizCard) return;

  resultCard.style.display = 'none';
  quizCard.style.display = 'block';

  // Set header & badge
  const titleEl = document.getElementById('quiz-title-display');
  const badgeEl = document.getElementById('quiz-badge-display');

  if (titleEl) titleEl.innerText = currentQuiz.title;
  if (badgeEl) {
    badgeEl.innerText = currentQuiz.badge || "Academic Evaluation";
    badgeEl.className = `quiz-progress-pill ${currentQuiz.type || 'subject'}`;
  }

  const questionsContainer = document.getElementById('quiz-questions-body');
  questionsContainer.innerHTML = currentQuiz.questions.map((q, qIndex) => `
    <div class="question-block" data-question-index="${qIndex}">
      <h5 class="question-text">${qIndex + 1}. ${q.question}</h5>
      <div class="quiz-options-list">
        ${q.options.map((opt, optIdx) => `
          <label class="quiz-option-label">
            <input type="radio" name="q_${qIndex}" value="${optIdx}">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
      <div class="quiz-explanation-box" id="explanation_${qIndex}">
        <strong>Explanation / تعليق:</strong> ${q.explanation}
      </div>
    </div>
  `).join('');
};

window.submitQuizAnswers = function() {
  if (!currentQuiz) return;
  let correctCount = 0;
  const total = currentQuiz.questions.length;

  currentQuiz.questions.forEach((q, qIdx) => {
    const selected = document.querySelector(`input[name="q_${qIdx}"]:checked`);
    const expBox = document.getElementById(`explanation_${qIdx}`);
    if (expBox) expBox.style.display = 'block';

    if (selected && parseInt(selected.value, 10) === q.correctIndex) {
      correctCount++;
      if (selected.parentElement) {
        selected.parentElement.style.borderColor = '#10b981';
        selected.parentElement.style.background = '#ecfdf5';
      }
    } else if (selected && selected.parentElement) {
      selected.parentElement.style.borderColor = '#ef4444';
      selected.parentElement.style.background = '#fef2f2';
    }
  });

  const percentage = Math.round((correctCount / total) * 100);

  // Progressive TOAFL / TOEFL score gain
  if (currentQuiz.type === 'toafl') {
    const pointsGained = Math.round(percentage * 0.2); // +20 points max
    currentUser.toaflScore = Math.min(600, (currentUser.toaflScore || 500) + pointsGained);
  } else if (currentQuiz.type === 'toefl') {
    const pointsGained = Math.round(percentage * 0.04); // +4 points max
    currentUser.toeflScore = Math.min(120, (currentUser.toeflScore || 100) + pointsGained);
  }

  // Update storage
  if (currentUser.quizScores) {
    currentUser.quizScores[currentQuiz.id] = percentage;
  }
  localStorage.setItem('buana_current_user', JSON.stringify(currentUser));
  updateUserUI();

  // Show results
  const resultCard = document.getElementById('quiz-results-container');
  const scoreBadge = document.getElementById('quiz-score-badge');
  const resultSummary = document.getElementById('quiz-result-summary');

  if (resultCard && scoreBadge && resultSummary) {
    resultCard.style.display = 'block';
    scoreBadge.innerText = `${percentage}%`;
    
    let message = percentage >= 60 
      ? `Congratulations! You passed with ${correctCount} out of ${total} correct.`
      : `You scored ${correctCount}/${total}. Review the grammar/lexical notes and try again.`;

    if (currentQuiz.type === 'toafl') {
      message += ` • Your TOAFL Arabic Score is now ${currentUser.toaflScore}/600!`;
    } else if (currentQuiz.type === 'toefl') {
      message += ` • Your TOEFL Academic Score is now ${currentUser.toeflScore}/120!`;
    }

    resultSummary.innerText = message;
  }
};

function initQuizFilterTabs() {
  const tabs = document.querySelectorAll('.quiz-filter-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-quiz-key');
      if (target) startQuiz(target);
    });
  });
}

// 10. Discussion Forum Simulation
function initForum() {
  const forumForm = document.getElementById('forum-new-question-form');
  const threadContainer = document.getElementById('forum-threads-list');
  if (!forumForm || !threadContainer) return;

  forumForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('forum-question-input').value.trim();
    const subject = document.getElementById('forum-subject-select').value;

    if (!title) return;

    const newPost = document.createElement('div');
    newPost.className = 'dash-card';
    newPost.innerHTML = `
      <div class="dash-card-header">
        <span class="subject-badge-pill">${subject.toUpperCase()}</span>
        <span style="font-size: 0.8rem; color: #94a3b8;">Just now by ${currentUser.name}</span>
      </div>
      <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--primary-navy); margin-bottom: 0.75rem;">${title}</h4>
      <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; border-left: 3px solid var(--brand-teal); font-size: 0.88rem;">
        <strong>Buana Studios Faculty:</strong> Salam Alaykum ${currentUser.name}, thank you for your insightful question. An instructor will provide a comprehensive scholarly reference shortly.
      </div>
    `;

    threadContainer.prepend(newPost);
    document.getElementById('forum-question-input').value = '';
    alert('Your question has been posted to the scholar forum!');
  });
}
