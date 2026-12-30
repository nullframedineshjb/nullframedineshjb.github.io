export interface NavItem {
  id: string;
  label: string;
}

export interface AccordionItem {
  id: string;
  title: string;
  icon: 'code' | 'database' | 'cpu';
  items: string[];
}

export interface TechItem {
  id: string;
  name: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: 'Industry Internship' | 'Research Internship';
  duration: string;
  exactDates: string;
  modeOrLocation: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  supervisorOrNote?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: string;
  diagramType: 'fraud' | 'watermark' | 'crop' | 'water';
  shortDescription: string;
  problemAddressed: string;
  architectureSummary: string;
  technologies: string[];
  keyFeatures: string[];
  contribution: string;
  metrics?: string[];
  githubUrl?: string;
  liveUrl?: string;
  draftNote?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  summary: string;
  pdfPath: string;
  verificationCode?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  duration: string;
  currentStanding: string;
  cgpa: string;
  highlights: string[];
}

const BASE = import.meta.env.BASE_URL;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  fullName: 'Dinesh Kumar J B',
  shortName: 'Dinesh Kumar',
  greeting: "Hi, I'm Dinesh Kumar J B",
  heroTitleLine1: 'Software &',
  heroTitleLine2: 'Data Developer',
  heroDescriptionPrefix: 'Integrated M.Tech CSE student at VIT Chennai building ',
  heroDescriptionHighlight: 'scalable software',
  heroDescriptionSuffix: ' modules, distributed data pipelines, and applied machine learning systems.',
  location: 'Chennai, Tamil Nadu, India',
  primaryEmail: 'dineshkumar.j.b2005@gmail.com',
  academicEmail: 'dineshkumar.jb2023@vitstudent.ac.in',
  phoneDisplay: '+91 6383703764',
  phoneHref: 'tel:+916383703764',
  linkedinUrl: 'https://www.linkedin.com/in/dineshkumar-jb',
  githubUrl: 'https://github.com/Dineshkumar-jb',
  resumeUrl: `${BASE}resume/Dinesh_Kumar_JB_Resume.pdf`,
  resumeFilename: 'Dinesh_Kumar_JB_Resume.pdf',
  careerInterests: [
    'Software Engineering',
    'Backend Development',
    'Network Software',
    'Distributed Systems',
    'Embedded Systems',
  ],
  aboutParagraphs: [
    'Integrated M.Tech CSE (Business Analytics) student at VIT Chennai (2023–2028, CGPA 8.26 / 10), currently in my 4th year, 2nd semester (8th semester of the 5-year program). Grounded in Java, Python, C, DSA, OS, Networks, DBMS, and Security.',
    'Across four internships in Full Stack Development, Data Science, Data Analytics, and ML Research (SRIP 2025), I build clean web modules, REST APIs, and distributed data pipelines.',
  ],
  achievements: [
    'Secured 2nd Place in the AI Odyssey Challenge (Quality Week 2024, VIT Chennai).',
    'Completed four internships across Full Stack Development, Data Science, Research, and Data Analytics.',
  ],
};

export const TECH_WALL_ITEMS: TechItem[] = [
  { id: 'java', name: 'Java' },
  { id: 'python', name: 'Python' },
  { id: 'c', name: 'C' },
  { id: 'spark', name: 'Apache Spark' },
  { id: 'kafka', name: 'Kafka' },
  { id: 'cassandra', name: 'Cassandra' },
  { id: 'sql', name: 'SQL' },
  { id: 'pandas', name: 'Pandas' },
  { id: 'numpy', name: 'NumPy' },
  { id: 'scipy', name: 'SciPy' },
  { id: 'sklearn', name: 'Scikit-learn' },
  { id: 'opencv', name: 'OpenCV' },
  { id: 'streamlit', name: 'Streamlit' },
  { id: 'html', name: 'HTML5' },
  { id: 'css', name: 'CSS3' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
  { id: 'linux', name: 'Linux' },
  { id: 'jupyter', name: 'Jupyter' },
];

export const WHAT_I_DO: AccordionItem[] = [
  {
    id: 'fullstack',
    title: 'Full Stack & Backend Engineering',
    icon: 'code',
    items: [
      'Frontend and backend modules for live web applications',
      'REST API integration, database operations, and debugging',
      'Clean Java, Python, and C systems implementation',
    ],
  },
  {
    id: 'data-eng',
    title: 'Distributed Data Pipelines',
    icon: 'database',
    items: [
      'Real-time stream ingestion and processing with Spark & Kafka',
      'Distributed persistence in Cassandra and relational SQL stores',
      'Business intelligence dashboards and dataset validation',
    ],
  },
  {
    id: 'ml-research',
    title: 'Applied ML & Research Systems',
    icon: 'cpu',
    items: [
      'Predictive modeling with Scikit-learn & PySpark MLlib',
      'Signal processing & image watermarking using DCT and SVD',
      'Structured feature engineering and comparative model evaluation',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages applied across coursework, algorithms, and engineering internships',
    skills: ['Java', 'Python', 'C'],
  },
  {
    id: 'software-dev',
    title: 'Software & Web Development',
    subtitle: 'Application modules, APIs, version control, and developer workflows',
    skills: ['REST APIs', 'HTML5', 'CSS3', 'Streamlit', 'Git', 'GitHub', 'Linux', 'VS Code'],
  },
  {
    id: 'data-eng',
    title: 'Data Engineering & Databases',
    subtitle: 'Distributed streaming, scalable storage, and structured querying',
    skills: ['Apache Spark', 'Apache Kafka', 'Apache Cassandra', 'SQL'],
  },
  {
    id: 'ml-analytics',
    title: 'Machine Learning & Data Analytics',
    subtitle: 'Scientific computing, computer vision, and large-scale ML pipelines',
    skills: ['Pandas', 'NumPy', 'SciPy', 'Scikit-learn', 'PySpark MLlib', 'OpenCV', 'Jupyter Notebook'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational systems and theoretical engineering disciplines',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Computer Networks',
      'DBMS',
      'Network Security',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'interex',
    role: 'Full Stack Developer Intern',
    organization: 'Inter-Ex Trading & Logistics (Inter-Ex Logistics Pvt. Ltd.)',
    category: 'Industry Internship',
    duration: 'Jun 2026 – Jul 2026',
    exactDates: '06 Jun 2026 – 06 Jul 2026',
    modeOrLocation: 'On-site · 1 Month',
    summary:
      'Developed frontend and backend modules for live business web applications and collaborated with senior developers on production workflows.',
    responsibilities: [
      'Developed and maintained frontend and backend software modules for live business applications.',
      'Integrated REST APIs and managed database operations supporting operational workflows.',
      'Performed application testing, debugging, and assisted with deployment processes.',
      'Supported implementation of new application features alongside senior developers.',
    ],
    technologies: ['Frontend & Backend Web', 'REST APIs', 'Databases', 'Testing & Debugging', 'Deployment'],
  },
  {
    id: 'westmark',
    role: 'Data Scientist Intern',
    organization: 'Westmark Global FZ-LLC',
    category: 'Industry Internship',
    duration: 'May 2026 – Jun 2026',
    exactDates: '05 May 2026 – 05 Jun 2026',
    modeOrLocation: 'On-site · UAE Trading & Logistics · 1 Month',
    summary:
      'Built exploratory analysis, statistical modeling, and predictive machine learning workflows for supply chain optimization and trade analytics.',
    responsibilities: [
      'Performed data collection, preprocessing, and exploratory data analysis across business datasets.',
      'Built statistical modeling, machine learning, and predictive analytics workflows for supply chain and market research.',
      'Created visualization and business intelligence reports supporting strategic decision-making.',
    ],
    technologies: ['Python', 'Data Preprocessing', 'Exploratory Data Analysis', 'Predictive Modeling', 'BI Reporting'],
  },
  {
    id: 'srip-2025',
    role: 'Summer Research Intern – SRIP 2025',
    organization: 'School of Computer Science and Engineering (SCOPE), VIT Chennai',
    category: 'Research Internship',
    duration: 'May 2025 – Jul 2025',
    exactDates: '15 May 2025 – 15 Jul 2025',
    modeOrLocation: 'VIT Chennai · 2 Months',
    supervisorOrNote: 'Supervised by Dr. P. Dhavakumar · Project: Hybrid ML Model for Water Scarcity Prediction',
    summary:
      'Conducted applied machine learning research on hybrid predictive modeling for water scarcity prediction under faculty supervision.',
    responsibilities: [
      'Researched a hybrid machine learning approach for water scarcity prediction.',
      'Performed data preprocessing, feature engineering, and comparative model evaluation.',
      'Documented experimental setups and findings following standard academic research methodology.',
    ],
    technologies: ['Python', 'Hybrid Machine Learning', 'Feature Engineering', 'Data Preprocessing', 'Research Documentation'],
  },
  {
    id: 'northgate',
    role: 'Data Analyst Intern',
    organization: 'Northgate Education Private Limited',
    category: 'Industry Internship',
    duration: 'May 2025 – Jul 2025',
    exactDates: '17 May 2025 – 09 Jul 2025',
    modeOrLocation: 'On-site · Chennai',
    summary:
      'Cleaned, validated, and analyzed large business datasets while building dashboards and BI reports for operational decision-making.',
    responsibilities: [
      'Collected, organized, cleaned, validated, and analyzed large business datasets.',
      'Built reports and dashboards for business intelligence initiatives.',
      'Assisted with exploratory data analysis, trend identification, and data visualization.',
    ],
    technologies: ['Data Cleaning', 'Dataset Validation', 'Exploratory Data Analysis', 'Dashboards', 'Business Intelligence'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'real-time-fraud-detection',
    title: 'Real-Time Transaction Fraud Detection System',
    category: 'Distributed Systems & Machine Learning',
    status: 'Completed',
    diagramType: 'fraud',
    shortDescription:
      'Distributed real-time fraud detection pipeline ingesting over 14.8M transactions with Kafka, Spark, PySpark MLlib, Cassandra, and Streamlit.',
    problemAddressed:
      'Batch-only fraud scoring introduces high latency on continuous financial transaction streams, allowing anomalous activity to pass before detection.',
    architectureSummary:
      'Transactions stream through Apache Kafka into Apache Spark Structured Streaming, where trained PySpark MLlib Random Forest models classify records in real time, persisting outputs to Apache Cassandra while surfacing live alerts in Streamlit.',
    technologies: ['Apache Spark', 'Apache Kafka', 'Apache Cassandra', 'PySpark MLlib', 'Streamlit'],
    keyFeatures: [
      'Processed over 14.8 million transactions across a distributed streaming pipeline.',
      'Trained scalable Random Forest classification models using PySpark MLlib.',
      'Integrated Kafka for stream ingestion, Cassandra for distributed storage, and Streamlit for live monitoring.',
    ],
    contribution:
      'Built the distributed data pipeline, trained the PySpark MLlib models, and connected Kafka, Cassandra, and Streamlit into a unified workflow.',
    metrics: ['14.8M+ transactions processed', 'PySpark MLlib Random Forest', 'Real-time Streamlit monitoring'],
    githubUrl: 'https://github.com/Dineshkumar-jb/BDF-J-Component',
  },
  {
    slug: 'digital-image-watermarking',
    title: 'Robust Digital Image Watermarking Using DCT & Hessenberg–SVD',
    category: 'Signal Processing & Content Security',
    status: 'Completed',
    diagramType: 'watermark',
    shortDescription:
      'Blind digital image watermarking system embedding encrypted watermarks into mid-frequency DCT coefficients with Hessenberg–SVD.',
    problemAddressed:
      'Protecting digital image copyright and authenticating integrity against compression or filtering attacks without requiring the original image during extraction.',
    architectureSummary:
      'Transforms cover images into the frequency domain via Discrete Cosine Transform (DCT), decomposes mid-frequency blocks using Hessenberg and Singular Value Decomposition (SVD), embeds encrypted watermark bits, and enables blind extraction.',
    technologies: ['Python', 'NumPy', 'SciPy', 'OpenCV'],
    keyFeatures: [
      'Designed a blind watermarking pipeline requiring no original cover image at extraction.',
      'Embedded encrypted watermarks into mid-frequency DCT coefficients for resilience and imperceptibility.',
      'Achieved PSNR of 42.5 dB and Normalized Correlation above 0.987 under common image processing attacks.',
    ],
    contribution:
      'Implemented the encryption, mid-frequency DCT embedding, Hessenberg–SVD matrix decomposition, and attack-resilience evaluation.',
    metrics: ['PSNR: 42.5 dB', 'Normalized Correlation > 0.987', 'Blind extraction'],
    githubUrl: 'https://github.com/Dineshkumar-jb/Watermarking_DCT_Hessenberg_svd',
  },
  {
    slug: 'crop-yield-eda',
    title: 'Exploratory Data Analysis for Crop Yield Prediction',
    category: 'Data Analytics & Feature Engineering',
    status: 'Completed',
    diagramType: 'crop',
    shortDescription:
      'Systematic exploratory data analysis and reproducible dataset preparation identifying factors influencing agricultural crop yield.',
    problemAddressed:
      'Agricultural datasets often contain skewed distributions, missing entries, and multi-factor interactions that degrade predictive models if unexamined.',
    architectureSummary:
      'Applies statistical profiling, distribution diagnostics, correlation analysis, and visualization pipelines in Python to produce clean, model-ready datasets.',
    technologies: ['Python', 'Pandas', 'NumPy'],
    keyFeatures: [
      'Performed exploratory data analysis to uncover key trends and yield-influencing variables.',
      'Generated statistical summaries and diagnostic visualizations to guide modeling choices.',
      'Prepared clean, structured datasets for reproducible machine learning workflows.',
    ],
    contribution:
      'Executed end-to-end statistical profiling, visualization reporting, and reproducible dataset engineering.',
    metrics: ['Structured ML-ready datasets', 'Multi-variable statistical profiling'],
    githubUrl: 'https://github.com/Dineshkumar-jb/EDA-Project',
  },
  {
    slug: 'water-scarcity-hybrid-ml',
    title: 'Hybrid ML Model for Water Scarcity Prediction',
    category: 'Academic Research · SRIP 2025',
    status: 'Research Project',
    diagramType: 'water',
    shortDescription:
      'Applied machine learning research investigating hybrid modeling strategies for water scarcity forecasting at VIT Chennai.',
    problemAddressed:
      'Standalone predictive models can struggle to capture complex hydrological and environmental drivers behind water scarcity.',
    architectureSummary:
      'Completed during the Summer Research Internship Programme (SRIP 2025) under Dr. P. Dhavakumar, focusing on data preprocessing, feature engineering, comparative evaluation across models, and formal research documentation.',
    technologies: ['Python', 'Hybrid Machine Learning', 'Feature Engineering', 'Data Preprocessing'],
    keyFeatures: [
      'Conducted applied research on a hybrid ML architecture for water scarcity prediction.',
      'Executed structured data preprocessing, feature engineering, and comparative evaluation.',
      'Documented experimental results adhering to academic research methodology.',
    ],
    contribution:
      'Performed preprocessing, feature pipeline development, model comparison, and research documentation during SRIP 2025.',
    metrics: ['VIT Chennai SRIP 2025', 'May – Jul 2025'],
    draftNote:
      'Draft project summary compiled from your SRIP 2025 certificate and resume. Add a GitHub repository or research paper link if you wish to publish it publicly.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'aws-prompt',
    title: 'Foundations of Prompt Engineering',
    issuer: 'AWS Training & Certification',
    date: 'June 25, 2026',
    category: 'Cloud & AI',
    summary: 'Completion certificate awarded for foundational prompt engineering concepts and patterns.',
    pdfPath: `${BASE}certificates/AWS_Foundations_of_Prompt_Engineering.pdf`,
  },
  {
    id: 'deloitte-da',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: 'December 24, 2025',
    category: 'Data Analytics',
    summary: 'Completed practical industry tasks in data analysis and forensic technology.',
    pdfPath: `${BASE}certificates/Deloitte_Data_Analytics_Job_Simulation.pdf`,
    verificationCode: 'Enrolment Code: P25DexMQ47AhFxbRG',
  },
  {
    id: 'tcs-cyber',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata / TCS (via Forage)',
    date: 'December 24, 2025',
    category: 'Cybersecurity & IAM',
    summary:
      'Completed practical tasks covering IAM fundamentals, IAM strategy assessment, custom IAM solutions, and platform integration.',
    pdfPath: `${BASE}certificates/TCS_Cybersecurity_Analyst_Job_Simulation.pdf`,
    verificationCode: 'Enrolment Code: kjNNgFS3mQJFcqbe4',
  },
  {
    id: 'vit-srip',
    title: 'Summer Research Internship Programme (SRIP 2025)',
    issuer: 'School of CSE (SCOPE), VIT Chennai',
    date: 'May 15 – July 15, 2025',
    category: 'Research',
    summary: 'Awarded for completing the research project "Hybrid ML Model for Water Scarcity Prediction".',
    pdfPath: `${BASE}certificates/VIT_SRIP_2025_Completion_Certificate.pdf`,
  },
  {
    id: 'codechef-bootcamp',
    title: 'HTML & CSS: Front-End Web Development Bootcamp',
    issuer: 'CodeChef VIT Chennai Student Chapter',
    date: 'September 4, 2024',
    category: 'Web Development',
    summary: 'Active participation in front-end HTML and CSS workshop at VIT Chennai.',
    pdfPath: `${BASE}certificates/CodeChef_VIT_Frontend_Web_Dev_Bootcamp.pdf`,
  },
  {
    id: 'ai-odyssey',
    title: 'AI Odyssey Challenge — 2nd Prize',
    issuer: 'School of CSE, VIT Chennai (Quality Week 2024)',
    date: 'February 29, 2024',
    category: 'Competition Award',
    summary: 'Certificate of Appreciation for winning Second Prize in the AI Odyssey Challenge.',
    pdfPath: `${BASE}certificates/VIT_AI_Odyssey_2024_Second_Prize.pdf`,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'vit-chennai',
    degree: 'Integrated M.Tech',
    specialization: 'Computer Science Engineering (Business Analytics)',
    institution: 'Vellore Institute of Technology (VIT), Chennai',
    location: 'Chennai, Tamil Nadu, India',
    duration: '2023 – 2028',
    currentStanding: '4th Year · 2nd Semester (8th of 10)',
    cgpa: '8.26 / 10',
    highlights: [
      'Currently pursuing the 8th semester (4th year, 2nd semester) of the 5-year Integrated M.Tech course.',
      'Core CS foundations: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, DBMS, and Network Security.',
      'Completed Summer Research Internship Programme (SRIP 2025) with School of Computer Science and Engineering (SCOPE).',
      'Awarded 2nd Place in the AI Odyssey Challenge during Quality Week 2024.',
    ],
  },
];
