import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Eye, X, GraduationCap } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  current?: boolean;
  bullets: string[];
  skills: string[];
  certImage?: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "DevOps Engineer",
    company: "DataInsight",
    location: "Islamabad, Pakistan",
    duration: "Oct 2026 - Present",
    current: true,
    bullets: [
      "Built and manage GitHub Actions CI/CD pipelines, automated S3/R2 database backups, and production deployments for a live multi-tenant POS and inventory SaaS platform.",
      "Contribute to backend engineering with Node.js (pg.Pool) and PostgreSQL 18 Row Level Security (RLS) to enforce strict tenant isolation at the database layer.",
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
    ],
  },
  {
    role: "Web Development Intern",
    company: "DevelopersHub",
    location: "Remote",
    duration: "Jun 2024 - Jul 2024",
    bullets: [
      "Built responsive React frontend interfaces from Figma specifications and integrated Node.js REST APIs.",
      "Collaborated in Agile sprints, code reviews, and release milestones.",
    ],
    skills: ["React", "Node.js", "REST APIs", "JavaScript", "Git"],
    certImage: "/internship_completion.jpeg",
  },
];

const Experience = () => {
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  return (
    <section id="experience" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
            01 / Experience &amp; Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Production Engineering Track
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl">
            Shipping and operating live SaaS infrastructure, CI/CD automation, and cloud-native workloads.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Timeline column */}
          <div className="lg:col-span-8 space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  spotlightColor={
                    exp.current ? "rgba(16, 185, 129, 0.09)" : "rgba(245, 158, 11, 0.08)"
                  }
                >
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-xl font-semibold text-zinc-100">{exp.role}</h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-amber-400/95 font-medium text-sm mt-0.5">{exp.company}</p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-zinc-400 shrink-0">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-zinc-500">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-5 text-sm text-zinc-300 leading-relaxed list-disc pl-4 marker:text-zinc-600">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {exp.certImage && (
                        <button
                          type="button"
                          onClick={() => setPreviewImg(exp.certImage!)}
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Right sidebar: Education & Quick Facts */}
          <div className="lg:col-span-4 space-y-6">
            <SpotlightCard>
              <div className="p-6">
                <div className="flex items-center gap-2 text-amber-400 mb-4">
                  <GraduationCap className="h-4 w-4" />
                  <span className="font-mono text-xs uppercase tracking-wider">Education</span>
                </div>
                <h3 className="text-base font-semibold text-zinc-100">BS in Computer Science</h3>
                <p className="text-sm text-zinc-300 mt-1">FAST-NUCES Islamabad</p>
                <p className="font-mono text-xs text-zinc-500 mt-1">Aug 2022 - Jun 2026</p>

                <div className="mt-5 pt-4 border-t border-white/[0.06]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Cloud Computing",
                      "Computer Networks",
                      "Operating Systems",
                      "Information Security",
                      "MLOps",
                    ].map((course) => (
                      <span
                        key={course}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-400"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard>
              <div className="p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-4">
                  Engineering Snapshot
                </p>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                    <dt className="text-zinc-400">Primary Cloud</dt>
                    <dd className="font-mono text-xs text-amber-400">AWS</dd>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                    <dt className="text-zinc-400">Certification</dt>
                    <dd className="font-mono text-xs text-zinc-200">CLF-C02 (Active)</dd>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-white/[0.06]">
                    <dt className="text-zinc-400">Next Target</dt>
                    <dd className="font-mono text-xs text-zinc-200">SAA-C03 · Jan 2027</dd>
                  </div>
                  <div className="flex items-center justify-between py-1.5">
                    <dt className="text-zinc-400">Location</dt>
                    <dd className="font-mono text-xs text-zinc-200">Islamabad, PK</dd>
                  </div>
                </dl>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      {previewImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewImg(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreviewImg(null)}
              className="absolute -top-10 right-0 text-zinc-300 hover:text-white flex items-center gap-1 text-sm"
            >
              <X className="h-4 w-4" /> Close
            </button>
            <img
              src={previewImg}
              alt="Internship completion certificate"
              className="w-full max-h-[80vh] object-contain rounded-xl border border-white/10"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
