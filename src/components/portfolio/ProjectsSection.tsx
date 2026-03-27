'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Book & Stationary Store',
    category: 'E-Commerce',
    description: 'A full-stack e-commerce platform for books and stationary with cart functionality, user authentication, and responsive design.',
    tech: ['Next.js', 'Tailwind CSS', 'MongoDB'],
    link: 'https://final-book-and-stationary.vercel.app/',
    color: '#ff2a2a',
  },
  {
    id: 2,
    title: 'Cinematic Portfolio',
    category: 'Creative Web',
    description: 'An immersive portfolio website with cinematic animations, smooth scrolling, and interactive elements.',
    tech: ['Next.js', 'GSAP', 'Framer Motion'],
    link: 'https://cinematic-portfolio-experience.vercel.app/',
    color: '#00ff88',
  },
  {
    id: 3,
    title: 'Task Management App',
    category: 'Web Application',
    description: 'A productivity app for managing tasks with drag-and-drop, categories, and progress tracking.',
    tech: ['React', 'TypeScript', 'Local Storage'],
    link: 'https://github.com/hajira2026',
    color: '#8b5cf6',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    category: 'Web Application',
    description: 'Real-time weather application with location-based forecasts, beautiful UI, and weather animations.',
    tech: ['React', 'API Integration', 'CSS Animations'],
    link: 'https://github.com/hajira2026',
    color: '#ff2a2a',
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const projectCards = section.querySelectorAll('.project-card');

    projectCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 100,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 40%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.1,
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen py-32"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="text-sm text-white/40 tracking-widest uppercase mb-4 block">
            My Work
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Featured Projects
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-lg text-white/50 max-w-2xl"
          >
            A collection of projects I&apos;ve built while learning and exploring new technologies.
          </motion.p>
        </motion.div>

        {/* Projects grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card hoverable group relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div
                  className={`
                    relative grid md:grid-cols-2 gap-8 p-6 md:p-10 rounded-2xl 
                    border border-white/5 bg-white/[0.02]
                    transition-all duration-500 overflow-hidden
                    ${hoveredProject === project.id ? 'border-white/20 bg-white/[0.05]' : ''}
                  `}
                >
                  {/* Background glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at ${index % 2 === 0 ? '20%' : '80%'} 50%, ${project.color}15 0%, transparent 50%)`,
                    }}
                  />

                  {/* Project image placeholder */}
                  <div
                    className={`
                      relative aspect-[16/10] rounded-xl overflow-hidden
                      ${index % 2 === 1 ? 'md:order-2' : ''}
                    `}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}20 0%, transparent 50%)`,
                      }}
                    />
                    
                    {/* Project number */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-7xl font-bold text-white/10">
                        {String(project.id).padStart(2, '0')}
                      </div>
                    </div>
                    
                    {/* Tech stack badges */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 text-xs text-white/60 bg-black/40 rounded backdrop-blur-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 rounded-xl"
                      style={{
                        border: `1px solid ${project.color}`,
                        opacity: hoveredProject === project.id ? 0.5 : 0,
                      }}
                    />
                  </div>

                  {/* Project info */}
                  <div className={`flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <motion.span
                      className="text-xs tracking-widest uppercase mb-3"
                      style={{ color: project.color }}
                      animate={{
                        opacity: hoveredProject === project.id ? 1 : 0.6,
                      }}
                    >
                      {project.category}
                    </motion.span>
                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">
                      {project.title}
                    </h3>
                    <p className="text-white/50 mb-6 group-hover:text-white/70 transition-colors duration-300">
                      {project.description}
                    </p>
                    <motion.div
                      className="flex items-center gap-2 text-sm text-white/40 group-hover:text-white/60 transition-colors"
                      animate={{
                        x: hoveredProject === project.id ? 10 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <span>View Project</span>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        <path
                          d="M4 10H16M16 10L11 5M16 10L11 15"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Connecting line indicator */}
                  <div
                    className="absolute left-0 top-1/2 w-1 h-0 group-hover:h-8 transition-all duration-500 rounded-r"
                    style={{
                      background: project.color,
                      transform: 'translateY(-50%)',
                    }}
                  />
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        {/* View all projects link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/hajira2026"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 hoverable transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span>View All on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
