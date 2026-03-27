// ─── PERSONAL ────────────────────────────────────────────────────────────────
export const personal = {
  name: "Vedant Ashish Paranjape",
  email: "paranjapevedant15@gmail.com",
  phone: "+91 9869123705",
  location: "Mumbai, India",
  linkedin: "https://www.linkedin.com/in/vedant-paranjape-8bb385287/",
  github: "https://github.com/Vedant-lab-15",
  tagline: "Aspiring Data Scientist | Turning Data into Actionable Insights | ML & Analytics Enthusiast",
  bio: "Third-year Computer Engineering student at Rajiv Gandhi Institute of Technology, Mumbai. Strong foundation in Python, SQL, and Machine Learning. Built end-to-end systems for churn prediction, sentiment analysis, and fair synthetic EHR generation using diffusion models. Passionate about extracting insights from data and developing scalable, responsible AI applications.",
  education: {
    college: "Rajiv Gandhi Institute of Technology, Mumbai University",
    degree: "B.E. Computer Engineering",
    graduation: "2027",
    cgpa: "8.5+",
  },
  experience: [
    {
      role: "Software Developer Intern",
      company: "L&T (Larsen & Toubro)",
      duration: "June – July 2025",
      desc: "Software development internship at L&T.",
    },
  ],
  certifications: [
    "Google Cloud Data Analysis Certificate",
    "Oracle Data Analyst Certificate",
  ],
};

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "Customer Churn Prediction System",
    github: "https://github.com/Vedant-lab-15/AI_churnrate_predictor",
    tags: ["Python", "PyTorch", "XGBoost", "GAN", "BERT", "Scikit-learn"],
    problem:
      "Telecom companies lose significant revenue due to customer churn. Identifying at-risk customers before they leave is critical — but manual analysis of thousands of records is infeasible. This project builds an AI-enhanced ML pipeline combining deep learning, NLP features, and GAN-based synthetic data augmentation to predict churn with high accuracy.",
    dataset:
      "Telco Customer Churn dataset (Kaggle / IBM sample) — 7,043 customer records, 21 features including tenure, monthly charges, contract type, internet service, and support history. Augmented with GAN-generated synthetic customer profiles and LLM-generated text feedback.",
    preprocessing: [
      "Handled missing values and encoded categorical variables (contract type, payment method) using one-hot encoding",
      "Scaled numerical features with StandardScaler to normalize distributions",
      "Generated synthetic minority-class samples using GANs to address class imbalance",
      "Extracted NLP features from customer feedback using BERT embeddings",
      "Applied Wide & Deep architecture combining dense features with sparse embeddings",
    ],
    model:
      "Primary: Deep Neural Network (DNN) with NLP features + GAN-augmented synthetic data. Baselines: Logistic Regression, Random Forest, XGBoost. Also explored Wide & Deep, LSTM for temporal patterns, and ensemble/stacking approaches.",
    insights: [
      "Month-to-month contracts have 3× higher churn rate than annual contracts",
      "Lack of technical support increases churn risk by 2.4×",
      "Electronic check payment method correlates with 1.8× higher churn",
      "New customers (0–6 months) with high monthly charges are the highest-risk segment",
      "Long-term customers with recent service disruptions form a second high-risk segment",
    ],
    results:
      "Best model (DNN + NLP + Synthetic Data) achieved 87.5% accuracy and 0.93 AUC-ROC. F1-score of 0.80 — a significant improvement over the Logistic Regression baseline (F1: 0.61, AUC: 0.81). GAN augmentation and BERT embeddings together contributed ~3.5% accuracy gain over the plain DNN.",
  },
  {
    id: 2,
    title: "AI Sentiment Analysis System",
    github: "https://github.com/Vedant-lab-15/AI_sentiment_analysis",
    tags: ["Python", "Scikit-learn", "NLTK", "spaCy", "TF-IDF", "SMOTE"],
    problem:
      "E-commerce businesses receive thousands of product reviews daily across categories like Electronics, Furniture, Laptops, and Beauty. Manually categorizing sentiment is slow and inconsistent. This system automates multi-class sentiment classification (Positive / Neutral / Negative) with aspect-level extraction to give actionable, category-specific insights.",
    approach:
      "Built a multi-stage NLP pipeline: text cleaning → tokenization → lemmatization (spaCy) → POS tagging for aspect extraction → TF-IDF / Bag-of-Words vectorization → classification. Applied SMOTE to handle significant class imbalance (positive reviews dominated the dataset). Benchmarked Logistic Regression, Random Forest, and an Ensemble combining both.",
    model:
      "Best model: Ensemble (Logistic Regression + Random Forest). Vectorization: TF-IDF and Bag-of-Words. Preprocessing: NLTK + spaCy for tokenization, lemmatization, and aspect extraction. Class imbalance handled with SMOTE — improved neutral class F1 by ~7%.",
    insights: [
      "Shipping issues appeared in 48% of negative reviews — the top operational pain point",
      "Neutral sentiment was the hardest class to classify; SMOTE improved its F1 by ~7%",
      "Aspect extraction revealed battery life and durability as top concerns in Electronics",
      "Ensemble model outperformed individual classifiers, especially on minority classes",
    ],
    results:
      "Ensemble model achieved 87% accuracy, 0.86 precision, 0.87 recall, and 0.86 F1-score. Logistic Regression baseline: 85% accuracy, F1 0.84. Random Forest: 83% accuracy, F1 0.82. System can process thousands of reviews and surface actionable product/logistics insights.",
    useCase:
      "Applicable to e-commerce review monitoring, product quality tracking, and customer support prioritization. Aspect-level extraction enables teams to pinpoint specific issues (shipping, quality, pricing) rather than just overall sentiment.",
  },
  {
    id: 3,
    title: "FairDiff-EHR: Fair Synthetic EHR Generation",
    github: "https://github.com/Vedant-lab-15/ATOS",
    tags: ["PyTorch", "Diffusion Models", "FastAPI", "React", "MIMIC-III", "Healthcare AI"],
    problem:
      "Hospital Electronic Health Records (EHR) data is valuable for training AI models, but it carries serious demographic biases — certain genders, ethnicities, and age groups are underrepresented. Standard generative models replicate and amplify these biases. FairDiff-EHR generates privacy-preserving, fairness-constrained synthetic EHR data using conditional diffusion models, enabling safer and more equitable healthcare AI.",
    dataset:
      "MIMIC-III — public ICU Electronic Health Records dataset. Time-series format: patients × timesteps × features (continuous vital signs, lab results, categorical variables). Used a preprocessed subset of ~8,000–12,000 patient-time sequences for training due to computational constraints.",
    preprocessing: [
      "Preprocessed MIMIC-III time-series data into patient × timestep × feature tensors",
      "Handled mixed-type data (continuous vitals + categorical variables)",
      "Applied cosine beta schedule for stable noise addition in the diffusion process",
      "Implemented three fairness modes: sample reweighting, adversarial training, proxy classifier",
      "Conditional generation support — specify target mortality rate or demographic distribution",
    ],
    model:
      "ETDiff: Custom Denoising Diffusion Probabilistic Model (DDPM) built on TimeDiff architecture. Supports conditional generation. Fairness enforced via adversarial training (auxiliary demographic classifier penalizes attribute leakage). Full-stack: PyTorch backend → FastAPI + WebSocket → React + TypeScript frontend.",
    insights: [
      "Adversarial fairness constraints reduced Demographic Parity gap by ~81% (0.21 → 0.04)",
      "Equalized Odds improved by ~67% (0.18 → 0.06) with minimal utility loss",
      "Downstream mortality prediction AUC dropped only 0.03 (0.85 → 0.82) — fairness and utility can coexist",
      "Column-wise correlation fidelity improved by +22% over baseline generation",
      "Cosine beta schedule outperformed linear schedule on complex longitudinal EHR data",
    ],
    results:
      "Adversarial fairness mode reduced Demographic Parity gap by ~81% while maintaining strong downstream utility — mortality prediction AUC dropped only marginally from 0.85 to 0.82. Demonstrates that fairness and data utility can be effectively balanced in synthetic EHR generation. Full-stack system with real-time generation progress via WebSockets.",
    useCase:
      "Healthcare AI research requiring privacy-preserving training data. Enables hospitals to share synthetic patient cohorts without exposing real records, while ensuring the synthetic data doesn't perpetuate demographic biases in downstream clinical models.",
  },
];

// ─── SKILLS ───────────────────────────────────────────────────────────────────
export const skills = [
  { category: "Programming", items: ["Python"] },
  { category: "Data Analysis", items: ["Pandas", "NumPy"] },
  { category: "Visualization", items: ["Matplotlib", "Plotly", "Seaborn"] },
  { category: "Machine Learning", items: ["Scikit-learn", "XGBoost", "PyTorch"] },
  { category: "NLP & AI", items: ["NLTK", "spaCy", "TF-IDF", "BERT", "Diffusion Models"] },
  { category: "Databases", items: ["SQL"] },
  { category: "Tools & Platforms", items: ["Streamlit", "Jupyter Notebook", "FastAPI", "Git"] },
  { category: "Web", items: ["HTML", "CSS", "JavaScript"] },
];

// ─── BLOG POSTS ───────────────────────────────────────────────────────────────
export const blogPosts = [
  {
    id: 1,
    title: "Building FairDiff-EHR: Generating Fair Synthetic Health Records with Diffusion Models",
    date: "March 2025",
    readTime: "8 min read",
    excerpt:
      "Hospital EHR data carries serious demographic biases. I built FairDiff-EHR — a full-stack AI system using conditional diffusion models and adversarial fairness constraints to generate synthetic patient records that are both realistic and fair. Here's how it works.",
    tags: ["Diffusion Models", "Healthcare AI", "Fairness", "PyTorch"],
    content: `As a third-year Computer Engineering student, I wanted to build something meaningful that tackles a real problem in healthcare AI. That's how FairDiff-EHR was born.

The Problem: Hospital Electronic Health Records (EHR) data is incredibly valuable for training AI models, but it often carries serious biases — certain genders, ethnicities, or age groups are underrepresented. When we train generative models on this data, the synthetic records they produce inherit and sometimes amplify these biases.

What I Built: ETDiff — a custom DDPM built on the TimeDiff architecture — learns to generate high-quality time-series EHR data with conditional generation support. I implemented three fairness modes: sample reweighting, adversarial training, and a proxy classifier approach.

Key Results: The adversarial mode reduced the Demographic Parity gap by ~81% (0.21 → 0.04) while keeping the downstream mortality prediction AUC drop minimal (0.85 → 0.82). Fairness and utility can coexist.

What I Learned: Balancing fidelity, utility, and fairness in generative models is genuinely hard. Diffusion models with cosine beta schedules handle complex longitudinal data significantly better than linear schedules. And building the full-stack system — PyTorch → FastAPI → React with real-time WebSocket updates — taught me how to ship ML research as a usable product.`,
  },
  {
    id: 2,
    title: "How I Built a Churn Prediction Model That Reaches 87.5% Accuracy",
    date: "February 2025",
    readTime: "6 min read",
    excerpt:
      "A walkthrough of my end-to-end churn prediction pipeline — from the Telco dataset to a DNN enhanced with BERT embeddings and GAN-generated synthetic data. Real numbers, real lessons.",
    tags: ["Machine Learning", "Python", "GAN", "Case Study"],
    content: `Starting with the standard Telco Customer Churn dataset (7,043 rows, 21 features), I wanted to push beyond the typical Random Forest baseline.

The baseline models told a clear story: Logistic Regression hit 78.2% accuracy (AUC 0.81), Random Forest 81.5% (AUC 0.85), XGBoost 83.1% (AUC 0.87). Good, but not great.

The key insight was that the dataset had two problems: class imbalance and missing signal. I addressed both. For imbalance, I used GANs to generate synthetic minority-class customer profiles. For missing signal, I added BERT embeddings from customer feedback text as additional features.

The result: DNN + NLP + Synthetic Data → 87.5% accuracy, 0.93 AUC-ROC, F1 0.80.

The most actionable finding: month-to-month contracts drive 3× higher churn. Lack of tech support adds 2.4× risk. These two factors alone can guide a targeted retention campaign.`,
  },
  {
    id: 3,
    title: "Sentiment Analysis at Scale: Building an Ensemble NLP Pipeline",
    date: "January 2025",
    readTime: "5 min read",
    excerpt:
      "How I built a multi-class sentiment classifier for e-commerce reviews using TF-IDF, spaCy aspect extraction, SMOTE for class imbalance, and an ensemble that hit 87% accuracy.",
    tags: ["NLP", "Scikit-learn", "SMOTE", "Tutorial"],
    content: `E-commerce reviews are messy. Multiple product categories, aspect-level opinions, and a heavy class imbalance (positive reviews dominate) make this a genuinely interesting NLP problem.

My pipeline: text cleaning → spaCy tokenization + lemmatization → POS tagging for aspect extraction → TF-IDF vectorization → classification. The class imbalance was the biggest challenge — neutral reviews were severely underrepresented. SMOTE improved the neutral class F1 by ~7%.

The ensemble (Logistic Regression + Random Forest) outperformed both individual models: 87% accuracy, 0.86 F1. The single most actionable insight: shipping issues appeared in 48% of negative reviews — a clear operational signal that goes beyond just "sentiment is negative."

Aspect extraction is what makes this useful in practice. Knowing that battery life and durability dominate Electronics complaints is far more actionable than a raw negative sentiment score.`,
  },
];

// ─── SQL SIMULATION TABLES ────────────────────────────────────────────────────
export const sqlTables: Record<string, Record<string, string>[]> = {
  projects: [
    { id: "1", title: "Customer Churn Prediction", stack: "Python, PyTorch, XGBoost, GAN, BERT", accuracy: "87.5%", auc: "0.93", status: "Completed" },
    { id: "2", title: "AI Sentiment Analysis", stack: "Python, Scikit-learn, NLTK, spaCy, TF-IDF", accuracy: "87%", auc: "N/A", status: "Completed" },
    { id: "3", title: "FairDiff-EHR", stack: "PyTorch, FastAPI, React, MIMIC-III", accuracy: "AUC 0.82", auc: "DP Gap -81%", status: "Completed" },
  ],
  skills: [
    { category: "Programming", skill: "Python", level: "Intermediate" },
    { category: "Data Analysis", skill: "Pandas", level: "Intermediate" },
    { category: "Data Analysis", skill: "NumPy", level: "Intermediate" },
    { category: "Visualization", skill: "Matplotlib", level: "Intermediate" },
    { category: "Visualization", skill: "Plotly", level: "Intermediate" },
    { category: "Visualization", skill: "Seaborn", level: "Intermediate" },
    { category: "Machine Learning", skill: "Scikit-learn", level: "Intermediate" },
    { category: "Machine Learning", skill: "XGBoost", level: "Intermediate" },
    { category: "Machine Learning", skill: "PyTorch", level: "Intermediate" },
    { category: "NLP & AI", skill: "NLTK", level: "Intermediate" },
    { category: "NLP & AI", skill: "spaCy", level: "Intermediate" },
    { category: "NLP & AI", skill: "BERT", level: "Intermediate" },
    { category: "Databases", skill: "SQL", level: "Intermediate" },
    { category: "Tools", skill: "Streamlit", level: "Intermediate" },
    { category: "Tools", skill: "FastAPI", level: "Intermediate" },
    { category: "Web", skill: "HTML/CSS/JS", level: "Beginner" },
  ],
  education: [
    { degree: "B.E. Computer Engineering", college: "Rajiv Gandhi Institute of Technology", university: "Mumbai University", cgpa: "8.5+", year: "2027" },
  ],
  experience: [
    { role: "Software Developer Intern", company: "L&T (Larsen & Toubro)", duration: "June–July 2025", type: "Internship" },
  ],
  certifications: [
    { name: "Google Cloud Data Analysis", issuer: "Google", year: "2025" },
    { name: "Oracle Data Analyst Certificate", issuer: "Oracle", year: "2025" },
  ],
};

// ─── ANALYTICS CHART DATA (real model results) ────────────────────────────────

// Churn model benchmark — actual results
export const churnModelData = [
  { model: "Log. Reg.", accuracy: 78.2, f1: 0.61, auc: 0.81 },
  { model: "Rand. Forest", accuracy: 81.5, f1: 0.68, auc: 0.85 },
  { model: "XGBoost", accuracy: 83.1, f1: 0.71, auc: 0.87 },
  { model: "DNN", accuracy: 84.7, f1: 0.74, auc: 0.89 },
  { model: "DNN+NLP", accuracy: 86.2, f1: 0.77, auc: 0.91 },
  { model: "DNN+NLP+GAN", accuracy: 87.5, f1: 0.80, auc: 0.93 },
];

// Sentiment model benchmark — actual results
export const sentimentModelData = [
  { model: "Log. Reg.", accuracy: 85, precision: 0.84, recall: 0.85, f1: 0.84 },
  { model: "Rand. Forest", accuracy: 83, precision: 0.82, recall: 0.83, f1: 0.82 },
  { model: "Ensemble", accuracy: 87, precision: 0.86, recall: 0.87, f1: 0.86 },
];

// FairDiff-EHR fairness metrics — actual results
export const fairnessData = [
  { metric: "Dem. Parity Gap", without: 0.21, with: 0.04 },
  { metric: "Equalized Odds", without: 0.18, with: 0.06 },
  { metric: "Mortality AUC", without: 0.85, with: 0.82 },
];

// Churn feature importance — from Random Forest analysis
export const featureImportance = [
  { feature: "Tenure", importance: 0.28 },
  { feature: "Contract Type", importance: 0.22 },
  { feature: "Monthly Charges", importance: 0.18 },
  { feature: "Tech Support", importance: 0.13 },
  { feature: "Internet Service", importance: 0.11 },
  { feature: "Payment Method", importance: 0.08 },
];

// Sentiment class distribution (estimated from SMOTE context — positive-heavy dataset)
export const sentimentDist = [
  { name: "Positive", value: 65 },
  { name: "Neutral", value: 18 },
  { name: "Negative", value: 17 },
];

// Skill proficiency for radar
export const radarData = [
  { skill: "Python", value: 80 },
  { skill: "ML/DL", value: 75 },
  { skill: "SQL", value: 70 },
  { skill: "NLP", value: 72 },
  { skill: "Viz", value: 70 },
  { skill: "Statistics", value: 68 },
];

// Tech stack progress bars
export const stackProficiency = [
  { name: "Python", pct: 80 },
  { name: "Pandas / NumPy", pct: 78 },
  { name: "Scikit-learn / XGBoost", pct: 75 },
  { name: "PyTorch", pct: 70 },
  { name: "SQL", pct: 70 },
  { name: "NLTK / spaCy / NLP", pct: 72 },
];
