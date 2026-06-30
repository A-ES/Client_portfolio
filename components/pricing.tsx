"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import {
  Award,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  MessageSquare,
  Newspaper,
  ServerCog,
  Sparkles,
  TimerReset,
  Trophy,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const impactStats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 40, suffix: "+", label: "Enterprise Clients" },
  { value: 27, suffix: "%", label: "Better LLM Relevance" },
  { value: 55, suffix: "%", label: "Reduced Manual Review" },
  { value: 45, suffix: "%", label: "Compute Cost Reduction" },
  { value: 38, suffix: "%", label: "Hallucination Reduction" },
  { value: 31, suffix: "%", label: "GPU Cost Savings" },
]

const caseStudies = [
  {
    title: "Model Reliability",
    icon: BrainCircuit,
    metric: "38%",
    label: "fewer hallucination flags",
    body: "Stale embeddings were causing the RAG platform to answer from outdated document versions.",
    changes: ["Automatic embedding refresh", "Version-aware indexing", "Production release gate"],
  },
  {
    title: "Latency Optimization",
    icon: TimerReset,
    metric: "480ms",
    label: "P95 latency after redesign",
    body: "Sequential tokenization and model calls were slowing peak traffic on the inference service.",
    changes: ["Request batching", "Asynchronous inference", "GPU utilization tuning"],
  },
  {
    title: "System Design",
    icon: ServerCog,
    metric: "45%",
    label: "lower compute per query",
    body: "Every request was paying for the full vector-search and LLM path, even when lightweight retrieval was enough.",
    changes: ["Tiered retrieval routing", "Keyword-first path", "LLM escalation logic"],
  },
  {
    title: "Open Source",
    icon: Github,
    metric: "8k+",
    label: "monthly technical readers",
    body: "Sophia extends her production work through reusable evaluation utilities, writing, and mentorship.",
    changes: ["RAG benchmark utilities", "Applied GenAI essays", "Community mentoring"],
  },
]

const achievements = [
  {
    title: "Innovation Excellence Award",
    organization: "NorthStar AI Labs",
    year: "2024",
    description: "Recognized for leading the enterprise RAG platform launch.",
    icon: Trophy,
  },
  {
    title: "LoRA Fine-Tuning Paper",
    organization: "Regional AI Applications Conference",
    year: "2024",
    description: "Co-authored workshop research on efficient adaptation strategies.",
    icon: Newspaper,
  },
  {
    title: "GPU Cost Optimization",
    organization: "NorthStar AI Labs",
    year: "2024",
    description: "Cut inference cost by 31% through quantization and batching.",
    icon: Cpu,
  },
  {
    title: "Hackathon Finalist",
    organization: "Florida AI & Data Science Summit",
    year: "2022",
    description: "Built a real-time disaster-response triage model.",
    icon: Award,
  },
  {
    title: "Women in AI Mentorship",
    organization: "Company-sponsored program",
    year: "2023",
    description: "Mentored four early-career engineers in applied ML practice.",
    icon: Users,
  },
  {
    title: "Technical Blog",
    organization: "sophiabennett.ai/blog",
    year: "8k/mo",
    description: "Writes long-form articles on GenAI, RAG, and MLOps.",
    icon: BookOpen,
  },
]

const presence = [
  {
    title: "GitHub",
    icon: Github,
    description: "Open-source AI projects, production systems, and engineering experiments.",
    href: "https://github.com/sophiabennett",
  },
  {
    title: "LinkedIn",
    icon: Linkedin,
    description: "Career journey, leadership, technical writing, and AI engineering updates.",
    href: "https://linkedin.com/in/sophiabennett-ai",
  },
  {
    title: "Portfolio",
    icon: Globe,
    description: "Case studies showing architecture decisions and engineering impact.",
    href: "https://sophiabennett.ai",
  },
  {
    title: "Hugging Face",
    icon: Sparkles,
    description: "Published models, datasets, and inference experiments.",
    href: "https://huggingface.co/sophiabennett",
  },
  {
    title: "Blog",
    icon: BookOpen,
    description: "Long-form articles about production AI engineering.",
    href: "https://sophiabennett.ai/blog",
  },
]

function CountUp({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!active) return

    let frame = 0
    const totalFrames = 45
    const timer = window.setInterval(() => {
      frame += 1
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3)
      setCurrent(Math.round(value * eased))

      if (frame >= totalFrames) {
        window.clearInterval(timer)
        setCurrent(value)
      }
    }, 24)

    return () => window.clearInterval(timer)
  }, [active, value])

  return (
    <span>
      {current}
      {suffix}
    </span>
  )
}

function BorderBeam() {
  return (
    <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
      <div
        className="absolute w-24 h-24 bg-white/20 blur-xl border-beam"
        style={{
          offsetPath: "rect(0 100% 100% 0 round 16px)",
        }}
      />
    </div>
  )
}

export function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="impact" className="py-24 px-4 bg-zinc-900/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium mb-4">Impact</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-instrument-sans)" }}
          >
            Outcomes that make AI systems easier to trust
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Sophia's work is measured in improved relevance, reduced latency, safer releases, and lower production cost.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-20"
        >
          {impactStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 + index * 0.06 }}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900 p-5 text-center hover:border-zinc-600 transition-colors"
            >
              {index === 2 && <BorderBeam />}
              <div className="text-3xl font-bold text-white mb-2">
                <CountUp value={stat.value} suffix={stat.suffix} active={isInView} />
              </div>
              <p className="text-xs leading-relaxed text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mb-20">
          <div className="max-w-3xl mb-10">
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium mb-4">Engineering Contributions</p>
            <h3
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-instrument-sans)" }}
            >
              Case studies where architecture changed the outcome
            </h3>
            <p className="text-zinc-500">
              Each intervention started with a production symptom and ended with a measurable system improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
            {caseStudies.map((study, index) => {
              const Icon = study.icon

              return (
                <div
                  key={study.title}
                  className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-600 hover:scale-[1.01] transition-all duration-300 ${
                    index < 2 ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(16,185,129,0.12),transparent_35%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4 mb-8">
                      <div>
                        <div className="text-5xl sm:text-6xl font-bold text-white tracking-tight drop-shadow-[0_0_24px_rgba(16,185,129,0.18)]">
                          {study.metric}
                        </div>
                        <p className="mt-2 text-xs uppercase tracking-wider text-zinc-500">{study.label}</p>
                      </div>
                      <div className="p-2 rounded-lg bg-zinc-800">
                        <Icon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
                      </div>
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-3">{study.title}</h4>
                    <p className="text-sm leading-relaxed text-zinc-500 mb-6">{study.body}</p>
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-wider text-zinc-600">What changed</p>
                      {study.changes.map((change) => (
                        <div key={change} className="flex items-center gap-2 text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" strokeWidth={1.5} />
                          <span>{change}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6">
          <div>
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium mb-4">Achievements</p>
            <div className="grid grid-cols-1 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon

                return (
                  <div
                    key={achievement.title}
                    className={`group rounded-2xl border border-zinc-800 p-5 hover:border-zinc-600 hover:-translate-y-0.5 transition-all duration-300 ${
                      index === 0 ? "bg-zinc-900" : "bg-zinc-900/80"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 transition-colors">
                        <Icon className="w-5 h-5 text-zinc-300" strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                          <h4 className="text-base font-semibold text-white">{achievement.title}</h4>
                          <span className="text-xs text-zinc-600">{achievement.year}</span>
                        </div>
                        <p className="text-xs uppercase tracking-wider text-zinc-500 mb-2">{achievement.organization}</p>
                        <p className="text-sm leading-relaxed text-zinc-500">{achievement.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div id="presence">
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium mb-4">Online Presence</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {presence.map((item, index) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    className={`group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-5 hover:border-zinc-600 hover:-translate-y-1 transition-all duration-300 ${
                      index === 0 ? "sm:col-span-2 min-h-[180px]" : ""
                    }`}
                  >
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 rounded-lg bg-zinc-800 group-hover:bg-white group-hover:text-zinc-950 transition-colors">
                            <Icon className="w-5 h-5" strokeWidth={1.5} />
                          </div>
                          <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-500">{item.description}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400 group-hover:text-white transition-colors">
                        <span>Visit</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </a>
                )
              })}

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 sm:col-span-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-zinc-800">
                        <Users className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
                      </div>
                      <h4 className="text-base font-semibold text-white">Community</h4>
                    </div>
                    <p className="text-sm text-zinc-500">
                      Mentor and speaker across Florida AI meetups and women-in-tech events.
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white bg-transparent shrink-0"
                    asChild
                  >
                    <a href="mailto:sophia.bennett.ai@gmail.com">
                      Invite
                      <MessageSquare className="ml-2 w-3.5 h-3.5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 overflow-hidden">
          <div className="flex items-center gap-2 mb-5 text-zinc-500">
            <Github className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-wider">Commit rhythm</span>
          </div>
          <div className="grid grid-cols-12 sm:grid-cols-24 gap-1">
            {Array.from({ length: 96 }).map((_, index) => {
              const intensity = [0, 1, 2, 3][(index * 7 + index) % 4]
              const colors = ["bg-zinc-900", "bg-zinc-800", "bg-emerald-900/50", "bg-emerald-500/70"]

              return (
                <div
                  key={index}
                  className={`aspect-square rounded-[3px] ${colors[intensity]} transition-transform hover:scale-125`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
