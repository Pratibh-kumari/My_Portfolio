export interface ProjectChart {
  src: string;
  alt: string;
  caption: string;
}

export type ProjectCategory =
  | 'Security & DFIR'
  | 'AI / ML'
  | 'IoT & Hardware'
  | 'Web & Software';

export interface FeaturedProject {
  id: string;
  title: string;
  tag: string;
  category: ProjectCategory;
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
  category: ProjectCategory;
  summary: string;
  repoUrl?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  type: string;
  ext: 'PDF' | 'DOCX' | 'PPTX';
  href: string;
  isNotebook?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface MilestoneItem {
  title: string;
  detail: string;
  badge: string;
  image?: string;
}

export const portfolioData = {
  profile: {
    name: 'Pratibha Kumari',
    brand: 'Pratibha',
    subtitle: 'Cybersecurity & DFIR | B.Tech CSE, Rashtriya Raksha University',
    intro:
      'Building deterministic forensics tools, ML-based threat detectors, and tamper-evident hardware systems.',
    aboutNarrative:
      'I am pursuing a B.Tech in Computer Science & Engineering (Cyber Security) at Rashtriya Raksha University, Gandhinagar (2025–2028), following a Diploma in CSE from Govt. Women’s Polytechnic, Muzaffarpur (8.89 CGPA). My work bridges Digital Forensics & Incident Response (DFIR) at VicyTech, ML-driven threat detection pipelines developed during my AI & ML internship at IICT New Delhi, and tamper-evident embedded security systems for national hackathons.',
    links: {
      github: 'https://github.com/Pratibh-kumari',
      linkedin: 'https://www.linkedin.com/in/pra169542bb/',
      tryhackme: 'https://tryhackme.com/p/ANUPAMSAH7072',
      featuredPost: 'https://www.linkedin.com/feed/update/urn:li:share:7443700798217203713/',
      existingPortfolio: 'https://pratibhaportfolio-six.vercel.app',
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
      category: 'Security & DFIR',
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
      category: 'Security & DFIR',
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
      category: 'AI / ML',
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
      category: 'AI / ML',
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
      category: 'IoT & Hardware',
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
      category: 'IoT & Hardware',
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
      category: 'Security & DFIR',
      summary: 'Hardware-hardened payment terminal security prototype.',
    },
    {
      id: 'vault-sos',
      title: 'Vault-SOS',
      category: 'IoT & Hardware',
      summary: 'Offline ESP8266 SOS node with anti-DDoS.',
      repoUrl: 'https://github.com/Pratibh-kumari/-Vault-SOS',
    },
    {
      id: 'smart-gate',
      title: 'Smart Gate',
      category: 'Web & Software',
      summary: 'QR-based campus visitor approval and dashboard.',
      repoUrl: 'https://github.com/Pratibh-kumari/Smart-gate',
    },
    {
      id: 'travelio',
      title: 'Travelio',
      category: 'AI / ML',
      summary: 'Multilingual AI transport assistant and chatbot.',
      repoUrl: 'https://github.com/Pratibh-kumari/Travelio',
    },
    {
      id: 'greenwave',
      title: 'GreenWave',
      category: 'IoT & Hardware',
      summary: 'Vision-guided emergency vehicle traffic corridor.',
      repoUrl: 'https://github.com/Pratibh-kumari/GreenWave',
    },
    {
      id: 'drug-toxicity',
      title: 'Drug Toxicity',
      category: 'AI / ML',
      summary: 'Molecular descriptor ML toxicity prediction pipeline.',
      repoUrl: 'https://github.com/Pratibh-kumari/Drug-Toxicity-Predictor-AI',
    },
    {
      id: 'library-management',
      title: 'Library Management',
      category: 'Web & Software',
      summary: 'Java desktop GUI for library inventory CRUD.',
      repoUrl: 'https://github.com/Pratibh-kumari/Library-_management',
    },
  ] satisfies MoreProject[],

  reports: [
    {
      id: 'threatlens-report',
      title: 'ThreatLens AI IEEE Report',
      type: 'IEEE Technical Report',
      ext: 'DOCX',
      href: '/reports/ThreatLens_AI_IEEE_Report.docx',
    },
    {
      id: 'phishing-report',
      title: 'Phishing Email Detection IEEE Report',
      type: 'IEEE Research Report',
      ext: 'PDF',
      href: '/reports/IEEE_Phishing_Detection_Report.pdf',
    },
    {
      id: 'fake-news-report',
      title: 'Fake News Detection Project Report',
      type: 'IICT Internship Report',
      ext: 'PDF',
      href: '/reports/Fake_News_Detection_Project_Report.pdf',
    },
    {
      id: 'trishuli-deck',
      title: 'Trishuli BOM & Feasibility Deck',
      type: 'SIH 2026 Architecture & BOM',
      ext: 'PPTX',
      href: '/reports/Trishuli_BOM_and_Feasibility_Combined.pptx',
    },
    {
      id: 'phishing-notebook',
      title: 'Phishing Detection Colab Notebook',
      type: 'Model Training Export',
      ext: 'PDF',
      href: '/reports/Phishing_Detection_Notebook.pdf',
      isNotebook: true,
    },
    {
      id: 'fake-news-notebook',
      title: 'Fake News Detection Colab Notebook',
      type: 'Model Training Export',
      ext: 'PDF',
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
      location: 'Remote / Gandhinagar',
      summary:
        'Digital forensics triage, IOC correlation, and incident investigation workflows.',
    },
    {
      id: 'iict',
      organization: 'IICT, New Delhi',
      role: 'AI & ML Intern',
      period: 'Jun – Jul 2026',
      location: 'New Delhi',
      summary:
        'Built and benchmarked NLP phishing (98.23%) and fake-news (99.58%) detection pipelines with IEEE reporting.',
    },
    {
      id: 'infosys',
      organization: 'Infosys Springboard 7.0',
      role: 'AI/ML Intern (Selected, pending verification)',
      period: 'Oct 2026',
      location: 'Batch 5',
      summary:
        'Selected for Batch 5 AI/ML internship track following foundational coursework.',
    },
  ] satisfies ExperienceItem[],

  ctfStrip: ['TryHackMe Top 15% (30 rooms)', 'Hackverse CTF', 'Trivarna 2.0 CTF'],

  education: [
    {
      degree: 'B.Tech. in CSE (Cybersecurity)',
      institution: 'Rashtriya Raksha University, Gandhinagar',
      period: '7.05 SGPA · 2025 – 2028',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: "Govt. Women's Polytechnic, Muzaffarpur, Bihar",
      period: '8.89 CGPA · 2022 – 2025',
    },
    {
      degree: 'Secondary School (Class X)',
      institution: 'BSEB, Bihar',
      period: '88% · 2022',
    },
  ],

  skillGroups: [
    {
      id: 'dfir',
      title: 'Cybersecurity & DFIR',
      skills: [
        'Digital Forensics (DFIR)',
        'IOC Triage',
        'YARA Rules',
        'Wireshark',
        'Burp Suite',
        'Nmap',
        'OWASP ZAP',
        'OSINT',
      ],
    },
    {
      id: 'aiml',
      title: 'AI / Machine Learning',
      skills: [
        'LightGBM',
        'Scikit-learn',
        'TF-IDF & NLP',
        'Pandas & NumPy',
        'Matplotlib',
        'SHAP',
        'RDKit',
      ],
    },
    {
      id: 'dev',
      title: 'Programming & Web',
      skills: ['Python', 'C', 'Java', 'TypeScript', 'React', 'FastAPI', 'SQL', 'Git'],
    },
    {
      id: 'hardware',
      title: 'Hardware, Systems & OT',
      skills: [
        'Linux & Windows',
        'TCP/IP & DNS',
        'Cisco Packet Tracer',
        'ESP32 / ESP8266',
        'RFID / GPS / LoRa',
        'OT / ICS Basics',
      ],
    },
  ] satisfies SkillGroup[],

  certifications: [
    { title: 'Cybersecurity: Ethical Hacking Workshop', issuer: 'IIT Gandhinagar · 2026' },
    {
      title: 'Cybersecurity Essentials & Intro to Cybersecurity',
      issuer: 'Cisco Networking Academy',
    },
    {
      title: 'IT Essentials & Intro to Packet Tracer',
      issuer: 'Cisco Networking Academy',
    },
    { title: 'Summer Internship in AI & ML', issuer: 'IICT, New Delhi · Jul 2026' },
    { title: 'AI, Generative AI & Deep Learning', issuer: 'Infosys Springboard · 2026' },
    { title: 'Industrial Automation & DBMS', issuer: 'IIT Patna / Scaler · 2025' },
  ] satisfies CertificationItem[],

  milestones: [
    {
      title: '1st Runner-Up (484 Participants) for ArmourTrack • IEEE CRAFTHON 2026',
      detail: 'Tamper-evident ESP32 asset custody system with RFID, GPS & RSA-signed QR.',
      badge: 'CRAFTHON 2026',
    },
    {
      title: 'SIH 2026 Top 10 Finalist (~400 Participants) • Trishuli Early Warning',
      detail: 'Low-cost ESP8266 mesh mine-subsidence monitoring system (~₹1,100/node).',
      badge: 'SIH 2026 · PS 26025',
    },
    {
      title: "HackTheSpring '26 • 3rd Rank (80 Teams) at GEC Gandhinagar",
      detail: 'Secure POS System — hardware-hardened payment terminal prototype.',
      badge: '3RD RANK · 2026',
    },
    {
      title: 'National Showcase Selection • GreenWave at Bharat Mandapam (2026)',
      detail: 'AI-driven emergency traffic corridor using computer vision & IoT.',
      badge: 'BHARAT MANDAPAM',
    },
    {
      title: 'Fake News Detection • 99.58% Accuracy (F1 = 0.996) at IICT New Delhi',
      detail: 'Random Forest benchmark across 39,105 cleaned ISOT articles.',
      badge: 'IICT · NLP',
      image: '/assets/fake-news/model_comparison.webp',
    },
    {
      title: 'Phishing Email Detection • 98.23% Accuracy (F1 = 0.983) at IICT',
      detail: 'TF-IDF + 6 structural features evaluated on 53,964 emails.',
      badge: 'IICT · IEEE REPORT',
      image: '/assets/phishing-detection/confusion_matrices.webp',
    },
    {
      title: 'Winner • Smart Bihar Hackathon 2024',
      detail: 'State-level hackathon winner for applied civic engineering.',
      badge: 'WINNER · 2024',
    },
    {
      title: 'TryHackMe Top 15% • 30 Rooms Completed (SOC, DFIR & Red/Blue Labs)',
      detail: 'Continuous hands-on practice across digital forensics and network security.',
      badge: 'TRYHACKME TOP 15%',
      image: '/assets/profile-photo.jpg',
    },
  ] satisfies MilestoneItem[],
};
