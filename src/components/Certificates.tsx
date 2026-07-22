import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Award, Calendar, Clock, CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { AwsIcon } from "@/components/TechIcons";

/* ─── DATA ─── */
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
        title: "AWS Certified Cloud Practitioner (CLF-C02)",
        issuer: "Amazon Web Services",
        date: "Jul 18, 2026",
        description: "Industry-recognised AWS certification validating expertise in core cloud concepts, AWS architecture, security, pricing models, and the global AWS service ecosystem. Earned via the official CLF-C02 exam — a benchmark credential for cloud professionals.",
        skills: ["Cloud Concepts", "AWS Core Services", "Security & Compliance", "Billing & Pricing", "Cloud Architecture", "IAM", "EC2", "S3", "VPC", "CLF-C02"],
        imageUrl: "/aws-certified-cloud-practitioner.png",
        verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential",
        featured: true,
        isNew: true,
        status: "completed",
      },
      {
        title: "AWS Academy Graduate: Cloud Foundations",
        issuer: "Amazon Web Services · AWS Academy",
        date: "Apr 11, 2026",
        hours: "20 hours",
        description: "Certificate of Completion for the AWS Academy Cloud Foundations Training Badge. Covers core AWS architecture, services, security, and pricing fundamentals.",
        skills: ["AWS Architecture", "EC2", "S3", "IAM", "VPC", "Cloud Security", "Pricing Models"],
        imageUrl: "/aws-academy-cloud-foundations-cert.png",
        badgeImageUrl: "/aws-academy-cloud-foundations.png",
        verifyUrl: "https://www.credly.com/go/XBQ0dWcD",
        featured: true,
        status: "completed",
      },
      {
        title: "Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02)",
        issuer: "AWS Training & Certification",
        date: "Apr 29, 2026",
        description: "Completion certificate for the official AWS CLF-C02 practice exam. Awarded by AWS Training & Certification — validated readiness for the Cloud Practitioner exam.",
        skills: ["AWS CLF-C02", "Cloud Practitioner", "AWS Services", "Cloud Concepts", "Billing & Pricing"],
        imageUrl: "/aws-clf-c02-practice-cert.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "AWS Educate: Introduction to Cloud 101",
        issuer: "Amazon Web Services · AWS Educate",
        date: "2024",
        description: "Foundational cloud computing concepts and introduction to core AWS services through the AWS Educate program.",
        skills: ["Cloud Fundamentals", "AWS Services", "Cloud Concepts"],
        imageUrl: "/aws-educate-introduction-to-cloud-101 (1).png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "AWS Solutions Architect Associate (SAA-C03)",
        issuer: "Amazon Web Services",
        date: "2026",
        description: "Actively preparing — covers multi-tier architectures, high availability, disaster recovery, cost optimization, and advanced AWS service design patterns.",
        skills: ["AWS Architecture", "High Availability", "Disaster Recovery", "Cost Optimization", "SAA-C03"],
        verifyUrl: "#",
        status: "in-progress",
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
        description: "Core DevOps principles, cultural transformation, CI/CD practices, automation, feedback loops, and organizational change in engineering teams.",
        skills: ["DevOps", "CI/CD", "Automation", "Engineering Culture", "Agile"],
        imageUrl: "/devops.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "Google AI Essentials",
        issuer: "Google · Coursera",
        date: "Nov 22, 2025",
        description: "Competent in using AI tools responsibly and improving productivity across workflows. Five-course specialization designed to build practical AI skills.",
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
        description: "Practical integration of generative AI into software development — LLM APIs, prompt engineering, and responsible AI use in production systems.",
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
        description: "Complete Python programming course covering fundamentals to advanced concepts including data structures, file I/O, and OOP.",
        skills: ["Python", "Data Structures", "OOP", "File I/O", "Algorithms"],
        imageUrl: "/programmingforeverybody_python.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "SQL Database Management",
        issuer: "Database Certification · Coursera",
        date: "2024",
        description: "Comprehensive SQL database management, query optimization, joins, indexing, and relational database design.",
        skills: ["SQL", "Database Design", "Query Optimization", "Joins", "Indexing"],
        imageUrl: "/sql.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "HTML & CSS Web Development",
        issuer: "Web Development Certification",
        date: "2024",
        description: "Complete web development fundamentals — HTML5 semantics, CSS3 layouts, responsive design, and modern styling techniques.",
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
        description: "Hands-on Unity game development workshop covering game mechanics, physics simulation, UI/UX design, and C# scripting.",
        skills: ["Unity", "C#", "Game Physics", "3D Programming", "UI/UX"],
        imageUrl: "/unity_workshop.png",
        verifyUrl: "#",
        status: "completed",
      },
      {
        title: "Web Development Internship",
        issuer: "DevelopersHub",
        date: "Jun–Jul 2024",
        description: "2-month intensive internship completion certificate. Built production React components, REST APIs with Node.js, and shipped client-facing features.",
        skills: ["React", "Node.js", "REST APIs", "JavaScript", "Git"],
        imageUrl: "/internship_completion.jpeg",
        verifyUrl: "#",
        status: "completed",
      },
    ],
  },
];

/* ─── CARD COMPONENT ─── */
const CertCard = ({ cert, accentActive }: { cert: typeof categories[0]["certs"][0]; accentActive: string }) => {
  const isInProgress = cert.status === "in-progress";
  const isNew = (cert as any).isNew === true;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="h-full"
    >
      <Card className={cn(
        "group h-full flex flex-col overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm transition-all duration-500 hover:shadow-elegant",
        isInProgress ? "border-dashed border-amber-500/40 bg-amber-500/3" : "hover:border-primary/40",
        isNew && "ring-2 ring-orange-400/60 shadow-[0_0_24px_rgba(251,146,60,0.18)]",
        !isNew && cert.featured && "ring-1 ring-primary/25"
      )}>
        {/* Image */}
        {cert.imageUrl && !isInProgress && (
          <div className="h-44 relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 opacity-60" />
            <img
              src={cert.imageUrl}
              alt={cert.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            {/* Hover overlay */}
            {cert.verifyUrl && cert.verifyUrl !== "#" && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/50 backdrop-blur-[2px]">
                <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Verify Credential
                </a>
              </div>
            )}
            {/* Badge area — New overrides Featured */}
            {isNew ? (
              <div className="absolute top-3 right-3 z-20">
                <Badge className="bg-orange-500 text-white border-none text-xs font-bold animate-pulse shadow-lg shadow-orange-500/40">
                  <Sparkles className="h-3 w-3 mr-1" /> NEW
                </Badge>
              </div>
            ) : cert.featured ? (
              <div className="absolute top-3 right-3 z-20">
                <Badge className="bg-primary/80 text-primary-foreground border-none text-xs">✦ Featured</Badge>
              </div>
            ) : null}
          </div>
        )}

        {/* In-progress visual */}
        {isInProgress && (
          <div className="h-28 relative overflow-hidden shrink-0 bg-gradient-to-br from-amber-500/10 to-orange-500/5 flex items-center justify-center">
            <div className="text-center">
              <AwsIcon className="w-12 h-12 mx-auto mb-2 opacity-60" />
              <span className="text-xs text-amber-400 font-medium">In Progress</span>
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
              {isInProgress
                ? <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                : <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              }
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

          <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
            {cert.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {cert.skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs bg-primary/5 border-primary/15 text-primary/70 hover:bg-primary/10">
                {skill}
              </Badge>
            ))}
          </div>

          {cert.verifyUrl && cert.verifyUrl !== "#" && (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors mt-auto font-medium">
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
  const activeCat = categories.find(c => c.id === activeTab)!;

  return (
    <section id="certificates" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/6 via-background to-background" />
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-orange-500/5 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-primary/5 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Certifications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              All credentials, badges, and completions — organized by category.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-300",
                    isActive ? cat.activeBg : cat.inactiveBg
                  )}
                >
                  {cat.isCustomIcon && cat.Icon
                    ? <cat.Icon className="w-4 h-4" />
                    : <Award className={`w-4 h-4 ${cat.color}`} />
                  }
                  {cat.label}
                  <span className={cn("ml-1 px-1.5 py-0.5 rounded-full text-xs font-bold",
                    isActive ? "bg-white/20" : "bg-muted/60"
                  )}>
                    {cat.certs.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {activeCat.certs.map((cert, i) => (
                <CertCard key={i} cert={cert} accentActive={activeCat.activeBg} />
              ))}
            </motion.div>
          </AnimatePresence>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.7 }} className="text-center mt-12">
            <div className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-3 rounded-xl border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <AwsIcon className="w-5 h-5" />
                <span className="text-orange-400 font-semibold text-sm">AWS Certified Cloud Practitioner</span>
                <Badge className="bg-orange-500/20 text-orange-300 border border-orange-500/40 text-xs">CLF-C02</Badge>
              </div>
              <span className="hidden sm:block text-border">·</span>
              <span className="text-muted-foreground text-sm">Issued Jul 18, 2026 · Next target: SAA-C03</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;