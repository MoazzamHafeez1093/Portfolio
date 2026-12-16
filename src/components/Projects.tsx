import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, ArrowRight } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

type ProjectCategory = "all" | "devops" | "saas" | "ai";

interface ProjectItem {
  title: string;
  date: string;
  category: Exclude<ProjectCategory, "all">;
  metric: string;
  summary: string;
  architecture: string[];
  bullets: string[];
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    title: "Multi-Tenant POS & Inventory Management SaaS",
    date: "Dec 2026",
    category: "saas",
    metric: "PostgreSQL 18 RLS",
    summary:
      "Production multi-tenant SaaS backend enforcing strict tenant isolation at the database engine layer with automated cloud backups.",
    architecture: ["GitHub Actions", "Render", "Node.js (pg.Pool)", "PostgreSQL 18 RLS", "S3 / R2 Backups"],
    bullets: [
      "Enforced tenant isolation via PostgreSQL 18 Row Level Security (RLS) policies across all tenant-scoped tables.",
      "Automated CI/CD releases on Render with scheduled database backups pushed to S3/R2 object storage.",
    ],
    stack: ["PostgreSQL 18", "RLS", "Node.js", "Render", "S3/R2", "GitHub Actions"],
    featured: true,
  },
  {
    title: "CloudPilot: Multi-Tier AWS Kubernetes Platform",
    date: "Apr 2026",
    category: "devops",
    metric: "~60s Commit-to-Live",
    summary:
      "Infrastructure-as-code AWS platform provisioning VPC, EC2, and hardened MicroK8s clusters with GitOps continuous delivery.",
    architecture: ["Terraform", "AWS EC2", "Ansible", "MicroK8s", "GitHub Actions", "ArgoCD"],
    bullets: [
      "Provisioned AWS VPC, subnets, Security Groups, and EC2 (eu-north-1) with Terraform and automated MicroK8s setup via Ansible in under 5 minutes.",
      "Hardened nodes with SSH security, fail2ban, encrypted EBS volumes, non-root containers, and least-privilege IAM.",
    ],
    stack: ["AWS EC2", "Terraform", "Ansible", "MicroK8s", "Kustomize", "ghcr.io", "ArgoCD"],
    github: "https://github.com/MoazzamHafeez1093/Cloudpilot-AWS-Multi-Tier-k8s-terraform-argocd",
    featured: true,
  },
  {
    title: "10-Stage DevSecOps Pipeline on Amazon EKS",
    date: "2026",
    category: "devops",
    metric: "10 Security Stages",
    summary:
      "Security-gated CI/CD pipeline scanning code, dependencies, and container images before GitOps deployment to Amazon EKS.",
    architecture: ["Jenkins", "SonarQube", "OWASP", "Trivy", "ArgoCD", "Amazon EKS"],
    bullets: [
      "Integrated SonarQube SAST, OWASP Dependency-Check, and Trivy image vulnerability scanning as mandatory pipeline gates.",
      "Monitored Jenkins build health and live EKS cluster metrics in Prometheus and Grafana with real-time alerts.",
    ],
    stack: ["Amazon EKS", "Jenkins", "SonarQube", "OWASP", "Trivy", "ArgoCD", "Prometheus", "Grafana"],
    github: "https://github.com/MoazzamHafeez1093/DevSecOps-Netflix-AWS-CICD-Pipeline",
    featured: true,
  },
  {
    title: "VisionSnare: Deepfake Video Detection Engine",
    date: "May 2026",
    category: "ai",
    metric: "99.46% Accuracy",
    summary:
      "Hybrid CNN-LSTM-Attention deepfake video detection model (FYP) containerized and deployed live on AWS EC2.",
    architecture: ["Nginx", "FastAPI", "PyTorch Model", "Docker", "AWS EC2", "MongoDB Atlas"],
    bullets: [
      "Achieved 99.46% accuracy on FakeAVCeleb and 70% zero-shot accuracy on FaceForensics++.",
      "Containerized inference API with Docker and deployed behind Nginx on AWS EC2 with MongoDB Atlas persistence.",
    ],
    stack: ["PyTorch", "FastAPI", "Docker", "Nginx", "MongoDB Atlas", "AWS EC2"],
    live: "https://visionsnare.me",
  },
  {
    title: "Event-Driven Serverless Order Processing",
    date: "2026",
    category: "devops",
    metric: "Ordered FIFO Flow",
    summary:
      "Decoupled serverless order processing architecture on AWS with least-privilege IAM and end-to-end CloudWatch tracing.",
    architecture: ["API Gateway", "Lambda", "DynamoDB", "SQS FIFO", "SNS", "CloudWatch"],
    bullets: [
      "Guaranteed ordered message delivery using SQS FIFO with scoped IAM execution roles per Lambda function.",
      "Added structured CloudWatch logs and metrics to trace order state transitions and debug failures quickly.",
    ],
    stack: ["AWS Lambda", "API Gateway", "SQS FIFO", "DynamoDB", "SNS", "CloudWatch"],
    github: "https://github.com/MoazzamHafeez1093",
  },
  {
    title: "Multi-Region GenAI Platform on Azure AKS",
    date: "2025",
    category: "ai",
    metric: "2 Azure Regions",
    summary:
      "Containerized GenAI application with MLOps tracking and automated testing deployed across two Azure Kubernetes regions.",
    architecture: ["GitHub Actions", "Airflow", "MLflow", "FastAPI", "Azure AKS", "Grafana"],
    bullets: [
      "Scheduled data workflows with Apache Airflow and tracked model versions and experiments with MLflow.",
      "Automated Docker builds, Pytest gating, and live AKS observability with Prometheus and Grafana.",
    ],
    stack: ["Azure AKS", "FastAPI", "Docker", "Airflow", "MLflow", "Prometheus", "Grafana"],
    github: "https://github.com/MoazzamHafeez1093/Genai-K8s-Mlops-Platform",
  },
];

const filterTabs: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "devops", label: "AWS & DevOps" },
  { id: "saas", label: "SaaS & Backend" },
  { id: "ai", label: "AI & MLOps" },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filtered =
    activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              02 / Selected Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Built for Real Infrastructure
            </h2>
            <p className="mt-3 text-zinc-400 max-w-xl">
              Cloud platforms, DevSecOps pipelines, and production systems deployed beyond localhost.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#111114] border border-white/[0.08] w-fit">
            {filterTabs.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="h-full"
            >
              <SpotlightCard className="h-full">
                <div className="p-6 flex flex-col h-full">
                  {/* Top meta row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-zinc-500">{project.date}</span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {project.metric}
                    </span>
                  </div>

                  {/* Title & summary */}
                  <h3 className="text-lg font-semibold text-zinc-100 leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Architecture Flow Strip */}
                  <div className="mt-4 p-3 rounded-lg bg-[#09090B] border border-white/[0.06]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                      Architecture Flow
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                      {project.architecture.map((node, ni) => (
                        <span key={node} className="inline-flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]">
                            {node}
                          </span>
                          {ni < project.architecture.length - 1 && (
                            <ArrowRight className="h-3 w-3 text-amber-400/70 shrink-0" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key bullets */}
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-zinc-300 leading-relaxed list-disc pl-4 marker:text-zinc-600 flex-1">
                    {project.bullets.map((b, bi) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>

                  {/* Footer: stack + links */}
                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="font-mono text-[11px] px-2 py-0.5 text-zinc-500">
                          +{project.stack.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors"
                        >
                          Live
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
