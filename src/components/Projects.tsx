import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "DevSecOps Pipeline on AWS EKS",
    year: "2026",
    emoji: "🔐",
    color: "from-red-500/20 to-orange-500/10",
    borderColor: "hover:border-red-500/40",
    accentColor: "text-red-400",
    stack: ["Jenkins", "ArgoCD", "Kubernetes", "AWS EKS", "SonarQube", "OWASP", "Trivy", "Prometheus", "Grafana"],
    bullets: [
      "Built a 10-stage Jenkins CI/CD pipeline with security gates at every stage — static analysis with SonarQube, dependency scanning with OWASP Dependency-Check, and image scanning with Trivy before any deployment proceeds.",
      "Deployed to AWS EKS via ArgoCD with GitOps-based sync, keeping the live cluster state continuously reconciled with the Git repository.",
      "Configured Prometheus and Grafana to monitor pod health and resource usage with real-time alerting on anomalies.",
    ],
    github: "https://github.com/MoazzamHafeez1093/DevSecOps-Netflix-AWS-CICD-Pipeline",
    featured: true,
  },
  {
    title: "Cloudpilot: Multi-Tier AWS Kubernetes Platform",
    year: "2026",
    emoji: "☁️",
    color: "from-sky-500/20 to-blue-500/10",
    borderColor: "hover:border-sky-500/40",
    accentColor: "text-sky-400",
    stack: ["Terraform", "Ansible", "Kubernetes", "AWS EKS", "ArgoCD", "GitHub Actions", "JWT", "bcrypt"],
    bullets: [
      "Provisioned full AWS infrastructure (VPC, EC2, Security Groups, IAM roles) as code with Terraform and automated Kubernetes cluster setup and server hardening with Ansible on AWS EC2.",
      "Built a GitOps CI/CD pipeline with GitHub Actions and ArgoCD deploying four Node.js microservices to Kubernetes within ~60 seconds of a code commit with zero-downtime rolling updates.",
      "Applied production security: non-root containers, encrypted EBS volumes, SSH hardening with fail2ban, least-privilege IAM, and JWT authentication with bcrypt at the application layer.",
    ],
    github: "https://github.com/MoazzamHafeez1093/Cloudpilot-AWS-Multi-Tier-k8s-terraform-argocd",
    featured: true,
  },
  {
    title: "Containerized GenAI Platform on Azure AKS",
    year: "2025",
    emoji: "🤖",
    color: "from-violet-500/20 to-purple-500/10",
    borderColor: "hover:border-violet-500/40",
    accentColor: "text-violet-400",
    stack: ["Azure AKS", "Kubernetes", "FastAPI", "Docker", "MLflow", "Airflow", "GitHub Actions", "Prometheus", "Grafana"],
    bullets: [
      "Deployed a multi-service GenAI application to Azure AKS across regions using FastAPI and Docker, scripting custom resource allocation strategies to work around subscription quota limits.",
      "Set up an MLOps pipeline with Airflow for data scheduling and MLflow for experiment tracking and model versioning.",
      "Automated deployments through GitHub Actions with Pytest gating, Docker builds, and Prometheus & Grafana monitoring on the live cluster.",
    ],
    github: "https://github.com/MoazzamHafeez1093/Genai-K8s-Mlops-Platform",
  },
  {
    title: "Serverless Order Processing System on AWS",
    year: "2026",
    emoji: "⚡",
    color: "from-amber-500/20 to-yellow-500/10",
    borderColor: "hover:border-amber-500/40",
    accentColor: "text-amber-400",
    stack: ["AWS Lambda", "API Gateway", "SQS FIFO", "DynamoDB", "SNS", "IAM", "CloudWatch"],
    bullets: [
      "Built a fully event-driven order pipeline on AWS: API Gateway → Lambda → DynamoDB → SQS FIFO → SNS, with least-privilege IAM scoping.",
      "End-to-end CloudWatch observability with structured logging, custom metrics, and traces across every service in the pipeline.",
      "Live demo hosted on GitHub Pages with documented architecture and full infrastructure walkthrough in the repo.",
    ],
    github: "https://github.com/MoazzamHafeez1093",
    liveDemo: "https://moazzamhafeez1093.github.io",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50 },
  },
};

const Projects = () => {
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
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Production-grade cloud and DevOps projects — each deployed to real infrastructure, not localhost.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={item}>
                <Card
                  className={`group overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm transition-all duration-500 hover:shadow-elegant ${project.borderColor} ${project.featured ? "ring-1 ring-primary/20" : ""}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none`} />

                  <div className="relative p-8">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{project.emoji}</span>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className={`text-xl md:text-2xl font-bold group-hover:${project.accentColor} transition-colors duration-300`}>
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
                              Live Demo
                            </a>
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="gap-1.5 h-9 hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        </Button>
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
                          className="text-xs bg-background/40 border border-border/50 hover:border-primary/40 transition-colors duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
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
