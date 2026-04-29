import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#research", label: "Research" },
    { href: "#skills", label: "Skills" },
    { href: "#certificates", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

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
        scrolled ? "bg-background/85 backdrop-blur-md shadow-lg border-b border-border/40" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div
            className="text-lg font-bold gradient-text cursor-pointer"
            onClick={() => scrollToSection("#home")}
          >
            Moazzam<span className="text-muted-foreground font-normal">.dev</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-2">
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-primary/10 hover:scale-105 transition-all duration-300 group"
            >
              <Github className="h-4 w-4 text-primary group-hover:text-primary/80" />
              <span className="text-sm font-medium hidden lg:inline">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-blue-500/10 hover:scale-105 transition-all duration-300 group"
            >
              <Linkedin className="h-4 w-4 text-blue-500 group-hover:text-blue-400" />
              <span className="text-sm font-medium hidden lg:inline">LinkedIn</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-3 mt-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-medium py-1"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col space-y-2 pt-3 border-t border-border/50">
                <a
                  href="https://github.com/MoazzamHafeez1093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/10 transition-all duration-300 group"
                >
                  <Github className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-500/10 transition-all duration-300 group"
                >
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">LinkedIn</span>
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