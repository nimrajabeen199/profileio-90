import { Project, Experience, Education, SkillCategory, Certification } from './types';

export const personalInfo = {
  name: "NIMRA JABEEN",
  title: "Cloud & Backend Software Engineer",
  location: "Bangalore, KA",
  phone: "+91 8217702259",
  email: "nimranimra71064@gmail.com",
  github: "https://github.com", // Placeholder or direct link
  linkedin: "https://linkedin.com", // Placeholder or direct link
  summary: "Innovation-driven Software Engineer with expertise in building autonomous AI agents, scalable backend architectures, and high-performance cloud ecosystems. Proficient in bridging the gap between sophisticated Machine Learning models and production-ready full-stack applications. Proven ability to architect cost-optimized AWS solutions and develop research-backed predictive systems, focused on delivering data-driven software solutions that solve complex real-world challenges.",
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", level: "Expert" },
      { name: "Java (OOP)", level: "Advanced" },
      { name: "SQL", level: "Expert" },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "PHP", level: "Intermediate" },
      { name: "C++", level: "Intermediate" }
    ]
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS (EC2, S3, Lambda)", level: "Advanced" },
      { name: "Cost Explorer & Boto3", level: "Advanced" },
      { name: "Docker", level: "Advanced" },
      { name: "CI/CD Pipelines", level: "Advanced" },
      { name: "Git & Version Control", level: "Expert" },
      { name: "Linux System Admin", level: "Advanced" }
    ]
  },
  {
    title: "Frameworks & Web",
    skills: [
      { name: "FastAPI", level: "Expert" },
      { name: "React.js", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
      { name: "Spring Boot", level: "Intermediate" },
      { name: "MySQL / NoSQL", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" }
    ]
  },
  {
    title: "AI & Data Science",
    skills: [
      { name: "LLMs / AI Agents", level: "Advanced" },
      { name: "OpenAI API Integration", level: "Advanced" },
      { name: "Computer Vision (CNN)", level: "Advanced" },
      { name: "LSTM Networks", level: "Advanced" },
      { name: "Scikit-learn", level: "Advanced" },
      { name: "Pandas & Data Science", level: "Advanced" }
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: "bitm-intern",
    role: "Software Development Intern",
    company: "BITM College",
    location: "Ballari, KA",
    period: "May 2025 – Present",
    bullets: [
      "Architected high-performance FastAPI services, resulting in a 15% reduction in API latency and overall server response times.",
      "Engineered modular React.js UI components and state management to deliver a seamless user experience for 2,000+ active users.",
      "Designed secure API authentication and rate-limiting schemas to safeguard backend services from malicious request patterns."
    ],
    metrics: [
      { label: "API Latency Reduction", value: "15%" },
      { label: "Active Platform Users", value: "2,000+" }
    ],
    skills: ["FastAPI", "React.js", "Python", "REST APIs", "SQL"]
  },
  {
    id: "smartbridge-intern",
    role: "Cloud / Software Intern",
    company: "SmartBridge (Remote)",
    location: "Remote",
    period: "Aug 2023 – Dec 2023",
    bullets: [
      "Provisioned scalable and highly available AWS Infrastructure utilizing EC2 and S3, ensuring 99.9% uptime for deployed services.",
      "Implemented automated cost optimization strategies and resource monitoring, cutting waste on inactive development environments.",
      "Streamlined code-to-cloud deployment pathways via automated CI/CD pipelines, reducing manual deployment errors by 20%."
    ],
    metrics: [
      { label: "Deployment Error Reduction", value: "20%" },
      { label: "AWS Resources Configured", value: "EC2 & S3" }
    ],
    skills: ["AWS", "EC2", "S3", "CI/CD Pipelines", "Docker", "Git"]
  }
];

export const educationHistory: Education[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Ballari Institute of Technology and Management (VTU)",
    period: "2024 – 2026",
    score: "CGPA: 91.10% (SGPA: 10.00/10.00)",
    location: "Ballari, KA"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Vijayanagara Sri Krishnadevaraya University",
    period: "2020 – 2023",
    score: "Final Score: 85.10%",
    location: "Ballari, KA"
  }
];

export const projects: Project[] = [
  {
    id: "ai-interview",
    title: "AI Interview Prep Platform",
    subtitle: "React, FastAPI, OpenAI API, AWS",
    category: "AI",
    date: "2026",
    description: "An end-to-end AI platform designed to help candidates prepare for interviews by offering automated mock interviews, high-fidelity speech-to-text transcription, and real-time structured feedback on communication and technical metrics.",
    bullets: [
      "Developed interactive front-end interview dashboard with motion effects, paired with Python-powered FastAPI processing queues.",
      "Integrated LLMs for context-sensitive resume parsing, dynamic question formulation, and score report generation.",
      "Deployed the backend service on containerized AWS infrastructure to handle spike loads elegantly."
    ],
    tags: ["React.js", "FastAPI", "OpenAI API", "AWS", "LLMs", "Python"],
    metrics: ["Mock Interviews Engine", "Real-time AI Feedback", "Speech-to-Text Setup"],
    architecture: ["Client-Side React SPA", "FastAPI Handler", "OpenAI API / LLM Processing", "AWS ECS Deployment"]
  },
  {
    id: "aws-optimizer",
    title: "AWS Cloud Cost Optimizer & Tracker",
    subtitle: "Boto3, Lambda, CloudWatch, React",
    category: "Cloud",
    date: "2025",
    description: "A centralized dashboard engineered to monitor cloud spend in real time, trigger proactive budget alerts, and forecast upcoming costs using advanced heuristics and automated resource schedules.",
    bullets: [
      "Built interactive visualization charts in React to showcase cost categories and identify underutilized compute resources.",
      "Utilized AWS Cost Explorer API and AWS SDK (Boto3) to fetch raw spending reports, implementing Lambda automation scripts to pause non-essential resources.",
      "Improved budget efficiency by 15% through smart identification of idle EBS volumes and orphaned EC2 elastic IPs."
    ],
    tags: ["AWS Boto3", "AWS Lambda", "CloudWatch", "React.js", "Cost Optimization"],
    metrics: ["15% Cost Savings", "Automated Resource Cleanup", "Real-time Budget Alerting"],
    architecture: ["React Costs Interface", "AWS API Integration", "Scheduled Lambda Janitors", "CloudWatch Alarms"]
  },
  {
    id: "ai-sig-verify",
    title: "AI Signature Verification Mobile App",
    subtitle: "CNN, TensorFlow, Python",
    category: "AI",
    date: "2025",
    description: "A mobile-integrated AI engine crafted to verify signatures and detect sophisticated forgeries with high accuracy using deep learning neural networks.",
    bullets: [
      "Engineered an offline-capable image processing and verification pipeline utilizing Convolutional Neural Networks (CNNs).",
      "Achieved a 92% verification accuracy rate by training the model on contrastive Siamese architectures.",
      "Created lightweight mobile-friendly inference models, reducing size by 40% for rapid mobile execution."
    ],
    tags: ["CNNs", "TensorFlow", "Python", "Mobile-Inference", "Computer Vision"],
    metrics: ["92% Forgery Detection", "Offline Inference", "40% Model Compression"],
    architecture: ["Siamese Neural Network", "TensorFlow Lite Core", "Image Preprocessing Pipeline", "React Native Viewport"]
  },
  {
    id: "quake-vision",
    title: "QuakeVision Prediction Research",
    subtitle: "Attention-Enhanced LSTM",
    category: "Research",
    date: "2024",
    description: "Academic-grade seismic activity modeling research utilizing attention mechanisms over Recurrent Neural Networks to predict tremor anomalies.",
    bullets: [
      "Published research in IJISRT (ID: IJISRT26APR1414) establishing predictive modeling for historical tectonic events.",
      "Achieved 94% accuracy in forecasting seismic anomalies by implementing an Attention-Enhanced LSTM model in Python.",
      "Successfully processed and normalized huge global historical tremor datasets using Pandas and NumPy."
    ],
    tags: ["LSTM", "Attention Mechanisms", "Pandas", "Scikit-learn", "Research Publication"],
    metrics: ["94% Prediction Accuracy", "Published in IJISRT", "Large-scale Time Series"],
    architecture: ["Attention Layer Multi-Head", "Stacked LSTM Network", "Signal Processing Filter", "Pandas Data Ingestion"]
  }
];

export const certifications: Certification[] = [
  {
    name: "Top 5% Professional Backend Algorithms Engineer",
    issuer: "Pro5.ai",
    type: "Ranking",
    details: "Verified elite algorithmic capabilities, focusing on data structures, time complexity optimization, and system design."
  },
  {
    name: "NPTEL Elite Silver (National Top Tier)",
    issuer: "NPTEL / IIT Madras",
    type: "Ranking",
    details: "Earned Elite Silver credential representing advanced engineering aptitude in high-level course assessments."
  },
  {
    name: "AWS Certified Cloud Practitioner (CLF-C02) Prep",
    issuer: "AWS",
    type: "AWS/Cloud",
    details: "Deep exploration of AWS global infrastructure, core services, billing/pricing models, and foundational cloud security principles."
  },
  {
    name: "AWS Cloud Foundations",
    issuer: "AWS Academy",
    type: "AWS/Cloud",
    details: "Certified baseline knowledge of cloud computing architecture, core compute, storage, and networking paradigms."
  },
  {
    name: "Software Engineering Job Simulation",
    issuer: "Wells Fargo / Forage",
    type: "Job Simulation",
    details: "Simulated software project implementing complex engineering paradigms and business features under professional review."
  },
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte / Forage",
    type: "Job Simulation",
    details: "Analyzed critical datasets to extract actionable business intelligence and optimize client dashboards."
  },
  {
    name: "Technology Risk Job Simulation",
    issuer: "EY (Ernst & Young) / Forage",
    type: "Job Simulation",
    details: "Assessed IT vulnerabilities, verified risk mitigation strategies, and designed system access controls."
  },
  {
    name: "Microsoft Fabric SQL",
    issuer: "Udemy",
    type: "Technical",
    details: "Mastery of modern enterprise cloud data warehousing, serverless SQL pools, and analytical lakehouses."
  },
  {
    name: "Java SE 11 Developer",
    issuer: "Infosys",
    type: "Technical",
    details: "Certified proficiency in Java OOPs principles, streams, multi-threading, and concurrent computing primitives."
  },
  {
    name: "Advanced JavaScript",
    issuer: "Technical Certification",
    type: "Technical",
    details: "In-depth understanding of prototypes, scopes, closures, asynchronous event loops, and ES6+ modules."
  },
  {
    name: "PHP Backend Development",
    issuer: "Technical Certification",
    type: "Technical",
    details: "Backend server-side engineering, database connection pooling, and RESTful service development."
  },
  {
    name: "Business English Writing",
    issuer: "Professional Development",
    type: "Professional",
    details: "Formulating clear, professional documentation, technical specifications, and stakeholder correspondences."
  },
  {
    name: "Professional Body Language",
    issuer: "Professional Development",
    type: "Professional",
    details: "Non-verbal communications, workplace interaction dynamics, and high-impact presentation delivery."
  }
];

export const otherProjects = [
  "Smart Movie Magic (AWS Cloud)",
  "GPS Locator (Python)",
  "SGPA Calculation System"
];
