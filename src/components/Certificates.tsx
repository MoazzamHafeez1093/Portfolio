import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Award, Calendar, Sparkles, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, Variants } from "framer-motion";

const certificates = [
  {
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "Apr 2026",
    description:
      "Awarded upon completion of the AWS Academy Cloud Foundations course. Covers core AWS services, cloud concepts, security, architecture, pricing, and support — the foundation for AWS Solutions Architect.",
    skills: ["AWS", "Cloud Fundamentals", "EC2", "S3", "IAM", "VPC", "Cloud Security"],
    verifyUrl: "#",
    imageUrl: "/aws-academy-cloud-foundations.png",
    featured: true,
    accentColor: "from-orange-500/20 to-amber-500/10",
    badgeColor: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  },
  {
    title: "Google AI Essentials",
    issuer: "Google · Coursera",
    date: "Nov 2025",
    description:
      "Competent in using AI tools responsibly and improving productivity across workflows. Hands-on practice designed to build practical AI skills for professional environments.",
    skills: ["Artificial Intelligence", "Generative AI", "Prompt Engineering", "AI Productivity"],
    verifyUrl: "https://coursera.org/verify/specialization/EM6N81QNDUHS",
    imageUrl: "/google-ai-essentials.png",
    accentColor: "from-blue-500/20 to-sky-500/10",
    badgeColor: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  },
  {
    title: "DevOps Culture and Mindset",
    issuer: "University of California Davis · Coursera",
    date: "2025",
    description:
      "Core DevOps principles, cultural transformation, and engineering practices that enable high-performing teams. Covers CI/CD, automation, feedback loops, and organizational change.",
    skills: ["DevOps", "CI/CD", "Automation", "Engineering Culture", "Agile"],
    verifyUrl: "#",
    imageUrl: "/devops.png",
    accentColor: "from-violet-500/20 to-purple-500/10",
    badgeColor: "border-violet-500/30 bg-violet-500/10 text-violet-400",
  },
  {
    title: "Introduction to GenAI for Software Development",
    issuer: "DeepLearning.AI · Coursera",
    date: "2025",
    description:
      "Practical integration of generative AI into software development workflows. Covers prompt engineering, AI-assisted coding, LLM APIs, and responsible AI use in production systems.",
    skills: ["Generative AI", "LLMs", "Prompt Engineering", "AI in DevOps", "Python"],
    verifyUrl: "#",
    imageUrl: "/introtoGenAi.png",
    accentColor: "from-emerald-500/20 to-teal-500/10",
    badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  },
];

const inProgress = {
  title: "AWS Solutions Architect Associate",
  issuer: "Amazon Web Services",
  targetDate: "2026",
  description:
    "Actively preparing for the SAA-C03 exam — covering multi-tier architectures, high availability, disaster recovery, cost optimization, and advanced AWS service design patterns.",
  skills: ["AWS Architecture", "High Availability", "Disaster Recovery", "Cost Optimization", "SAA-C03"],
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } },
};

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/8 via-background to-background" />
        <div className="absolute top-[10%] left-[5%] w-80 h-80 bg-primary/8 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-[10%] right-[5%] w-80 h-80 bg-secondary/8 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Certifications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Verified credentials in cloud, DevOps, and AI — with more in progress.
            </p>
          </motion.div>

          {/* Main certs grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-10"
          >
            {certificates.map((cert, index) => (
              <motion.div key={index} variants={itemVariants} className="h-full">
                <Card
                  className={cn(
                    "group h-full flex flex-col overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:shadow-elegant",
                    cert.featured && "ring-1 ring-primary/30 shadow-glow"
                  )}
                >
                  {/* Image */}
                  <div className="h-52 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${cert.accentColor} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-50" />

                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        const next = e.currentTarget.nextElementSibling as HTMLElement;
                        if (next) next.style.display = "flex";
                      }}
                    />
                    <div className="hidden absolute inset-0 bg-card items-center justify-center z-0">
                      <Award className="h-16 w-16 text-primary/40" />
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/40 backdrop-blur-[2px]">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" }),
                          "transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2"
                        )}
                      >
                        <ExternalLink className="h-4 w-4" />
                        Verify Credential
                      </a>
                    </div>

                    {cert.featured && (
                      <div className="absolute top-3 right-3 z-20">
                        <Badge className={cn("font-medium border text-xs", cert.badgeColor)}>
                          <Sparkles className="w-3 h-3 mr-1" /> Featured
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-4">
                      <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors duration-300">
                        {cert.title}
                      </h3>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <span className="font-medium text-primary">{cert.issuer}</span>
                        <span className="mx-2 text-border">•</span>
                        <div className="flex items-center text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          {cert.date}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {cert.skills.map((skill, si) => (
                        <Badge
                          key={si}
                          variant="outline"
                          className="text-xs bg-primary/5 hover:bg-primary/10 text-primary/80 border-primary/15 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* In Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="p-8 border-amber-500/30 bg-amber-500/5 backdrop-blur-sm hover:border-amber-500/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 text-xs font-medium">
                      <Clock className="h-3 w-3" />
                      In Progress · {inProgress.targetDate}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{inProgress.title}</h3>
                  <p className="text-primary font-medium text-sm mb-3">{inProgress.issuer}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{inProgress.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {inProgress.skills.map((skill, si) => (
                      <Badge key={si} variant="outline" className="text-xs border-amber-500/20 text-amber-400/80 bg-amber-500/5">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 flex items-center justify-center w-20 h-20 rounded-full border-2 border-dashed border-amber-500/40 bg-amber-500/10">
                  <div className="text-center">
                    <div className="text-xs text-amber-400 font-bold leading-tight">AWS</div>
                    <div className="text-xs text-amber-400/70 leading-tight">SAA</div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
              <Award className="h-4 w-4 text-primary" />
              Continuously building cloud expertise — SAA exam targeted for 2026
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;