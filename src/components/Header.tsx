import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, FileText, Menu, X } from "lucide-react";

const navItems = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#research", id: "research", label: "Research" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#certificates", id: "certificates", label: "Certifications" },
  { href: "#contact", id: "contact", label: "Contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPos = window.scrollY + 140;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-lg border-b border-border/40"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="text-lg font-bold gradient-text cursor-pointer"
            onClick={() => scrollToSection("#home")}
          >
            Moazzam<span className="text-muted-foreground font-normal">.dev</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className={`text-sm transition-colors duration-300 font-medium relative py-1 ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action & Social Links */}
          <div className="hidden md:flex items-center space-x-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm font-medium"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </a>
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-primary/10 hover:scale-105 transition-all duration-300 group"
            >
              <Github className="h-4 w-4 text-primary group-hover:text-primary/80" />
            </a>
            <a
              href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-blue-500/10 hover:scale-105 transition-all duration-300 group"
            >
              <Linkedin className="h-4 w-4 text-blue-500 group-hover:text-blue-400" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border bg-background/95 backdrop-blur-md rounded-b-xl px-2">
            <div className="flex flex-col space-y-2 mt-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className={`text-left text-sm px-3 py-2 rounded-lg transition-colors duration-300 font-medium ${
                    activeSection === item.id
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-muted/40"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-border/50">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/15 border border-primary/40 text-primary text-sm font-medium"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
                <a
                  href="https://github.com/MoazzamHafeez1093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:bg-primary/10 border border-border/50 text-sm font-medium"
                >
                  <Github className="h-4 w-4 text-primary" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:bg-blue-500/10 border border-border/50 text-sm font-medium"
                >
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
