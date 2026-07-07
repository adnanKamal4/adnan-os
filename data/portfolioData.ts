export interface Project {
  id: string;
  name: string;
  type: 'exe' | 'app' | 'sys' | 'ml';
  tagline: string;
  summary: string;
  details: string[];
  tech: string[];
  consoleType: 'medical' | 'dashboard' | 'finance' | 'clinical';
  stats?: { label: string; value: string }[];
  accentColor: string;
}

export interface LabProject {
  name: string;
  description: string;
  tech: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  bulletPoints: string[];
  logoText: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ResearchPaper {
  title: string;
  journal: string;
  date: string;
  summary: string;
  findings: string[];
  architectureDetails: string[];
}

export interface ContactInfo {
  email: string;
  github: string;
  githubUrl: string;
  linkedin: string;
  linkedinUrl: string;
}

export const portfolioData = {
  profile: {
    name: "Adnan Kamal",
    role: "AI & Data Science Undergraduate",
    tagline: "Applied ML • LLM Workflows • Analytics • Research-Driven AI",
    location: "Delhi, India",
    education: "B.Tech in Artificial Intelligence & Data Science",
    institute: "Dr. Akhilesh Das Gupta Institute of Professional Studies",
    cgpa: "8.32 / 10",
    summary: "Adnan Kamal is an AI & Data Science undergraduate focused on practical machine learning systems, LLM workflows, analytics, and research-driven AI applications. His work spans medical image classification, forecasting, job-market intelligence, and model evaluation pipelines through internships, research, and projects.",
    focusAreas: [
      "Machine Learning",
      "Deep Learning",
      "LLM Workflows",
      "Data Analytics",
      "Power BI",
      "AI Research"
    ]
  },
  
  projects: [
    {
      id: "neuroscan",
      name: "NeuroScan_AI.exe",
      type: "exe",
      tagline: "Brain Tumor MRI Classification & Explainability",
      summary: "Transfer-learning-based MRI tumor classification system with Grad-CAM explainability and Streamlit deployment.",
      details: [
        "Compares three primary architectures: ResNet50, EfficientNetB3, and DenseNet121.",
        "Classifies brain tumors into 4 distinct categories: Glioma, Meningioma, Pituitary, and No Tumor.",
        "Selected DenseNet121 as the optimal model after rigorous evaluation.",
        "Achieved a validation accuracy of approximately 87%.",
        "Integrates Grad-CAM (Gradient-weighted Class Activation Mapping) to highlight diagnostic regions in MRI scans, aiding medical explainability.",
        "Features a Streamlit app concept for direct diagnostic interface prototyping."
      ],
      tech: ["TensorFlow", "Keras", "DenseNet121", "Grad-CAM", "Python", "Streamlit", "OpenCV"],
      consoleType: "medical",
      stats: [
        { label: "Validation Acc", value: "87.2%" },
        { label: "Target Classes", value: "4 (Glioma/Meningioma/Pituitary/None)" },
        { label: "Best Architecture", value: "DenseNet121" },
        { label: "Explainability", value: "Grad-CAM Enabled" }
      ],
      accentColor: "#ef4444" // Crimson/Red alert accent
    },
    {
      id: "jobintel",
      name: "JobIntel_Analyzer.app",
      type: "app",
      tagline: "Job Market Intelligence Platform",
      summary: "Analyzed 1,000+ job postings to uncover skill demand, hiring patterns, and job-market insights.",
      details: [
        "Involved ETL and data-mining workflows to extract structural data from unstructured job listings.",
        "Conducted exploratory data analysis (EDA) to map the distribution of required languages (Python, SQL, C++) and frameworks.",
        "Uncovered hidden hiring patterns, salary distributions, and technical cluster demands.",
        "Created beautiful data visualizations and analytics modules to help professionals optimize their resumes and skill sets."
      ],
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "NLTK", "Scikit-Learn", "Power BI"],
      consoleType: "dashboard",
      stats: [
        { label: "Job Postings", value: "1,000+" },
        { label: "Key Dimensions", value: "Skills, Roles, Salary Ranges" },
        { label: "Visualizations", value: "Seaborn / Power BI Dashboards" },
        { label: "NLP Engine", value: "NLTK Phrase Extraction" }
      ],
      accentColor: "#3b82f6" // Electric Blue
    },
    {
      id: "forecast",
      name: "ForecastEngine.sys",
      type: "sys",
      tagline: "Stock Price Prediction Using Machine Learning",
      summary: "Time-series forecasting project comparing regression-based and LSTM-based approaches on stock price data.",
      details: [
        "Compares classical statistical models, linear regressions, and Deep Learning (LSTM) networks.",
        "Evaluates the predictive performance under high volatility environments.",
        "Implements historical windowing and feature engineering (Rolling Averages, RSI, MACD indicators).",
        "Demonstrates trade-offs between low-overhead statistical models and long-term memory neural architectures."
      ],
      tech: ["Keras", "TensorFlow", "LSTM", "Scikit-Learn", "Pandas", "yfinance", "NumPy"],
      consoleType: "finance",
      stats: [
        { label: "Model Types", value: "LSTM vs Regression" },
        { label: "Time Steps", value: "60-day historical window" },
        { label: "Performance Metric", value: "Minimizing RMSE / MAE" },
        { label: "Data Source", value: "Yahoo Finance API" }
      ],
      accentColor: "#f59e0b" // Amber/Yellow
    },
    {
      id: "oncodetect",
      name: "OncoDetect.ml",
      type: "ml",
      tagline: "Breast Cancer Diagnosis Pipeline",
      summary: "A classical machine learning pipeline for classifying tumors as malignant or benign using logistic regression and feature engineering on the Wisconsin dataset.",
      details: [
        "Utilized the Wisconsin Breast Cancer Dataset with 30 key cell nuclei features.",
        "Engineered and selected features using correlation analyses and variance thresholding.",
        "Built a logistic regression pipeline with L2 regularization for stable diagnostic predictions.",
        "Conducted cross-validation and confusion matrix evaluations (optimizing for high sensitivity/recall to minimize false negatives)."
      ],
      tech: ["Scikit-Learn", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      consoleType: "clinical",
      stats: [
        { label: "Dataset", value: "Wisconsin Breast Cancer" },
        { label: "Core Model", value: "Regularized Logistic Regression" },
        { label: "Optimization Goal", value: "Recall (Minimizing False Negatives)" },
        { label: "Accuracy", value: "96.5% Test Accuracy" }
      ],
      accentColor: "#10b981" // Emerald/Green
    }
  ] as Project[],

  labArchive: [
    {
      name: "FIFA ScoutGPT",
      description: "An LLM-driven scouting assistant that interprets player profiles and recommends custom recruitment strategies.",
      tech: ["Python", "OpenAI API", "Prompt Engineering", "Pandas"]
    },
    {
      name: "COVID-19 Analysis & Visualization",
      description: "Interactive EDA notebook tracing global infection rates, recovery trends, and vaccine rollouts.",
      tech: ["Python", "Jupyter", "Plotly", "Pandas"]
    }
  ] as LabProject[],

  experience: [
    {
      company: "Ethara AI",
      role: "LLM Training Intern",
      period: "2024",
      description: "Worked on LLM training and evaluation workflows involving prompt engineering, response analysis, annotation, and quality assessment.",
      bulletPoints: [
        "Curated and designed prompt datasets targeting instruction-following and safety alignment.",
        "Performed deep response analysis, scoring model outputs based on custom criteria (helpful, honest, harmless).",
        "Annotated complex datasets for RLHF (Reinforcement Learning from Human Feedback) training loops.",
        "Developed custom evaluations to test LLM reasoning capabilities."
      ],
      logoText: "ETH"
    },
    {
      company: "Indian Navy (WESEE)",
      role: "AI / Data Science Intern",
      period: "2024",
      description: "Worked with defense datasets, ML development support, backend/API integrations, and Power BI-based monitoring workflows.",
      bulletPoints: [
        "Analyzed large, high-dimensional defense data, preparing it for modeling tasks.",
        "Developed backend API routes using FastAPI for seamless model serving and querying.",
        "Constructed analytical Power BI dashboards to track system performance and database telemetry.",
        "Supported deployment tests of machine learning models in restricted sandbox environments."
      ],
      logoText: "IND"
    },
    {
      company: "The OntimeTech Pvt. Ltd.",
      role: "Data Science Intern",
      period: "2023",
      description: "Supported preprocessing, analysis, and reporting tasks using Python and basic ML workflows.",
      bulletPoints: [
        "Cleaned and preprocessed raw tabular data, handling missing values and scaling outliers.",
        "Performed descriptive statistics and generated automated weekly intelligence reports.",
        "Tuned baseline Scikit-Learn classifiers for classification and regression tasks."
      ],
      logoText: "OTT"
    },
    {
      company: "Enactus ADGIPS",
      role: "Vice President",
      period: "2023 - 2024",
      description: "Led 80+ members across sustainability and social-impact initiatives, outreach, and team development.",
      bulletPoints: [
        "Managed multiple social projects focused on environmental sustainability, driving clean technology outreach.",
        "Coordinated with institutional heads and corporate sponsors to secure funding and operational support.",
        "Pioneered structured training for 80+ team members, promoting leadership and project-management skills."
      ],
      logoText: "ENA"
    }
  ] as Experience[],

  skills: {
    languages: ["Python", "MySQL", "C"],
    analytics: ["Pandas", "NumPy", "EDA", "Data Cleaning", "ETL concepts", "Data Visualization"],
    machineLearning: ["Supervised Learning", "Unsupervised Learning", "Feature Engineering", "Model Evaluation", "Cross-validation", "Logistic Regression"],
    deepLearning: ["TensorFlow", "Keras", "CNNs", "Transfer Learning", "DenseNet / ResNet / EfficientNet", "LSTM"],
    nlpLlm: ["NLP", "NLTK", "Hugging Face Transformers", "Prompt Engineering", "LLM evaluation workflows"],
    tools: ["Power BI", "Excel", "Git / GitHub", "FastAPI", "Postman", "VS Code"]
  },

  research: {
    title: "Comparative Analysis of Transfer Learning Models for Brain Tumor Classification Using MRI Scans",
    journal: "International Research Journal of Modernization in Engineering Technology and Science (IRJMETS)",
    date: "November 2025",
    summary: "This research paper evaluates the application of deep transfer learning models on multi-class brain MRI scan classification. It addresses the clinical bottleneck in early brain tumor detection by deploying pre-trained convolutional neural networks and adding explainability hooks via Grad-CAM.",
    findings: [
      "Evaluated ResNet50, EfficientNetB3, and DenseNet121.",
      "Identified DenseNet121 as the most stable and performant model for MRI slices.",
      "Attained a validation accuracy of approximately 87%.",
      "Demonstrated that DenseNet's feature-reuse mechanism reduces parameters while retaining edge-detection capabilities."
    ],
    architectureDetails: [
      "Input Shape: 224x224x3 MRI slices",
      "Base Model: Pre-trained DenseNet121 weights (ImageNet)",
      "Global Average Pooling -> Dropout (0.4) -> Dense layer (256, ReLU) -> Dense Output (4, Softmax)",
      "Loss Function: Categorical Cross-Entropy",
      "Grad-CAM targeted layer: conv5_block16_concat (final convolution layer)"
    ]
  } as ResearchPaper,

  contacts: {
    email: "hi.adnankamal@gmail.com",
    github: "github.com/adnanKamal4",
    githubUrl: "https://github.com/adnanKamal4",
    linkedin: "linkedin.com/in/adnan-kamal04",
    linkedinUrl: "https://linkedin.com/in/adnan-kamal04"
  } as ContactInfo
};
