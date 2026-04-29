import { Card } from "@/components/ui/card";
import { Cloud, Shield, GitBranch, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { value: "4", label: "Cloud Projects Shipped" },
  { value: "600+", label: "Benchmarks Run" },
  { value: "AWS + Azure", label: "Cloud Platforms" },
  { value: "Jun 2026", label: "Graduating" },
];

const focusCards = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    color: "text-sky-400",
    bg: "bg-sky-400/10",
    description:
      "Deployed containerized workloads on AWS EKS and Azure AKS. Provisioned full VPC, EC2, IAM, and networking as code.",
  },
  {
    icon: Shield,
    title: "DevSecOps",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    description:
      "10-stage Jenkins pipelines with SonarQube SAST, OWASP Dependency-Check, and Trivy image scanning before any deploy.",
  },
  {
    icon: GitBranch,
    title: "GitOps & CI/CD",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    description:
      "ArgoCD-driven GitOps: live cluster state continuously reconciled with Git. Zero-downtime rolling updates in ~60 seconds.",
  },
  {
    icon: BarChart2,
    title: "Observability & Research",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    description:
      "Prometheus + Grafana + CloudWatch monitoring on live clusters. Independent Lambda billing research across 600 runs.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-card relative overflow-hidden">
      {/* bg decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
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
              Final year CS student at <strong className="text-foreground">FAST NUCES Islamabad</strong> — fully focused on
              cloud infrastructure, DevOps, and DevSecOps. Building real, production-grade systems and actively seeking
              Cloud/DevOps roles.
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
                className="text-center p-6 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/40 transition-colors duration-300"
              >
                <p className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Story + Focus Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <h3 className="text-2xl font-semibold">My Cloud Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                I started with C++ and Python but quickly found my calling in <strong className="text-foreground">cloud infrastructure</strong>.
                What began as curiosity about containers turned into shipping real Kubernetes clusters on{" "}
                <strong className="text-foreground">AWS EKS</strong> and{" "}
                <strong className="text-foreground">Azure AKS</strong>, designing end-to-end{" "}
                <strong className="text-foreground">GitOps CI/CD pipelines</strong>, and running independent
                cloud cost research.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I've provisioned full AWS infrastructure — VPC, EC2, IAM, Security Groups — as code with{" "}
                <strong className="text-foreground">Terraform and Ansible</strong>, integrated security gates at
                every pipeline stage with <strong className="text-foreground">SonarQube, OWASP, and Trivy</strong>,
                and set up real-time monitoring with{" "}
                <strong className="text-foreground">Prometheus and Grafana</strong> on live clusters.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My most recent independent work was a{" "}
                <strong className="text-foreground">600-run benchmark study</strong> on AWS Lambda's billing change
                in 2025 — quantifying how the INIT phase inclusion shifts cost break-even points by up to{" "}
                <strong className="text-foreground">39%</strong> across workload types.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently preparing for the{" "}
                <strong className="text-foreground">AWS Solutions Architect Associate</strong> certification.
                Graduating <strong className="text-foreground">June 2026</strong> — actively seeking Cloud/DevOps/DevSecOps roles.
              </p>

              {/* Quick contact strip */}
              <div className="flex flex-wrap gap-3 pt-2">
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
                    className="p-6 glow-card border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/40 transition-all duration-300"
                  >
                    <div className={`inline-flex p-3 rounded-lg ${card.bg} mb-4`}>
                      <Icon className={`h-6 w-6 ${card.color}`} />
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
};

export default About;