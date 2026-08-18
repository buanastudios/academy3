// Buana Academy Comprehensive Curriculum & LMS Data - Powered by Buana Studios
const BUANA_DATA = {
  academyInfo: {
    name: "Buana Academy",
    byline: "by BUANA STUDIOS",
    arabicName: "أكاديمية بوانا للعلوم الإسلامية",
    tagline: "Learn the Basics of Islam with Immersive TOAFL & TOEFL Mastery",
    duration: "4 Semesters (2 Years)",
    semesterLength: "12 Weeks per Semester",
    weeklyEffort: "15 Hours / Week",
    cost: "100% Free & Online",
    credential: "Verified Certificate with Dual TOAFL & TOEFL Endorsement",
    nextSemesterDate: "August 23, 2026",
    satelliteInfo: {
      nilesat: "Nilesat 11277 V",
      hotbird: "Hotbird 11747 V",
      symbolRate: "27500"
    }
  },

  // Language Immersion Framework
  languageFramework: {
    toafl: {
      name: "TOAFL (Test of Arabic as a Foreign Language)",
      arabicName: "اختبار كفاءة اللغة العربية",
      maxScore: 600,
      passingScore: 450,
      levels: ["A1 Beginner", "A2 Elementary", "B1 Intermediate", "B2 Upper-Intermediate", "C1 Advanced Classical", "C2 Scholarly Mastery"],
      description: "Structured classical Arabic evaluation assessing grammar (Nahw), morphology (Sarf), vocabulary (Mufradat), and Quranic text comprehension."
    },
    toefl: {
      name: "TOEFL (Academic English for Islamic Studies)",
      maxScore: 120,
      passingScore: 90,
      levels: ["Foundational", "Competent", "Proficient", "Scholarly Fluent"],
      description: "International standard academic English evaluation focusing on theological terminology, analytical reading, and scholarly discourse."
    }
  },

  subjects: [
    {
      id: "aqeedah",
      code: "AQD101",
      title: "Aqeedah",
      arabicTitle: "العقيدة الإسلامية",
      color: "#1e538c",
      colorLight: "#e8f0fe",
      icon: "mosque",
      shortDesc: "Learn the core principles of Islamic Creed according to the methodology of Ahl as-Sunnah wa'l-Jama'ah in a clear, authentic, and simplified manner.",
      fullDesc: "This course establishes the cornerstone of faith: Tawheed (the Oneness of Allah in His Lordship, Worship, and Names & Attributes), the Six Pillars of Iman, belief in the Unseen, the Day of Judgment, and Divine Decree (Qadar), refuting doubts with sound Quranic and Prophetic evidence.",
      semesters: [
        {
          semester: 1,
          title: "Foundations of Tawheed & The Three Fundamentals",
          modules: [
            { 
              id: "aqd-1-1", 
              title: "Introduction to Islamic Creed & Its Significance", 
              duration: "32 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "Understanding the definition of Aqeedah, the sources of authentic knowledge (Quran & Sunnah), and why creed is the basis of all actions in Islam.",
              toaflFocus: "Linguistic roots of ع-ق-د (to bind/firm belief), definition of As-Salaf us-Salih, distinction between Usul and Furu'.",
              toeflFocus: "Academic articulation of 'theological monotheism', 'orthodoxy', and conceptual lexical precision."
            },
            { 
              id: "aqd-1-2", 
              title: "Tawheed ar-Ruboobiyyah (The Oneness of Divine Lordship)", 
              duration: "45 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "Detailed study of Allah as the sole Creator, Provider, and Sustainer of the universe with proofs from the natural world.",
              toaflFocus: "Grammatical parsing of الرب and الخالق, active participles (Ism al-Fa'il), and Quranic cosmological verses.",
              toeflFocus: "Teleological arguments, causality in Islamic epistemology, and academic expository writing."
            },
            { 
              id: "aqd-1-3", 
              title: "Tawheed al-Uloohiyyah (The Oneness of Worship)", 
              duration: "50 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "The purpose of human creation, sincere devotion of prayer, sacrifice, hope, fear, and supplication to Allah alone.",
              toaflFocus: "Morphology of أ-ل-ه and عبادة, transitive verb structures in Hadith literature.",
              toeflFocus: "Comparative religious studies terminology, devotional exclusive worship vs. polytheistic syndication."
            },
            { 
              id: "aqd-1-4", 
              title: "Tawheed al-Asma' wa's-Sifat (Names and Attributes)", 
              duration: "48 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "Affirming what Allah affirmed for Himself without distortion (Tahreef), denial (Ta'teel), asking 'how' (Takyeef), or likening to creation (Tamtheel).",
              toaflFocus: "Derivation of superlative adjectives (Asma' Husna), grammatical negations in Balaghah.",
              toeflFocus: "Theological categorization, anthropomorphism vs. divine transcendence (Tanzeeh)."
            }
          ]
        }
      ]
    },
    {
      id: "fiqh",
      code: "FQH101",
      title: "Fiqh",
      arabicTitle: "الفقه الإسلامي",
      color: "#0d7e63",
      colorLight: "#e6f7f2",
      icon: "scale",
      shortDesc: "Understand worship and practical legal rulings starting from purification and prayer to fasting, zakat, hajj, and contemporary family transactions.",
      fullDesc: "Learn Islamic jurisprudence with evidence from the Quran and Sunnah. Designed to make acts of devotion accurate and meaningful while answering modern queries on transactions, contracts, and ethics.",
      semesters: [
        {
          semester: 1,
          title: "Fiqh of Purification & Salah (Prayer)",
          modules: [
            { 
              id: "fqh-1-1", 
              title: "Rules of Water, Ritual Purity, and Wudu", 
              duration: "38 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "Categories of water, conditions and pillars of Wudu, nullifiers, and the rulings on wiping over socks (Khuffain).",
              toaflFocus: "Terms: طهور (pure/purifying), نجس (impure), وضوء, مسح. Structural analysis of imperative legal verbs.",
              toeflFocus: "Jurisprudential taxonomies: mandatory pillars (Arkan) vs. pre-requisites (Shurut) vs. recommended sunan."
            },
            { 
              id: "fqh-1-2", 
              title: "Ghusl (Major Purification) & Tayammum", 
              duration: "35 mins", 
              videoUrl: "https://www.youtube.com/embed/g2b9p2E8H_Y", 
              completed: false, 
              description: "Causes requiring Ghusl, step-by-step sunnah method, and dry ablution rules when water is unavailable.",
              toaflFocus: "Vocabulary: جنابة, تيمم, صعيد طيب. Morphological forms of intensification.",
              toeflFocus: "Legal concessions (Rukhsah) vs. foundational rules (Azeemah) in English legal discourse."
            }
          ]
        }
      ]
    },
    {
      id: "seerah",
      code: "SRH101",
      title: "Seerah",
      arabicTitle: "السيرة النبوية",
      color: "#a85d1e",
      colorLight: "#fbf3eb",
      icon: "compass",
      shortDesc: "Trace the noble biography of the Prophet Muhammad ﷺ from birth to the establishment of the Medinan state, drawing timeless leadership and moral lessons.",
      fullDesc: "Immerse yourself in the life of the Messenger of Allah ﷺ. Learn his virtues (Shama'il), how he dealt with companions, family, neighbors, and adversaries, and how to apply his character in everyday life.",
      semesters: [
        {
          semester: 1,
          title: "The Makkan Period & The Dawn of Prophethood",
          modules: [
            { 
              id: "srh-1-1", 
              title: "Arabia Before Islam & The Birth of the Prophet ﷺ", 
              duration: "40 mins", 
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
              completed: false, 
              description: "The geopolitical and spiritual landscape of the Arabian peninsula, the lineage of Banu Hashim, and early childhood in Banu Sa'd.",
              toaflFocus: "Historical narrative vocabulary (أنساب, الجاهلية, حلف الفضول). Past tense conjugation and rhetorical transitions.",
              toeflFocus: "Historical contextualization, pre-Islamic tribal geopolitics, and biographical synthesis."
            }
          ]
        }
      ]
    },
    {
      id: "tafsir",
      code: "TFS101",
      title: "Tafsir",
      arabicTitle: "التفسير وعلوم القرآن",
      color: "#2563eb",
      colorLight: "#eff6ff",
      icon: "book-open",
      shortDesc: "Understand the meanings and linguistic depth of the Quran, starting with Surah Al-Fatihah, Ayat Al-Kursi, and the chapters of Juz 'Amma.",
      fullDesc: "Study classical and contemporary exegesis (Tafsir Ibn Kathir, As-Sa'di, Al-Qurtubi) alongside foundational principles of Quranic sciences (Uloom al-Quran) and causes of revelation (Asbab an-Nuzul).",
      semesters: [
        {
          semester: 1,
          title: "Uloom al-Quran & Tafsir of Surah Al-Fatihah & Ayat al-Kursi",
          modules: [
            { 
              id: "tfs-1-1", 
              title: "Introduction to the Principles of Tafsir (Usool at-Tafsir)", 
              duration: "42 mins", 
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
              completed: false, 
              description: "Methods of explaining the Quran by Quran, Sunnah, statements of Sahabah, and Arabic linguistics.",
              toaflFocus: "Hermeneutic terms: المحكم والمتشابه, أسباب النزول, إعجاز القرآن. Classical Balaghah devices.",
              toeflFocus: "Exegetical methodology, contextual hermeneutics, and literary cohesion."
            }
          ]
        }
      ]
    },
    {
      id: "hadith",
      code: "HDT101",
      title: "Hadith",
      arabicTitle: "الحديث الشريف",
      color: "#b45309",
      colorLight: "#fffbeb",
      icon: "quote-right",
      shortDesc: "Explore the foundational traditions of the Prophet ﷺ concerning intentions, faith, ethics, and legal rulings from canonical hadith collections.",
      fullDesc: "Study the Forty Hadith of Imam An-Nawawi and selections from Sahih al-Bukhari & Sahih Muslim, examining narrator reliability (Isnad), text analysis (Matn), and practical life lessons.",
      semesters: [
        {
          semester: 1,
          title: "Core Hadiths of Faith, Intention & Character",
          modules: [
            { 
              id: "hdt-1-1", 
              title: "Hadith 1: Actions are by Intentions (Innamal A'maalu bin-Niyyat)", 
              duration: "39 mins", 
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
              completed: false, 
              description: "The pivotal hadith forming one-third of Islam: sincerity (Ikhlas), hijrah for worldly gain vs for Allah.",
              toaflFocus: "Parsing of restricting particle (إنما للحصر), dual gender pronouns, and verb roots ن-و-ي and ه-ج-ر.",
              toeflFocus: "Intentionality, teleology of ethical actions, and canonical authenticity."
            }
          ]
        }
      ]
    },
    {
      id: "tarbiyah",
      code: "TRB101",
      title: "Tarbiyah Islamiyah",
      arabicTitle: "التربية الإسلامية",
      color: "#059669",
      colorLight: "#ecfdf5",
      icon: "heart",
      shortDesc: "A spiritual and moral journey focused on purification of the soul (Tazkiyah), remedies for spiritual diseases, and Islamic etiquette.",
      fullDesc: "Cultivate inward excellence by understanding sincerity, patience (Sabr), gratitude (Shukr), repentance (Tawbah), humility, and combating arrogance, envy, and anger according to Quran and Sunnah.",
      semesters: [
        {
          semester: 1,
          title: "Purification of the Heart & Virtues of Knowledge",
          modules: [
            { 
              id: "trb-1-1", 
              title: "The Concept of Tazkiyah & Etiquette of Seeking Knowledge", 
              duration: "36 mins", 
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
              completed: false, 
              description: "How seeking sacred knowledge softens the heart, respect for teachers, and guarding one's speech and conduct.",
              toaflFocus: "Spiritual terms: تزكية النفس, الرياء, العجب, التوكل. Identifying noun-adjective agreement.",
              toeflFocus: "Psycho-spiritual terminology, ethical introspection, and pedagogical decorum."
            }
          ]
        }
      ]
    },
    {
      id: "arabic",
      code: "ARB101",
      title: "Arabic Language",
      arabicTitle: "اللغة العربية",
      color: "#7c3aed",
      colorLight: "#f5f3ff",
      icon: "languages",
      shortDesc: "Master Quranic and Classical Arabic grammar (Nahw), morphology (Sarf), and essential vocabulary to unlock authentic texts.",
      fullDesc: "A structured, beginner-friendly approach based on Al-Ajrumiyyah and essential linguistic paradigms, enabling students to read vowelized texts and understand Quranic sentence structure.",
      semesters: [
        {
          semester: 1,
          title: "Introduction to Nahw: The Parts of Speech & I'rab",
          modules: [
            { 
              id: "arb-1-1", 
              title: "The Definition of Speech (Al-Kalam) & Its Three Types", 
              duration: "45 mins", 
              videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", 
              completed: false, 
              description: "Distinguishing between Ism (Noun), Fi'l (Verb), and Harf (Particle) through their distinct linguistic markers.",
              toaflFocus: "Direct grammatical drill on signs of Tanween, Alif-Lam, Kasrah, and past/present markers (قد، السين، سوف).",
              toeflFocus: "Linguistic syntax analysis, morphological categorization, and grammatical parsing."
            }
          ]
        }
      ]
    }
  ],

  // Comprehensive Quizzes (Subject, TOAFL Arabic Immersion, TOEFL Academic English)
  quizzes: {
    // Standard Subject Quizzes
    "aqd-1-1": {
      id: "aqd-1-1",
      type: "subject",
      title: "Aqeedah 101: Foundations of Islamic Creed",
      subject: "Aqeedah",
      badge: "Core Subject Test",
      questions: [
        {
          id: 1,
          question: "What are the primary sources of authentic Islamic Aqeedah?",
          options: [
            "The Quran and authentic Sunnah according to the understanding of the Sahabah",
            "Philosophical reasoning and personal mystical intuition",
            "Cultural customs and majority public opinion",
            "Modern speculative theories only"
          ],
          correctIndex: 0,
          explanation: "In orthodox Islamic creed, beliefs are derived solely from divine revelation (the Noble Quran and the authentic Sunnah of the Prophet ﷺ) understood through the methodology of the pious predecessors (Salaf us-Salih)."
        },
        {
          id: 2,
          question: "Which category of Tawheed signifies singling out Allah alone in all acts of worship?",
          options: [
            "Tawheed ar-Ruboobiyyah",
            "Tawheed al-Uloohiyyah (or Ibadah)",
            "Tawheed al-Asma' wa's-Sifat",
            "Tawheed al-Kawn"
          ],
          correctIndex: 1,
          explanation: "Tawheed al-Uloohiyyah means directing all forms of worship—such as prayer, fasting, supplication, vows, hope, and fear—to Allah alone without associating partners."
        },
        {
          id: 3,
          question: "What is the consequence of having corrupt or invalid Aqeedah?",
          options: [
            "Actions may become nullified and void in the sight of Allah",
            "It only affects worldly matters like trade",
            "It has no bearing on spiritual salvation",
            "It only changes cultural habits"
          ],
          correctIndex: 0,
          explanation: "Sound creed is the prerequisite for the acceptance of all good deeds, as Allah states in Surah Az-Zumar: 'If you should associate [anything with Allah], your work would surely become worthless.'"
        }
      ]
    },

    // TOAFL Arabic Immersion Test for Chapter 1
    "toafl-aqd-1-1": {
      id: "toafl-aqd-1-1",
      type: "toafl",
      title: "TOAFL Arabic Immersion: Chapter 1 (Aqeedah Lexicon & Grammar)",
      subject: "Arabic Proficiency (TOAFL)",
      badge: "TOAFL Arabic Mastery • 600 Points Scale",
      targetLevel: "Level B1 / Classical Arabic",
      questions: [
        {
          id: 1,
          question: "ما هو الجذر اللغوي (Root) لكلمة «العَقِيدَةُ»، وما معناها الأصلي في لسان العرب؟",
          options: [
            "الجذر (ع-ق-د) ومعناه: الشَّدُّ والربطُ والإحكامُ والتوثيقُ الجازم",
            "الجذر (ع-ق-ل) ومعناه: التفكير الذهني فقط",
            "الجذر (ق-ع-د) ومعناه: الجلوس والاستقرار",
            "الجذر (ع-د-د) ومعناه: الحساب والإحصاء"
          ],
          correctIndex: 0,
          explanation: "العقيدة مأخوذة من العَقْد، وهو نقيض الحَلّ، وتدل على الشد والربط بإحكام، ثم استُعملت في الحكم الذهني الجازم الذي لا يتطرق إليه شك."
        },
        {
          id: 2,
          question: "في جملة: «إِنَّ التَّوْحِيدَ أَصْلُ الأَعْمَالِ الصَّالِحَةِ»، ما هو الإعراب الصحيح لكلمة «التَّوْحِيدَ»؟",
          options: [
            "اسم «إِنَّ» منصوب وعلامة نصبه الفتحة الظاهرة على آخره",
            "خبر «إِنَّ» مرفوع وعلامة رفعه الضمة",
            "فاعل مرفوع وعلامة رفعه الضمة",
            "مضاف إليه مجرور وعلامة جره الكسرة"
          ],
          correctIndex: 0,
          explanation: "الحرف الناسخ «إنّ» يدخل على المبتدأ والخبر فينصب المبتدأ ويسمى اسمها (التوحيدَ) ويرفع الخبر (أصلُ)."
        },
        {
          id: 3,
          question: "اختر المفردة المناسبة لملء الفراغ: «مَنْهَجُ السَّلَفِ الصَّالِحِ يَقُومُ عَلَى الِاتِّبَاعِ وَنَبْذِ .......»",
          options: [
            "الابْتِدَاعِ (Innovation in religion)",
            "الإِحْسَانِ (Spiritual excellence)",
            "التَّعَلُّمِ (Seeking knowledge)",
            "الإِخْلاصِ (Sincerity)"
          ],
          correctIndex: 0,
          explanation: "الابتداع هو إحداث ما ليس من الدين فيه، ومنهج السلف يقوم على لزوم السنة والاتباع وترك البدع."
        }
      ]
    },

    // TOEFL Academic English Test for Chapter 1
    "toefl-aqd-1-1": {
      id: "toefl-aqd-1-1",
      type: "toefl",
      title: "TOEFL Academic English: Islamic Creed Discourse",
      subject: "Academic English (TOEFL)",
      badge: "TOEFL Academic Test • 120 Points Scale",
      targetLevel: "Academic CEFR B2/C1",
      questions: [
        {
          id: 1,
          question: "Read the passage and choose the best synonym for 'UNCOMPROMISING' as used in context: 'The Islamic formulation of Tawheed presents an uncompromising affirmation of Divine Oneness, entirely transcending mythological anthropomorphism.'",
          options: [
            "Rigorous / Absolute",
            "Ambiguous",
            "Flexible",
            "Temporary"
          ],
          correctIndex: 0,
          explanation: "In scholarly academic English, 'uncompromising' denotes steadfast, absolute adherence without dilution or concession."
        },
        {
          id: 2,
          question: "Which of the following sentences adheres to correct academic syntax and theological nomenclature?",
          options: [
            "Orthodox Islamic epistemology maintains that divine revelation constitutes the foundational source for metaphysical tenets.",
            "Orthodox Islamic epistemologies maintains that divine revelation constituting the foundational source.",
            "Orthodox Islamic epistemology maintain that divine revelations are source metaphysical tenet.",
            "Orthodox Islamic epistemological maintain revelations constituting foundational source."
          ],
          correctIndex: 0,
          explanation: "Option A displays flawless subject-verb agreement ('epistemology maintains'), correct subordinate clause structure ('that revelation constitutes...'), and accurate academic terminology."
        },
        {
          id: 3,
          question: "Identify the logical connection: In the phrase 'Divine transcendence is affirmed; consequently, no created entity can share in Allah's essential attributes', the word 'CONSEQUENTLY' indicates:",
          options: [
            "A causal deduction / logical result",
            "A chronological contradiction",
            "A concession contrary to expectation",
            "A speculative hypothesis"
          ],
          correctIndex: 0,
          explanation: "'Consequently' functions as a transitional adverb indicating a direct cause-and-effect logical deduction."
        }
      ]
    },

    // Fiqh Quizzes
    "fqh-1-1": {
      id: "fqh-1-1",
      type: "subject",
      title: "Fiqh 101: Quiz on Purification & Wudu",
      subject: "Fiqh",
      badge: "Core Subject Test",
      questions: [
        {
          id: 1,
          question: "Which of the following waters is pure and purifying (Tahoor) for ritual ablution?",
          options: [
            "Natural rainwater, well water, sea water, and snowmelt",
            "Tea, fruit juice, or perfumed water",
            "Water that has changed color, smell, or taste due to filth (Najasah)",
            "Boiled medicine liquids"
          ],
          correctIndex: 0,
          explanation: "Natural unadulterated water from rain, wells, seas, rivers, and springs is classified as 'Tahoor' (pure in itself and capable of purifying other things)."
        },
        {
          id: 2,
          question: "Which of the following is an obligatory pillar (Fard) of Wudu mentioned in Surah Al-Ma'idah (5:6)?",
          options: [
            "Washing the face, washing arms to the elbows, wiping the head, and washing feet to the ankles",
            "Brushing teeth with Miswak three times",
            "Reciting Dua after finishing ablution",
            "Wiping the back of the neck"
          ],
          correctIndex: 0,
          explanation: "Surah Al-Ma'idah verse 6 explicitly outlines the four pillars: washing the face, washing the forearms including elbows, wiping over the head, and washing feet to the ankles."
        }
      ]
    },

    "toafl-fqh-1-1": {
      id: "toafl-fqh-1-1",
      type: "toafl",
      title: "TOAFL Arabic Immersion: Fiqh of Purification (الطهَارَة)",
      subject: "Arabic Proficiency (TOAFL)",
      badge: "TOAFL Arabic Mastery",
      targetLevel: "Level B1/B2",
      questions: [
        {
          id: 1,
          question: "ما الفرق اللغوي والفقهي بين «المَاء الطَّاهِر» و «المَاء الطَّهُور» في كتب الفقه؟",
          options: [
            "الطَّهُور: طاهرٌ في ذاتِهِ مُطَهِّرٌ لغيره، أمَّا الطَّاهِر: طاهرٌ في ذاتِهِ غيرُ مُطَهِّرٍ لغيره",
            "الطَّهُور: ماء نجس، والطَّاهِر: ماء صالح للشرب فقط",
            "لا يوجد أي فرق بينهما لغوياً أو فقهياً",
            "الطَّاهِر: ماء البحر، والطَّهُور: ماء الورد"
          ],
          correctIndex: 0,
          explanation: "صيغة (فَعُول) في (طَهُور) تفيد التعدية والمبالغة، فدلّ على أنه مطهّر لغيره رافع للحدث."
        },
        {
          id: 2,
          question: "ما هو جمع كلمة «خُفّ» (Leather sock used for wiping in Wudu)?",
          options: [
            "خِفَاف أو أَخْفَاف",
            "خُفَفَاء",
            "أَخْوَاف",
            "خُفُوفَات"
          ],
          correctIndex: 0,
          explanation: "يجمع الخُف في لغة العرب على خِفاف وأخفاف."
        }
      ]
    },

    "toefl-fqh-1-1": {
      id: "toefl-fqh-1-1",
      type: "toefl",
      title: "TOEFL Academic English: Islamic Jurisprudence & Ritual Purity",
      subject: "Academic English (TOEFL)",
      badge: "TOEFL Academic Test",
      targetLevel: "Academic CEFR B2",
      questions: [
        {
          id: 1,
          question: "Complete the sentence with the appropriate academic terminology: 'Islamic jurisprudence categorizes legal rulings into primary obligations (Wajib), recommendations (Mandub), permissions (Mubah), _______ actions (Makruh), and outright prohibitions (Haram).'",
          options: [
            "discouraged / detestable",
            "inconsequential",
            "unforgivable",
            "compulsory"
          ],
          correctIndex: 0,
          explanation: "In academic Islamic studies in English, 'Makruh' is translated as 'discouraged', 'disliked', or 'abominable without sanction'."
        }
      ]
    },

    // Seerah Quizzes
    "srh-1-1": {
      id: "srh-1-1",
      type: "subject",
      title: "Seerah 101: Arabia & The Early Life of the Prophet ﷺ",
      subject: "Seerah",
      badge: "Core Subject Test",
      questions: [
        {
          id: 1,
          question: "To which noble tribe and lineage did Prophet Muhammad ﷺ belong?",
          options: [
            "Banu Hashim from the Quraysh, descendants of Prophet Isma'il (peace be upon him)",
            "Banu Umayyah from the Romans",
            "Banu Aus from Yathrib",
            "Banu Tamim from Persia"
          ],
          correctIndex: 0,
          explanation: "The Prophet Muhammad ﷺ was born into the noble clan of Banu Hashim within the Quraysh tribe, tracing his honorable lineage directly back to Prophet Isma'il and Ibrahim (peace be upon them)."
        },
        {
          id: 2,
          question: "What title did the people of Makkah bestow upon the Prophet ﷺ even before his prophethood?",
          options: [
            "As-Sadiq Al-Ameen (The Truthful and Trustworthy)",
            "Al-Malik (The King)",
            "Al-Hakim (The Philosopher)",
            "Ash-Sha'ir (The Poet)"
          ],
          correctIndex: 0,
          explanation: "Known for impeccable honesty, justice, and purity of character, the Quraysh universally referred to him as 'As-Sadiq Al-Ameen'."
        }
      ]
    }
  },

  learningPathSteps: [
    {
      stepNumber: "01",
      title: "Select Language & Register",
      description: "Create your student account for free and choose your preferred language track (Arabic, English, French, Spanish).",
      icon: "languages"
    },
    {
      stepNumber: "02",
      title: "Access Study Materials",
      description: "Download verified textbooks, lesson notes, and bilingual TOAFL/TOEFL vocabulary guides.",
      icon: "books"
    },
    {
      stepNumber: "03",
      title: "Attend Lectures & Chapter Immersion",
      description: "Watch recorded scholar lectures, followed immediately by TOAFL Arabic & TOEFL English assessments.",
      icon: "video"
    },
    {
      stepNumber: "04",
      title: "Progressive Proficiency Milestones",
      description: "Advance your language scores every chapter, moving from Level A1 to C1 Classical fluency.",
      icon: "exam"
    },
    {
      stepNumber: "05",
      title: "Dual-Accredited Certificate",
      description: "Graduate with an authenticated Buana Academy Certificate complete with official TOAFL & TOEFL scores by Buana Studios.",
      icon: "certificate"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Fatima Al-Mansoor",
      country: "Algeria",
      flag: "dz",
      avatar: "female",
      quote: "The immersive TOAFL Arabic testing after every single chapter transformed my classical Arabic reading. By the time I reached Semester 2, I could read classical texts with zero hesitation!"
    },
    {
      id: 2,
      name: "Mohammad Ibrahim",
      country: "Egypt",
      flag: "eg",
      avatar: "male",
      quote: "The dual-language TOEFL track gave me the academic vocabulary to teach and present Islamic jurisprudence in English to international audiences. Buana Studios created a true masterpiece."
    },
    {
      id: 3,
      name: "Abu Bakr Conteh",
      country: "Sierra Leone",
      flag: "sl",
      avatar: "male",
      quote: "Alhamdulillah! The structured testing after each lesson built my grammar and confidence step-by-step. My TOAFL score jumped from 320 to 560 upon graduating!"
    },
    {
      id: 4,
      name: "Rahma Henderson",
      country: "Canada",
      flag: "ca",
      avatar: "female",
      quote: "As a native English speaker in Toronto, having both the classical Arabic TOAFL drill and the academic TOEFL writing assessments allowed me to excel beyond my expectations."
    },
    {
      id: 5,
      name: "Hamid Bello",
      country: "Nigeria",
      flag: "ng",
      avatar: "male",
      quote: "The immediate testing of roots, i'rab, and English theological concepts after every lecture makes the knowledge stick forever. A truly revolutionary learning experience!"
    },
    {
      id: 6,
      name: "Noha El-Sayed",
      country: "Egypt",
      flag: "eg",
      avatar: "female",
      quote: "I graduated not only with deep knowledge of the 7 core subjects, but with certified proof of my Arabic and English proficiency recognized worldwide."
    }
  ],

  faqs: [
    {
      question: "How does the immersive TOAFL & TOEFL testing work after each chapter?",
      answer: "Every lecture chapter in the Buana Academy curriculum is paired with three sequential checks: (1) Core Subject Knowledge Check, (2) TOAFL Classical Arabic Immersion (testing root words, grammar/i'rab, and comprehension), and (3) TOEFL Academic English (testing theological terminology and syntax). This ensures you build fluency continuously throughout your 2-year journey."
    },
    {
      question: "What is TOAFL?",
      answer: "TOAFL stands for 'Test of Arabic as a Foreign Language'. It is the standardized benchmark assessing classical and modern standard Arabic proficiency across reading, morphology (Sarf), syntax (Nahw), and vocabulary."
    },
    {
      question: "Will my TOAFL and TOEFL scores appear on my graduation certificate?",
      answer: "Yes! Your final official Graduation Certificate from Buana Academy, authenticated by Buana Studios, includes verified score endorsements for both your TOAFL Arabic Mastery and TOEFL Academic English Proficiency."
    },
    {
      question: "Is Buana Academy completely free?",
      answer: "Yes, Buana Academy's 2-year program—including all lectures, TOAFL/TOEFL testing modules, e-books, and authenticated certificates—is 100% free of charge, brought to you by Buana Studios (http://buana.studio)."
    },
    {
      question: "Can I start as a complete beginner in Arabic and English?",
      answer: "Absolutely! Semester 1 begins at foundational Level A1 with bilingual English/Arabic explanations, and progressively elevates your fluency to Level B2/C1 by the end of Semester 4."
    }
  ],

  demoStudents: [
    {
      email: "student.male@buana-studios.com",
      password: "password123",
      name: "Zayd Al-Harithi",
      gender: "male",
      avatar: "male",
      semester: 1,
      enrolledYear: "2026",
      studentId: "BUANA-2026-M8492",
      progressPercent: 35,
      completedLessons: ["aqd-1-1", "fqh-1-1"],
      quizScores: { 
        "aqd-1-1": 100, 
        "toafl-aqd-1-1": 95, 
        "toefl-aqd-1-1": 100,
        "fqh-1-1": 100 
      },
      toaflScore: 540, // out of 600
      toeflScore: 108, // out of 120
      languageLevel: "CEFR B2 (Upper-Intermediate)"
    },
    {
      email: "student.female@buana-studios.com",
      password: "password123",
      name: "Aisha Al-Ansari",
      gender: "female",
      avatar: "female",
      semester: 2,
      enrolledYear: "2025",
      studentId: "BUANA-2025-F3219",
      progressPercent: 78,
      completedLessons: ["aqd-1-1", "aqd-1-2", "aqd-1-3", "fqh-1-1", "fqh-1-2", "srh-1-1", "tfs-1-1"],
      quizScores: { 
        "aqd-1-1": 100, 
        "toafl-aqd-1-1": 100,
        "toefl-aqd-1-1": 100,
        "fqh-1-1": 100, 
        "srh-1-1": 95 
      },
      toaflScore: 585, // out of 600
      toeflScore: 116, // out of 120
      languageLevel: "CEFR C1 (Advanced Scholarly)"
    }
  ]
};

// Aliases for compatibility
if (typeof window !== "undefined") {
  window.BUANA_DATA = BUANA_DATA;
  window.ZAD_DATA = BUANA_DATA;
}
