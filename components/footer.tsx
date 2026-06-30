"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const footerLinks = {
  Navigation: ["About", "Stack", "Experience", "Projects", "Impact"],
  Profiles: ["GitHub", "LinkedIn", "Portfolio", "Hugging Face", "Technical Blog"],
  Contact: ["Email", "Orlando, Florida", "Open to Opportunities"],
}

const linkTargets: Record<string, string> = {
  About: "#about",
  Stack: "#stack",
  Experience: "#experience",
  Projects: "#projects",
  Impact: "#impact",
  GitHub: "https://github.com/sophiabennett",
  LinkedIn: "https://linkedin.com/in/sophiabennett-ai",
  Portfolio: "https://sophiabennett.ai",
  "Hugging Face": "https://huggingface.co/sophiabennett",
  "Technical Blog": "https://sophiabennett.ai/blog",
  Email: "mailto:sophia.bennett.ai@gmail.com",
  "Orlando, Florida": "#",
  "Open to Opportunities": "mailto:sophia.bennett.ai@gmail.com",
}

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} className="border-t border-zinc-800 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <span className="text-zinc-950 font-bold text-sm">SB</span>
              </div>
              <span className="font-semibold text-white">Sophia Bennett</span>
            </a>
            <p className="text-sm text-zinc-500 mb-4">Machine Learning & Generative AI Systems Engineer.</p>
            {/* System Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-glow" />
              <span className="text-xs text-zinc-400">Open to Opportunities</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href={linkTargets[link]} className="text-sm text-zinc-500 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Sophia Bennett. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="mailto:sophia.bennett.ai@gmail.com" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Email
            </a>
            <a href="https://github.com/sophiabennett" className="text-sm text-zinc-500 hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/sophiabennett-ai" className="text-sm text-zinc-500 hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
