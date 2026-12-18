export interface ProfileLinks {
  github: string;
  linkedin: string;
  tryhackme: string;
  featuredPost: string;
  existingPortfolio: string;
}

export interface ProfileInfo {
  name: string;
  role: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  location: string;
  links: ProfileLinks;
  tryhackmeStats: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyChart {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'Security & DFIR' | 'AI / ML' | 'IoT & Hardware' | 'Web & Software';
  badge: string;
  summary: string;
  problem: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  iocTags: string[];
  charts?: CaseStudyChart[];
  repoUrl?: string;
  reportNote?: string;
  year?: string;
  ownership?: string;
}

export type ArchiveCategory =
  | 'All'
  | 'Security & DFIR'
  | 'AI / ML'
  | 'IoT & Hardware'
  | 'Web & Software';

export interface ArchiveProject {
  id: string;
  title: string;
  category: Exclude<ArchiveCategory, 'All'>;
  summary: string;
  highlight?: string;
  techStack: string[];
  repoUrl?: string;
  verifiedSource: string;
  year?: string;
  ownership?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  affiliation?: string;
  period: string;
  location: string;
  status?: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  iconKey: 'shield' | 'network' | 'code' | 'brain';
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  year: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  keyMetrics: MetricItem[];
  caseStudies: CaseStudy[];
  archiveProjects: ArchiveProject[];
  experience: ExperienceItem[];
  ctfActivity: { title: string; detail: string }[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Pratibha Kumari',
    role: 'Cybersecurity Analyst Intern · DFIR & AI/ML Security',
    eyebrow: 'CYBERSECURITY · DFIR · AI/ML · OT/ICS',
    headline: 'Investigating Threats. Engineering Resilient Systems.',
    subheadline:
      'Pratibha Kumari — Cybersecurity Analyst Intern (DFIR) & B.Tech CSE (Cybersecurity), Rashtriya Raksha University',
    location: 'Gandhinagar, Gujarat, India',
    links: {
      github: 'https://github.com/Pratibh-kumari',
      linkedin: 'https://www.linkedin.com/in/pra169542bb/',
      tryhackme: 'https://tryhackme.com/p/ANUPAMSAH7072',
      featuredPost: 'https://www.linkedin.com/feed/update/urn:li:share:7443700798217203713/',
      existingPortfolio: 'https://pratibhaportfolio-six.vercel.app',
    },
    tryhackmeStats: 'Top 15% · 30 rooms',
  },

  keyMetrics: [
    {
      value: 'Top 15%',
      label: 'TryHackMe',
      detail: '30 rooms completed across SOC, DFIR & Red/Blue labs',
    },
    {
      value: '99.58%',
      label: 'Fake News RF',
      detail: 'F1 = 0.996 · ISOT corpus (39,105 cleaned articles)',
    },
    {
      value: '98.23%',
      label: 'Phishing RF',
      detail: 'F1 = 0.983 · TF-IDF + 6 structural features (53,964 emails)',
    },
    {
      value: '1st Runner Up',
      label: 'CRAFTHON 2026',
      detail: '484 participants · IEEE-sponsored · ArmourTrack',
    },
    {
      value: 'Top 10',
      label: 'SIH 2026 PS 26025',
      detail: '~400 participants · Trishuli underground mine monitoring',
    },
  ],

  caseStudies: [
    {
      id: 'forensiq',
      title: 'ForensiQ',
      subtitle: 'Digital Image Forgery & DFIR Investigation Toolkit',
      category: 'Security & DFIR',
      badge: 'OPEN-SOURCE TOOLKIT',
      summary:
        'A modular Python digital forensics toolkit designed for image forgery detection, investigation workflows, and CTF evidence triage.',
      problem:
        'Manual forensic inspection of suspect media and artifacts during CTF challenges and incident triage is slow and error-prone without repeatable, scriptable analysis pipelines.',
      architecture: [
        'Modular Python CLI and analysis pipeline for digital image processing (DIP) forgery checks',
        'Structured artifact extraction and repeatable triage workflows tailored for DFIR and CTF investigations',
        'Extensible module layout separating preprocessing, anomaly inspection, and evidence reporting',
      ],
      metrics: [
        { label: 'Focus', value: 'DIP Image Forgery' },
        { label: 'Primary Language', value: 'Python' },
        { label: 'Use Case', value: 'DFIR & CTF Triage' },
      ],
      techStack: ['Python', 'Digital Image Processing', 'DFIR', 'Forensics'],
      iocTags: ['IMAGE_FORGERY', 'METADATA_TRIAGE', 'DFIR_WORKFLOW', 'CTF'],
      repoUrl: 'https://github.com/Pratibh-kumari/ForensiQ',
    },
    {
      id: 'threatlens-ai',
      title: 'ThreatLens AI',
      subtitle: 'LightGBM Malware Detection & 9-Class Family Classification',
      category: 'AI / ML',
      badge: 'IEEE TECHNICAL REPORT',
      summary:
        'End-to-end malware classification and threat detection platform combining static PE analysis, YARA rules, VirusTotal lookups, and three LightGBM models trained on BODMAS and EMBER 2018.',
      problem:
        'Signature matching alone cannot keep pace with polymorphic Windows PE malware, while naive ML deployments suffer from alert fatigue at realistic enterprise malware base rates.',
      architecture: [
        'Next.js analyst dashboard -> FastAPI backend with JWT RBAC -> Static PE extractor (2,381 EMBER v2 features), YARA, and VirusTotal',
        'Two-stage LightGBM inference: TL-M01 (BODMAS) & TL-M02 (EMBER 2018) binary gates followed by TL-M03 9-class family classifier',
        'Confidence-based abstain routing (0.90 threshold labels 86.8% of files at 97.8% accuracy) with PostgreSQL, MongoDB, Redis, and Docker',
      ],
      metrics: [
        { label: 'TL-M01 (BODMAS)', value: '99.77% Acc · 0.13% FPR' },
        { label: 'TL-M02 (EMBER 2018)', value: '96.87% Acc (200k test)' },
        { label: 'TL-M03 (9-Class)', value: '94.45% Acc · 0.868 Macro F1' },
        { label: 'ROC-AUC (TL-M01)', value: '99.985%' },
      ],
      techStack: [
        'LightGBM',
        'EMBER v2',
        'FastAPI',
        'Next.js',
        'YARA',
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'Docker',
      ],
      iocTags: ['PE_HEADER', 'BODMAS', 'EMBER_2018', 'YARA_RULES', 'SOC_TRIAGE'],
      reportNote:
        'Evaluated in IEEE-format technical report (Nov 2026) including base-rate precision analysis, calibration (ECE 0.011), and risk register.',
    },
    {
      id: 'phishing-detection',
      title: 'AI-Driven Phishing Email Detection',
      subtitle: 'Hybrid TF-IDF & Structural Metadata NLP Pipeline',
      category: 'AI / ML',
      badge: 'IICT SUMMER INTERNSHIP',
      summary:
        'Supervised NLP pipeline combining 1,000-feature TF-IDF unigrams with six raw structural metadata signals across 53,964 emails, benchmarking four classifiers.',
      problem:
        'Aggressive text cleaning strips away crucial phishing indicators such as excessive capitalization, embedded URLs, urgency cues, and exclamation marks.',
      architecture: [
        'Dual-branch feature extraction: regex-cleaned TF-IDF (top 1,000 unigrams) stacked via scipy.sparse.hstack with 6 raw metadata features',
        'Engineered structural signals: url_count, exclaim_count, has_urgent_words, num_digits, text_length, and capital_ratio',
        'Stratified 80/20 split benchmarking Random Forest, Logistic Regression, MLP Neural Net, and Multinomial Naive Bayes',
      ],
      metrics: [
        { label: 'Random Forest', value: '98.23% Acc · 0.983 F1' },
        { label: 'Logistic Regression', value: '96.66% Acc · 0.968 F1' },
        { label: 'MLP Neural Net', value: '95.37% Acc' },
        { label: 'Dataset Size', value: '53,964 Emails' },
      ],
      techStack: ['Python', 'Scikit-learn', 'NLTK', 'TF-IDF', 'SciPy', 'Matplotlib'],
      iocTags: ['URL_COUNT', 'URGENCY_FLAGS', 'CAPITAL_RATIO', 'SOCIAL_ENGINEERING'],
      charts: [
        {
          src: '/assets/phishing-detection/confusion_matrices.webp',
          alt: 'Confusion matrices for Logistic Regression, Random Forest, Naive Bayes, and MLP on phishing email detection',
          caption:
            'Confusion matrices across all four classifiers on the held-out 20% test set (53,964 total records).',
        },
        {
          src: '/assets/phishing-detection/feature_importance.webp',
          alt: 'Top 20 most important features identified by Random Forest for phishing detection',
          caption:
            'Top 20 Random Forest features combining lexical tokens with structural metadata (text_length, num_digits, url_count).',
        },
      ],
      reportNote: 'Authored 7-page IEEE-format technical report at IICT, New Delhi (Jun–Jul 2026).',
    },
    {
      id: 'fake-news-detection',
      title: 'AI-Powered Fake News Detection',
      subtitle: 'Parametric vs. Non-Parametric Text Classification Study',
      category: 'AI / ML',
      badge: 'IICT SUMMER INTERNSHIP',
      summary:
        'From-scratch NLP preprocessing and TF-IDF classification benchmark on 39,105 cleaned ISOT news articles, contrasting ensemble/parametric models against distance-based KNN.',
      problem:
        'High-dimensional sparse TF-IDF spaces (5,000 unigram/bigram features) degrade distance-based classifiers due to the curse of dimensionality.',
      architecture: [
        'Custom manual preprocessing pipeline (lowercasing, URL/digit/punctuation stripping, custom stopword removal) without prebuilt NLP wrappers',
        '5,000-feature unigram + bigram TF-IDF matrix with stratified 80/20 split (7,821 held-out test articles)',
        'Controlled comparison of Random Forest (150 trees), MLP (100 hidden units), Logistic Regression, and KNN (k=5)',
      ],
      metrics: [
        { label: 'Random Forest', value: '99.58% Acc · 0.9961 F1' },
        { label: 'MLP Neural Net', value: '99.32% Acc · 0.9938 F1' },
        { label: 'Logistic Regression', value: '98.94% Acc · 0.9903 F1' },
        { label: 'KNN (k=5)', value: '68.65% Acc (0.4444 Recall)' },
      ],
      techStack: ['Python', 'Scikit-learn', 'TF-IDF', 'Pandas', 'NumPy', 'Matplotlib'],
      iocTags: ['NLP_PIPELINE', 'TF_IDF_5000', 'ISOT_CORPUS', 'MODEL_BENCHMARK'],
      charts: [
        {
          src: '/assets/fake-news/model_comparison.webp',
          alt: 'Bar chart comparing accuracy, precision, recall, and F1-score across KNN, Logistic Regression, Random Forest, and Neural Net',
          caption: 'Comparative accuracy, precision, recall, and F1-score on 7,821 test articles.',
        },
        {
          src: '/assets/fake-news/eda_class_balance.webp',
          alt: 'Class distribution of cleaned ISOT dataset showing 17,908 fake and 21,197 real articles',
          caption: 'Cleaned ISOT class balance: 17,908 fake vs. 21,197 real articles (39,105 total).',
        },
        {
          src: '/assets/fake-news/eda_word_count.webp',
          alt: 'Distribution of article word counts by fake and real classes',
          caption: 'Article word-count distribution showing sharper short-length concentration in fake news.',
        },
        {
          src: '/assets/fake-news/confusion_matrix_RandomForest.webp',
          alt: 'Random Forest confusion matrix for fake news detection',
          caption: 'Random Forest (150 trees): 99.58% accuracy, 0.9946 precision, 0.9976 recall.',
        },
        {
          src: '/assets/fake-news/confusion_matrix_NeuralNet.webp',
          alt: 'MLP Neural Network confusion matrix for fake news detection',
          caption: 'MLP Neural Network (100 hidden units): 99.32% accuracy, 0.9938 F1-score.',
        },
        {
          src: '/assets/fake-news/confusion_matrix_LogisticRegression.webp',
          alt: 'Logistic Regression confusion matrix for fake news detection',
          caption: 'Logistic Regression: 98.94% accuracy, 0.9903 F1-score.',
        },
        {
          src: '/assets/fake-news/confusion_matrix_KNN.webp',
          alt: 'K-Nearest Neighbors confusion matrix for fake news detection',
          caption: 'KNN (k=5): 68.65% accuracy, illustrating high-dimensional sparse TF-IDF degradation.',
        },
      ],
      reportNote: 'Authored project report at IICT, New Delhi (Jun–Jul 2026).',
    },
    {
      id: 'trishuli',
      title: 'Trishuli',
      subtitle: 'Edge-Enabled Underground Mine Subsidence Monitoring System',
      category: 'IoT & Hardware',
      badge: 'SIH 2026 PROJECT',
      summary:
        'Low-cost IIoT wireless mesh and Raspberry Pi edge-gateway architecture for real-time tilt, vibration, crack, moisture, and distance monitoring in underground mines.',
      problem:
        'Underground mines suffer from unreliable backhaul connectivity and high commercial sensor costs, delaying early warnings for structural subsidence.',
      architecture: [
        'Multi-sensor ESP8266 field nodes (~₹1,100 BOM/node): MPU6050 tilt, SW-420 vibration, VL53L0X/HC-SR04 distance, FC-28 moisture, resistive crack strip, 3.7V Li-ion',
        '5-node wireless LoRa/RF mesh forwarding telemetry to a Raspberry Pi edge gateway with local storage and offline anomaly/risk scoring',
        'Research-backed feasibility grounded in peer-reviewed IIoT coal-mine WSN, MEMS inclination, and ANN subsidence studies',
      ],
      metrics: [
        { label: 'Per-Node BOM', value: '~₹1,100 / node' },
        { label: 'Mesh Topology', value: '5x Nodes -> Edge Pi' },
        { label: 'Connectivity', value: 'LoRa / RF + Offline' },
      ],
      techStack: ['ESP8266', 'Raspberry Pi', 'LoRa / RF', 'MPU6050', 'Edge ML', 'IIoT'],
      iocTags: ['OT_ICS', 'EDGE_GATEWAY', 'OFFLINE_RESILIENCE', 'IIOT_MESH'],
      repoUrl: 'https://github.com/Pratibh-kumari/Trishuli',
    },
    {
      id: 'armourtrack',
      title: 'ArmourTrack',
      subtitle: 'Tamper-Evident Digital Asset Accountability System',
      category: 'IoT & Hardware',
      badge: '1ST RUNNER-UP · CRAFTATHON 2026',
      summary:
        'Hardware-anchored asset accountability platform combining ESP32, RFID, GPS telemetry, RSA-signed QR codes, and a tamper-evident ledger.',
      problem:
        'High-value physical assets in transit or shared custody lack cryptographic chain-of-custody verification, making unauthorized handoffs hard to detect.',
      architecture: [
        'ESP32 edge node integrating RFID tag scanning and GPS location telemetry for physical custody events',
        'RSA-signed QR codes binding asset identity and state transitions to verifiable cryptographic signatures',
        'Tamper-evident ledger recording custody handoffs and alerting on signature or route anomalies',
      ],
      metrics: [
        { label: 'Recognition', value: '1st Runner-Up' },
        { label: 'Competition', value: 'CRAFTATHON 2026 (IEEE)' },
        { label: 'Field Size', value: '484 Participants' },
      ],
      techStack: ['ESP32', 'RFID', 'GPS', 'RSA Signatures', 'Signed QR', 'Tamper-Evident Ledger'],
      iocTags: ['CHAIN_OF_CUSTODY', 'RSA_SIGNED_QR', 'HARDWARE_SECURITY', 'AUDIT_LEDGER'],
    },
  ],

  archiveProjects: [
    {
      id: 'secure-pos',
      title: 'Secure POS System',
      category: 'Security & DFIR',
      summary:
        'Hardware-security focused Point-of-Sale modernization prototype designed to harden payment terminal interfaces.',
      highlight: '3rd Rank · HackTheSpring’26 (80 teams, GEC Gandhinagar)',
      techStack: ['Embedded Systems', 'Hardware Security'],
      verifiedSource: 'Workspace portfolio & HackTheSpring’26 recognition',
    },
    {
      id: 'vault-sos',
      title: 'Vault-SOS',
      category: 'IoT & Hardware',
      summary:
        'ESP8266-based offline SOS emergency node featuring local anti-DDoS rate-limiting and persistent data logging.',
      techStack: ['ESP8266', 'HTML', 'Anti-DDoS', 'Offline Logging'],
      repoUrl: 'https://github.com/Pratibh-kumari/-Vault-SOS',
      verifiedSource: 'GitHub repository (-Vault-SOS)',
    },
    {
      id: 'antigravity-cyber-agent',
      title: 'Antigravity Cybersecurity Agent',
      category: 'Security & DFIR',
      summary:
        'AI-powered cybersecurity agent integrating modular skills, authorized security testing workflows, and PayloadsAllTheThings references for ethical pentesting and CTF learning.',
      techStack: ['Python', 'AI Agents', 'Authorized Pentesting', 'CTF'],
      repoUrl: 'https://github.com/Pratibh-kumari/Antigravity-Cybersecurity-Agent',
      verifiedSource: 'GitHub repository (Antigravity-Cybersecurity-Agent)',
    },
    {
      id: 'smart-gate',
      title: 'Smart Gate',
      category: 'Web & Software',
      summary:
        'Automated campus visitor management system with QR passes, host approval workflows, and live monitoring dashboards.',
      techStack: ['JavaScript', 'QR Passes', 'Live Dashboard'],
      repoUrl: 'https://github.com/Pratibh-kumari/Smart-gate',
      verifiedSource: 'GitHub repository (Smart-gate)',
    },
    {
      id: 'travelio',
      title: 'Travelio',
      category: 'AI / ML',
      summary:
        'AI-powered transport assistant featuring a multilingual chatbot and agentic workflow automation.',
      techStack: ['HTML', 'Multilingual Chatbot', 'Agentic AI'],
      repoUrl: 'https://github.com/Pratibh-kumari/Travelio',
      verifiedSource: 'GitHub repository (Travelio)',
    },
    {
      id: 'greenwave',
      title: 'GreenWave',
      category: 'IoT & Hardware',
      summary:
        'AI-driven emergency traffic corridor system using computer vision and embedded signaling for emergency vehicles.',
      highlight: 'National Showcase Selection · Bharat Mandapam (2026)',
      techStack: ['JavaScript', 'Computer Vision', 'IoT', 'Embedded'],
      repoUrl: 'https://github.com/Pratibh-kumari/GreenWave',
      verifiedSource: 'GitHub repository (GreenWave) & workspace portfolio',
    },
    {
      id: 'drug-toxicity-predictor',
      title: 'Drug Toxicity Predictor AI',
      category: 'AI / ML',
      summary:
        'Machine learning pipeline for predicting chemical compound toxicity from molecular descriptors.',
      techStack: ['Python', 'RDKit', 'Scikit-learn'],
      repoUrl: 'https://github.com/Pratibh-kumari/Drug-Toxicity-Predictor-AI',
      verifiedSource: 'GitHub repository (Drug-Toxicity-Predictor-AI)',
    },
    {
      id: 'library-management',
      title: 'Library Management System',
      category: 'Web & Software',
      summary:
        'Desktop-based Java Library Management System with a GUI for book inventory operations and core CRUD workflows.',
      techStack: ['Java', 'Desktop GUI', 'CRUD'],
      repoUrl: 'https://github.com/Pratibh-kumari/Library-_management',
      verifiedSource: 'GitHub repository (Library-_management)',
    },
  ],

  experience: [
    {
      id: 'vicytech',
      role: 'Cybersecurity Analyst Intern',
      organization: 'VicyTech',
      period: 'Aug 2026 — Feb 2027',
      location: 'Remote',
      status: 'IN PROGRESS',
      highlights: [
        'Six-month cybersecurity internship focused on Digital Forensics & Incident Response (DFIR) and applied machine learning for security.',
        'Investigating threat artifacts, incident workflows, and automated detection pipelines.',
      ],
    },
    {
      id: 'infosys-springboard',
      role: 'AI/ML Intern — Virtual Internship 7.0',
      organization: 'Infosys Springboard',
      affiliation: 'Batch 5',
      period: 'Oct 2026 — Present',
      location: 'Remote',
      status: 'DOCUMENT VERIFICATION',
      highlights: [
        'Selected for Virtual Internship 7.0 after completing the eight-week AI Empowerment preparatory track.',
        'Final confirmation subject to document verification.',
      ],
    },
    {
      id: 'iict',
      role: 'AI & ML Intern',
      organization: 'Indian Institute of Computing and Technology (IICT)',
      period: 'Jun 2026 — Jul 2026',
      location: 'New Delhi',
      status: 'COMPLETED',
      highlights: [
        'Built end-to-end NLP pipelines for phishing email detection (98.23% accuracy) and fake news classification (99.58% accuracy).',
        'Benchmarked parametric, ensemble, and neural classifiers and authored two IEEE-format technical reports.',
      ],
    },
  ],

  ctfActivity: [
    {
      title: 'TryHackMe Security Labs (Top 15% · 30 Rooms)',
      detail:
        'Hands-on practice across SOC fundamentals, digital forensics, network reconnaissance, and web exploitation rooms.',
    },
    {
      title: 'Hackverse CTF & Trivarna 2.0 CTF',
      detail:
        'Competitive capture-the-flag participation across forensics, OSINT, cryptography, and web exploitation challenges.',
    },
    {
      title: 'CTF Tooling & Workflows',
      detail:
        'Building repeatable Python utilities (ForensiQ, Antigravity Cybersecurity Agent) for image forensics, payload research, and evidence triage.',
    },
    {
      title: 'Hackathon Security Engineering',
      detail:
        'Rapid prototyping of hardware-anchored security systems including ArmourTrack (Craftathon 2026) and Secure POS (HackTheSpring’26).',
    },
  ],

  skillGroups: [
    {
      id: 'security-dfir',
      title: 'Cybersecurity & DFIR',
      iconKey: 'shield',
      skills: [
        'Digital Forensics (DFIR)',
        'IOC Investigation',
        'Cyber Kill Chain',
        'SIEM / EDR Fundamentals',
        'Nmap',
        'Burp Suite',
        'OWASP ZAP',
        'Nikto',
        'Wireshark',
        'YARA Rules',
        'OSINT',
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI / Machine Learning',
      iconKey: 'brain',
      skills: [
        'LightGBM',
        'Scikit-learn',
        'XGBoost',
        'NLP & TF-IDF',
        'Pandas & NumPy',
        'Matplotlib',
        'SHAP',
        'RDKit',
        'Streamlit',
      ],
    },
    {
      id: 'programming-dev',
      title: 'Programming & Development',
      iconKey: 'code',
      skills: [
        'Python',
        'C',
        'Java',
        'JavaScript / TypeScript',
        'FastAPI',
        'Next.js / React',
        'SQL & PostgreSQL',
        'MongoDB & Redis',
        'Docker & Git',
      ],
    },
    {
      id: 'systems-networking',
      title: 'Systems, Networking & OT',
      iconKey: 'network',
      skills: [
        'Linux & Windows',
        'TCP/IP & DNS',
        'Routing & Switching',
        'Cisco Packet Tracer',
        'OT / ICS Fundamentals',
        'ESP32 / ESP8266',
        'Raspberry Pi & LoRa',
        'Arduino IDE & MATLAB',
      ],
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
      institution: 'Rashtriya Raksha University, Gandhinagar',
      period: '2025 — 2028',
      score: 'Pursuing',
    },
    {
      degree: 'Diploma in Computer Science Engineering',
      institution: "Govt. Women's Polytechnic, Muzaffarpur",
      period: 'Completed',
      score: '8.89 CGPA',
    },
  ],

  achievements: [
    {
      title: 'First Runner-Up · CRAFTHON 2026',
      context: 'IEEE-sponsored event · ArmourTrack · 484 participants',
      year: '2026',
    },
    {
      title: 'Top 10 Finalist · SIH 2026 (PS 26025)',
      context: 'Smart India Hackathon · Trishuli · ~400 participants',
      year: '2026',
    },
    {
      title: '3rd Rank · HackTheSpring’26',
      context: 'GEC Gandhinagar · Secure POS System · 80 teams',
      year: '2026',
    },
    {
      title: 'National Showcase Selection · GreenWave',
      context: 'Bharat Mandapam',
      year: '2026',
    },
    {
      title: 'Winner · Smart Bihar Hackathon',
      context: 'State-level hackathon winner',
      year: '2024',
    },
  ],

  certifications: [
    {
      title: 'Cybersecurity: Ethical Hacking Workshop',
      issuer: 'IIT Gandhinagar · 2026',
    },
    {
      title: 'Cybersecurity Essentials & Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
    },
    {
      title: 'IT Essentials & Introduction to Packet Tracer',
      issuer: 'Cisco Networking Academy',
    },
    {
      title: 'Summer Internship in AI & ML',
      issuer: 'IICT, New Delhi · July 2026',
    },
    {
      title: 'AI, Generative AI & Deep Learning Courses',
      issuer: 'Infosys Springboard · 2026',
    },
    {
      title: 'Industrial Automation & DBMS',
      issuer: 'IIT Patna · 2025 / Scaler Topics · 2025',
    },
  ],
};
