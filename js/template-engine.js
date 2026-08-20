/**
 * Zad Academy - Client-Side Templating Engine for GitHub Pages MPA
 * Provides component-based layout rendering, slot injection, and dynamic data binding.
 */

const ZadTemplate = {
  
  /**
   * Header Component
   */
  renderHeader(user = {}, activeSubject = 'aqeedah') {
    const userName = user.name || "Student Participant";
    const studentId = user.studentId || "ZAD-2026-M8492";
    const avatar = user.avatar === 'female' ? '🧕' : '👤';
    const isTursoOnline = window.zadDB && window.zadDB.isConfigured;

    return `
      <!-- Top Brand & Profile Bar -->
      <header class="zad-lms-header">
        <div class="header-inner-container">
          
          <!-- Left Logo Branding -->
          <a href="dashboard.html" class="header-brand">
            <div class="header-logo-icon">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="header-svg-logo">
                <circle cx="50" cy="50" r="46" stroke="url(#goldGradH)" stroke-width="3.5" />
                <circle cx="50" cy="50" r="40" stroke="url(#goldGradH)" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.7"/>
                <path d="M22 68C32 64 45 66 50 71C55 66 68 64 78 68V72C68 68 55 70 50 75C45 70 32 68 22 72V68Z" fill="url(#goldGradH)"/>
                <rect x="47" y="24" width="6.5" height="6.5" transform="rotate(45 47 24)" fill="url(#goldGradH)"/>
                <path d="M33 58C33 58 35 48 42 43C46 40 50 39 50 34V60M50 42C54 38 61 36 67 40C72 43 72 49 68 53C64 57 58 58 50 58H33" stroke="url(#goldGradH)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M50 32V60" stroke="url(#goldGradH)" stroke-width="4.5" stroke-linecap="round"/>
                <defs>
                  <linearGradient id="goldGradH" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#dfa84f"/>
                    <stop offset="50%" stop-color="#9a6d36"/>
                    <stop offset="100%" stop-color="#6e461f"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div class="header-brand-info">
              <span class="arabic-brand">برنامج أكاديمية زاد</span>
              <span class="latin-brand">ZAD ACADEMY LMS</span>
            </div>
          </a>

          <!-- Center Quick Search Bar -->
          <div class="header-search-box">
            <svg width="17" height="17" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" id="lecture-search-input" placeholder="Search lectures, topics, verses, or keywords..." />
          </div>

          <!-- Right User Controls -->
          <div class="header-user-controls">
            
            <!-- Turso Cloud DB Status Pill -->
            <button class="db-status-pill ${isTursoOnline ? 'connected' : 'local'}" id="open-db-modal" title="Database Settings (Turso Cloud SQLite)">
              <span class="status-dot"></span>
              <span class="status-txt">${isTursoOnline ? 'Turso Cloud' : 'Local SQLite'}</span>
            </button>

            <!-- Notifications -->
            <div class="notif-btn" title="Announcements & Reminders">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
              <span class="notif-badge">3</span>
            </div>

            <!-- Student Profile Badge -->
            <div class="student-profile-chip" id="profile-chip">
              <div class="student-avatar-box">${avatar}</div>
              <div class="student-meta">
                <span class="student-name">${userName}</span>
                <span class="student-sub">Semester ${user.semester || 1} • ${studentId}</span>
              </div>
              <button class="logout-btn" id="btn-logout" title="Sign Out">
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
              </button>
            </div>

          </div>
        </div>

        <!-- Academic Subjects Navigation Bar (Gold & Dark Bronze) -->
        <nav class="zad-subjects-nav">
          <div class="nav-inner-container">
            <a href="dashboard.html" class="nav-home-icon ${activeSubject === 'all' ? 'active' : ''}" title="Dashboard Home">
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </a>

            <div class="subjects-pills-list">
              <button class="subject-nav-pill ${activeSubject === 'aqeedah' ? 'active' : ''}" data-subject="aqeedah">
                <span>العقيدة</span> • Aqeedah
              </button>
              <button class="subject-nav-pill ${activeSubject === 'fiqh' ? 'active' : ''}" data-subject="fiqh">
                <span>الفقه</span> • Fiqh
              </button>
              <button class="subject-nav-pill ${activeSubject === 'seerah' ? 'active' : ''}" data-subject="seerah">
                <span>السيرة</span> • Seerah
              </button>
              <button class="subject-nav-pill ${activeSubject === 'tafsir' ? 'active' : ''}" data-subject="tafsir">
                <span>التفسير</span> • Tafsir
              </button>
              <button class="subject-nav-pill ${activeSubject === 'hadith' ? 'active' : ''}" data-subject="hadith">
                <span>الحديث</span> • Hadith
              </button>
              <button class="subject-nav-pill ${activeSubject === 'tarbiyah' ? 'active' : ''}" data-subject="tarbiyah">
                <span>التربية</span> • Tarbiyah
              </button>
              <button class="subject-nav-pill ${activeSubject === 'arabic' ? 'active' : ''}" data-subject="arabic">
                <span>اللغة العربية</span> • Arabic
              </button>
            </div>

            <div class="nav-right-links">
              <a href="certificate.html" class="nav-link-badge">
                <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
                My Certificate
              </a>
            </div>
          </div>
        </nav>
      </header>
    `;
  },

  /**
   * Left Sidebar Component (Weeks Syllabus & Certificate Badge)
   */
  renderLeftSidebar(activeWeek = 1, progressPercent = 35) {
    const totalWeeks = 12;
    let weeksHtml = '';

    for (let w = 1; w <= totalWeeks; w++) {
      const isActive = w === activeWeek ? 'active' : '';
      const isPast = w < activeWeek;
      weeksHtml += `
        <button class="week-nav-item ${isActive}" data-week="${w}">
          <div class="week-name-col">
            <span class="week-number-badge">${w}</span>
            <span class="week-title-txt">Week ${w}</span>
          </div>
          <span class="week-count-badge">${isPast ? '✓ 2/2' : w === activeWeek ? '1/2' : '0/2'}</span>
        </button>
      `;
    }

    return `
      <aside class="zad-left-sidebar">
        
        <!-- Weeks Syllabus Box -->
        <div class="sidebar-box-panel">
          <div class="panel-header">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            <span>Course Syllabus (Weeks)</span>
          </div>
          <div class="weeks-list-scroll">
            ${weeksHtml}
          </div>
        </div>

        <!-- Ornate Golden Certificate Card -->
        <div class="certificate-sidebar-card">
          <div class="cert-ornate-border">
            <div class="cert-icon-top">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="28" height="28">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
              </svg>
            </div>
            <div class="cert-arabic-title">شهادة إتمام المساق</div>
            <div class="cert-latin-title">Certificate of Completion</div>
            <p class="cert-desc">
              Complete all weekly video lectures and quizzes with ≥ 60% score to unlock your official Zad Academy credential.
            </p>
            <div class="cert-progress-wrapper">
              <div class="cert-progress-bar">
                <div class="cert-progress-fill" style="width: ${progressPercent}%;"></div>
              </div>
              <span class="cert-progress-num">${progressPercent}% Completed</span>
            </div>
            <a href="certificate.html" class="btn-cert-view">
              View Certificate Preview →
            </a>
          </div>
        </div>

      </aside>
    `;
  },

  /**
   * Right Sidebar Component (Instructors, Textbook, Live Stream)
   */
  renderRightSidebar(subject = 'aqeedah') {
    return `
      <aside class="zad-right-sidebar">
        
        <!-- Scholars / Instructors Panel -->
        <div class="sidebar-box-panel">
          <div class="panel-header">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            <span>Lecturing Scholars</span>
          </div>

          <div class="scholars-list">
            <!-- Scholar 1 -->
            <div class="scholar-card">
              <div class="scholar-avatar-img">
                <div class="avatar-placeholder-scholar">🇸🇦</div>
              </div>
              <div class="scholar-info">
                <h4 class="scholar-name">فضيلة الشيخ د. صالح الفوزان</h4>
                <p class="scholar-title">Senior Scholar & Council of Senior Scholars</p>
                <span class="scholar-subj-tag">Aqeedah & Fiqh</span>
              </div>
            </div>

            <!-- Scholar 2 -->
            <div class="scholar-card">
              <div class="scholar-avatar-img">
                <div class="avatar-placeholder-scholar">📖</div>
              </div>
              <div class="scholar-info">
                <h4 class="scholar-name">فضيلة الشيخ د. عبد الرزاق البدر</h4>
                <p class="scholar-title">Professor of Islamic Creed, Islamic University</p>
                <span class="scholar-subj-tag">Tawheed & Tarbiyah</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Textbook Download Box -->
        <div class="sidebar-box-panel textbook-panel">
          <div class="panel-header">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            <span>Official Course Textbook</span>
          </div>
          
          <div class="textbook-content-box">
            <div class="textbook-cover-mockup">
              <div class="textbook-mock-inner">
                <span class="book-mock-arabic">كتاب العقيدة</span>
                <span class="book-mock-sub">ZAD ACADEMY • YEAR 1</span>
              </div>
            </div>
            <div class="textbook-details">
              <h5 class="book-title">Aqeedah Curriculum Book</h5>
              <p class="book-meta">PDF • 184 Pages • Arabic & English Glossary</p>
              <a href="#" onclick="alert('Downloading Zad Academy Course PDF Textbook...'); return false;" class="btn-download-book">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Download PDF
              </a>
            </div>
          </div>
        </div>

        <!-- Live Q&A Stream Widget -->
        <div class="sidebar-box-panel live-stream-panel">
          <div class="panel-header">
            <div class="live-indicator-dot"></div>
            <span>Weekly Live Scholar Q&A</span>
          </div>
          <div class="live-stream-preview">
            <div class="live-video-screen">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span>Broadcast scheduled every Saturday</span>
            </div>
          </div>
        </div>

      </aside>
    `;
  },

  /**
   * Lecture Card Component (Matching reference long vertical feed with video thumbnails)
   */
  renderLectureCard(lesson, index, isCompleted = false, quizScore = null) {
    const lessonNumber = index + 1;
    const arabicOrdinal = `الدرس ${lessonNumber}`;
    const duration = lesson.duration || '35 mins';
    const videoUrl = lesson.videoUrl || 'https://www.youtube.com/embed/g2b9p2E8H_Y';

    return `
      <article class="zad-lecture-card ${isCompleted ? 'completed' : ''}" id="lecture-${lesson.id}">
        
        <div class="lecture-card-body">
          <!-- Left Info Column -->
          <div class="lecture-info-col">
            <div class="lecture-badge-row">
              <span class="arabic-lesson-badge">${arabicOrdinal}</span>
              <span class="lesson-subject-pill">${lesson.subjectTitle || 'Aqeedah'}</span>
              <span class="lesson-duration-badge">⏱ ${duration}</span>
              ${isCompleted ? '<span class="status-complete-pill">✓ Completed</span>' : ''}
            </div>

            <h3 class="lecture-title-ar">${lesson.title}</h3>
            <p class="lecture-desc">${lesson.description || 'Core lecture covering authentic foundations, textual evidences from Quran and Sunnah, and essential student takeaways.'}</p>

            <!-- Action Bar -->
            <div class="lecture-actions-row">
              <button class="btn-lecture-play" onclick="openVideoPlayer('${lesson.id}', '${lesson.title.replace(/'/g, "\\'")}', '${videoUrl}')">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
                </svg>
                Watch Lecture
              </button>

              <a href="quiz.html?lesson=${lesson.id}&subject=${lesson.subjectId || 'aqeedah'}" class="btn-lecture-quiz ${quizScore !== null ? 'score-done' : ''}">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
                </svg>
                ${quizScore !== null ? `Quiz: ${quizScore.score}%` : 'Take Weekly Quiz'}
              </a>

              <button class="btn-lecture-pdf" onclick="alert('Viewing Arabic & English PDF notes for: ${lesson.title.replace(/'/g, "\\'")}');">
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                PDF Notes
              </button>

              <button class="btn-mark-complete ${isCompleted ? 'done' : ''}" onclick="toggleCompleteLesson('${lesson.id}')" title="Mark lecture as completed">
                ${isCompleted ? '✓ Done' : 'Mark Complete'}
              </button>
            </div>
          </div>

          <!-- Right Video Thumbnail Container -->
          <div class="lecture-thumbnail-col" onclick="openVideoPlayer('${lesson.id}', '${lesson.title.replace(/'/g, "\\'")}', '${videoUrl}')">
            <div class="thumbnail-wrapper">
              <div class="thumb-bg-artwork">
                <div class="scholar-thumb-icon">🕌</div>
              </div>
              <div class="play-overlay-button">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
                </svg>
              </div>
              <span class="video-duration-tag">${duration}</span>
            </div>
          </div>
        </div>

      </article>
    `;
  },

  /**
   * Footer Component
   */
  renderFooter() {
    return `
      <footer class="zad-lms-footer">
        <div class="footer-inner-container">
          <div class="footer-col brand-col">
            <div class="footer-logo-row">
              <div class="footer-emblem-icon">📖</div>
              <div class="footer-brand-title">برنامج أكاديمية زاد • ZAD ACADEMY</div>
            </div>
            <p class="footer-about-text">
              An international virtual academic platform offering authenticated Islamic knowledge from Quran and authentic Sunnah, completely free online.
            </p>
          </div>

          <div class="footer-col links-col">
            <h4>Academic Tracks</h4>
            <ul>
              <li><a href="dashboard.html?subject=aqeedah">Aqeedah (Islamic Creed)</a></li>
              <li><a href="dashboard.html?subject=fiqh">Fiqh (Islamic Jurisprudence)</a></li>
              <li><a href="dashboard.html?subject=seerah">Prophetic Biography</a></li>
              <li><a href="dashboard.html?subject=tafsir">Quranic Exegesis</a></li>
            </ul>
          </div>

          <div class="footer-col links-col">
            <h4>Student Resources</h4>
            <ul>
              <li><a href="certificate.html">Graduation & Certificates</a></li>
              <li><a href="index.html#faq">Academic Rules & FAQ</a></li>
              <li><a href="#" onclick="openTursoModal(); return false;">Database / Offline Sync</a></li>
              <li><a href="index.html">Main Public Portal</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom-bar">
          <div class="footer-copy">Zad Academy©2026 • All Rights Reserved</div>
          <div class="footer-privacy-links">
            <a href="#">Privacy Policy</a> • <a href="#">Terms of Study</a> • <a href="#">Academic Integrity</a>
          </div>
        </div>
      </footer>
    `;
  },

  /**
   * Turso Cloud Settings Modal Component
   */
  renderTursoModal() {
    return `
      <div id="turso-settings-modal" class="zad-modal-backdrop">
        <div class="zad-modal-card">
          <div class="modal-header">
            <div class="modal-title-with-icon">
              <svg width="22" height="22" fill="none" stroke="#ba8c46" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
              </svg>
              <h3>Turso Cloud SQLite Integration</h3>
            </div>
            <button class="modal-close-btn" onclick="closeTursoModal()">×</button>
          </div>

          <div class="modal-body">
            <p class="modal-desc">
              Connect your Zad Academy LMS to your <strong>Turso (libSQL) Cloud SQLite</strong> database to sync your course progress, quiz results, and student certifications across devices seamlessly on GitHub Pages.
            </p>

            <form id="turso-config-form" onsubmit="saveTursoConfig(event)">
              <div class="form-group">
                <label class="form-label">Turso Database URL</label>
                <input type="text" id="turso-url-input" class="form-control" placeholder="https://zad-db-org.turso.io" />
                <span class="form-help">Enter your libSQL HTTP database URL</span>
              </div>

              <div class="form-group">
                <label class="form-label">Turso Auth Token</label>
                <input type="password" id="turso-token-input" class="form-control" placeholder="eyJhbGciOi..." />
                <span class="form-help">JWT auth token created from Turso CLI / Dashboard</span>
              </div>

              <div class="modal-status-box" id="turso-test-status">
                <span class="status-msg">Database mode: Local SQLite Storage (Active)</span>
              </div>

              <div class="modal-actions-row">
                <button type="button" class="btn-test-db" onclick="testTursoConnection()">
                  Test Connection
                </button>
                <button type="submit" class="btn-save-db">
                  Save & Connect
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * Video Player Modal Component
   */
  renderVideoModal() {
    return `
      <div id="video-player-modal" class="zad-modal-backdrop">
        <div class="zad-modal-card video-card">
          <div class="modal-header">
            <h4 id="video-modal-title" class="video-lecture-title">Zad Academy Lecture</h4>
            <button class="modal-close-btn" onclick="closeVideoPlayer()">×</button>
          </div>
          <div class="modal-video-wrapper">
            <iframe id="video-iframe" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="video-modal-footer">
            <button id="modal-complete-btn" class="btn-modal-mark" onclick="handleModalComplete()">
              ✓ Mark Lesson as Completed
            </button>
          </div>
        </div>
      </div>
    `;
  }
};

/**
 * Buana Academy Component Templating Engine
 */
const BuanaTemplate = {
  renderHeader(user = {}, activePage = 'dashboard') {
    const role = (user.role || 'student').toUpperCase();
    const name = user.full_name || 'Participant';
    const initial = name.charAt(0).toUpperCase();
    const isPages = window.location.pathname.includes('/pages/');
    const basePath = isPages ? '' : 'pages/';
    const homePath = isPages ? '../index.html' : 'index.html';

    return `
      <header class="portal-header">
        <div class="header-container">
          <div style="display:flex; align-items:center; gap:20px;">
            <a href="${homePath}" class="brand-link">
              <div class="brand-logo">📖</div>
              <div>
                <div class="brand-title">BUANA <span>ACADEMY</span></div>
                <div class="brand-sub">Production Portal</div>
              </div>
            </a>

            <div class="dash-nav-tabs">
              <a href="${basePath}portal-dashboard.html" class="dash-nav-btn ${activePage === 'dashboard' ? 'active' : ''}">Dashboard</a>
              <a href="${basePath}portal-classroom.html" class="dash-nav-btn ${activePage === 'classroom' ? 'active' : ''}">Classroom & Submissions</a>
              <a href="${basePath}portal-langlab.html" class="dash-nav-btn ${activePage === 'langlab' ? 'active' : ''}">Language Lab</a>
              <a href="${basePath}portal-dojo.html" class="dash-nav-btn ${activePage === 'dojo' ? 'active' : ''}">Dojo Pass</a>
            </div>
          </div>

          <div class="header-actions">
            <div class="role-badge ${user.role || 'student'}">${role}</div>
            <div class="user-avatar-btn">
              <div class="user-avatar-img">${initial}</div>
              <div style="font-size:12px; font-weight:800; color:#fff;">${name}</div>
            </div>
            <button type="button" class="btn-secondary" onclick="window.buanaAuth.signOut()">
              Sign Out 🚪
            </button>
          </div>
        </div>
      </header>
    `;
  },

  renderSubmissionsTable(submissions = []) {
    if (!submissions || submissions.length === 0) {
      return `
        <tr>
          <td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">
            No assignment submissions recorded yet.
          </td>
        </tr>
      `;
    }

    return submissions.map(sub => {
      const statusClass = sub.status === 'Graded' ? 'graded' : sub.status === 'In Review' ? 'review' : 'submitted';
      const formattedDate = new Date(sub.submitted_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const shortUrl = sub.drive_url.length > 32 ? sub.drive_url.substring(0, 30) + '...' : sub.drive_url;

      return `
        <tr>
          <td>
            <strong style="color:#ffffff;">Lesson ${sub.lesson_id.toUpperCase()}</strong>
            <div style="font-size:11px; color:var(--text-muted);">${sub.notes || 'No notes provided'}</div>
          </td>
          <td>
            <a href="${encodeURI(sub.drive_url)}" target="_blank" rel="noopener noreferrer" style="color:#93c5fd; text-decoration:underline; font-family:var(--font-mono); font-size:11px;">
              📁 ${shortUrl} ↗
            </a>
          </td>
          <td>
            <span class="status-pill ${statusClass}">${sub.status}</span>
          </td>
          <td>
            <strong style="color:${sub.grade ? '#34d399' : 'var(--text-dim)'}; font-family:var(--font-mono);">
              ${sub.grade || 'Pending Review'}
            </strong>
          </td>
          <td style="color:var(--text-muted); font-size:11px;">
            ${formattedDate}
          </td>
        </tr>
      `;
    }).join('');
  },

  renderAdaptiveSidebar(user = {}, activePage = 'dashboard') {
    const role = user.role || 'student';
    const isInstructor = role === 'instructor';
    const isPages = window.location.pathname.includes('/pages/');
    const basePath = isPages ? '' : 'pages/';
    const homePath = isPages ? '../index.html' : 'index.html';
    const name = user.full_name || (isInstructor ? 'Ust. Farhan Iskandar, Lc.' : 'Student Candidate');
    const initial = name.charAt(0).toUpperCase();

    const studentItems = [
      { id: 'dashboard', title: 'Dashboard', icon: '🎓', url: `${basePath}portal-dashboard.html` },
      { id: 'classroom', title: 'Classroom & Lectures', icon: '🎥', url: `${basePath}portal-classroom.html` },
      { id: 'langlab', title: 'Language Lab', icon: '📜', url: `${basePath}portal-langlab.html` },
      { id: 'dojo', title: 'Bandung Dojo Pass', icon: '🥋', url: `${basePath}portal-dojo.html` },
      { id: 'transcripts', title: 'Transcripts & Diploma', icon: '🏛️', url: `${basePath}portal-transcripts.html` }
    ];

    const instructorItems = [
      { id: 'overview', title: 'Studio Overview', icon: '👨‍🏫', url: `${basePath}instructor-dashboard.html` },
      { id: 'grading', title: 'Grading Queue', icon: '📝', url: `${basePath}instructor-evaluations.html` },
      { id: 'scanner', title: 'Dojo QR Scanner', icon: '🥋', url: `${basePath}instructor-mat-scanner.html` },
      { id: 'classroom', title: 'Classroom Studio', icon: '🎥', url: `${basePath}portal-classroom.html` }
    ];

    const navItems = isInstructor ? instructorItems : studentItems;

    return `
      <aside class="portal-sidebar" id="app-sidebar">
        <div>
          <a href="${homePath}" class="sidebar-brand-box">
            <div class="brand-logo" style="width:36px; height:36px; font-size:18px;">📖</div>
            <div>
              <div class="brand-title" style="font-size:15px;">BUANA <span>ACADEMY</span></div>
              <div class="brand-sub" style="font-size:9px;">${role.toUpperCase()} PORTAL</div>
            </div>
          </a>

          <ul class="sidebar-nav-list">
            ${navItems.map(item => `
              <li>
                <a href="${item.url}" class="sidebar-nav-item ${activePage === item.id ? 'active' : ''}">
                  <span class="sidebar-nav-icon">${item.icon}</span>
                  <span>${item.title}</span>
                </a>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="sidebar-user-footer">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <div class="user-avatar-img" style="width:32px; height:32px; font-size:12px;">${initial}</div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:12px; font-weight:800; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${name}
              </div>
              <div style="font-size:10px; color:var(--primary-hover); font-weight:700;">
                ${role.toUpperCase()}
              </div>
            </div>
          </div>

          <button type="button" class="btn-secondary" onclick="window.buanaAuth.signOut()" title="Sign Out" style="padding:6px 10px; font-size:11px;">
            ⎋
          </button>
        </div>
      </aside>
      <div class="sidebar-backdrop" id="sidebar-backdrop" onclick="toggleMobileSidebar(false)"></div>
    `;
  },

  renderAdaptiveBottomNav(user = {}, activePage = 'dashboard') {
    const role = user.role || 'student';
    const isInstructor = role === 'instructor';
    const isPages = window.location.pathname.includes('/pages/');
    const basePath = isPages ? '' : 'pages/';

    if (isInstructor) {
      return `
        <nav class="portal-bottom-nav">
          <a href="${basePath}instructor-dashboard.html" class="bottom-nav-item ${activePage === 'overview' ? 'active' : ''}" title="Studio">
            <span class="bottom-nav-icon">👨‍🏫</span>
            <span>Studio</span>
          </a>
          <a href="${basePath}instructor-evaluations.html" class="bottom-nav-item ${activePage === 'grading' ? 'active' : ''}" title="Grading">
            <span class="bottom-nav-icon">📝</span>
            <span>Grading</span>
          </a>
          <a href="${basePath}portal-classroom.html" class="bottom-nav-item ${activePage === 'classroom' ? 'active' : ''}" title="Classroom">
            <span class="bottom-nav-icon">🎥</span>
            <span>Classroom</span>
          </a>
          <a href="${basePath}instructor-mat-scanner.html" class="bottom-nav-item ${activePage === 'scanner' ? 'active' : ''}" title="Scanner">
            <span class="bottom-nav-icon">🥋</span>
            <span>Scanner</span>
          </a>
          <button type="button" class="bottom-nav-item" onclick="toggleMobileSidebar(true)" title="Menu" style="background:none; border:none; cursor:pointer;">
            <span class="bottom-nav-icon">☰</span>
            <span>More</span>
          </button>
        </nav>
      `;
    }

    return `
      <nav class="portal-bottom-nav">
        <a href="${basePath}portal-dashboard.html" class="bottom-nav-item ${activePage === 'dashboard' ? 'active' : ''}" title="Dashboard">
          <span class="bottom-nav-icon">🎓</span>
          <span>Dashboard</span>
        </a>
        <a href="${basePath}portal-classroom.html" class="bottom-nav-item ${activePage === 'classroom' ? 'active' : ''}" title="Classroom">
          <span class="bottom-nav-icon">🎥</span>
          <span>Classroom</span>
        </a>
        <a href="${basePath}portal-langlab.html" class="bottom-nav-item ${activePage === 'langlab' ? 'active' : ''}" title="Language Lab">
          <span class="bottom-nav-icon">📜</span>
          <span>Lang Lab</span>
        </a>
        <a href="${basePath}portal-dojo.html" class="bottom-nav-item ${activePage === 'dojo' ? 'active' : ''}" title="Dojo Pass">
          <span class="bottom-nav-icon">🥋</span>
          <span>Dojo Pass</span>
        </a>
        <button type="button" class="bottom-nav-item" onclick="toggleMobileSidebar(true)" title="Menu" style="background:none; border:none; cursor:pointer;">
          <span class="bottom-nav-icon">☰</span>
          <span>More</span>
        </button>
      </nav>
    `;
  }
};


window.ZadTemplate = ZadTemplate;
window.BuanaTemplate = BuanaTemplate;
