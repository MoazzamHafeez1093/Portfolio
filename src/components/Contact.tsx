import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Copy, Check, FileText } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("moazzaam21@gmail.com");
    setCopiedEmail(true);
    toast({
      title: "Email Copied",
      description: "moazzaam21@gmail.com copied to clipboard.",
    });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject || `Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:moazzaam21@gmail.com?subject=${subject}&body=${body}`;
    toast({
      title: "Opening Email Client",
      description: "Your message is pre-filled for moazzaam21@gmail.com.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
            06 / Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Get in Touch
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl">
            Reach out for Cloud/DevOps roles, infrastructure consulting, or technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <SpotlightCard>
              <div className="p-5 flex items-center justify-between gap-3">
                <a
                  href="mailto:moazzaam21@gmail.com"
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] shrink-0">
                    <Mail className="h-4 w-4 text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Email</p>
                    <p className="text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors truncate">
                      moazzaam21@gmail.com
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-md border border-white/[0.08] hover:border-white/[0.2] text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard>
              <a href="tel:+923362220642" className="p-5 flex items-center gap-3.5 group">
                <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                  <Phone className="h-4 w-4 text-amber-400" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Phone</p>
                  <p className="text-sm font-medium text-zinc-200 group-hover:text-amber-400 transition-colors">
                    +92 336 222 0642
                  </p>
                </div>
              </a>
            </SpotlightCard>

            <SpotlightCard>
              <div className="p-5 flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                  <MapPin className="h-4 w-4 text-amber-400" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Location</p>
                  <p className="text-sm font-medium text-zinc-200">Islamabad, Pakistan</p>
                </div>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <a
                href="https://github.com/MoazzamHafeez1093"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-white/[0.08] bg-[#111114] hover:border-white/[0.2] text-zinc-300 hover:text-white transition-colors text-xs font-mono"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/moazzam-hafeez-aa6a70168/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-white/[0.08] bg-[#111114] hover:border-white/[0.2] text-zinc-300 hover:text-white transition-colors text-xs font-mono"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-white/[0.08] bg-[#111114] hover:border-amber-500/40 text-amber-400 hover:text-amber-300 transition-colors text-xs font-mono"
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="h-full">
              <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block font-mono text-xs text-zinc-400 mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-white/[0.08] focus:border-amber-500/60 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-xs text-zinc-400 mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-white/[0.08] focus:border-amber-500/60 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block font-mono text-xs text-zinc-400 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Cloud/DevOps role, project, or question"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-white/[0.08] focus:border-amber-500/60 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-xs text-zinc-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about what you're building or hiring for..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-white/[0.08] focus:border-amber-500/60 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600 resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
