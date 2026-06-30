"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, GraduationCap, Sparkles, Target } from "lucide-react"

const aboutCards = [
  {
    title: "Professional Summary",
    icon: Sparkles,
    body: "Innovative AI engineer with 4+ years designing, training, and deploying machine learning and generative AI systems. Sophia specializes in LLM fine-tuning, RAG pipelines, computer vision, and monitored MLOps services on AWS and Google Cloud.",
  },
  {
    title: "Career Objective",
    icon: Target,
    body: "Focused on responsible AI systems that advance applied machine learning, large-scale model training, multimodal intelligence, and efficient inference infrastructure.",
  },
  {
    title: "Education",
    icon: GraduationCap,
    body: "M.S. Computer Science, Artificial Intelligence, University of Florida. B.S. Computer Science, Florida State University.",
  },
  {
    title: "Certifications",
    icon: Award,
    body: "AWS ML Specialty, TensorFlow Developer, Deep Learning Specialization, Generative AI with LLMs, and MLOps Specialization.",
  },
]

const certifications = [
  "AWS ML Specialty",
  "TensorFlow Developer",
  "Deep Learning",
  "Generative AI with LLMs",
  "MLOps",
]

export function LogoMarquee() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium">About Me</p>
        <h2
          className="mt-4 text-3xl sm:text-4xl font-bold text-white"
          style={{ fontFamily: "var(--font-instrument-sans)" }}
        >
          AI systems with research depth and production discipline
        </h2>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {aboutCards.map((card, index) => {
          const Icon = card.icon

          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 hover:border-zinc-600 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="p-2 rounded-lg bg-zinc-800 w-fit mb-5">
                <Icon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{card.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{card.body}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

        {/* Marquee container */}
        <div className="flex animate-marquee">
          {[...certifications, ...certifications, ...certifications].map((certification, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[220px] h-16 mx-4 opacity-70 hover:opacity-100 transition-all duration-300"
            >
              <div className="flex items-center gap-2 text-zinc-400">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                  <Award className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <span className="font-medium" style={{ fontFamily: "var(--font-instrument-sans)" }}>
                  {certification}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
