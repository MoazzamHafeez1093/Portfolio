import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Shield, GitBranch, BarChart2 } from "lucide-react";
import { AwsIcon } from "@/components/TechIcons";

interface StatItem {
  value: string;
  label: string;
  highlight?: boolean;
  isCert?: boolean;
}

const stats: StatItem[] = [
  { value: "AWS", label: "Primary Cloud Platform", highlight: true },
  { value: "DataInsight", label: "DevOps Engineer (Current)" },
  { value: "600+", label: "Cloud Benchmarks Run" },
  { value: "CLF-C02", label: "AWS Certified · Jul 2026", isCert: true },
];

const focusCards = [
  {
    icon: AwsIcon,
    isCustom: true,
    title: "AWS Cloud Infrastructure",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "group-hover:border-orange-400/40",
    description:
      "Provisioned full AWS VPC, EC2, IAM, EKS, and serverless stacks as code with Terraform and Ansible, plus production multi-tenant SaaS deployments.",
  },
  {
    icon: Shield,
    title: "DevSecOps & DB Security",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "group-hover:border-emerald-400/40",
    description:
      "10-stage Jenkins security pipelines (SonarQube, OWASP, Trivy) and PostgreSQL 18 Row Level Security (RLS) with automated S3/R2 backups.",
  },
  {
    icon: GitBranch,
    title: "GitOps & CI/CD",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "group-hover:border-violet-400/40",
    description:
      "ArgoCD, GitHub Actions, and Kustomize workflows delivering zero-downtime rolling updates to Kubernetes clusters within ~60 seconds of a commit.",
  },
  {
    icon: BarChart2,
    title: "Observability & Research",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "group-hover:border-amber-400/40",
    description:
      "Prometheus, Grafana, and CloudWatch on live clusters, alongside an independent 600-run AWS Lambda INIT billing benchmark study.",
  },
];

const About = () => (
  <section id="about" className="py-24 bg-gradient-to-b from-background to-card relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/4 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/4 rounded-full blur-[120px]" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            BS Computer Science graduate from <strong className="text-foreground">FAST-NUCES Islamabad</strong> (June 2026) and{" "}
            <strong className="text-foreground">DevOps Engineer at DataInsight</strong> — building reliable cloud infrastructure,
            automated CI/CD pipelines, and scalable backend systems.
          </p>
        </motion.div>

        {/* Stat Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`text-center p-6 rounded-xl border backdrop-blur-sm transition-colors duration-300 ${
                stat.highlight
                  ? "border-orange-500/40 bg-orange-500/5 hover:border-orange-500/60"
                  : stat.isCert
                  ? "border-orange-400/40 bg-gradient-to-br from-orange-500/8 to-amber-500/5 hover:border-orange-400/60"
                  : "border-border/50 bg-card/40 hover:border-primary/40"
              }`}
            >
              {stat.highlight ? (
                <div className="flex justify-center mb-1">
                  <AwsIcon className="w-8 h-8" />
                </div>
              ) : stat.isCert ? (
                <div className="flex justify-center items-center gap-1.5 mb-1">
                  <AwsIcon className="w-6 h-6" />
                  <p className="text-xl font-bold text-orange-400">{stat.value}</p>
                </div>
              ) : (
                <p className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</p>
              )}
              {stat.highlight && <p className="text-sm font-bold text-orange-400">{stat.value}</p>}
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-semibold">My Cloud &amp; DevOps Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              Currently working as a <strong className="text-foreground">DevOps Engineer at DataInsight</strong> in Islamabad,
              where I manage production deployments, GitHub Actions CI/CD workflows, automated database backups, and backend systems
              for a live multi-tenant SaaS platform — alongside shipping a two-layer browser FAQ and{" "}
              <strong className="text-orange-400">Cloudflare Workers AI</strong> customer support chatbot.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Across <strong className="text-orange-400">AWS</strong> and Azure, I&apos;ve provisioned VPC, EC2, EKS, IAM, and
              MicroK8s infrastructure as code with <strong className="text-foreground">Terraform and Ansible</strong>, built
              security-gated pipelines with <strong className="text-foreground">Jenkins, SonarQube, OWASP, Trivy, and ArgoCD</strong>,
              and deployed real-time observability with <strong className="text-foreground">Prometheus and Grafana</strong>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I also completed an independent <strong className="text-foreground">600-run benchmark study</strong> on AWS Lambda&apos;s
              August 2025 INIT phase billing change (quantifying up to a <strong className="text-orange-400">39%</strong> cost
              break-even shift) and deployed my deepfake detection FYP (<strong className="text-foreground">VisionSnare</strong>)
              live on AWS EC2.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Earned <strong className="text-orange-400">AWS Certified Cloud Practitioner (CLF-C02)</strong> in July 2026 and
              actively preparing for <strong className="text-orange-400">AWS Solutions Architect Associate (SAA-C03)</strong>{" "}
              (targeting January 2027).
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded-lg border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium"
              >
                View Resume PDF
              </a>
              <a
                href="https://github.com/MoazzamHafeez1093"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                github.com/MoazzamHafeez1093
              </a>
              <a
                href="mailto:moazzaam21@gmail.com"
                className="text-sm px-4 py-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                moazzaam21@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Focus Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {focusCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Card
                  key={i}
                  className={`group p-6 glow-card border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-300 ${card.border}`}
                >
                  <div className={`inline-flex p-3 rounded-lg ${card.bg} mb-4`}>
                    {card.isCustom ? (
                      <Icon className="h-6 w-6" />
                    ) : (
                      <Icon className={`h-6 w-6 ${card.color}`} />
                    )}
                  </div>
                  <h4 className="text-base font-semibold mb-2">{card.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                </Card>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
