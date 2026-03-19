import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiAcademicCap,
  HiArrowDownTray,
  HiArrowTopRightOnSquare,
  HiBriefcase,
  HiEnvelope,
  HiIdentification,
} from "react-icons/hi2";
import Navbar from "../components/Navbar";
import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import InfoCard from "../components/InfoCard";
import ProjectCard from "../components/ProjectCard";
import LoadingScreen from "../components/LoadingScreen";
import {
  about,
  aiTools,
  basicProjects,
  candidate,
  certifications,
  experience,
  featuredProjects,
  skillCategories,
} from "../data/portfolioData";

const containerAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemAnimation = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const storedValue = window.localStorage.getItem("portfolio-theme");
    return storedValue ? storedValue === "dark" : true;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("portfolio-theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <div className="min-h-screen bg-mesh-light text-slate-900 transition-colors duration-300 dark:bg-mesh-dark dark:text-white">
        <Navbar isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((previous) => !previous)} />

        <main>
          <section id="hero" className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 lg:px-10 lg:pb-28 lg:pt-20">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <motion.div
                variants={containerAnimation}
                initial="hidden"
                animate="visible"
                className="max-w-3xl"
              >
                <motion.span
                  variants={itemAnimation}
                  className="inline-flex rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  Open to entry-level software engineering opportunities
                </motion.span>
                <motion.h1
                  variants={itemAnimation}
                  className="mt-6 font-display text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
                >
                  {candidate.name}
                </motion.h1>
                <motion.p
                  variants={itemAnimation}
                  className="mt-5 text-xl font-medium text-sky-700 dark:text-aqua sm:text-2xl"
                >
                  {candidate.role}
                </motion.p>
                <motion.p
                  variants={itemAnimation}
                  className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300"
                >
                  {candidate.tagline}
                </motion.p>
                <motion.p
                  variants={itemAnimation}
                  className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300"
                >
                  {candidate.summary}
                </motion.p>
                <motion.div variants={itemAnimation} className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
                  >
                    View Projects
                    <HiArrowTopRightOnSquare className="text-lg" />
                  </a>
                  <a
                    href={candidate.resumePath}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:border-white/10 dark:text-white"
                  >
                    Download Resume
                    <HiArrowDownTray className="text-lg" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-transparent bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-600"
                  >
                    Contact Me
                    <HiEnvelope className="text-lg" />
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-orange-400/20 blur-3xl" />
                <div className="relative rounded-[32px] border border-white/60 bg-white/75 p-8 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/80">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-[24px] bg-slate-950 p-5 text-white dark:bg-white dark:text-slate-950">
                      <HiIdentification className="text-3xl" />
                      <p className="mt-6 text-sm uppercase tracking-[0.35em] opacity-70">Focus</p>
                      <p className="mt-2 font-display text-xl font-semibold">Frontend Engineering</p>
                    </div>
                    <div className="rounded-[24px] bg-sky-500 p-5 text-white">
                      <HiAcademicCap className="text-3xl" />
                      <p className="mt-6 text-sm uppercase tracking-[0.35em] opacity-80">Education</p>
                      <p className="mt-2 font-display text-xl font-semibold">B.Tech CSE</p>
                    </div>
                    <div className="rounded-[24px] bg-white p-5 text-slate-900 ring-1 ring-slate-200 dark:bg-slate-950 dark:text-white dark:ring-white/10">
                      <HiBriefcase className="text-3xl text-sky-500" />
                      <p className="mt-6 text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
                        Internship
                      </p>
                      <p className="mt-2 font-display text-xl font-semibold">Java Full Stack</p>
                    </div>
                    <div className="rounded-[24px] bg-gradient-to-br from-orange-400 to-coral p-5 text-white">
                      <p className="text-sm uppercase tracking-[0.35em] opacity-80">Core Stack</p>
                      <p className="mt-7 font-display text-3xl font-semibold">React + JavaScript</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="about" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="About"
                title="Professional foundation with practical full stack exposure"
                description="A profile designed for software engineering opportunities, combining academic strength, internship experience, and product-focused frontend skills."
              />
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-soft dark:border-white/10 dark:bg-slate-900/80"
                >
                  <p className="text-base leading-8 text-slate-600 dark:text-slate-300">{about.intro}</p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-[24px] bg-slate-50 p-5 dark:bg-white/5">
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Education</p>
                      <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-200">
                        {about.education.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-[24px] bg-slate-50 p-5 dark:bg-white/5">
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Internship</p>
                      <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">
                        {about.internship.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-300">
                        {about.internship.organization}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {about.internship.description}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="grid gap-6">
                  <InfoCard
                    title="Strengths"
                    description="Responsive web development, clean UI composition, reusable components, and thoughtful debugging across frontend experiences."
                  />
                  <InfoCard
                    title="Career Focus"
                    description="Looking for entry-level software engineering and frontend development roles where I can contribute, learn quickly, and keep shipping reliable user-facing features."
                    accent="from-orange-400 to-coral"
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Skills"
                title="Core technologies and practical engineering strengths"
                description="A categorized skill set covering programming, frontend development, tools, and implementation concepts used in modern web applications."
              />
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {skillCategories.map((category) => (
                  <SkillCard key={category.title} title={category.title} items={category.items} />
                ))}
              </div>
            </div>
          </section>

          <section id="ai-tools" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="AI Tools"
                title="Practical exposure to AI-assisted development workflows"
                description="These tools have been explored as productivity companions for coding, debugging, logic refinement, and workflow automation."
              />
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {aiTools.map((tool, index) => (
                  <InfoCard
                    key={tool.title}
                    title={tool.title}
                    description={tool.description}
                    accent={index % 2 === 0 ? "from-sky-500 to-cyan-400" : "from-orange-400 to-coral"}
                  />
                ))}
              </div>
            </div>
          </section>

          <section id="projects" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Projects"
                title="Featured work plus foundational practice projects"
                description="A mix of polished React applications and core web development projects that demonstrate UI thinking, state handling, API usage, and problem solving."
              />

              <div>
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Featured Projects</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                      Highlighted portfolio pieces
                    </h3>
                  </div>
                </div>
                <div className="grid gap-6 xl:grid-cols-2">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} featured />
                  ))}
                </div>
              </div>

              <div className="mt-16">
                <div className="mb-8">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Basic Projects</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                    Supporting projects that reinforce fundamentals
                  </h3>
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                  {basicProjects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Experience"
                title="Internship experience with full stack collaboration"
                description="Hands-on exposure to frontend and backend modules, with emphasis on reusable React components, debugging, and stronger code structure."
              />
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-[32px] border border-slate-200/80 bg-white/85 p-8 shadow-soft dark:border-white/10 dark:bg-slate-900/80"
              >
                <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Role</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-slate-900 dark:text-white">
                      {experience.title}
                    </h3>
                    <p className="mt-2 text-base font-medium text-sky-600 dark:text-sky-300">EduSkills</p>
                  </div>
                  <ul className="max-w-2xl space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {experience.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-sky-500 to-orange-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="certifications" className="px-5 py-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Certifications"
                title="Certificates that support technical growth"
                description="Recognitions that reflect continuous learning across Java, HTML5, and web development."
              />
              <div className="grid gap-6 md:grid-cols-3">
                {certifications.map((certification, index) => (
                  <InfoCard
                    key={certification}
                    title={certification}
                    description="Completed to strengthen practical development knowledge and support career readiness for software roles."
                    accent={index % 2 === 0 ? "from-sky-500 to-cyan-400" : "from-orange-400 to-coral"}
                  />
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="px-5 pb-20 pt-20 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                eyebrow="Contact"
                title="Let’s connect for software engineering opportunities"
                description="I’m available for entry-level software engineering and frontend developer roles. Reach out through email or connect on GitHub and LinkedIn."
              />
              <div className="grid gap-6 md:grid-cols-3">
                <InfoCard title="Email" description={candidate.email} />
                <InfoCard title="GitHub" description={candidate.github} accent="from-orange-400 to-coral" />
                <InfoCard title="LinkedIn" description={candidate.linkedin} />
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a
                  href={`mailto:${candidate.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
                >
                  <HiEnvelope className="text-lg" />
                  Send Email
                </a>
                <a
                  href={candidate.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:border-white/10 dark:text-white"
                >
                  GitHub Profile
                </a>
                <a
                  href={candidate.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:border-white/10 dark:text-white"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default HomePage;
