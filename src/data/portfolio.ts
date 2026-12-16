export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  date: string;
  summary: string;
  stack: string[];
  github?: string;
  live?: string;
}

export interface StackCategory {
  category: string;
  tools: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  date: string;
  detail?: string;
  verifyUrl?: string;
  credentialId?: string;
  inProgress?: boolean;
}

export const profile = {
  name: "Muhammad Moazzam Hafeez",
  title: "DevOps & Cloud Engineer",
  location: "Islamabad, Pakistan",
  summary:
    "DevOps Engineer at DataInsight managing production deployments, CI/CD pipelines, backend systems, and Cloudflare Workers AI integrations for a live SaaS platform. Focused on AWS infrastructure, Kubernetes, Terraform, and automated delivery workflows.",
  links: {
    email: "mailto:moazzaam21@gmail.com",
    emailLabel: "moazzaam21@gmail.com",
    github: "https://github.com/MoazzamHafeez1093",
    linkedin: "https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/",
    resume: "/resume.pdf",
  },
};

export const experiences: ExperienceItem[] = [
  {
    role: "DevOps Engineer",
    company: "DataInsight",
    location: "Islamabad",
    period: "Oct 2026 - Present",
    current: true,
    bullets: [
      "Manage production deployments, CI/CD workflows, and infrastructure reliability for a live SaaS platform.",
      "Handle backend and full-stack engineering tasks alongside deployment automation.",
      "Built and integrated a two-layer customer support chatbot combining instant browser-side FAQ matching with a Cloudflare Workers AI backend to reduce inference latency and cost.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "DevelopersHub",
    location: "Remote",
    period: "Jun 2024 - Jul 2024",
    bullets: [
      "Built responsive React frontend components from Figma specifications and integrated Node.js REST APIs.",
      "Collaborated in Agile sprints, code reviews, and release milestones.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Multi-Tenant POS & IMS SaaS",
    date: "Dec 2026",
    summary:
      "Multi-tenant point-of-sale and inventory management backend built with Node.js (pg.Pool) and PostgreSQL 18. Enforces tenant isolation at the database layer using Row Level Security (RLS), hosted on Render with automated S3/R2 database backups.",
    stack: ["PostgreSQL 18", "RLS", "Node.js", "Render", "S3/R2"],
  },
  {
    title: "CloudPilot: Multi-Tier Microservices on AWS",
    date: "Apr 2026",
    summary:
      "Provisioned multi-tier infrastructure on AWS EC2 (eu-north-1) with Terraform and configured nodes with Ansible. Deployed workloads on microk8s using GitHub Actions CI, ghcr.io, Kustomize overlays, and ArgoCD for GitOps reconciliation.",
    stack: ["AWS EC2", "Terraform", "Ansible", "microk8s", "GitHub Actions", "Kustomize", "ArgoCD"],
    github: "https://github.com/MoazzamHafeez1093/Cloudpilot-AWS-Multi-Tier-k8s-terraform-argocd",
  },
  {
    title: "10-Stage DevSecOps Pipeline on Amazon EKS",
    date: "2026",
    summary:
      "Automated build, security scanning, and delivery pipeline on Amazon EKS integrating Jenkins, SonarQube, OWASP Dependency-Check, Trivy, and ArgoCD. Added Prometheus and Grafana for cluster and application metrics monitoring.",
    stack: ["Amazon EKS", "Jenkins", "SonarQube", "OWASP", "Trivy", "ArgoCD", "Prometheus", "Grafana"],
    github: "https://github.com/MoazzamHafeez1093/DevSecOps-Netflix-AWS-CICD-Pipeline",
  },
  {
    title: "AWS Lambda INIT Phase Billing Research & Benchmark",
    date: "May 2026",
    summary:
      "Independent empirical study covering 600 benchmark runs across compute-heavy, I/O-bound, and mixed workloads. Measured the cost and latency impact of the August 2025 AWS Lambda INIT phase billing change versus containerized EC2 deployments.",
    stack: ["AWS Lambda", "EC2", "CloudWatch", "Python", "Benchmarking"],
    github: "https://github.com/MoazzamHafeez1093/Cloud_Computing_Research_Paper",
  },
  {
    title: "Event-Driven Serverless Order Processing",
    date: "2026",
    summary:
      "Decoupled AWS serverless workflow using API Gateway, Lambda, SQS FIFO for ordered message processing, DynamoDB, SNS notifications, and structured CloudWatch observability with least-privilege IAM.",
    stack: ["API Gateway", "Lambda", "SQS FIFO", "DynamoDB", "SNS", "CloudWatch"],
    github: "https://github.com/MoazzamHafeez1093",
  },
  {
    title: "VisionSnare: Deepfake Video Detection Engine",
    date: "May 2026",
    summary:
      "Hybrid CNN-LSTM-Attention deepfake detection model achieving 99.46% accuracy on FakeAVCeleb and 70% zero-shot accuracy on FaceForensics++. Containerized with Docker and deployed on AWS EC2 behind Nginx with FastAPI and MongoDB Atlas.",
    stack: ["PyTorch", "Docker", "FastAPI", "Nginx", "MongoDB Atlas", "AWS EC2"],
    live: "https://visionsnare.me",
  },
];

export const techStack: StackCategory[] = [
  {
    category: "Cloud",
    tools:
      "AWS (EC2, VPC, IAM, S3, EKS, Lambda, API Gateway, DynamoDB, SQS, SNS, CloudWatch), Azure (AKS), Cloudflare Workers",
  },
  {
    category: "Containers & IaC",
    tools: "Docker, Kubernetes, microk8s, Terraform, Ansible, Kustomize",
  },
  {
    category: "CI/CD & GitOps",
    tools: "GitHub Actions, Jenkins, ArgoCD",
  },
  {
    category: "Observability & Security",
    tools: "Prometheus, Grafana, SonarQube, Trivy, OWASP Dependency-Check",
  },
  {
    category: "Backend & Databases",
    tools: "Python, Bash, Linux, Node.js, PostgreSQL (RLS), MongoDB, Nginx",
  },
];

export const educationAndCerts: EducationItem[] = [
  {
    title: "BS in Computer Science",
    institution: "FAST-NUCES Islamabad",
    date: "Jun 2026",
  },
  {
    title: "AWS Certified Cloud Practitioner (CLF-C02)",
    institution: "Amazon Web Services",
    date: "Jul 2026",
    credentialId: "5000676d61d440e090cd3193c8a2e7d7",
    verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5000676d61d440e090cd3193c8a2e7d7",
  },
  {
    title: "AWS Certified Solutions Architect - Associate (SAA-C03)",
    institution: "Amazon Web Services",
    date: "Target Jan 2027",
    inProgress: true,
  },
];
