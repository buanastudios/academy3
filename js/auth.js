// Buana Academy Authentication Handler - Powered by Buana Studios

let currentPortal = 'male';

document.addEventListener('DOMContentLoaded', () => {
  initAuthTabs();
  initDemoPresets();
  initFormHandlers();
  checkUrlParams();
});

function initAuthTabs() {
  const maleBtn = document.getElementById('tab-male');
  const femaleBtn = document.getElementById('tab-female');
  const portalTitle = document.getElementById('portal-title');

  if (maleBtn) {
    maleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentPortal = 'male';
      maleBtn.classList.add('active');
      if (femaleBtn) femaleBtn.classList.remove('active');
      if (portalTitle) portalTitle.innerText = "Male Students Portal";
    });
  }

  if (femaleBtn) {
    femaleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      currentPortal = 'female';
      femaleBtn.classList.add('active');
      if (maleBtn) maleBtn.classList.remove('active');
      if (portalTitle) portalTitle.innerText = "Female Students Portal";
    });
  }
}

function checkUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const portalParam = urlParams.get('portal');
  if (portalParam === 'female') {
    const femaleBtn = document.getElementById('tab-female');
    if (femaleBtn) femaleBtn.click();
  }
}

function initDemoPresets() {
  const btnMale = document.getElementById('preset-male');
  const btnFemale = document.getElementById('preset-female');
  const emailInput = document.getElementById('auth-email');
  const passInput = document.getElementById('auth-password');

  if (btnMale) {
    btnMale.addEventListener('click', (e) => {
      e.preventDefault();
      const maleBtn = document.getElementById('tab-male');
      if (maleBtn) maleBtn.click();

      if (emailInput && passInput) {
        emailInput.value = "student.male@buana-studios.com";
        passInput.value = "password123";
        showAlert("Prefilled credentials for Brother Zayd (Semester 1)", "success");
      }
    });
  }

  if (btnFemale) {
    btnFemale.addEventListener('click', (e) => {
      e.preventDefault();
      const femaleBtn = document.getElementById('tab-female');
      if (femaleBtn) femaleBtn.click();

      if (emailInput && passInput) {
        emailInput.value = "student.female@buana-studios.com";
        passInput.value = "password123";
        showAlert("Prefilled credentials for Sister Aisha (Semester 2)", "success");
      }
    });
  }
}

function initFormHandlers() {
  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value.trim();

    if (!email || !password) {
      showAlert("Please provide both email and password.", "error");
      return;
    }

    // Match with existing demo student or create dynamic session
    const dataSource = window.BUANA_DATA || window.ZAD_DATA;
    const demoStudents = dataSource ? dataSource.demoStudents : [];
    let matchedStudent = demoStudents.find(s => s.email.toLowerCase() === email.toLowerCase());

    if (!matchedStudent) {
      // Create flexible session for custom credentials
      const nameParts = email.split('@')[0].replace(/[._-]/g, ' ');
      const formattedName = nameParts.charAt(0).toUpperCase() + nameParts.slice(1);

      matchedStudent = {
        email: email,
        name: formattedName || "Participant",
        gender: currentPortal,
        avatar: currentPortal,
        semester: 1,
        enrolledYear: "2026",
        studentId: `BUANA-2026-${currentPortal.charAt(0).toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}`,
        progressPercent: 20,
        completedLessons: ["aqd-1-1"],
        quizScores: { "aqd-1-1": 100 }
      };
    }

    // Save session to localStorage
    localStorage.setItem('buana_current_user', JSON.stringify(matchedStudent));
    localStorage.setItem('zad_current_user', JSON.stringify(matchedStudent));
    showAlert(`Welcome back, ${matchedStudent.name}! Redirecting to LMS...`, "success");

    setTimeout(() => {
      window.location.href = "lms.html";
    }, 850);
  });
}

function showAlert(message, type) {
  const alertEl = document.getElementById('auth-alert');
  if (!alertEl) return;

  alertEl.className = `auth-alert ${type}`;
  alertEl.innerHTML = `
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${type === 'success' 
        ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>'
        : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>'}
    </svg>
    <span>${message}</span>
  `;
}
