import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Cloud, Shield, GitBranch, BarChart2 } from "lucide-react";
import { AwsIcon } from "@/components/TechIcons";

const stats = [
  { value: "AWS", label: "Primary Cloud Platform", highlight: true },
  { value: "600+", label: "Benchmarks Run" },
  { value: "DevSecOps", label: "10-Stage Pipeline" },
  { value: "CCP", label: "AWS Certified · Jul 2026", isCert: true },
];

const focusCards = [
  {
    icon: AwsIcon,
    isCustom: true,
    title: "AWS Cloud Infrastructure",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "group-hover:border-orange-400/40",
    description: "Deployed containerized workloads on AWS EKS. Provisioned full VPC, EC2, IAM, Security Groups, and networking as code with Terraform.",
  },
  {
    icon: Shield,
    title: "DevSecOps Pipelines",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "group-hover:border-emerald-400/40",
    description: "10-stage Jenkins pipelines: SonarQube SAST, OWASP Dependency-Check, Trivy image scanning — security gated before any deployment.",
  },
  {
    icon: GitBranch,
    title: "GitOps & CI/CD",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "group-hover:border-violet-400/40",
    description: "ArgoCD-driven GitOps: live cluster state continuously reconciled with Git. Zero-downtime rolling updates within ~60 seconds of a commit.",
  },
  {
    icon: BarChart2,
    title: "Observability & Research",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "group-hover:border-amber-400/40",
    description: "Prometheus + Grafana + CloudWatch on live clusters. Independent 600-run Lambda billing research showing 39% cost break-even shift.",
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

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Final year CS student at <strong className="text-foreground">FAST NUCES Islamabad</strong> — fully dedicated to
            cloud infrastructure, DevOps, and DevSecOps on <strong className="text-orange-400">AWS</strong>. Actively seeking Cloud/DevOps roles.
          </p>
        </motion.div>

        {/* Stat Strip */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {stats.map((stat, i) => (
            <div key={i} className={`text-center p-6 rounded-xl border backdrop-blur-sm transition-colors duration-300 ${
              stat.highlight
                ? "border-orange-500/40 bg-orange-500/5 hover:border-orange-500/60"
                : (stat as any).isCert
                ? "border-orange-400/40 bg-gradient-to-br from-orange-500/8 to-amber-500/5 hover:border-orange-400/60"
                : "border-border/50 bg-card/40 hover:border-primary/40"
            }`}>
              {stat.highlight
                ? <div className="flex justify-center mb-1"><AwsIcon className="w-8 h-8" /></div>
                : (stat as any).isCert
                ? <div className="flex justify-center items-center gap-1.5 mb-1">
                    <AwsIcon className="w-6 h-6" />
                    <p className="text-xl font-bold text-orange-400">{stat.value}</p>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-orange-500/25 text-orange-300 font-bold border border-orange-500/30">NEW</span>
                  </div>
                : <p className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</p>
              }
              {stat.highlight && <p className="text-sm font-bold text-orange-400">{stat.value}</p>}
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-5">
            <h3 className="text-2xl font-semibold">My Cloud Journey</h3>
            <p className="text-muted-foreground leading-relaxed">
              I started with C++ and Python but quickly found my direction in <strong className="text-foreground">AWS cloud infrastructure</strong>.
              What began as curiosity about containers turned into shipping real Kubernetes clusters on{" "}
              <strong className="text-orange-400">AWS EKS</strong>, designing end-to-end{" "}
              <strong className="text-foreground">GitOps CI/CD pipelines</strong>, and running independent cloud cost research.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I've provisioned full <strong className="text-orange-400">AWS</strong> infrastructure — VPC, EC2, IAM, Security Groups —
              as code with <strong className="text-foreground">Terraform and Ansible</strong>, integrated security gates at every pipeline
              stage with <strong className="text-foreground">SonarQube, OWASP, and Trivy</strong>, and set up real-time monitoring with{" "}
              <strong className="text-foreground">Prometheus and Grafana</strong> on live clusters.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My most recent independent work: a <strong className="text-foreground">600-run benchmark study</strong> on AWS Lambda's
              2025 billing change — quantifying how INIT phase inclusion shifts cost break-even points by up to{" "}
              <strong className="text-orange-400">39%</strong>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Now <strong className="text-orange-400">AWS Certified Cloud Practitioner (CLF-C02)</strong> — earned July 18, 2026.
              Actively targeting <strong className="text-orange-400">AWS Solutions Architect Associate</strong> next.
              Graduated <strong className="text-foreground">June 2026</strong> — open to Cloud/DevOps/DevSecOps roles.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="https://github.com/MoazzamHafeez1093" target="_blank" rel="noopener noreferrer"
                className="text-sm px-4 py-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-300">
                github.com/MoazzamHafeez1093
              </a>
              <a href="mailto:moazzaam21@gmail.com"
                className="text-sm px-4 py-2 rounded-lg border border-border hover:border-primary/50 hover:text-primary transition-all duration-300">
                moazzaam21@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Focus Cards */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Card key={i} className={`group p-6 glow-card border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-300 ${card.border}`}>
                  <div className={`inline-flex p-3 rounded-lg ${card.bg} mb-4`}>
                    {card.isCustom
                      ? <Icon className="h-6 w-6" />
                      : <Icon className={`h-6 w-6 ${card.color}`} />
                    }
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