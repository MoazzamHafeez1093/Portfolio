import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

type ProjectCategory = "all" | "devops" | "saas" | "ai";

interface ProjectItem {
  title: string;
  year: string;
  category: Exclude<ProjectCategory, "all">;
  emoji: string;
  color: string;
  borderColor: string;
  accentColor: string;
  titleHoverColor: string;
  stack: string[];
  bullets: string[];
  github?: string;
  liveDemo?: string;
  featured?: boolean;
}

const projects: ProjectItem[] = [
  {
    title: "Multi-Tenant POS & Inventory Management SaaS",
    year: "Dec 2026",
    category: "saas",
    emoji: "🏗️",
    color: "from-emerald-500/20 to-teal-500/10",
    borderColor: "hover:border-emerald-500/40",
    accentColor: "text-emerald-400",
    titleHoverColor: "group-hover:text-emerald-400",
    stack: ["PostgreSQL 18", "Row Level Security (RLS)", "Node.js", "pg.Pool", "Render", "S3 / R2 Backups", "GitHub Actions"],
    bullets: [
      "Architected and maintain a multi-tenant POS and inventory management SaaS backend powered by Node.js (pg.Pool) and PostgreSQL 18.",
      "Enforced strict tenant isolation at the database layer using PostgreSQL Row Level Security (RLS) policies across all tenant-scoped tables.",
      "Automated production deployments via GitHub Actions on Render with scheduled encrypted database backups pushed to S3/R2 storage.",
    ],
    featured: true,
  },
  {
    title: "CloudPilot: Multi-Tier AWS Kubernetes Platform",
    year: "Apr 2026",
    category: "devops",
    emoji: "☁️",
    color: "from-sky-500/20 to-blue-500/10",
    borderColor: "hover:border-sky-500/40",
    accentColor: "text-sky-400",
    titleHoverColor: "group-hover:text-sky-400",
    stack: ["AWS EC2", "Terraform", "Ansible", "MicroK8s", "GitHub Actions", "ghcr.io", "Kustomize", "ArgoCD"],
    bullets: [
      "Provisioned multi-tier AWS infrastructure (VPC, subnets, Security Groups, EC2 in eu-north-1) with Terraform and automated Linux + MicroK8s setup with Ansible in under 5 minutes.",
      "Built a GitOps CI/CD pipeline with GitHub Actions, ghcr.io, Kustomize overlays, and ArgoCD deploying four microservices within ~60 seconds of a commit.",
      "Hardened nodes with SSH security, fail2ban, encrypted EBS volumes, non-root containers, and least-privilege IAM roles.",
    ],
    github: "https://github.com/MoazzamHafeez1093/Cloudpilot-AWS-Multi-Tier-k8s-terraform-argocd",
    featured: true,
  },
  {
    title: "10-Stage DevSecOps Pipeline on Amazon EKS",
    year: "2026",
    category: "devops",
    emoji: "🔐",
    color: "from-red-500/20 to-orange-500/10",
    borderColor: "hover:border-red-500/40",
    accentColor: "text-red-400",
    titleHoverColor: "group-hover:text-red-400",
    stack: ["Amazon EKS", "Jenkins", "ArgoCD", "Kubernetes", "SonarQube", "OWASP", "Trivy", "Prometheus", "Grafana"],
    bullets: [
      "Built a 10-stage Jenkins CI/CD pipeline with security gates at every stage — SonarQube SAST, OWASP Dependency-Check, and Trivy image scanning before any deployment proceeds.",
      "Deployed to Amazon EKS via ArgoCD with GitOps reconciliation, keeping live cluster state continuously synced with Git.",
      "Configured Prometheus and Grafana to monitor Jenkins, pod health, and cluster resource usage with real-time alerting.",
    ],
    github: "https://github.com/MoazzamHafeez1093/DevSecOps-Netflix-AWS-CICD-Pipeline",
    featured: true,
  },
  {
    title: "VisionSnare: Deepfake Video Detection Engine (FYP)",
    year: "May 2026",
    category: "ai",
    emoji: "👁️",
    color: "from-fuchsia-500/20 to-purple-500/10",
    borderColor: "hover:border-fuchsia-500/40",
    accentColor: "text-fuchsia-400",
    titleHoverColor: "group-hover:text-fuchsia-400",
    stack: ["PyTorch", "CNN-LSTM-Attention", "FastAPI", "Docker", "Nginx", "MongoDB Atlas", "AWS EC2"],
    bullets: [
      "Trained a hybrid CNN-LSTM-Attention deepfake video detection model achieving 99.46% accuracy on FakeAVCeleb and 70% zero-shot accuracy on FaceForensics++.",
      "Containerized the FastAPI inference backend with Docker and deployed on AWS EC2 behind an Nginx reverse proxy with MongoDB Atlas.",
      "Live production web interface hosted at visionsnare.me for end-to-end video upload and deepfake analysis.",
    ],
    liveDemo: "https://visionsnare.me",
  },
  {
    title: "Event-Driven Serverless Order Processing on AWS",
    year: "2026",
    category: "devops",
    emoji: "⚡",
    color: "from-amber-500/20 to-yellow-500/10",
    borderColor: "hover:border-amber-500/40",
    accentColor: "text-amber-400",
    titleHoverColor: "group-hover:text-amber-400",
    stack: ["AWS Lambda", "API Gateway", "SQS FIFO", "DynamoDB", "SNS", "IAM", "CloudWatch"],
    bullets: [
      "Built a fully decoupled event-driven order workflow on AWS: API Gateway → Lambda → DynamoDB → SQS FIFO → SNS with least-privilege IAM scoping.",
      "Added structured CloudWatch logging, custom metrics, and traces across every service to debug failures end to end.",
      "Designed for ordered message guarantees and resilient retry handling under bursty order traffic.",
    ],
    github: "https://github.com/MoazzamHafeez1093",
  },
  {
    title: "Containerized GenAI Platform on Azure AKS",
    year: "2025",
    category: "ai",
    emoji: "🤖",
    color: "from-violet-500/20 to-indigo-500/10",
    borderColor: "hover:border-violet-500/40",
    accentColor: "text-violet-400",
    titleHoverColor: "group-hover:text-violet-400",
    stack: ["Azure AKS", "Kubernetes", "FastAPI", "Docker", "MLflow", "Airflow", "GitHub Actions", "Prometheus", "Grafana"],
    bullets: [
      "Deployed a multi-service GenAI application across two Azure AKS regions using FastAPI and Docker with custom resource allocation strategies.",
      "Built an MLOps workflow using Apache Airflow for data scheduling and MLflow for experiment tracking and model versioning.",
      "Automated CI/CD with GitHub Actions, Pytest gating, Docker builds, and Prometheus + Grafana live cluster monitoring.",
    ],
    github: "https://github.com/MoazzamHafeez1093/Genai-K8s-Mlops-Platform",
  },
];

const filterTabs: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "devops", label: "AWS & DevOps" },
  { id: "saas", label: "SaaS & Backend" },
  { id: "ai", label: "AI & MLOps" },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-card to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] right-[5%] w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[15%] left-[5%] w-80 h-80 bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Production-grade cloud, DevOps, SaaS, and AI systems — deployed to real infrastructure, not localhost.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-primary/20 border-primary/60 text-primary"
                      : "border-border/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-8">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
              >
                <Card
                  className={`group relative overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm transition-all duration-500 hover:shadow-elegant ${project.borderColor} ${
                    project.featured ? "ring-1 ring-primary/20" : ""
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none`}
                  />

                  <div className="relative p-8">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{project.emoji}</span>
                        <div>
                          <div className="flex items-center gap-3 flex-wrap mb-1">
                            <h3 className={`text-xl md:text-2xl font-bold ${project.titleHoverColor} transition-colors duration-300`}>
                              {project.title}
                            </h3>
                            {project.featured && (
                              <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">Featured</Badge>
                            )}
                          </div>
                          <span className={`text-sm font-medium ${project.accentColor}`}>{project.year}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        {project.liveDemo && (
                          <Button variant="outline" size="sm" className="gap-1.5 h-9" asChild>
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Site
                            </a>
                          </Button>
                        )}
                        {project.github && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-1.5 h-9 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                            asChild
                          >
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-3 mb-6">
                      {project.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex items-start gap-2 text-muted-foreground leading-relaxed">
                          <ChevronRight className={`h-4 w-4 mt-0.5 shrink-0 ${project.accentColor}`} />
                          <span className="text-sm md:text-base">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech, ti) => (
                        <Badge
                          key={ti}
                          variant="secondary"
                          className="text-xs bg-muted/60 text-foreground border border-border/60 hover:border-primary/40 transition-colors duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-4">More projects and experiments on GitHub</p>
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-300 font-medium"
            >
              <Github className="h-5 w-5" />
              github.com/MoazzamHafeez1093
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
