import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      title: "Web Development Intern",
      company: "DevelopersHub",
      location: "Remote",
      duration: "June 2024 – July 2024",
      description:
        "Completed a 2-month intensive web development internship focusing on modern frontend and backend technologies. Built responsive UI components, integrated REST APIs, and gained hands-on experience with the full development lifecycle.",
      bullets: [
        "Developed responsive frontend interfaces using React and modern CSS, converting Figma designs to production code.",
        "Built and consumed REST APIs with Node.js, working with database integration and basic backend architecture.",
        "Collaborated in an Agile team environment — sprint planning, code reviews, and delivery timelines.",
      ],
      skills: ["React", "Node.js", "HTML/CSS", "JavaScript", "REST APIs", "Git"],
      imageUrl: "/internship_completion.jpeg",
      verifyUrl: "#",
    },
  ];

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-background to-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-accent/5 rounded-full blur-[80px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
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
              Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional work experience that shaped my engineering foundations.
            </p>
          </motion.div>

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
              >
                <Card className="group overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:shadow-elegant">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Image */}
                    <div className="lg:col-span-4 h-56 lg:h-auto relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
                      <img
                        src={exp.imageUrl}
                        alt={exp.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const next = e.currentTarget.nextElementSibling as HTMLElement;
                          if (next) next.style.display = "flex";
                        }}
                      />
                      <div className="hidden absolute inset-0 bg-card items-center justify-center">
                        <Briefcase className="h-16 w-16 text-primary/40" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-8 p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                          <div>
                            <h3 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors duration-300">
                              {exp.title}
                            </h3>
                            <span className="text-lg font-medium text-primary">{exp.company}</span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-fit gap-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                            asChild
                          >
                            <a href={exp.verifyUrl} target="_blank" rel="noopener noreferrer">
                              Verify <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-3 mb-5 text-sm">
                          <div className="flex items-center gap-1.5 bg-secondary/10 px-3 py-1 rounded-full text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1 rounded-full text-primary">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{exp.duration}</span>
                          </div>
                        </div>

                        <ul className="space-y-2 mb-6">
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
                            className="bg-background/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-border hover:border-primary"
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
    </section>
  );
};

export default Experience;
