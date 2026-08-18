/**
 * BUANA ACADEMY — Centralized Client-Side State Management
 * Operates on LocalStorage with pre-populated realistic demo data for:
 * - Current User Session (Student, Faculty/Sensei, Executive Admin)
 * - Active Enrollments & Cohorts
 * - TOAFL (600 Scale) & TOEFL (120 Scale) Test Results
 * - Bandung Dojo Reservations & Training Logs
 * - Finance, Invoices & Platform Settings
 */

const BUANA_STORAGE_KEY = 'buana_academy_state_v1';

const defaultBuanaState = {
  currentUser: {
    id: 'usr_std_001',
    name: 'Zayd Al-Harithi',
    email: 'zayd@example.com',
    role: 'student', // 'student' | 'instructor' | 'admin'
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    gender: 'male',
    studentId: 'BUANA-2026-8819',
    language: 'EN', // 'EN' | 'ID' | 'SU'
    enrolledTracks: ['dual_lingua', 'dojo_bandung'],
    toaflScore: 540,
    toeflScore: 108,
    cefrLevel: 'CEFR C1 (Advanced Scholar)',
    beltRank: 'Blue Belt (4 Stripes)',
    trainingHours: 72,
    dojoAttendanceCount: 24,
    completedChapters: ['aqd-101', 'shrf-101', 'eng-101', 'bjj-101'],
    studyStreakDays: 19,
    qrPassCode: 'BUANA-DOJO-PASS-8819-VALID'
  },
  
  availableUsers: {
    student: {
      id: 'usr_std_001',
      name: 'Zayd Al-Harithi',
      email: 'student@buana.studio',
      role: 'student',
      title: 'Cohort 4 Fellow',
      studentId: 'BUANA-2026-8819',
      enrolledTracks: ['dual_lingua', 'dojo_bandung'],
      toaflScore: 540,
      toeflScore: 108,
      cefrLevel: 'CEFR C1 (Advanced Scholar)',
      beltRank: 'Blue Belt (4 Stripes)',
      trainingHours: 72,
      qrPassCode: 'BUANA-DOJO-PASS-8819-VALID'
    },
    instructor: {
      id: 'usr_ins_002',
      name: 'Ust. Farhan Iskandar, Lc., M.Ag.',
      email: 'instructor@buana.studio',
      role: 'instructor',
      title: 'Head of Classical Arabic & BJJ Purple Belt',
      faculty: 'Classical Linguistics & Combat Arts',
      pendingGradingCount: 6,
      nextLiveClass: 'Tonight at 19:30 WIB (Nahwu Syntactical Analysis)'
    },
    admin: {
      id: 'usr_adm_003',
      name: 'Dr. Raden H. Buana, Ph.D.',
      email: 'admin@buana.studio',
      role: 'admin',
      title: 'Chancellor & Director of Operations',
      superAdmin: true
    }
  },

  students: [
    { id: 'BUANA-2026-8819', name: 'Zayd Al-Harithi', email: 'zayd@example.com', track: 'Scholar-Warrior Fellowship', status: 'Active', progress: 84, toafl: 540, toefl: 108, paidUntil: '2026-12-31' },
    { id: 'BUANA-2026-8820', name: 'Aisyah Humaira', email: 'aisyah@example.com', track: 'TOAFL Arabic Intensive', status: 'Active', progress: 92, toafl: 580, toefl: null, paidUntil: '2026-11-30' },
    { id: 'BUANA-2026-8821', name: 'Irfan Suryanegara', email: 'irfan@example.com', track: 'Buana Combat Arts Dojo', status: 'Active', progress: 76, toafl: null, toefl: null, paidUntil: '2026-10-31' },
    { id: 'BUANA-2026-8822', name: 'Malik Al-Fatih', email: 'malik@example.com', track: 'Scholar-Warrior Fellowship', status: 'Active', progress: 68, toafl: 490, toefl: 95, paidUntil: '2026-12-31' },
    { id: 'BUANA-2026-8823', name: 'Nadia Salsabila', email: 'nadia@example.com', track: 'TOEFL Academic English', status: 'Pending Review', progress: 15, toafl: null, toefl: 112, paidUntil: '2026-09-30' }
  ],

  dojoSessions: [
    { id: 'sess_sat_01', day: 'Saturday Morning', time: '08:00 - 10:00 WIB', title: 'Brazilian Jiu-Jitsu: Guard Retention & Escapes', sensei: 'Coach Rahmat & Coach Farhan', capacity: 20, booked: 16, location: 'Mat Tatami A (Bandung)' },
    { id: 'sess_sun_01', day: 'Sunday Afternoon', time: '16:00 - 18:00 WIB', title: 'Aikido: Harmonic Ukemi & Joint Redirection', sensei: 'Sensei Hendra (4th Dan)', capacity: 20, booked: 14, location: 'Mat Tatami B (Bandung)' },
    { id: 'sess_tue_01', day: 'Tuesday Evening', time: '19:30 - 21:00 WIB', title: 'Open Mat: Positional Sparring & Conditioning', sensei: 'Coach Rahmat', capacity: 24, booked: 19, location: 'Open Mat Arena (Bandung)' }
  ],

  bookedReservations: ['sess_sat_01', 'sess_sun_01'],

  evaluationsPending: [
    { id: 'eval_01', studentName: 'Zayd Al-Harithi', type: 'Arabic Oral Recitation', title: 'Surah Maryam Grammatical Parsing (I\'rab)', submittedAt: '2 hours ago', audioUrl: '#', status: 'Pending' },
    { id: 'eval_02', studentName: 'Aisyah Humaira', type: 'Kitab Gundul Translation', title: 'Matan Al-Ajrumiyyah Chapter 3 Analysis', submittedAt: '5 hours ago', audioUrl: '#', status: 'Pending' },
    { id: 'eval_03', studentName: 'Nadia Salsabila', type: 'English Theological Essay', title: 'Epistemology in Classical Islamic Metaphysics', submittedAt: '1 day ago', audioUrl: '#', status: 'Pending' }
  ],

  transactions: [
    { id: 'TXN-88019', studentName: 'Zayd Al-Harithi', plan: 'Scholar-Warrior Fellowship', amount: 'Rp 550.000', method: 'BCA Virtual Account', date: '2026-08-15', status: 'Settled' },
    { id: 'TXN-88020', studentName: 'Aisyah Humaira', plan: 'Dual Lingua Polyglot Pass', amount: 'Rp 550.000', method: 'QRIS Instant', date: '2026-08-16', status: 'Settled' },
    { id: 'TXN-88021', studentName: 'Irfan Suryanegara', plan: 'Buana Dojo Monthly Pass', amount: 'Rp 250.000', method: 'Mandiri Virtual Account', date: '2026-08-17', status: 'Settled' },
    { id: 'TXN-88022', studentName: 'Tariq Al-Mansoor', plan: 'Independent Scholar Pass', amount: 'Rp 149.000', method: 'GoPay / QRIS', date: '2026-08-18', status: 'Settled' }
  ],

  settings: {
    announcementText: 'Admissions Open for the 2026 Academic Year • Live Online Cohorts & Bandung Dojo • Priority Application Window Closes Soon',
    announcementActive: true,
    discountCode: 'BUANA2026',
    discountPercent: 15,
    mrr: 'Rp 148.500.000',
    totalStudents: 412,
    activeDojoMembers: 98,
    retentionRate: '96.4%'
  }
};

class BuanaStateManager {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    try {
      const stored = localStorage.getItem(BUANA_STORAGE_KEY);
      if (stored) {
        return { ...defaultBuanaState, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Could not read Buana state from localStorage:', e);
    }
    this.saveState(defaultBuanaState);
    return defaultBuanaState;
  }

  saveState(stateToSave) {
    try {
      this.state = stateToSave || this.state;
      localStorage.setItem(BUANA_STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error('Error saving Buana state:', e);
    }
  }

  getCurrentUser() {
    return this.state.currentUser;
  }

  switchRole(roleName) {
    if (this.state.availableUsers[roleName]) {
      this.state.currentUser = { ...this.state.availableUsers[roleName] };
      this.saveState();
      return this.state.currentUser;
    }
    return null;
  }

  updateCurrentUser(updates) {
    this.state.currentUser = { ...this.state.currentUser, ...updates };
    this.saveState();
    return this.state.currentUser;
  }

  toggleDojoReservation(sessionId) {
    if (this.state.bookedReservations.includes(sessionId)) {
      this.state.bookedReservations = this.state.bookedReservations.filter(id => id !== sessionId);
    } else {
      this.state.bookedReservations.push(sessionId);
    }
    this.saveState();
    return this.state.bookedReservations;
  }

  addStudent(studentData) {
    const newStudent = {
      id: `BUANA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Active',
      progress: 0,
      toafl: 500,
      toefl: 90,
      paidUntil: '2026-12-31',
      ...studentData
    };
    this.state.students.unshift(newStudent);
    this.saveState();
    return newStudent;
  }

  recordTransaction(txnData) {
    const newTxn = {
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Settled',
      ...txnData
    };
    this.state.transactions.unshift(newTxn);
    this.saveState();
    return newTxn;
  }
}

// Global Single Instance
window.BuanaState = new BuanaStateManager();
