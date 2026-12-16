import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Shield, Terminal, Layers, Brain, Database } from "lucide-react";
import {
  AwsIcon,
  KubernetesIcon,
  TerraformIcon,
  DockerIcon,
  JenkinsIcon,
  ArgoCDIcon,
  GithubActionsIcon,
  PrometheusIcon,
  GrafanaIcon,
  AnsibleIcon,
  SonarQubeIcon,
} from "@/components/TechIcons";

const cloudServices = [
  "EC2",
  "EKS",
  "Lambda",
  "API Gateway",
  "SQS FIFO",
  "SNS",
  "DynamoDB",
  "IAM",
  "CloudWatch",
  "S3",
  "VPC",
  "EBS",
  "Azure AKS",
  "Cloudflare Workers AI",
  "Render",
];

const skillCategories = [
  {
    CustomIcon: AwsIcon,
    title: "AWS & Cloud Platforms",
    accentClass: "text-orange-400",
    bg: "bg-orange-400/10",
    borderHover: "hover:border-orange-400/40",
    featured: true,
    badges: cloudServices.map((s) => ({ label: s })),
  },
  {
    icons: [
      { Icon: JenkinsIcon, label: "Jenkins" },
      { Icon: GithubActionsIcon, label: "GitHub Actions" },
      { Icon: ArgoCDIcon, label: "ArgoCD" },
      { Icon: DockerIcon, label: "Docker" },
      { Icon: KubernetesIcon, label: "Kubernetes" },
    ],
    title: "DevOps & CI/CD",
    accentClass: "text-violet-400",
    bg: "bg-violet-400/10",
    borderHover: "hover:border-violet-400/40",
    extraBadges: ["GitOps", "Docker Compose", "Kustomize", "Zero-downtime Deploys"],
  },
  {
    icons: [
      { Icon: TerraformIcon, label: "Terraform" },
      { Icon: AnsibleIcon, label: "Ansible" },
    ],
    title: "Infrastructure as Code",
    accentClass: "text-emerald-400",
    bg: "bg-emerald-400/10",
    borderHover: "hover:border-emerald-400/40",
    extraBadges: ["VPC Provisioning", "IAM as Code", "EC2 Hardening", "MicroK8s Automation"],
  },
  {
    icons: [{ Icon: SonarQubeIcon, label: "SonarQube" }],
    title: "Security / DevSecOps",
    accentClass: "text-red-400",
    bg: "bg-red-400/10",
    borderHover: "hover:border-red-400/40",
    IconFallback: Shield,
    extraBadges: [
      "OWASP Dep-Check",
      "Trivy",
      "PostgreSQL RLS",
      "Least-Privilege IAM",
      "SSH Hardening",
      "fail2ban",
      "Non-root Containers",
    ],
  },
  {
    icons: [
      { Icon: PrometheusIcon, label: "Prometheus" },
      { Icon: GrafanaIcon, label: "Grafana" },
    ],
    title: "Monitoring & Observability",
    accentClass: "text-amber-400",
    bg: "bg-amber-400/10",
    borderHover: "hover:border-amber-400/40",
    extraBadges: ["CloudWatch", "Node Exporter", "Custom Metrics", "Real-time Alerting"],
  },
  {
    IconFallback: Database,
    title: "Backend & Databases",
    accentClass: "text-cyan-400",
    bg: "bg-cyan-400/10",
    borderHover: "hover:border-cyan-400/40",
    extraBadges: ["Node.js", "PostgreSQL 18", "MongoDB Atlas", "FastAPI", "Nginx", "S3/R2 Backups"],
  },
  {
    IconFallback: Brain,
    title: "AI & MLOps",
    accentClass: "text-pink-400",
    bg: "bg-pink-400/10",
    borderHover: "hover:border-pink-400/40",
    extraBadges: ["MLflow", "Apache Airflow", "PyTorch", "Cloudflare AI", "Experiment Tracking"],
  },
  {
    IconFallback: Terminal,
    title: "Scripting & Networking",
    accentClass: "text-green-400",
    bg: "bg-green-400/10",
    borderHover: "hover:border-green-400/40",
    extraBadges: ["Python", "Bash", "Ubuntu Linux", "TypeScript", "YAML", "TCP/IP & DNS"],
  },
  {
    IconFallback: Layers,
    title: "Container Orchestration",
    accentClass: "text-sky-400",
    bg: "bg-sky-400/10",
    borderHover: "hover:border-sky-400/40",
    extraBadges: ["AWS EKS", "Azure AKS", "MicroK8s", "Rolling Updates", "ArgoCD"],
  },
];

const containerV = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } } };

const Skills = () => (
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
            Hands-on with the full Cloud, DevOps, and production SaaS stack — with <strong className="text-orange-400">AWS</strong> at the core.
          </p>
        </motion.div>

        <motion.div
          variants={containerV}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {skillCategories.map((cat, i) => {
            const allBadges = [
              ...(cat.icons?.map((ic) => ic.label) ?? []),
              ...(cat.extraBadges ?? []),
              ...(cat.badges?.map((b) => b.label) ?? []),
            ];
            const FirstIcon = cat.icons?.[0]?.Icon ?? null;
            const FallbackIcon = cat.IconFallback ?? null;
            return (
              <motion.div key={i} variants={itemV} className={cat.featured ? "md:col-span-2 xl:col-span-2" : ""}>
                <Card
                  className={`h-full p-5 border-border/40 bg-card/40 backdrop-blur-sm glow-card transition-all duration-300 ${cat.borderHover}`}
                >
                  {/* Header row */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${cat.bg} shrink-0`}>
                      {cat.CustomIcon ? (
                        <cat.CustomIcon className="h-5 w-5" />
                      ) : FirstIcon ? (
                        <FirstIcon className="h-5 w-5" />
                      ) : FallbackIcon ? (
                        <FallbackIcon className={`h-5 w-5 ${cat.accentClass}`} />
                      ) : null}
                    </div>
                    <h3 className={`font-semibold text-sm leading-tight ${cat.featured ? cat.accentClass : ""}`}>
                      {cat.title}
                    </h3>
                  </div>

                  {/* Inline icons for multi-icon cats */}
                  {cat.icons && cat.icons.length > 1 && (
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {cat.icons.map(({ Icon, label }) => (
                        <div key={label} className="flex items-center gap-1 text-xs text-muted-foreground/80">
                          <Icon className="h-4 w-4" />
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {allBadges.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs bg-muted/60 text-foreground border border-border/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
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

        {/* AWS certifications highlight */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mt-12"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3 rounded-xl border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <AwsIcon className="w-5 h-5" />
              <span className="text-orange-400 font-semibold text-sm">AWS Certified Cloud Practitioner (CLF-C02)</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-orange-500/25 text-orange-200 font-bold border border-orange-500/30">
                Issued Jul 18, 2026
              </span>
            </div>
            <span className="hidden sm:block text-border">·</span>
            <span className="text-muted-foreground text-sm">
              Next: <strong className="text-foreground">SAA-C03 (Target Jan 2027)</strong>
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Skills;
