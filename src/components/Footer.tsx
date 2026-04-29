import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border/40 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/MoazzamHafeez1093"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:border-primary/50 hover:text-primary hover:scale-105 transition-all duration-300 text-sm text-muted-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:border-blue-500/50 hover:text-blue-400 hover:scale-105 transition-all duration-300 text-sm text-muted-foreground"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:moazzaam21@gmail.com"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border/50 hover:border-primary/50 hover:text-primary hover:scale-105 transition-all duration-300 text-sm text-muted-foreground"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Made with */}
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-muted-foreground">Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current animate-pulse" />
            <span className="text-muted-foreground">by</span>
            <span className="font-semibold gradient-text">Muhammad Moazzam Hafeez</span>
          </div>

          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Muhammad Moazzam Hafeez · All rights reserved
          </p>
          <p className="text-xs text-muted-foreground/60">
            <a href="https://moazzamportfolio.vercel.app" className="hover:text-primary transition-colors duration-300">
              moazzamportfolio.vercel.app
            </a>
            {" "}· 🇵🇰 Islamabad, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;