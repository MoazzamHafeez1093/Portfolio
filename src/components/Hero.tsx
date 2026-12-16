import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Briefcase, FileText, ExternalLink } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import {
  AwsIcon,
  KubernetesIcon,
  TerraformIcon,
  DockerIcon,
  JenkinsIcon,
  ArgoCDIcon,
  PrometheusIcon,
  AnsibleIcon,
} from "@/components/TechIcons";

const techPills = [
  { label: "AWS", Icon: AwsIcon, color: "text-orange-400 border-orange-500/30 bg-orange-500/5" },
  { label: "Kubernetes", Icon: KubernetesIcon, color: "text-blue-400 border-blue-500/30 bg-blue-500/5" },
  { label: "Terraform", Icon: TerraformIcon, color: "text-violet-400 border-violet-500/30 bg-violet-500/5" },
  { label: "Jenkins", Icon: JenkinsIcon, color: "text-red-400 border-red-500/30 bg-red-500/5" },
  { label: "ArgoCD", Icon: ArgoCDIcon, color: "text-orange-300 border-orange-400/30 bg-orange-400/5" },
  { label: "Docker", Icon: DockerIcon, color: "text-sky-400 border-sky-500/30 bg-sky-500/5" },
  { label: "Prometheus", Icon: PrometheusIcon, color: "text-orange-400 border-orange-400/20 bg-orange-400/5" },
  { label: "Ansible", Icon: AnsibleIcon, color: "text-gray-300 border-gray-500/30 bg-gray-500/5" },
];

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Hero Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.04)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Current Role badge */}
          <div className="flex justify-center mb-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 backdrop-blur-sm text-sm font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              DevOps Engineer @ DataInsight · Islamabad, Pakistan
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-5 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Hi, I&apos;m <span className="gradient-text">Moazzam Hafeez</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-5 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            DevOps Engineer · Cloud Infrastructure · DevSecOps
          </h2>

          {/* AWS Certified Cloud Practitioner highlight */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-orange-500/40 bg-orange-500/10 backdrop-blur-sm">
              <AwsIcon className="w-6 h-6" />
              <span className="text-orange-300 font-semibold text-sm sm:text-base tracking-wide">AWS &amp; Multi-Cloud</span>
              <span className="text-muted-foreground text-xs sm:text-sm">· EKS · EC2 · Lambda · Terraform · Cloudflare</span>
            </div>
            <a
              href="https://cp.certmetrics.com/amazon/en/public/verify/credential/5000676d61d440e090cd3193c8a2e7d7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-orange-400/60 bg-gradient-to-r from-orange-500/15 to-amber-500/10 hover:from-orange-500/25 hover:to-amber-500/20 transition-all duration-300 group"
            >
              <span className="text-orange-300 font-semibold text-sm">AWS Certified Cloud Practitioner</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-orange-500/25 text-orange-200 font-bold">CLF-C02</span>
              <ExternalLink className="h-3.5 w-3.5 text-orange-300/80 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          <p className="text-base md:text-lg text-muted-foreground mb-9 max-w-2xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.35s" }}>
            Managing production deployments, <strong className="text-foreground">GitOps CI/CD pipelines</strong>, multi-tenant SaaS infrastructure,
            and <strong className="text-orange-400">AWS</strong> cloud architectures — from Terraform &amp; Kubernetes to Cloudflare Workers AI.
          </p>

          {/* Animated tech pills with brand icons */}
          <div className="flex flex-wrap justify-center gap-2 mb-9 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
            {techPills.map(({ label, Icon, color }, i) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-sm transition-all duration-300 hover:scale-105 ${color}`}
                style={{ animationDelay: `${0.5 + i * 0.05}s` }}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.55s" }}>
            <Button variant="hero" size="lg" className="text-base px-8 gap-2" onClick={() => scrollToSection("projects")}>
              <Briefcase className="h-4 w-4" />
              View My Projects
            </Button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-primary/50 bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-base font-medium backdrop-blur-sm"
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-border/60 bg-card/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-base font-medium backdrop-blur-sm"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-7 animate-fade-in-up" style={{ animationDelay: "0.65s" }}>
            <a
              href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card/40 border border-border hover:border-blue-500/60 hover:scale-105 transition-all duration-300 text-sm"
            >
              <Linkedin className="h-4 w-4 text-blue-500" />
              <span className="font-medium">LinkedIn</span>
            </a>
            <a
              href="mailto:moazzaam21@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card/40 border border-border hover:border-primary/60 hover:scale-105 transition-all duration-300 text-sm"
            >
              <span className="font-medium">moazzaam21@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 animate-float">
        <button
          type="button"
          aria-label="Scroll to About section"
          onClick={() => scrollToSection("about")}
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <ChevronDown className="h-8 w-8" />
        </button>
      </div>

      <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl animate-pulse-glow hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse-glow hidden lg:block" style={{ animationDelay: "1s" }} />
    </section>
  );
};

export default Hero;
