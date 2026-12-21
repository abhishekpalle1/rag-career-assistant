---
source_id: resume-abhishek-palle-current
source_type: RESUME
source_name: Resume
section: Full Resume
project_id: null
experience_type: GENERAL
visibility: PUBLIC
approved: true
source_url: /resume.pdf
document_version: "2026-12"
updated_at: "2026-12-11"
section_experience_types:
  WORK EXPERIENCE: PROFESSIONAL
  SELECTED PROJECTS: PORTFOLIO
  EDUCATION: EDUCATION
---

# ABHISHEK PALLE

## SUMMARY

Senior AI/ML Engineer with 8+ years taking ML and LLM systems from POC to production on Google Cloud: built an LLM pipeline that replaced a vendor at 10x lower cost with 96% eval accuracy; led 5 data scientists to ship fine-tuned BERT for actuarial pricing.

## TECHNICAL SKILLS

- Languages & Frameworks: Python, TypeScript, SQL, PySpark, Pydantic, FastAPI, React, Git
- GCP & MLOps: Vertex AI, Cloud Run, BigQuery, Airflow, Docker, GitHub Actions CI/CD, OpenTelemetry/Phoenix
- ML & Evaluation: PyTorch, TensorFlow, Hugging Face, XGBoost, scikit-learn, BERT, eval harness, regression testing, release gating
- RAG & Retrieval: PostgreSQL/pgvector, Pinecone, Vertex AI Search, embeddings, hybrid retrieval, chunking, citation validation
- GenAI & Agents: OpenAI Agents SDK, Google ADK, LangGraph, multi-agent orchestration, tool calling, AI guardrails

## WORK EXPERIENCE

### CNA Insurance, Senior Data Scientist | AI/ML Engineering | Mar 2021 - Present

#### Agentic LLM Pipeline for Underwriting Intelligence

- Replaced an external vendor at 10x lower cost ($5 -> $0.50/business) by architecting an in-house LLM pipeline and taking it from POC to production, classifying ~3K businesses/week by SIC/NAICS and screening 400+ risk questions.
- Raised eval classification accuracy 84% -> 96% and made outputs auditable by designing two-pass ground-then-structure inference, abstention with downstream short-circuiting, deterministic output guardrails, and resolved search/URL logs.
- Achieved ~95% underwriter acceptance in production, tracked via a human-in-the-loop accept/reject app, and held it with a release bar: a golden-set eval harness of 500 labeled businesses, regression tests, and automated validation gates blocking failed runs.

#### LLM Multi-Label Text Classification with Evidence Attribution - Fire Loss Claims

- Delivered 12 fire-cause fields from free-text claim notes by deploying an Airflow-orchestrated Gemini pipeline of binary classifiers with structured JSON outputs, missing-prediction retries, and verbatim evidence quotes.
- Achieved 92.6% recall and 83.2% precision on a golden set of 1,000 human-labeled claims by using an LLM-as-a-judge to surface failure modes and refining per-label exclusion rules to cut false positives.

#### Fine-Tuned BERT Multi-Label Classification - Water Damage Claims

- Led 5 data scientists to turn free-text claim notes into 23 structured water-loss fields to inform actuarial pricing (0.97 weighted F1), owning taxonomy design, gold-standard annotation, and end-to-end PyTorch/Hugging Face BERT fine-tuning.
- Deployed monthly scoring of ~2.5K closed claims at zero idle GPU cost via Airflow-scheduled Vertex AI Batch Prediction, with a custom Docker image, Model Registry rollback, and gates failing runs on volume or positive-rate drift.

#### Explainable XGBoost Ranking - Claim Investigation Prioritization

- Improved referral precision 23% -> 40% and Top-200 hit rate 36% -> 49% (71 -> 99 cases), beating 5 of 7 referral sources, by engineering 15 risk features from 100+ attributes for an XGBoost ranker with per-claim SHAP drivers.
- Shipped monthly batch scoring (Airflow + Vertex AI) with feature snapshots, quality gates, and human-approved model promotion.

### Stanley Black & Decker, Machine Learning Intern | May 2019 - Dec 2019

- Cut power-tool sales-forecast error (MAPE) by 63% for inventory planning by building an ensemble time-series model.
- Flagged early equipment-failure signals in machine-sensor data by developing an unsupervised anomaly-detection pipeline.

### Eternal Robotics, Machine Learning Engineer | Jul 2017 - Jun 2018

- Enabled autonomous painting on the MYRO robot by engineering and deploying an edge computer vision system that turned captured images into spatial guidance (paintable regions and exclusion zones).
- Reached 0.78 mAP@0.5 on held-out test data by fine-tuning Faster R-CNN in PyTorch and building the training pipeline: image collection, annotation, augmentation, and transfer learning.

### Production Modeling Corporation, Data Scientist | Jul 2016 - Jun 2017

- Identified assembly-line bottlenecks for a leading automaker via discrete-event simulation, projecting +12 vehicles/hour throughput.

## SELECTED PROJECTS

### Governed Multi-Agent Customer Support System

- Built a 5-agent system (OpenAI Agents SDK, Gemini) on FastAPI/PostgreSQL with an agent-scoped 8-tool registry and a layered eval harness over 200 cases (35 safety/adversarial) scoring routing, tool use (selection, arguments, trajectory), RAG evidence and outcomes.
- Diagnosed live Gemini failures via eval reports and Phoenix traces: state-based tool gating and enriched tool observations ended tool-budget exhaustion on 22 regression cases; caught and fixed a silent fake-embedding bug in live evals.

### Citation-Grounded RAG Career Assistant

- Deployed a full-stack RAG assistant (React/TypeScript, FastAPI on Cloud Run) with Gemini and filtered Pinecone; deterministic input guardrails block prompt-injection and off-topic queries before any model call; output guardrails refuse ungrounded answers.
- Designed an 80-case golden set with 14 release gates; cut false abstentions 10% -> 0% by sizing the output schema to fit the token budget, and raised citation precision 85% -> 98% by making refusals citation-free.

## EDUCATION

- Texas A&M University, College Station, TX - M.S. Operations Research (Data Science) | Dec 2020
- Birla Institute of Technology and Science, Pilani, India - B.Tech, Mechanical Engineering | May 2016
