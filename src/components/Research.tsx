import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, TrendingUp, FlaskConical, BookOpen, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const Research = () => {
  const findings = [
    { label: "Benchmark Runs", value: "600", icon: FlaskConical },
    { label: "Cost Shift (Max)", value: "39%", icon: TrendingUp },
    { label: "Workload Types", value: "3", icon: BookOpen },
  ];

  return (
    <section id="research" className="py-24 bg-gradient-to-b from-background to-card relative overflow-hidden">
      {/* bg decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-accent/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              Research
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Independent cloud cost research with reproducible benchmarks and public data.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Card className="group overflow-hidden border-border/40 bg-card/30 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:shadow-elegant ring-1 ring-primary/10">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative p-8 md:p-10">

                {/* Badge */}
                <div className="flex items-center gap-3 mb-6">
                  <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/30 font-medium">
                    📄 Research · 2026
                  </Badge>
                  <Badge variant="outline" className="text-xs border-border/50">
                    Public Repo · Reproducible
                  </Badge>
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight group-hover:text-primary transition-colors duration-300">
                  Cost Impact of AWS Lambda INIT Phase Billing on Serverless vs Container Decisions
                </h3>

                {/* Key stats strip */}
                <div className="grid grid-cols-3 gap-4 my-8">
                  {findings.map((f, i) => {
                    const Icon = f.icon;
                    return (
                      <div key={i} className="text-center p-5 rounded-xl bg-background/50 border border-border/40 hover:border-primary/30 transition-colors duration-300">
                        <Icon className="h-5 w-5 text-amber-400 mx-auto mb-2" />
                        <p className="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{f.value}</p>
                        <p className="text-xs text-muted-foreground">{f.label}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Abstract */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Abstract</h4>
                  <ul className="space-y-3">
                    {[
                      "AWS changed Lambda billing in August 2025 to include the INIT cold start phase. This change shifts the serverless cost model in ways prior architecture decisions may not account for.",
                      "Ran 600 benchmarks across three workload types — compute-heavy, I/O-bound, and mixed — to measure the actual cost impact of the billing change.",
                      "Found the cost break-even point between serverless and containerized deployments shifts by up to 39% depending on workload type, meaning teams using cold-start-heavy patterns may be significantly underestimating Lambda costs.",
                      "Full methodology, raw benchmark data, and reproduction steps are published in the public repo.",
                    ].map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground leading-relaxed">
                        <ChevronRight className="h-4 w-4 mt-0.5 shrink-0 text-amber-400" />
                        <span className="text-sm md:text-base">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {["AWS Lambda", "Serverless", "Cost Analysis", "Benchmarking", "CloudWatch", "Python", "Containers"].map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs bg-background/40 border border-border/50">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* GitHub CTA */}
                <Button
                  className="gap-2 bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  variant="outline"
                  asChild
                >
                  <a
                    href="https://github.com/MoazzamHafeez1093/Cloud_Computing_Research_Paper"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    View Research on GitHub
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Research;
