import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/[0.06] bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p className="font-mono">
          &copy; {new Date().getFullYear()} Muhammad Moazzam Hafeez · Islamabad, Pakistan
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/MoazzamHafeez1093"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href="mailto:moazzaam21@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-zinc-200 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
