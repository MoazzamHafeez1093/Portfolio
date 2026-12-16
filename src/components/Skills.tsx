import { motion } from "framer-motion";
import { Shield, Database, Terminal, Layers } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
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

const skillGroups = [
  {
    title: "Cloud Platforms",
    CustomIcon: AwsIcon,
    span: "lg:col-span-2",
    items: [
      "AWS EC2",
      "AWS EKS",
      "AWS Lambda",
      "API Gateway",
      "SQS FIFO",
      "SNS",
      "DynamoDB",
      "S3",
      "VPC",
      "IAM",
      "CloudWatch",
      "Azure AKS",
      "Cloudflare Workers AI",
      "Render",
    ],
  },
  {
    title: "CI/CD & GitOps",
    icons: [
      { Icon: GithubActionsIcon, label: "GitHub Actions" },
      { Icon: JenkinsIcon, label: "Jenkins" },
      { Icon: ArgoCDIcon, label: "ArgoCD" },
    ],
    items: ["GitHub Actions", "Jenkins", "ArgoCD", "GitOps", "ghcr.io", "Zero-Downtime Deploys"],
  },
  {
    title: "Containers & IaC",
    icons: [
      { Icon: DockerIcon, label: "Docker" },
      { Icon: KubernetesIcon, label: "Kubernetes" },
      { Icon: TerraformIcon, label: "Terraform" },
      { Icon: AnsibleIcon, label: "Ansible" },
    ],
    items: ["Docker", "Docker Compose", "Kubernetes", "MicroK8s", "Terraform", "Ansible", "Kustomize"],
  },
  {
    title: "Observability & Security",
    icons: [
      { Icon: PrometheusIcon, label: "Prometheus" },
      { Icon: GrafanaIcon, label: "Grafana" },
      { Icon: SonarQubeIcon, label: "SonarQube" },
    ],
    FallbackIcon: Shield,
    items: [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "SonarQube",
      "Trivy",
      "OWASP Dependency-Check",
      "PostgreSQL RLS",
      "SSH Hardening",
      "fail2ban",
    ],
  },
  {
    title: "Backend & Databases",
    FallbackIcon: Database,
    items: ["Node.js (pg.Pool)", "PostgreSQL 18", "MongoDB Atlas", "FastAPI", "Nginx", "S3 / R2 Backups"],
  },
  {
    title: "Scripting, MLOps & Networking",
    FallbackIcon: Terminal,
    items: ["Python", "Bash", "Ubuntu Linux", "TypeScript", "YAML", "MLflow", "Apache Airflow", "TCP/IP & DNS"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
            04 / Technical Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Tools &amp; Infrastructure
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl">
            Production tooling across AWS, Kubernetes, IaC, CI/CD, observability, and backend systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => {
            const Fallback = group.FallbackIcon ?? Layers;
            const PrimaryIcon = group.icons?.[0]?.Icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={group.span ?? ""}
              >
                <SpotlightCard className="h-full">
                  <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-md bg-white/[0.04] border border-white/[0.08]">
                          {group.CustomIcon ? (
                            <group.CustomIcon className="h-4 w-4" />
                          ) : PrimaryIcon ? (
                            <PrimaryIcon className="h-4 w-4" />
                          ) : (
                            <Fallback className="h-4 w-4 text-amber-400" />
                          )}
                        </div>
                        <h3 className="text-sm font-semibold text-zinc-100">{group.title}</h3>
                      </div>

                      {group.icons && group.icons.length > 1 && (
                        <div className="flex items-center gap-2 opacity-80">
                          {group.icons.map(({ Icon, label }) => (
                            <span key={label} title={label}>
                              <Icon className="h-4 w-4" />
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#09090B] border border-white/[0.07] text-zinc-300 hover:border-amber-500/40 hover:text-zinc-100 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
