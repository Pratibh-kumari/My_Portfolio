export interface ProjectChart {
  src: string;
  alt: string;
  caption: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  tag: string;
  summary: string;
  metric: string;
  bullets: string[];
  charts?: ProjectChart[];
  repoUrl?: string;
  reportUrl?: string;
  reportLabel?: string;
}

export interface MoreProject {
  id: string;
  title: string;
  summary: string;
  repoUrl?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  type: string;
  href: string;
  isNotebook?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
}

export const portfolioData = {
  profile: {
    name: 'Pratibha Kumari',
    subtitle: 'Cybersecurity & DFIR | B.Tech CSE, Rashtriya Raksha University',
    intro:
      'Building deterministic forensics tools, ML-based threat detectors, and tamper-evident hardware systems.',
    links: {
      github: 'https://github.com/Pratibh-kumari',
      linkedin: 'https://www.linkedin.com/in/pra169542bb/',
      tryhackme: 'https://tryhackme.com/p/ANUPAMSAH7072',
    },
    highlights: [
      'TryHackMe Top 15%',
      "CRAFTHON '26 1st Runner-Up",
      "SIH '26 Finalist",
      '2× IEEE Reports',
    ],
  },

  featuredProjects: [
    {
      id: 'forensiq',
      title: 'ForensiQ',
      tag: 'DFIR · Python',
      summary: 'Deterministic image forensics, steganography & 7-stage CTF toolkit.',
      metric: '7-Stage Pipeline',
      bullets: [
        'Automates EXIF metadata extraction, Error Level Analysis (ELA), LSB steganography, and noise residuals.',
        'Generates deterministic forensic reports for rapid digital evidence triage and CTF workflows.',
      ],
      repoUrl: 'https://github.com/Pratibh-kumari/ForensiQ',
    },
    {
      id: 'threatlens-ai',
      title: 'ThreatLens AI',
      tag: 'Malware · ML',
      summary:
        'PE malware classification & threat detection combining YARA, VirusTotal & LightGBM.',
      metric: '99.77% accuracy',
      bullets: [
        'Evaluated on the BODMAS PE dataset with 0.13% false positive rate across 9 malware families.',
        'Pairs LightGBM static feature scoring with YARA signature rules and VirusTotal IOC enrichment.',
      ],
      reportUrl: '/reports/ThreatLens_AI_IEEE_Report.docx',
      reportLabel: 'IEEE Report',
    },
    {
      id: 'phishing-detection',
      title: 'Phishing Email Detection',
      tag: 'IICT · NLP',
      summary: '53,964 emails analyzed with TF-IDF + structural signals.',
      metric: '98.23% acc',
      bullets: [
        'Combines TF-IDF text vectorization with 6 structural email signals (F1 = 0.983) using Random Forest.',
        'Benchmarked against Logistic Regression, Linear SVM, and Naive Bayes across 53,964 emails.',
      ],
      charts: [
        {
          src: '/assets/phishing-detection/confusion_matrices.webp',
          alt: 'Phishing detection confusion matrices',
          caption: 'Model confusion matrices across 53,964 emails',
        },
        {
          src: '/assets/phishing-detection/feature_importance.webp',
          alt: 'Phishing detection feature importance',
          caption: 'Top structural & TF-IDF feature importances',
        },
      ],
      reportUrl: '/reports/IEEE_Phishing_Detection_Report.pdf',
      reportLabel: 'IEEE Report',
    },
    {
      id: 'fake-news-detection',
      title: 'Fake News Detection',
      tag: 'IICT · NLP',
      summary: 'End-to-end ISOT classification benchmark on 39,105 articles.',
      metric: '99.58% acc',
      bullets: [
        'Random Forest achieved 99.58% accuracy (F1 = 0.996) on 39,105 cleaned ISOT news articles.',
        'Compared parametric vs. non-parametric classifiers (RF, Logistic Regression, KNN, Neural Net).',
      ],
      charts: [
        {
          src: '/assets/fake-news/model_comparison.webp',
          alt: 'Fake news model comparison chart',
          caption: 'Classifier accuracy & F1 benchmark comparison',
        },
        {
          src: '/assets/fake-news/confusion_matrix_RandomForest.webp',
          alt: 'Random Forest confusion matrix',
          caption: 'Random Forest confusion matrix (99.58% accuracy)',
        },
        {
          src: '/assets/fake-news/eda_class_balance.webp',
          alt: 'ISOT dataset class balance',
          caption: 'ISOT corpus class distribution (39,105 articles)',
        },
        {
          src: '/assets/fake-news/eda_word_count.webp',
          alt: 'ISOT word count distribution',
          caption: 'Article word-count exploratory analysis',
        },
      ],
      reportUrl: '/reports/Fake_News_Detection_Project_Report.pdf',
      reportLabel: 'Report',
    },
    {
      id: 'armourtrack',
      title: 'ArmourTrack',
      tag: "CRAFTHON '26 · 1st Runner-Up",
      summary: 'Tamper-evident ESP32 asset ledger with RFID, GPS & RSA-signed QR.',
      metric: '484 Participants',
      bullets: [
        'Anchors physical asset custody using ESP32, MFRC522 RFID, GPS coordinates, and RSA-signed QR tags.',
        'Awarded 1st Runner-Up at IEEE-sponsored CRAFTHON 2026 among 484 participants.',
      ],
    },
    {
      id: 'trishuli',
      title: 'Trishuli',
      tag: "SIH '26 · Top 10",
      summary: 'Low-cost ESP8266 mesh mine-subsidence early warning system.',
      metric: '~₹1,100/node',
      bullets: [
        'Engineered an underground mesh sensor node with MPU6050 tilt/vibration sensing at ~₹1,100 per unit.',
        'Top 10 Finalist in Smart India Hackathon 2026 (PS 26025) among ~400 competing teams.',
      ],
      repoUrl: 'https://github.com/Pratibh-kumari/Trishuli',
      reportUrl: '/reports/Trishuli_BOM_and_Feasibility_Combined.pptx',
      reportLabel: 'Deck',
    },
  ] satisfies FeaturedProject[],

  moreProjects: [
    {
      id: 'secure-pos',
      title: 'Secure POS',
      summary: 'Hardware-hardened payment terminal security prototype.',
    },
    {
      id: 'vault-sos',
      title: 'Vault-SOS',
      summary: 'Offline ESP8266 SOS node with anti-DDoS.',
      repoUrl: 'https://github.com/Pratibh-kumari/-Vault-SOS',
    },
    {
      id: 'smart-gate',
      title: 'Smart Gate',
      summary: 'QR-based campus visitor approval and dashboard.',
      repoUrl: 'https://github.com/Pratibh-kumari/Smart-gate',
    },
    {
      id: 'travelio',
      title: 'Travelio',
      summary: 'Multilingual AI transport assistant and chatbot.',
      repoUrl: 'https://github.com/Pratibh-kumari/Travelio',
    },
    {
      id: 'greenwave',
      title: 'GreenWave',
      summary: 'Vision-guided emergency vehicle traffic corridor.',
      repoUrl: 'https://github.com/Pratibh-kumari/GreenWave',
    },
    {
      id: 'drug-toxicity',
      title: 'Drug Toxicity',
      summary: 'Molecular descriptor ML toxicity prediction pipeline.',
      repoUrl: 'https://github.com/Pratibh-kumari/Drug-Toxicity-Predictor-AI',
    },
    {
      id: 'library-management',
      title: 'Library Management',
      summary: 'Java desktop GUI for library inventory CRUD.',
      repoUrl: 'https://github.com/Pratibh-kumari/Library-_management',
    },
  ] satisfies MoreProject[],

  reports: [
    {
      id: 'threatlens-report',
      title: 'ThreatLens AI IEEE Report',
      type: 'IEEE Report · DOCX',
      href: '/reports/ThreatLens_AI_IEEE_Report.docx',
    },
    {
      id: 'phishing-report',
      title: 'Phishing Email Detection IEEE Report',
      type: 'IEEE Report · PDF',
      href: '/reports/IEEE_Phishing_Detection_Report.pdf',
    },
    {
      id: 'fake-news-report',
      title: 'Fake News Detection Report',
      type: 'Project Report · PDF',
      href: '/reports/Fake_News_Detection_Project_Report.pdf',
    },
    {
      id: 'trishuli-deck',
      title: 'Trishuli BOM & Feasibility Deck',
      type: 'Presentation · PPTX',
      href: '/reports/Trishuli_BOM_and_Feasibility_Combined.pptx',
    },
    {
      id: 'phishing-notebook',
      title: 'Phishing Detection Colab Notebook',
      type: 'Notebook Export · PDF',
      href: '/reports/Phishing_Detection_Notebook.pdf',
      isNotebook: true,
    },
    {
      id: 'fake-news-notebook',
      title: 'Fake News Detection Colab Notebook',
      type: 'Notebook Export · PDF',
      href: '/reports/Fake_News_Notebook.pdf',
      isNotebook: true,
    },
  ] satisfies ReportItem[],

  experience: [
    {
      id: 'vicytech',
      organization: 'VicyTech',
      role: 'Cybersecurity Analyst Intern (DFIR)',
      period: 'Aug 2026 – Feb 2027',
      summary:
        'Digital forensics triage, IOC correlation, and incident investigation workflows.',
    },
    {
      id: 'iict',
      organization: 'IICT, New Delhi',
      role: 'AI & ML Intern',
      period: 'Jun – Jul 2026',
      summary:
        'Built and benchmarked NLP phishing and fake-news detection pipelines with IEEE reporting.',
    },
    {
      id: 'infosys',
      organization: 'Infosys Springboard 7.0',
      role: 'AI/ML Intern (Selected, pending verification)',
      period: 'Oct 2026',
      summary:
        'Selected for Batch 5 AI/ML internship track following foundational coursework.',
    },
  ] satisfies ExperienceItem[],

  ctfStrip: ['TryHackMe Top 15% (30 rooms)', 'Hackverse CTF', 'Trivarna 2.0 CTF'],

  education: [
    {
      degree: 'B.Tech CSE (Cybersecurity)',
      institution: 'Rashtriya Raksha University, Gandhinagar',
      period: '2025 – 2028',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: "Govt. Women's Polytechnic, Muzaffarpur",
      period: '8.89 CGPA',
    },
  ],

  coreSkills: [
    'Digital Forensics (DFIR)',
    'IOC Triage',
    'YARA',
    'Wireshark',
    'Burp Suite',
    'Nmap',
    'Python',
    'LightGBM',
    'Scikit-learn',
    'TF-IDF / NLP',
    'ESP32 / ESP8266',
    'Linux',
    'Git',
  ],
};
