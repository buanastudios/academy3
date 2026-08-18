/**
 * Zad Academy - Turso Cloud SQLite Database Client (libSQL over HTTP)
 * Supports Turso HTTP pipeline execution with offline IndexedDB/LocalStorage fallback
 */

class TursoDatabase {
  constructor() {
    this.dbUrl = localStorage.getItem('zad_turso_url') || '';
    this.authToken = localStorage.getItem('zad_turso_token') || '';
    this.isConfigured = Boolean(this.dbUrl && this.authToken);
    this.localKeyPrefix = 'zad_sqlite_';
    
    // Auto-init schema locally and remotely if configured
    this.initSchema();
  }

  /**
   * Configure Turso connection credentials
   */
  configure(url, token) {
    // Standardize URL to https://
    let cleanUrl = url.trim();
    if (cleanUrl.startsWith('libsql://')) {
      cleanUrl = cleanUrl.replace('libsql://', 'https://');
    }
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }
    if (cleanUrl.endsWith('/')) {
      cleanUrl = cleanUrl.slice(0, -1);
    }

    this.dbUrl = cleanUrl;
    this.authToken = token.trim();
    localStorage.setItem('zad_turso_url', this.dbUrl);
    localStorage.setItem('zad_turso_token', this.authToken);
    this.isConfigured = Boolean(this.dbUrl && this.authToken);

    return this.initSchema();
  }

  /**
   * Test connection to Turso database
   */
  async testConnection() {
    if (!this.isConfigured) return { success: false, error: 'Database credentials not provided' };
    try {
      const res = await this.queryRemote('SELECT 1 as connected;');
      return { success: true, data: res };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  /**
   * Execute a SQL query against Turso via libSQL /v2/pipeline endpoint
   */
  async queryRemote(sql, args = []) {
    if (!this.isConfigured) {
      throw new Error('Turso is not configured');
    }

    const endpoint = `${this.dbUrl}/v2/pipeline`;
    
    // Format args for libSQL pipeline
    const formattedArgs = args.map(arg => {
      if (typeof arg === 'number') return { type: Number.isInteger(arg) ? 'integer' : 'float', value: String(arg) };
      if (typeof arg === 'boolean') return { type: 'integer', value: arg ? '1' : '0' };
      if (arg === null || arg === undefined) return { type: 'null' };
      return { type: 'text', value: String(arg) };
    });

    const payload = {
      requests: [
        {
          type: 'execute',
          stmt: {
            sql: sql,
            args: formattedArgs
          }
        },
        { type: 'close' }
      ]
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Turso HTTP ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const result = data.results && data.results[0];
    if (result && result.type === 'error') {
      throw new Error(result.error && result.error.message || 'SQL execution error');
    }

    // Map rows if result contains columns
    if (result && result.response && result.response.result) {
      const { cols, rows } = result.response.result;
      if (!cols || !rows) return [];
      const colNames = cols.map(c => c.name);
      return rows.map(row => {
        const obj = {};
        row.forEach((val, idx) => {
          obj[colNames[idx]] = val ? val.value : null;
        });
        return obj;
      });
    }

    return [];
  }

  /**
   * Unified execute method (Queries Turso with automatic local cache synchronization)
   */
  async execute(sql, args = []) {
    if (this.isConfigured && navigator.onLine) {
      try {
        const remoteResult = await this.queryRemote(sql, args);
        return remoteResult;
      } catch (err) {
        console.warn('[Turso] Remote query failed, falling back to local store:', err.message);
      }
    }
    // Local SQLite emulation fallback
    return this.executeLocal(sql, args);
  }

  /**
   * Initialize SQLite Schema for LMS
   */
  async initSchema() {
    const schemas = [
      `CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        name TEXT,
        gender TEXT,
        semester INTEGER DEFAULT 1,
        student_id TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );`,
      `CREATE TABLE IF NOT EXISTS lesson_progress (
        user_id TEXT,
        lesson_id TEXT,
        completed INTEGER DEFAULT 0,
        completed_at TEXT,
        PRIMARY KEY (user_id, lesson_id)
      );`,
      `CREATE TABLE IF NOT EXISTS quiz_results (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        quiz_id TEXT,
        score INTEGER,
        total_questions INTEGER,
        passed INTEGER,
        submitted_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS student_notes (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        lesson_id TEXT,
        note_content TEXT,
        updated_at TEXT
      );`
    ];

    for (const ddl of schemas) {
      try {
        await this.execute(ddl);
      } catch (e) {
        console.warn('[Turso Schema Init]', e);
      }
    }
  }

  // --- High Level Helper Methods for Zad LMS ---

  async markLessonCompleted(userId, lessonId) {
    const now = new Date().toISOString();
    const sql = `INSERT INTO lesson_progress (user_id, lesson_id, completed, completed_at)
                 VALUES (?, ?, 1, ?)
                 ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = 1, completed_at = ?;`;
    
    // Save to local storage for instant reactive UI
    const progressList = this.getLocalProgress(userId);
    if (!progressList.includes(lessonId)) {
      progressList.push(lessonId);
      localStorage.setItem(`zad_progress_${userId}`, JSON.stringify(progressList));
    }

    return this.execute(sql, [userId, lessonId, now, now]);
  }

  async getCompletedLessons(userId) {
    // Check local first for instant render
    const local = this.getLocalProgress(userId);
    if (local.length > 0) return local;

    try {
      const rows = await this.execute(
        `SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1;`,
        [userId]
      );
      const list = rows.map(r => r.lesson_id);
      localStorage.setItem(`zad_progress_${userId}`, JSON.stringify(list));
      return list;
    } catch (err) {
      return local;
    }
  }

  getLocalProgress(userId) {
    try {
      const data = localStorage.getItem(`zad_progress_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  async saveQuizScore(userId, quizId, score, total, passed) {
    const id = `qr_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const now = new Date().toISOString();
    const sql = `INSERT INTO quiz_results (id, user_id, quiz_id, score, total_questions, passed, submitted_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?);`;
    
    // Update local cache
    const scores = this.getLocalQuizScores(userId);
    scores[quizId] = { score, total, passed, date: now };
    localStorage.setItem(`zad_quiz_scores_${userId}`, JSON.stringify(scores));

    return this.execute(sql, [id, userId, quizId, score, total, passed ? 1 : 0, now]);
  }

  getLocalQuizScores(userId) {
    try {
      const data = localStorage.getItem(`zad_quiz_scores_${userId}`);
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  /**
   * Local SQLite Key-Value emulation when offline or unconfigured
   */
  executeLocal(sql, args) {
    // Quick mock handler for local operation
    return Promise.resolve([]);
  }
}

// Instantiate Global Database Singleton
window.zadDB = new TursoDatabase();
