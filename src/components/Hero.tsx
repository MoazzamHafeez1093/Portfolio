import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin, ShieldCheck, Server, GitBranch, BarChart3 } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  AwsIcon,
  KubernetesIcon,
  TerraformIcon,
  DockerIcon,
  ArgoCDIcon,
  GithubActionsIcon,
  AnsibleIcon,
  PrometheusIcon,
} from "@/components/TechIcons";

const coreStack = [
  { label: "AWS", Icon: AwsIcon },
  { label: "Kubernetes", Icon: KubernetesIcon },
  { label: "Terraform", Icon: TerraformIcon },
  { label: "Ansible", Icon: AnsibleIcon },
  { label: "ArgoCD", Icon: ArgoCDIcon },
  { label: "GitHub Actions", Icon: GithubActionsIcon },
  { label: "Docker", Icon: DockerIcon },
  { label: "Prometheus", Icon: PrometheusIcon },
];

const overviewCards = [
  {
    href: "#experience",
    icon: Server,
    iconColor: "text-emerald-400",
    label: "CURRENT ROLE",
    title: "DevOps Engineer · DataInsight",
    detail: "Production CI/CD, multi-tenant PostgreSQL 18 RLS SaaS, and Cloudflare Workers AI chatbot.",
    badge: "Active",
    badgeClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    href: "#certificates",
    icon: ShieldCheck,
    iconColor: "text-amber-400",
    label: "CERTIFICATION",
    title: "AWS Certified Cloud Practitioner",
    detail: "Verified CLF-C02 credential (Jul 2026). Preparing for Solutions Architect Associate (Jan 2027).",
    badge: "CLF-C02",
    badgeClass: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    href: "#projects",
    icon: GitBranch,
    iconColor: "text-zinc-200",
    label: "DELIVERY",
    title: "GitOps & 10-Stage DevSecOps",
    detail: "Terraform + Ansible provisioning (<5 min) and ArgoCD zero-downtime deploys (~60s commit-to-live).",
    badge: "EKS · MicroK8s",
    badgeClass: "text-zinc-300 bg-white/[0.05] border-white/[0.1]",
  },
  {
    href: "#research",
    icon: BarChart3,
    iconColor: "text-amber-300",
    label: "EMPIRICAL RESEARCH",
    title: "AWS Lambda INIT Billing Study",
    detail: "600 reproducible benchmarks quantifying up to a 39% serverless vs container cost shift.",
    badge: "600 Runs",
    badgeClass: "text-zinc-300 bg-white/[0.05] border-white/[0.1]",
  },
];

const Hero = () => {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Subtle architectural grid with radial top fade */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle mask-radial-fade" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] opacity-25 blur-[120px]"
        style={{
          background: "radial-gradient(circle, rgba(245,158,11,0.32) 0%, rgba(9,9,11,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] text-xs font-mono text-zinc-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>DevOps Engineer @ DataInsight</span>
              <span className="text-zinc-600">|</span>
              <span className="inline-flex items-center gap-1 text-zinc-400">
                <MapPin className="h-3 w-3" /> Islamabad
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-zinc-50 leading-[1.08]">
              Muhammad Moazzam Hafeez
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-amber-400/95">
              DevOps &amp; Cloud Engineer · AWS Certified
            </p>

            <p className="mt-5 text-base text-zinc-400 leading-relaxed max-w-xl">
              BS Computer Science graduate from FAST-NUCES Islamabad building production AWS infrastructure,
              automated CI/CD pipelines, multi-tenant PostgreSQL SaaS platforms, and Cloudflare Workers AI systems.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/[0.2] text-zinc-100 font-medium text-sm transition-colors"
              >
                <FileText className="h-4 w-4 text-amber-400" />
                Resume PDF
              </a>
              <a
                href="mailto:moazzaam21@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/[0.08] hover:border-white/[0.18] text-zinc-300 hover:text-zinc-100 text-sm transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>

            {/* Direct links row */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-mono text-zinc-400">
              <a
                href="https://github.com/MoazzamHafeez1093"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/MoazzamHafeez1093
              </a>
              <a
                href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href="https://cp.certmetrics.com/amazon/en/public/verify/credential/5000676d61d440e090cd3193c8a2e7d7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400/90 hover:text-amber-300 transition-colors"
              >
                AWS CLF-C02 Verified
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            {/* Core Stack Strip */}
            <div className="mt-10 pt-8 border-t border-white/[0.08]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-3">
                Core Production Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map(({ label, Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/[0.08] bg-[#111114] text-xs text-zinc-300"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Engineering Overview Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="space-y-3">
              {overviewCards.map((card) => {
                const Icon = card.icon;
                return (
                  <SpotlightCard
                    key={card.title}
                    onClick={() => scrollTo(card.href)}
                    className="cursor-pointer group"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${card.iconColor}`} />
                          <span className="font-mono text-[11px] tracking-wider text-zinc-500">
                            {card.label}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[11px] px-2 py-0.5 rounded border ${card.badgeClass}`}
                        >
                          {card.badge}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors">
                          {card.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
