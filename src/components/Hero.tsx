import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Download, Briefcase } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70"></div>
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-5xl mx-auto">

          {/* Open to Opportunities Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Open to Cloud & DevOps Opportunities · Graduating Jun 2026
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Hi, I'm <span className="gradient-text">Moazzam Hafeez</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Cloud Engineer · DevOps · DevSecOps
          </h2>

          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.35s" }}>
            Building production-grade cloud infrastructure on <strong className="text-foreground">AWS</strong> &amp; <strong className="text-foreground">Azure</strong>. 
            Designing GitOps CI/CD pipelines with security gates, provisioning infra-as-code with <strong className="text-foreground">Terraform</strong> &amp; <strong className="text-foreground">Ansible</strong>, 
            and running independent cloud research.
          </p>

          {/* Tech pill strip */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
            {["AWS EKS", "Azure AKS", "Kubernetes", "Terraform", "Jenkins", "ArgoCD", "DevSecOps", "Prometheus"].map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full text-xs font-medium bg-card/60 border border-border/60 text-muted-foreground backdrop-blur-sm">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.55s" }}>
            <Button
              variant="hero"
              size="lg"
              className="text-base px-8 gap-2"
              onClick={() => scrollToSection("projects")}
            >
              <Briefcase className="h-4 w-4" />
              View My Projects
            </Button>
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border/60 bg-card/30 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-base font-medium backdrop-blur-sm"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: "0.65s" }}>
            <a
              href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card/40 border border-border hover:border-blue-500/60 hover:scale-105 transition-all duration-300 group text-sm"
            >
              <Linkedin className="h-4 w-4 text-blue-500 group-hover:text-blue-400" />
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

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-float">
        <button
          onClick={() => scrollToSection("about")}
          className="text-muted-foreground hover:text-primary transition-colors duration-300"
        >
          <ChevronDown className="h-8 w-8" />
        </button>
      </div>

      {/* Floating ambient orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/15 rounded-full blur-3xl animate-pulse-glow hidden lg:block"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow hidden lg:block" style={{ animationDelay: "1s" }}></div>
      <div className="absolute top-1/2 left-5 w-20 h-20 bg-accent/10 rounded-full blur-2xl animate-pulse-glow hidden xl:block" style={{ animationDelay: "2s" }}></div>
    </section>
  );
};

export default Hero;