import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Award, Calendar, Clock, CheckCircle2, ShieldCheck, Copy, Check, ZoomIn, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { AwsIcon } from "@/components/TechIcons";

/* ─── DATA ─── */
const awsCcpCert = {
  title: "AWS Certified Cloud Practitioner (CLF-C02)",
  issuer: "Amazon Web Services",
  date: "Jul 18, 2026",
  credentialId: "5000676d61d440e090cd3193c8a2e7d7",
  description:
    "Industry-recognised AWS certification validating expertise in core cloud concepts, AWS architecture, security, pricing models, and the global AWS service ecosystem. Earned via the official CLF-C02 exam — a globally recognised benchmark credential for cloud professionals.",
  skills: [
    "Cloud Concepts",
    "AWS Core Services",
    "Security & Compliance",
    "Billing & Pricing",
    "Cloud Architecture",
    "IAM",
    "EC2",
    "S3",
    "VPC",
    "CLF-C02",
  ],
  imageUrl: "/aws-certified-cloud-practitioner.png",
  verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5000676d61d440e090cd3193c8a2e7d7",
  featured: true,
  status: "completed",
};

const categories = [
  {
    id: "aws",
    label: "AWS",
    Icon: AwsIcon,
    isCustomIcon: true,
    color: "text-orange-400",
    activeBg: "bg-orange-500/15 border-orange-500/50 text-orange-300",
    inactiveBg: "border-border/40 text-muted-foreground hover:border-orange-500/30",
    certs: [
      {
        title: "AWS Solutions Architect Associate (SAA-C03)",
        issuer: "Amazon Web Services",
        date: "Target Jan 2027",
        description:
          "Actively preparing — covers multi-tier architectures, high availability, disaster recovery, cost optimization, and advanced AWS service design patterns.",
        skills: ["AWS Architecture", "High Availability", "Disaster Recovery", "Cost Optimization", "SAA-C03"],
        verifyUrl: "#",
        status: "in-progress",
      },
      {
        title: "AWS Academy Graduate: Cloud Foundations",
        issuer: "Amazon Web Services · AWS Academy",
        date: "Apr 11, 2026",
        hours: "20 hours",
        description:
          "Certificate of Completion for the AWS Academy Cloud Foundations Training Badge. Covers core AWS architecture, services, security, and pricing fundamentals.",
        skills: ["AWS Architecture", "EC2", "S3", "IAM", "VPC", "Cloud Security", "Pricing Models"],
        imageUrl: "/aws-academy-cloud-foundations-cert.png",
        verifyUrl: "https://www.credly.com/go/XBQ0dWcD",
        featured: true,
        status: "completed",
      },
      {
        title: "Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02)",
        issuer: "AWS Training & Certification",
        date: "Apr 29, 2026",
        description:
          "Completion certificate for the official AWS CLF-C02 practice exam. Awarded by AWS Training & Certification — validated readiness for the Cloud Practitioner exam.",
        skills: ["AWS CLF-C02", "Cloud Practitioner", "AWS Services", "Cloud Concepts", "Billing & Pricing"],
        imageUrl: "/aws-clf-c02-practice-cert.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "AWS Educate: Introduction to Cloud 101",
        issuer: "Amazon Web Services · AWS Educate",
        date: "2024",
        description:
          "Foundational cloud computing concepts and introduction to core AWS services through the AWS Educate program.",
        skills: ["Cloud Fundamentals", "AWS Services", "Cloud Concepts"],
        imageUrl: "/aws-educate-introduction-to-cloud-101 (1).png",
        verifyUrl: "#",
        status: "completed",
      },
    ],
  },
  {
    id: "devops-ai",
    label: "DevOps & AI",
    color: "text-violet-400",
    activeBg: "bg-violet-500/15 border-violet-500/50 text-violet-300",
    inactiveBg: "border-border/40 text-muted-foreground hover:border-violet-500/30",
    certs: [
      {
        title: "DevOps Culture and Mindset",
        issuer: "University of California Davis · Coursera",
        date: "2025",
        description:
          "Core DevOps principles, cultural transformation, CI/CD practices, automation, feedback loops, and organizational change in engineering teams.",
        skills: ["DevOps", "CI/CD", "Automation", "Engineering Culture", "Agile"],
        imageUrl: "/devops.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "Google AI Essentials",
        issuer: "Google · Coursera",
        date: "Nov 22, 2025",
        description:
          "Competent in using AI tools responsibly and improving productivity across workflows. Five-course specialization designed to build practical AI skills.",
        skills: ["Generative AI", "Prompt Engineering", "AI Productivity", "Responsible AI"],
        imageUrl: "/google-ai-essentials.png",
        verifyUrl: "https://coursera.org/verify/specialization/EM6N81QNDUHS",
        featured: true,
        status: "completed",
      },
      {
        title: "Introduction to Generative AI for Software Development",
        issuer: "DeepLearning.AI · Coursera",
        date: "2025",
        description:
          "Practical integration of generative AI into software development — LLM APIs, prompt engineering, and responsible AI use in production systems.",
        skills: ["Generative AI", "LLMs", "Prompt Engineering", "Python", "AI in Dev"],
        imageUrl: "/introtoGenAi.png",
        verifyUrl: "#",
        status: "completed",
      },
    ],
  },
  {
    id: "programming",
    label: "Programming",
    color: "text-emerald-400",
    activeBg: "bg-emerald-500/15 border-emerald-500/50 text-emerald-300",
    inactiveBg: "border-border/40 text-muted-foreground hover:border-emerald-500/30",
    certs: [
      {
        title: "Python Programming for Everybody",
        issuer: "University of Michigan · Coursera",
        date: "2024",
        description:
          "Complete Python programming course covering fundamentals to advanced concepts including data structures, file I/O, and OOP.",
        skills: ["Python", "Data Structures", "OOP", "File I/O", "Algorithms"],
        imageUrl: "/programmingforeverybody_python.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "SQL Database Management",
        issuer: "Database Certification · Coursera",
        date: "2024",
        description:
          "Comprehensive SQL database management, query optimization, joins, indexing, and relational database design.",
        skills: ["SQL", "Database Design", "Query Optimization", "Joins", "Indexing"],
        imageUrl: "/sql.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "HTML & CSS Web Development",
        issuer: "Web Development Certification",
        date: "2024",
        description:
          "Complete web development fundamentals — HTML5 semantics, CSS3 layouts, responsive design, and modern styling techniques.",
        skills: ["HTML5", "CSS3", "Responsive Design", "Flexbox", "Grid"],
        imageUrl: "/html_css.png",
        verifyUrl: "#",
        status: "completed",
      },
    ],
  },
  {
    id: "other",
    label: "Other",
    color: "text-sky-400",
    activeBg: "bg-sky-500/15 border-sky-500/50 text-sky-300",
    inactiveBg: "border-border/40 text-muted-foreground hover:border-sky-500/30",
    certs: [
      {
        title: "Unity Game Development Workshop",
        issuer: "Game Development Academy",
        date: "2024",
        description:
          "Hands-on Unity game development workshop covering game mechanics, physics simulation, UI/UX design, and C# scripting.",
        skills: ["Unity", "C#", "Game Physics", "3D Programming", "UI/UX"],
        imageUrl: "/unity_workshop.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "Web Development Internship",
        issuer: "DevelopersHub",
        date: "Jun–Jul 2024",
        description:
          "2-month intensive internship completion certificate. Built production React components, REST APIs with Node.js, and shipped client-facing features.",
        skills: ["React", "Node.js", "REST APIs", "JavaScript", "Git"],
        imageUrl: "/internship_completion.jpeg",
        verifyUrl: "#",
        status: "completed",
      },
    ],
  },
];

/* ─── CCP HERO CARD ─── */
const CcpHeroCard = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(awsCcpCert.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500/30 via-amber-400/20 to-orange-500/30 blur-xl opacity-70 animate-pulse" />

        <Card className="relative overflow-hidden border-orange-400/50 bg-gradient-to-br from-card/60 via-orange-500/5 to-amber-500/8 backdrop-blur-md ring-2 ring-orange-400/40 shadow-[0_0_40px_rgba(251,146,60,0.15)]">
          {/* Verified ribbon top-right */}
          <div className="absolute top-0 right-0 z-20">
            <div className="bg-gradient-to-l from-orange-500 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl flex items-center gap-1.5 shadow-lg">
              <ShieldCheck className="h-3.5 w-3.5" />
              VERIFIED CREDENTIAL
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            <div className="md:w-56 shrink-0 relative overflow-hidden">
              <div className="h-48 md:h-full relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30 z-10 md:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent z-10 md:hidden" />
                <img
                  src={awsCcpCert.imageUrl}
                  alt="AWS Certified Cloud Practitioner"
                  loading="lazy"
                  className="w-full h-full object-contain object-center p-4 transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <AwsIcon className="w-6 h-6 shrink-0" />
                  <Badge className="bg-orange-500/25 text-orange-200 border border-orange-400/50 text-xs font-bold">
                    CLF-C02
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Active
                  </Badge>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1 leading-tight">
                  AWS Certified Cloud Practitioner
                </h3>
                <p className="text-orange-400 font-medium text-sm mb-4">Amazon Web Services</p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{awsCcpCert.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {awsCcpCert.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-xs bg-orange-500/8 border-orange-500/25 text-orange-300/80 hover:bg-orange-500/15"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="border-t border-orange-500/20 pt-4 space-y-3">
                <div className="flex items-center gap-4 flex-wrap text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-orange-400" />
                    <span>
                      Issued: <strong className="text-foreground">Jul 18, 2026</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    <span>
                      Status: <strong className="text-emerald-400">Active</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground">Credential ID:</span>
                  <div className="flex items-center gap-1.5 bg-muted/40 border border-border/60 rounded-md px-2.5 py-1">
                    <code className="text-xs text-orange-300 font-mono tracking-wide">{awsCcpCert.credentialId}</code>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="text-muted-foreground hover:text-orange-400 transition-colors duration-200 ml-1"
                      title="Copy credential ID"
                      aria-label="Copy credential ID"
                    >
                      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                </div>

                <a
                  href={awsCcpCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white text-sm font-semibold transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 w-fit"
                >
                  <ExternalLink className="h-4 w-4" />
                  Verify on AWS CertMetrics
                </a>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

/* ─── REGULAR CARD COMPONENT ─── */
const CertCard = ({
  cert,
  onZoom,
}: {
  cert: (typeof categories)[0]["certs"][0];
  onZoom: (url: string, title: string) => void;
}) => {
  const isInProgress = cert.status === "in-progress";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="h-full"
    >
      <Card
        className={cn(
          "group h-full flex flex-col overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm transition-all duration-500 hover:shadow-elegant",
          isInProgress ? "border-dashed border-amber-500/40 bg-amber-500/3" : "hover:border-primary/40",
          cert.featured && "ring-1 ring-primary/25"
        )}
      >
        {/* Image */}
        {cert.imageUrl && !isInProgress && (
          <div className="h-44 relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 opacity-60 pointer-events-none" />
            <img
              src={cert.imageUrl}
              alt={cert.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/55 backdrop-blur-[2px]">
              <button
                type="button"
                onClick={() => onZoom(cert.imageUrl!, cert.title)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-card/90 text-foreground border border-border text-xs font-medium hover:border-primary transition-colors"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                View Full
              </button>
              {cert.verifyUrl && cert.verifyUrl !== "#" && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verify
                </a>
              )}
            </div>
            {cert.featured && (
              <div className="absolute top-3 right-3 z-20">
                <Badge className="bg-primary/80 text-primary-foreground border-none text-xs">✦ Featured</Badge>
              </div>
            )}
          </div>
        )}

        {/* In-progress visual */}
        {isInProgress && (
          <div className="h-28 relative overflow-hidden shrink-0 bg-gradient-to-br from-amber-500/10 to-orange-500/5 flex items-center justify-center">
            <div className="text-center">
              <AwsIcon className="w-12 h-12 mx-auto mb-2 opacity-70" />
              <span className="text-xs text-amber-400 font-medium">In Progress · Target Jan 2027</span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="mb-3">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors duration-300 flex-1">
                {cert.title}
              </h3>
              {isInProgress ? (
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
              <span className="text-primary font-medium">{cert.issuer}</span>
              <span className="text-border">·</span>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{cert.date}</span>
              </div>
              {cert.hours && (
                <>
                  <span className="text-border">·</span>
                  <span>{cert.hours}</span>
                </>
              )}
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">{cert.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {cert.skills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-xs bg-primary/5 border-primary/15 text-primary/80 hover:bg-primary/10"
              >
                {skill}
              </Badge>
            ))}
          </div>

          {cert.verifyUrl && cert.verifyUrl !== "#" && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors mt-auto font-medium"
            >
              <ExternalLink className="h-3 w-3" />
              Verify Credential
            </a>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

/* ─── MAIN COMPONENT ─── */
const Certificates = () => {
  const [activeTab, setActiveTab] = useState("aws");
  const [zoomedCert, setZoomedCert] = useState<{ url: string; title: string } | null>(null);
  const activeCat = categories.find((c) => c.id === activeTab)!;
  const isAwsTab = activeTab === "aws";

  return (
    <section id="certificates" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/6 via-background to-background" />
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-orange-500/5 rounded-full blur-[100px] animate-pulse-glow" />
        <div
          className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-primary/5 rounded-full blur-[100px] animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Certifications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Verified cloud credentials, badges, and completions — click any certificate to inspect full size.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-300",
                    isActive ? cat.activeBg : cat.inactiveBg
                  )}
                >
                  {cat.isCustomIcon && cat.Icon ? (
                    <cat.Icon className="w-4 h-4" />
                  ) : (
                    <Award className={`w-4 h-4 ${cat.color}`} />
                  )}
                  {cat.label}
                  <span
                    className={cn(
                      "ml-1 px-1.5 py-0.5 rounded-full text-xs font-bold",
                      isActive ? "bg-white/20" : "bg-muted/60"
                    )}
                  >
                    {cat.id === "aws" ? cat.certs.length + 1 : cat.certs.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards area */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {isAwsTab && <CcpHeroCard />}

              {isAwsTab && (
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex-1 h-px bg-border/40" />
                  <span className="text-xs text-muted-foreground font-medium px-3 py-1 rounded-full border border-border/40 bg-card/30">
                    More AWS Credentials
                  </span>
                  <div className="flex-1 h-px bg-border/40" />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeCat.certs.map((cert, i) => (
                  <CertCard
                    key={i}
                    cert={cert}
                    onZoom={(url, title) => setZoomedCert({ url, title })}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-center mt-12"
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3 rounded-xl border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <AwsIcon className="w-5 h-5" />
                <span className="text-orange-400 font-semibold text-sm">AWS Certified Cloud Practitioner</span>
                <Badge className="bg-orange-500/20 text-orange-300 border border-orange-500/40 text-xs">CLF-C02</Badge>
              </div>
              <span className="hidden sm:block text-border">·</span>
              <span className="text-muted-foreground text-sm">Issued Jul 18, 2026 · Next: SAA-C03 (Jan 2027)</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {zoomedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomedCert(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3 text-white">
              <p className="text-sm font-medium truncate pr-4">{zoomedCert.title}</p>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setZoomedCert(null)}
                className="text-white/80 hover:text-white flex items-center gap-1 text-sm shrink-0"
              >
                <X className="h-5 w-5" /> Close
              </button>
            </div>
            <img
              src={zoomedCert.url}
              alt={zoomedCert.title}
              className="w-full max-h-[82vh] object-contain rounded-xl border border-border shadow-2xl bg-card"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
