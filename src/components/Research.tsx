import { motion } from "framer-motion";
import { Github, ArrowUpRight, FlaskConical, TrendingUp, Layers } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const workloadBars = [
  {
    name: "Compute-Heavy Workload",
    detail: "High cold-start initialization overhead",
    impact: "Up to 39% shift",
    width: "92%",
  },
  {
    name: "Mixed Production Workload",
    detail: "Balanced API + compute invocation pattern",
    impact: "Moderate crossover shift",
    width: "64%",
  },
  {
    name: "I/O-Bound Workload",
    detail: "Network wait dominates total duration",
    impact: "Lower INIT proportion",
    width: "38%",
  },
];

const Research = () => {
  return (
    <section id="research" className="py-24 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
            03 / Independent Research
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Cloud Cost Optimization Study
          </h2>
          <p className="mt-3 text-zinc-400 max-w-2xl">
            Empirical benchmarking with reproducible datasets and open methodology.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <SpotlightCard>
            <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Paper details */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 mb-4 font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Empirical Paper · May 2026
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.08]">
                    Reproducible Dataset
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-50 leading-tight">
                  Cost Impact of AWS Lambda INIT Phase Billing on Serverless vs Container Decisions
                </h3>

                <ul className="mt-6 space-y-3 text-sm text-zinc-300 leading-relaxed list-disc pl-4 marker:text-amber-400/70">
                  <li>
                    Evaluated AWS&apos;s August 2025 Lambda billing change that began charging for the INIT cold-start phase.
                  </li>
                  <li>
                    Executed 600 controlled benchmark runs across compute-heavy, I/O-bound, and mixed workloads against containerized EC2 deployments.
                  </li>
                  <li>
                    Demonstrated that the serverless-to-container cost break-even point shifts by up to{" "}
                    <strong className="text-amber-400 font-semibold">39%</strong> depending on workload profile.
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="https://github.com/MoazzamHafeez1093/Cloud_Computing_Research_Paper"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    View Paper &amp; Benchmarks
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right: Visual Metrics & Breakdown */}
              <div className="lg:col-span-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-lg bg-[#09090B] border border-white/[0.06] text-center">
                    <FlaskConical className="h-4 w-4 text-amber-400 mx-auto mb-1.5" />
                    <p className="font-mono text-2xl font-bold text-zinc-100">600</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Benchmarks</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#09090B] border border-white/[0.06] text-center">
                    <TrendingUp className="h-4 w-4 text-amber-400 mx-auto mb-1.5" />
                    <p className="font-mono text-2xl font-bold text-amber-400">39%</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Max Shift</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#09090B] border border-white/[0.06] text-center">
                    <Layers className="h-4 w-4 text-amber-400 mx-auto mb-1.5" />
                    <p className="font-mono text-2xl font-bold text-zinc-100">3</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Workloads</p>
                  </div>
                </div>

                <div className="p-5 rounded-lg bg-[#09090B] border border-white/[0.06] space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Relative INIT Billing Sensitivity
                  </p>
                  {workloadBars.map((w) => (
                    <div key={w.name}>
                      <div className="flex items-baseline justify-between gap-2 text-xs mb-1.5">
                        <span className="font-medium text-zinc-200">{w.name}</span>
                        <span className="font-mono text-[11px] text-amber-400">{w.impact}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                          style={{ width: w.width }}
                        />
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-1">{w.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Research;
