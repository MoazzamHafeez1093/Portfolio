import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {
  Cloud,
  GitBranch,
  Shield,
  BarChart2,
  Server,
  Brain,
  Terminal,
  Layers,
} from "lucide-react";

const skillCategories = [
  {
    icon: Cloud,
    title: "Cloud Platforms",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    skills: [
      "AWS EC2", "AWS EKS", "AWS Lambda", "API Gateway",
      "SQS FIFO", "SNS", "DynamoDB", "IAM",
      "CloudWatch", "S3", "VPC", "Azure AKS", "Azure App Service",
    ],
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    skills: [
      "Jenkins", "GitHub Actions", "ArgoCD", "GitOps",
      "Docker", "Kubernetes", "Docker Compose",
    ],
  },
  {
    icon: Layers,
    title: "Infrastructure as Code",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    skills: [
      "Terraform", "Ansible",
      "VPC Provisioning", "IAM as Code",
      "EC2 Hardening", "Automated Cluster Setup",
    ],
  },
  {
    icon: Shield,
    title: "Security / DevSecOps",
    color: "text-red-400",
    bg: "bg-red-400/10",
    skills: [
      "SonarQube", "OWASP Dependency-Check",
      "Trivy", "Least-Privilege IAM",
      "SSH Hardening", "fail2ban",
      "Non-root Containers", "EBS Encryption",
    ],
  },
  {
    icon: BarChart2,
    title: "Monitoring & Observability",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    skills: [
      "Prometheus", "Grafana", "CloudWatch",
      "Node Exporter", "Custom Metrics",
      "Real-time Alerting",
    ],
  },
  {
    icon: Brain,
    title: "MLOps",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    skills: [
      "MLflow", "Apache Airflow", "DVC",
      "Experiment Tracking", "Model Versioning",
      "Data Scheduling",
    ],
  },
  {
    icon: Server,
    title: "Container Orchestration",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    skills: [
      "Kubernetes", "AWS EKS", "Azure AKS",
      "ArgoCD", "Rolling Updates",
      "Zero-downtime Deploys", "Resource Allocation",
    ],
  },
  {
    icon: Terminal,
    title: "Scripting & Programming",
    color: "text-green-400",
    bg: "bg-green-400/10",
    skills: [
      "Python", "Bash", "YAML", "Linux",
      "JavaScript", "TypeScript",
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } },
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-card to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Technical Skills
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hands-on with the full Cloud &amp; DevOps stack — provisioning, securing, deploying, and monitoring
              production-grade infrastructure.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div key={index} variants={item}>
                  <Card className="h-full p-5 glow-card border-border/40 bg-card/40 backdrop-blur-sm group hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${category.bg} shrink-0`}>
                        <Icon className={`h-5 w-5 ${category.color}`} />
                      </div>
                      <h3 className="font-semibold text-sm leading-tight">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="text-xs bg-background/50 border border-border/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Currently learning strip */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-500/30 bg-amber-500/5 text-sm text-amber-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              Currently preparing for: <strong className="ml-1">AWS Solutions Architect Associate (SAA-C03)</strong>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;