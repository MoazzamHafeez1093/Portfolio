import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, ChevronRight, Server, Eye, X } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  duration: string;
  current?: boolean;
  bullets: string[];
  skills: string[];
  imageUrl?: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "DevOps Engineer",
    company: "DataInsight",
    location: "Islamabad, Pakistan",
    duration: "Oct 2026 – Present",
    current: true,
    bullets: [
      "Built and manage GitHub Actions CI/CD pipelines, automated S3/R2 database backups, and production deployments for a live multi-tenant POS & inventory SaaS platform.",
      "Contribute to backend and full-stack engineering with Node.js and PostgreSQL 18 Row Level Security (RLS) to enforce strict tenant data isolation.",
      "Built and integrated a two-layer customer support chatbot combining instant browser-side FAQ matching with a Cloudflare Workers AI backend and automated test coverage to reduce inference latency and cost.",
      "Debugged and stabilized an existing Python PDF translation service across document parsing and output generation pipelines.",
    ],
    skills: [
      "GitHub Actions",
      "Cloudflare Workers AI",
      "PostgreSQL 18 (RLS)",
      "Node.js",
      "Render",
      "S3 / R2 Backups",
      "Python",
      "CI/CD",
    ],
  },
  {
    title: "Web Development Intern",
    company: "DevelopersHub",
    location: "Remote",
    duration: "June 2024 – July 2024",
    bullets: [
      "Developed responsive frontend interfaces using React and modern CSS, converting Figma designs to production code.",
      "Built and consumed REST APIs with Node.js, working with database integration and backend architecture.",
      "Collaborated in an Agile team environment — sprint planning, code reviews, and delivery timelines.",
    ],
    skills: ["React", "Node.js", "HTML/CSS", "JavaScript", "REST APIs", "Git"],
    imageUrl: "/internship_completion.jpeg",
  },
];

const Experience = () => {
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-background to-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-accent/5 rounded-full blur-[80px] animate-pulse-glow" />
        <div
          className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-[80px] animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hands-on production engineering, deployment automation, and SaaS reliability.
            </p>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card
                  className={`group overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:shadow-elegant ${
                    exp.current ? "ring-1 ring-emerald-500/30 border-emerald-500/30" : ""
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Left Visual Panel */}
                    <div className="lg:col-span-4 relative overflow-hidden bg-gradient-to-br from-primary/10 via-card/60 to-secondary/5 flex items-center justify-center min-h-[200px]">
                      {exp.imageUrl ? (
                        <>
                          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
                          <img
                            src={exp.imageUrl}
                            alt={`${exp.title} at ${exp.company}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </>
                      ) : (
                        <div className="p-8 text-center">
                          <div className="mx-auto mb-4 w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                            <Server className="h-8 w-8 text-emerald-400" />
                          </div>
                          <p className="text-lg font-bold text-foreground">{exp.company}</p>
                          <p className="text-xs text-emerald-400 font-medium mt-1">Live Production SaaS</p>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-8 p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                          <div>
                            <div className="flex items-center gap-3 flex-wrap mb-1">
                              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">
                                {exp.title}
                              </h3>
                              {exp.current && (
                                <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs">
                                  Current Role
                                </Badge>
                              )}
                            </div>
                            <span className="text-lg font-medium text-primary">{exp.company}</span>
                          </div>
                          {exp.imageUrl && (
                            <Button
                              variant="outline"
                              size="sm"
                              type="button"
                              onClick={() => setPreviewImg(exp.imageUrl!)}
                              className="w-fit gap-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View Certificate
                            </Button>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-3 mb-5 text-sm">
                          <div className="flex items-center gap-1.5 bg-muted/50 px-3 py-1 rounded-full text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1 rounded-full text-primary">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        <ul className="space-y-2.5 mb-6">
                          {exp.bullets.map((b, bi) => (
                            <li key={bi} className="flex items-start gap-2 text-muted-foreground text-sm leading-relaxed">
                              <ChevronRight className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, si) => (
                          <Badge
                            key={si}
                            variant="secondary"
                            className="bg-muted/60 text-foreground border border-border/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {previewImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewImg(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreviewImg(null)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white flex items-center gap-1 text-sm"
            >
              <X className="h-5 w-5" /> Close
            </button>
            <img
              src={previewImg}
              alt="Internship completion certificate"
              className="w-full max-h-[80vh] object-contain rounded-xl border border-border shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
