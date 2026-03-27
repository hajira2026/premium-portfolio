'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const introLines = [
  "I'm a BCA student passionate about",
  "building things that live on the web.",
  "Every project is a new adventure,",
  "a chance to learn something new",
  "and push my limits further."
];

export default function IntroductionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const lines = linesRef.current;
    if (!section || !lines) return;

    const lineElements = lines.querySelectorAll('.intro-line');

    lineElements.forEach((line, index) => {
      gsap.fromTo(
        line,
        {
          opacity: 0,
          y: 60,
          rotateX: -15,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 85%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
          delay: index * 0.15,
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
      className="relative min-h-screen flex items-center justify-center py-32"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <div ref={linesRef} className="text-center">
          {introLines.map((line, index) => (
            <div key={index} className="intro-line overflow-hidden">
              <p
                className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight"
                style={{
                  perspective: '1000px',
                }}
              >
                <span
                  className={
                    index === 0 || index === 1
                      ? 'text-white'
                      : 'text-white/70'
                  }
                >
                  {line}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* Decorative elements */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent origin-left"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 flex justify-center gap-8"
        >
          <span className="text-sm text-white/30 tracking-widest uppercase">
            Learn
          </span>
          <span className="w-1 h-1 rounded-full bg-white/30 self-center" />
          <span className="text-sm text-white/30 tracking-widest uppercase">
            Build
          </span>
          <span className="w-1 h-1 rounded-full bg-white/30 self-center" />
          <span className="text-sm text-white/30 tracking-widest uppercase">
            Grow
          </span>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 flex justify-center gap-12"
        >
          {[
            { value: '10+', label: 'Projects Built' },
            { value: '5+', label: 'Technologies' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/40 uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 42, 42, 0.03) 0%, transparent 70%)',
        }}
      />
    </section>
  );
}
