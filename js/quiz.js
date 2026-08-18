/**
 * Zad Academy - Interactive Quiz Controller
 * Grades student quizzes and syncs scores with Turso Cloud SQLite
 */

document.addEventListener('DOMContentLoaded', async () => {
  initQuizSession();
  loadQuizData();
});

let currentUser = null;
let currentQuiz = null;
let currentLessonId = 'aqd-1-1';
let userAnswers = {};

function initQuizSession() {
  const sessionStr = localStorage.getItem('zad_current_user') || localStorage.getItem('buana_current_user');
  if (sessionStr) {
    try { currentUser = JSON.parse(sessionStr); } catch (e) {}
  }
  if (!currentUser) {
    currentUser = { name: "Participant", studentId: "ZAD-2026-M8492" };
  }

  const urlParams = new URLSearchParams(window.location.search);
  const lessonParam = urlParams.get('lesson');
  if (lessonParam) currentLessonId = lessonParam;
}

function loadQuizData() {
  const quizzes = ZAD_DATA.quizzes || {};
  currentQuiz = quizzes[currentLessonId];

  // Fallback generic quiz if specific lesson quiz not in mock
  if (!currentQuiz) {
    currentQuiz = {
      title: `Weekly Assessment: Lesson ${currentLessonId}`,
      passingScore: 60,
      questions: [
        {
          id: "q1",
          question: "What is the primary source of authentic Islamic rulings and creed?",
          options: [
            "The Noble Quran and Authentic Sunnah",
            "Philosophical debate only",
            "Personal opinion without evidence",
            "Ancient mythology"
          ],
          correct: 0,
          explanation: "All authentic Islamic rulings are derived strictly from the Book of Allah and the Sunnah of His Messenger ﷺ."
        },
        {
          id: "q2",
          question: "What is the essential condition for any righteous action to be accepted by Allah?",
          options: [
            "Financial investment alone",
            "Sincerity for Allah alone (Ikhlas) and following the Sunnah (Ittiba')",
            "Public recognition by people",
            "Completion within one hour"
          ],
          correct: 1,
          explanation: "As scholars affirm, every accepted deed requires both Sincerity to Allah and Conformity to the Prophetic Sunnah."
        }
      ]
    };
  }

  renderQuizUI();
}

function renderQuizUI() {
  const titleEl = document.getElementById('quiz-title');
  const metaEl = document.getElementById('quiz-meta');
  const questionsContainer = document.getElementById('quiz-questions-container');

  if (titleEl) titleEl.innerText = currentQuiz.title;
  if (metaEl) metaEl.innerText = `${currentQuiz.questions.length} Questions • Passing Score: ${currentQuiz.passingScore}%`;

  if (!questionsContainer) return;

  let html = '';
  currentQuiz.questions.forEach((q, qIndex) => {
    let optionsHtml = '';
    q.options.forEach((opt, optIndex) => {
      optionsHtml += `
        <label class="quiz-option-label" id="label-${q.id}-${optIndex}">
          <input type="radio" name="question-${q.id}" value="${optIndex}" onchange="selectAnswer('${q.id}', ${optIndex})">
          <span class="option-custom-radio"></span>
          <span class="option-text">${opt}</span>
        </label>
      `;
    });

    html += `
      <div class="quiz-question-card" id="qcard-${q.id}">
        <div class="question-number-tag">Question ${qIndex + 1} of ${currentQuiz.questions.length}</div>
        <h4 class="question-text">${q.question}</h4>
        <div class="options-group">
          ${optionsHtml}
        </div>
        <div class="explanation-box" id="exp-${q.id}" style="display:none;"></div>
      </div>
    `;
  });

  questionsContainer.innerHTML = html;
}

window.selectAnswer = function(questionId, optionIndex) {
  userAnswers[questionId] = optionIndex;
};

window.submitQuiz = async function() {
  const total = currentQuiz.questions.length;
  let correctCount = 0;

  // Validate that all questions are answered
  const answeredCount = Object.keys(userAnswers).length;
  if (answeredCount < total) {
    if (!confirm(`You have answered ${answeredCount} of ${total} questions. Do you still wish to submit?`)) {
      return;
    }
  }

  // Grade each question
  currentQuiz.questions.forEach((q) => {
    const selected = userAnswers[q.id];
    const card = document.getElementById(`qcard-${q.id}`);
    const expBox = document.getElementById(`exp-${q.id}`);

    if (selected === q.correct) {
      correctCount++;
      if (card) card.classList.add('correct');
      if (expBox) {
        expBox.style.display = 'block';
        expBox.className = 'explanation-box correct';
        expBox.innerHTML = `<strong>✓ Correct:</strong> ${q.explanation}`;
      }
    } else {
      if (card) card.classList.add('incorrect');
      if (expBox) {
        expBox.style.display = 'block';
        expBox.className = 'explanation-box incorrect';
        expBox.innerHTML = `<strong>✗ Incorrect:</strong> ${q.explanation}`;
      }
    }
  });

  const percentage = Math.round((correctCount / total) * 100);
  const isPassed = percentage >= currentQuiz.passingScore;

  // Save to Turso SQLite & Local Cache
  if (window.zadDB && currentUser) {
    const userId = currentUser.studentId || currentUser.email;
    await window.zadDB.saveQuizScore(userId, currentLessonId, percentage, total, isPassed);
    if (isPassed) {
      await window.zadDB.markLessonCompleted(userId, currentLessonId);
    }
  }

  // Show Result Modal / Banner
  const resultCard = document.getElementById('quiz-result-banner');
  if (resultCard) {
    resultCard.style.display = 'block';
    resultCard.className = `quiz-result-banner ${isPassed ? 'passed' : 'failed'}`;
    resultCard.innerHTML = `
      <div class="result-score-circle">${percentage}%</div>
      <div class="result-info">
        <h3>${isPassed ? '🎉 Congratulations! You Passed!' : 'Needs Revision'}</h3>
        <p>You scored ${correctCount} out of ${total} correct (${percentage}%). Minimum required is ${currentQuiz.passingScore}%.</p>
        <div class="result-actions">
          <a href="dashboard.html" class="btn-return-dashboard">Return to Course Syllabus →</a>
          ${!isPassed ? '<button onclick="location.reload()" class="btn-retry-quiz">Retry Quiz</button>' : ''}
        </div>
      </div>
    `;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Disable submit button
  const submitBtn = document.getElementById('btn-submit-quiz');
  if (submitBtn) submitBtn.style.display = 'none';
};
