import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Calendar,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  ZoomIn,
  X,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { AwsIcon } from "@/components/TechIcons";

const awsCcpCert = {
  title: "AWS Certified Cloud Practitioner (CLF-C02)",
  issuer: "Amazon Web Services",
  date: "Jul 18, 2026",
  credentialId: "5000676d61d440e090cd3193c8a2e7d7",
  description:
    "Official AWS certification validating knowledge of core AWS cloud architecture, security & compliance, IAM, networking, billing models, and core services.",
  skills: ["Cloud Concepts", "EC2", "S3", "VPC", "IAM", "Security & Compliance", "Billing & Pricing"],
  imageUrl: "/aws-certified-cloud-practitioner.png",
  verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5000676d61d440e090cd3193c8a2e7d7",
};

interface CertItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  imageUrl?: string;
  verifyUrl?: string;
  status: "completed" | "in-progress";
}

const categories: { id: string; label: string; certs: CertItem[] }[] = [
  {
    id: "aws",
    label: "AWS",
    certs: [
      {
        title: "AWS Certified Solutions Architect - Associate (SAA-C03)",
        issuer: "Amazon Web Services",
        date: "Target Jan 2027",
        description:
          "Actively preparing — multi-tier architectures, high availability, disaster recovery, cost optimization, and security design patterns.",
        status: "in-progress",
      },
      {
        title: "AWS Academy Graduate: Cloud Foundations",
        issuer: "Amazon Web Services · AWS Academy",
        date: "Apr 11, 2026",
        description:
          "20-hour AWS Academy training badge covering core AWS architecture, compute, storage, networking, and security fundamentals.",
        imageUrl: "/aws-academy-cloud-foundations-cert.png",
        verifyUrl: "https://www.credly.com/go/XBQ0dWcD",
        status: "completed",
      },
      {
        title: "Official Practice Exam: AWS CLF-C02",
        issuer: "AWS Training & Certification",
        date: "Apr 29, 2026",
        description:
          "Completion certificate for the official AWS Cloud Practitioner practice exam validating exam readiness.",
        imageUrl: "/aws-clf-c02-practice-cert.png",
        status: "completed",
      },
      {
        title: "AWS Educate: Introduction to Cloud 101",
        issuer: "Amazon Web Services · AWS Educate",
        date: "2024",
        description: "Foundational cloud computing concepts and introduction to core AWS services.",
        imageUrl: "/aws-educate-introduction-to-cloud-101 (1).png",
        status: "completed",
      },
    ],
  },
  {
    id: "devops-ai",
    label: "DevOps & AI",
    certs: [
      {
        title: "DevOps Culture and Mindset",
        issuer: "UC Davis · Coursera",
        date: "2025",
        description: "Core DevOps principles, CI/CD practices, automation, and feedback loops in engineering teams.",
        imageUrl: "/devops.png",
        status: "completed",
      },
      {
        title: "Google AI Essentials",
        issuer: "Google · Coursera",
        date: "Nov 22, 2025",
        description: "Five-course specialization on practical AI workflows, prompt engineering, and responsible AI.",
        imageUrl: "/google-ai-essentials.png",
        verifyUrl: "https://coursera.org/verify/specialization/EM6N81QNDUHS",
        status: "completed",
      },
      {
        title: "Generative AI for Software Development",
        issuer: "DeepLearning.AI · Coursera",
        date: "2025",
        description: "Integrating LLMs and generative AI into software engineering and testing workflows.",
        imageUrl: "/introtoGenAi.png",
        status: "completed",
      },
    ],
  },
  {
    id: "foundations",
    label: "Programming",
    certs: [
      {
        title: "Python Programming for Everybody",
        issuer: "University of Michigan · Coursera",
        date: "2024",
        description: "Python fundamentals, data structures, file I/O, and object-oriented programming.",
        imageUrl: "/programmingforeverybody_python.png",
        status: "completed",
      },
      {
        title: "SQL Database Management",
        issuer: "Coursera",
        date: "2024",
        description: "Relational database design, SQL querying, indexing, joins, and query optimization.",
        imageUrl: "/sql.png",
        status: "completed",
      },
      {
        title: "HTML & CSS Web Development",
        issuer: "Web Development Certification",
        date: "2024",
        description: "Semantic HTML5, responsive CSS3 layouts, Flexbox, and CSS Grid.",
        imageUrl: "/html_css.png",
        status: "completed",
      },
    ],
  },
];

const Certificates = () => {
  const [activeTab, setActiveTab] = useState("aws");
  const [copied, setCopied] = useState(false);
  const [zoomed, setZoomed] = useState<{ url: string; title: string } | null>(null);

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  const handleCopy = () => {
    navigator.clipboard.writeText(awsCcpCert.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="certificates" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              05 / Certifications
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Verified Credentials
            </h2>
            <p className="mt-3 text-zinc-400 max-w-xl">
              Cloud certifications and technical credentials — click any certificate to inspect full size.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#111114] border border-white/[0.08] w-fit">
            {categories.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    active ? "bg-zinc-100 text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured AWS CCP Spotlight Card (shown on AWS tab) */}
        {activeTab === "aws" && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <SpotlightCard className="border-amber-500/30">
              <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-40 h-40 shrink-0 rounded-xl bg-[#09090B] border border-white/[0.08] p-4 flex items-center justify-center">
                  <img
                    src={awsCcpCert.imageUrl}
                    alt={awsCcpCert.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <AwsIcon className="h-5 w-5" />
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                      CLF-C02
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <ShieldCheck className="h-3 w-3" /> Active · Issued {awsCcpCert.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-50">{awsCcpCert.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    {awsCcpCert.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {awsCcpCert.skills.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                      <span>ID:</span>
                      <code className="px-2 py-1 rounded bg-[#09090B] border border-white/[0.08] text-amber-300">
                        {awsCcpCert.credentialId}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopy}
                        aria-label="Copy credential ID"
                        className="p-1.5 rounded border border-white/[0.08] hover:border-white/[0.2] text-zinc-400 hover:text-zinc-100 transition-colors"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>

                    <a
                      href={awsCcpCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors"
                    >
                      Verify on AWS CertMetrics
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeCategory.certs.map((cert) => {
            const isInProgress = cert.status === "in-progress";
            return (
              <SpotlightCard
                key={cert.title}
                className={isInProgress ? "border-dashed border-amber-500/30" : ""}
              >
                <div className="flex flex-col h-full">
                  {cert.imageUrl ? (
                    <div className="h-40 relative overflow-hidden border-b border-white/[0.06] bg-[#09090B] group">
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <button
                        type="button"
                        onClick={() => setZoomed({ url: cert.imageUrl!, title: cert.title })}
                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs font-mono text-zinc-100"
                      >
                        <ZoomIn className="h-4 w-4 text-amber-400" />
                        Inspect Certificate
                      </button>
                    </div>
                  ) : (
                    <div className="h-28 border-b border-white/[0.06] bg-[#09090B] flex flex-col items-center justify-center gap-1.5">
                      <AwsIcon className="h-9 w-9 opacity-80" />
                      <span className="font-mono text-[11px] text-amber-400">In Progress · {cert.date}</span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="text-sm font-semibold text-zinc-100 leading-snug">{cert.title}</h3>
                      {isInProgress ? (
                        <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 mb-3">
                      <span className="text-zinc-300">{cert.issuer}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {cert.date}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed flex-1">{cert.description}</p>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Verify Credential
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomed(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3 text-zinc-200">
              <p className="text-sm font-medium truncate pr-4">{zoomed.title}</p>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setZoomed(null)}
                className="text-zinc-300 hover:text-white flex items-center gap-1 text-sm shrink-0"
              >
                <X className="h-4 w-4" /> Close
              </button>
            </div>
            <img
              src={zoomed.url}
              alt={zoomed.title}
              className="w-full max-h-[82vh] object-contain rounded-xl border border-white/10 bg-[#09090B]"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
