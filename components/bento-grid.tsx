"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import type { ComponentProps } from "react"
import {
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Eye,
  Github,
  GitBranch,
  Layers3,
  MonitorDot,
  Network,
  Rocket,
  Server,
  Terminal,
  Workflow,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const smoothEase = [0.22, 1, 0.36, 1] as const

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
}

const techStack = [
  {
    title: "Model Development",
    icon: BrainCircuit,
    description: "Train, fine-tune, evaluate, and ship deep learning models from research prototype to production API.",
    items: ["Python", "PyTorch", "TensorFlow", "JAX", "Keras", "scikit-learn"],
    featured: true,
  },
  {
    title: "Generative AI Systems",
    icon: SparkIcon,
    description: "Build LLM applications with retrieval, orchestration, evaluation, and domain-specific adaptation.",
    items: ["LangChain", "LlamaIndex", "HuggingFace", "OpenAI API", "LoRA", "RAG"],
    featured: true,
  },
  {
    title: "Production Serving",
    icon: Server,
    description: "Expose models through low-latency services that can be scaled, observed, and safely rolled back.",
    items: ["FastAPI", "gRPC", "TorchServe", "Triton", "Flask", "WebSockets"],
    featured: true,
  },
  {
    title: "Cloud Deployment",
    icon: Cloud,
    description: "Deploy AI workloads on managed cloud infrastructure with storage, compute, and autoscaling patterns.",
    items: ["AWS", "SageMaker", "S3", "Lambda", "EC2", "Google Cloud"],
    featured: true,
  },
  {
    title: "Computer Vision",
    icon: Eye,
    description: "Design detection and inspection pipelines for live camera feeds, edge devices, and active learning loops.",
    items: ["YOLOv8", "OpenCV", "Detectron2", "MediaPipe", "TensorRT"],
  },
  {
    title: "Data Pipelines",
    icon: Database,
    description: "Turn raw product, document, and event data into durable features and model-ready training sets.",
    items: ["Spark", "Airflow", "SQL", "Pandas", "NumPy", "Feature Engineering"],
  },
  {
    title: "MLOps & Evaluation",
    icon: Workflow,
    description: "Automate experiments, releases, drift checks, and quality gates for production model lifecycles.",
    items: ["MLflow", "Kubeflow", "Weights & Biases", "DVC", "Evidently AI"],
  },
  {
    title: "Infrastructure & DevOps",
    icon: Boxes,
    description: "Package, deploy, and operate model services with repeatable infrastructure and CI/CD workflows.",
    items: ["Docker", "Kubernetes", "GitHub Actions", "Terraform", "Git"],
    featured: true,
  },
  {
    title: "Retrieval Infrastructure",
    icon: Network,
    description: "Build vector search layers for semantic retrieval, hybrid ranking, and document-grounded generation.",
    items: ["Pinecone", "FAISS", "Weaviate", "Chroma", "BM25"],
  },
  {
    title: "Observability",
    icon: MonitorDot,
    description: "Monitor model behavior, service health, latency, and release quality after deployment.",
    items: ["Grafana", "Prometheus", "Hallucination Eval", "Model Drift"],
  },
  {
    title: "Applied Engineering",
    icon: Code2,
    description: "Bridge AI models with product surfaces, backend systems, analytics, and stakeholder workflows.",
    items: ["TypeScript", "JavaScript", "React", "C++", "R", "Streamlit"],
  },
]

const emphasizedTechnologies = new Set(["Python", "PyTorch", "AWS", "LangChain", "FastAPI", "Docker"])

const experiences = [
  {
    role: "Senior AI Engineer",
    company: "NorthStar AI Labs",
    period: "Sep 2023 - Present",
    points: [
      "Led an enterprise RAG platform used by 40+ client organizations.",
      "Fine-tuned Llama 3 and Mistral with LoRA, improving relevance by 27%.",
      "Built Pinecone and FAISS vector search with hallucination evaluation gates.",
      "Mentored junior engineers and led weekly model-review sessions.",
    ],
  },
  {
    role: "AI Engineer",
    company: "NorthStar AI Labs",
    period: "Jul 2022 - Aug 2023",
    points: [
      "Deployed computer vision quality inspection that reduced manual review by 55%.",
      "Automated training, versioning, and deployment with MLflow and Kubeflow.",
      "Optimized GPU inference with ONNX and TensorRT for 40% faster responses.",
      "Partnered on Spark and Airflow feature pipelines for production models.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Solara Analytics",
    period: "May 2021 - Aug 2021",
    points: [
      "Built an XGBoost churn model that beat the baseline by 18%.",
      "Engineered features from 2M+ customer records with Pandas and SQL.",
      "Delivered a Streamlit dashboard and earned a return offer.",
    ],
  },
]

const projects = [
  {
    name: "DocuMind",
    tagline: "Enterprise Retrieval-Augmented Generation platform",
    description:
      "A document Q&A system for internal knowledge search, built with semantic chunking, hybrid retrieval, and a LoRA-tuned Llama 3 model.",
    technologies: ["LangChain", "Llama 3", "Pinecone", "FastAPI", "SageMaker"],
    metrics: ["500+ concurrent users", "12 min to 90 sec search", "22% answer accuracy lift"],
    repo: "https://github.com/sophiabennett/documind",
  },
  {
    name: "VisionGuard",
    tagline: "Real-time defect detection",
    description:
      "A computer vision inspection system trained on 15,000+ labeled defect images and optimized for edge deployment.",
    technologies: ["YOLOv8", "PyTorch", "OpenCV", "TensorRT", "Jetson"],
    metrics: ["94% mAP", "45 FPS", "Active learning loop"],
    repo: "https://github.com/sophiabennett/visionguard",
  },
  {
    name: "SentimentPulse",
    tagline: "Real-time social media analytics",
    description:
      "A transformer-powered sentiment platform for brand teams, with streaming ingestion and a React analytics dashboard.",
    technologies: ["BERT", "Kafka", "FastAPI", "PostgreSQL", "React"],
    metrics: ["100k posts/day", "91% accuracy", "Sub-200ms inference"],
    repo: "https://github.com/sophiabennett/sentimentpulse",
  },
  {
    name: "ChurnSense",
    tagline: "Predictive customer retention",
    description:
      "A churn-risk engine that turns behavioral and transactional data into weekly retrained retention signals.",
    technologies: ["XGBoost", "scikit-learn", "MLflow", "Airflow", "AWS"],
    metrics: ["80+ engineered features", "0.74 to 0.89 AUC", "Weekly retraining"],
    repo: "https://github.com/sophiabennett/churnsense",
  },
  {
    name: "EchoVoice",
    tagline: "Speech accessibility assistant",
    description:
      "A low-latency transcription and voice-command assistant designed around accessibility-first interaction patterns.",
    technologies: ["Whisper", "PyTorch", "FastAPI", "React", "WebSockets"],
    metrics: ["Under 300ms latency", "10-user accessibility study", "Keyboard-first UI"],
    repo: "https://github.com/sophiabennett/echovoice",
  },
]

function SparkIcon(props: ComponentProps<typeof BrainCircuit>) {
  return <Layers3 {...props} />
}

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string
  title: string
  body: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium mb-4">{eyebrow}</p>
      <h2
        className="text-3xl sm:text-4xl font-bold text-white mb-4"
        style={{ fontFamily: "var(--font-instrument-sans)" }}
      >
        {title}
      </h2>
      <p className="text-zinc-400 max-w-2xl mx-auto">{body}</p>
    </motion.div>
  )
}

export function BentoGrid() {
  const stackRef = useRef(null)
  const experienceRef = useRef(null)
  const projectsRef = useRef(null)
  const stackInView = useInView(stackRef, { once: true, margin: "-100px" })
  const experienceInView = useInView(experienceRef, { once: true, margin: "-100px" })
  const projectsInView = useInView(projectsRef, { once: true, margin: "-100px" })

  return (
    <>
      <section id="stack" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Tech Stack"
            title="Production-ready AI tools across the full model lifecycle"
            body="Sophia works across modeling, retrieval, data pipelines, serving, cloud infrastructure, observability, and deployment automation."
          />

          <motion.div
            ref={stackRef}
            variants={containerVariants}
            initial="hidden"
            animate={stackInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4"
          >
            <motion.div
              variants={itemVariants}
              className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 md:col-span-2 lg:col-span-3 lg:row-span-2 min-h-[360px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.14),transparent_34%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_28%)] pointer-events-none" />
              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 rounded-lg bg-zinc-800">
                      <GitBranch className="w-5 h-5 text-zinc-300" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs uppercase tracking-wider text-zinc-500">Capability Map</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">End-to-end AI system delivery</h3>
                  <p className="text-sm leading-relaxed text-zinc-400 max-w-xl">
                    Sophia connects model development, retrieval, serving, cloud infrastructure, and observability into
                    production systems that can be measured after launch.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 shadow-2xl shadow-black/20">
                  <div className="flex items-center gap-2 mb-4 text-zinc-500">
                    <Terminal className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs font-mono">ai-system.yml</span>
                  </div>
                  <div className="space-y-3 font-mono text-xs">
                    {[
                      ["ingest", "documents + events"],
                      ["retrieve", "Pinecone + LangChain"],
                      ["serve", "FastAPI on AWS"],
                      ["monitor", "Grafana + eval gates"],
                    ].map(([key, value]) => (
                      <div key={key} className="grid grid-cols-[72px_1fr] gap-3">
                        <span className="text-emerald-400">{key}</span>
                        <span className="text-zinc-400">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {techStack.map((category) => {
              const Icon = category.icon

              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className={`group relative p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:scale-[1.02] transition-all duration-300 ${
                    category.featured ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="p-2 rounded-lg bg-zinc-800 w-fit">
                      <Icon className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
                    </div>
                    {category.featured && (
                      <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] uppercase tracking-wider text-emerald-400">
                        Core
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{category.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-500 mb-6">{category.description}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                          emphasizedTechnologies.has(item)
                            ? "bg-white text-zinc-950 font-medium shadow-lg shadow-white/10"
                            : "bg-zinc-800 text-zinc-300 group-hover:bg-zinc-800/80"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section id="experience" className="py-24 px-4 bg-zinc-900/20">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Experience"
            title="A career arc built around deployed AI"
            body="From churn modeling to enterprise RAG and computer vision, each role centers on measurable engineering outcomes."
          />

          <motion.div
            ref={experienceRef}
            initial={{ opacity: 0, y: 30 }}
            animate={experienceInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative grid grid-cols-1 lg:grid-cols-3 gap-4"
          >
            {experiences.map((experience, index) => (
              <div
                key={`${experience.role}-${experience.period}`}
                className="relative rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-600 hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-full bg-white text-zinc-950 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="text-xs uppercase tracking-wider text-zinc-500">{experience.period}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                <p className="text-sm text-zinc-500 mb-5">{experience.company}</p>
                <ul className="space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Portfolio systems with real metrics behind them"
            body="Each project packages a concrete AI problem into a deployed system with observable performance, clear users, and credible engineering trade-offs."
          />

          <motion.div
            ref={projectsRef}
            variants={containerVariants}
            initial="hidden"
            animate={projectsInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                variants={itemVariants}
                className={`relative p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:scale-[1.01] transition-all duration-300 ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Rocket className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
                      <span className="text-xs uppercase tracking-wider text-zinc-500">{project.tagline}</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3">{project.name}</h3>
                    <p className="text-sm leading-relaxed text-zinc-400 max-w-3xl">{project.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button className="rounded-full bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700" asChild>
                      <a href={project.repo}>
                        <Github className="mr-2 w-4 h-4" />
                        GitHub
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-full border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white bg-transparent"
                    >
                      Demo
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500 mb-3">Technologies</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span key={technology} className="px-2.5 py-1 text-xs rounded-full bg-zinc-800 text-zinc-300">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500 mb-3">Metrics</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {project.metrics.map((metric) => (
                        <div key={metric} className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-sm text-zinc-300">
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
