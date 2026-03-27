'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'React / Next.js', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Node.js', level: 75 },
  { name: 'Python', level: 70 },
  { name: 'UI/UX Design', level: 78 },
];

const services = [
  {
    title: 'Web Development',
    description: 'Building modern, responsive web applications with cutting-edge technologies.',
    icon: '01',
  },
  {
    title: 'Frontend Design',
    description: 'Creating beautiful, intuitive user interfaces with smooth animations.',
    icon: '02',
  },
  {
    title: 'Problem Solving',
    description: 'Turning complex challenges into elegant, efficient solutions.',
    icon: '03',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Parallax effect for skill bars
    const skillBars = section.querySelectorAll('.skill-bar-fill');
    skillBars.forEach((bar) => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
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
      id="about"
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
            About
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            Who I Am
          </h2>
        </motion.div>

        {/* Grid layout */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <span className="inline-block px-4 py-1.5 text-sm text-white/70 border border-white/10 rounded-full bg-white/[0.02] mb-4">
                🎓 BCA 2nd Year Student
              </span>
            </div>
            
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              Hi, I&apos;m <span className="text-white font-medium">Hajira</span> — a passionate BCA student in my 2nd year who 
              loves turning ideas into reality through code. I discovered my love for web development 
              early in my studies and have been building ever since.
            </p>
            
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              My journey started with simple HTML pages and has evolved into creating 
              full-stack applications with modern frameworks. I believe in writing clean, 
              efficient code and creating experiences that users love.
            </p>
            
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, 
              contributing to open-source projects, and continuously learning to stay 
              ahead in this ever-evolving field.
            </p>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="text-lg text-white/60 mb-4">What I Do</h3>
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group hoverable"
                >
                  <div className="flex items-start gap-4 p-4 rounded-lg border border-white/5 hover:border-white/10 transition-colors bg-white/[0.02]">
                    <span className="text-2xl font-bold text-white/20 group-hover:text-[#ff2a2a]/60 transition-colors">
                      {service.icon}
                    </span>
                    <div>
                      <h3 className="text-white font-medium mb-1">{service.title}</h3>
                      <p className="text-sm text-white/50">{service.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <h3 className="text-lg text-white/60 mb-8">Skills & Technologies</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-white/80">{skill.name}</span>
                    <span className="text-white/40">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="skill-bar-fill h-full rounded-full origin-left"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, rgba(255, 42, 42, 0.8) 0%, rgba(255, 42, 42, 0.4) 100%)`,
                        transform: 'scaleX(0)',
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-4"
            >
              {[
                { value: '10+', label: 'Projects' },
                { value: '2+', label: 'Years' },
                { value: '∞', label: 'Learning' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-lg bg-white/[0.02] border border-white/5">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Tech stack badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8"
            >
              <h4 className="text-sm text-white/40 mb-4">Technologies I work with:</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'MongoDB', 'Python', 'Git'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs text-white/60 border border-white/10 rounded-full bg-white/[0.02]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background elements */}
      <div
        className="absolute top-1/2 left-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 42, 42, 0.05) 0%, transparent 70%)',
          transform: 'translateY(-50%)',
        }}
      />
    </section>
  );
}
