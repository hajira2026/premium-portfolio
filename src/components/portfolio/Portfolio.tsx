'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Import components with no SSR for smooth scroll
const SmoothScroll = dynamic(() => import('./SmoothScroll'), { ssr: false });
const CustomCursor = dynamic(() => import('./CustomCursor'), { ssr: false });
const Navigation = dynamic(() => import('./Navigation'), { ssr: false });
const HeroSection = dynamic(() => import('./HeroSection'), { ssr: false });
const IntroductionSection = dynamic(() => import('./IntroductionSection'), { ssr: false });
const AboutSection = dynamic(() => import('./AboutSection'), { ssr: false });
const ProjectsSection = dynamic(() => import('./ProjectsSection'), { ssr: false });
const CinematicSection = dynamic(() => import('./CinematicSection'), { ssr: false });
const ContactSection = dynamic(() => import('./ContactSection'), { ssr: false });
const Footer = dynamic(() => import('./Footer'), { ssr: false });

// Loading component
function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#050505] flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="text-4xl font-bold text-white mb-4"
        >
          Hajira
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-0.5 bg-gradient-to-r from-transparent via-[#ff2a2a] to-transparent"
        />
      </motion.div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen">
        {/* Custom cursor */}
        <CustomCursor />
        
        {/* Navigation */}
        <Navigation />

        {/* Main content */}
        <main className="relative">
          {/* Hero section */}
          <section id="hero">
            <HeroSection />
          </section>

          {/* Introduction section */}
          <IntroductionSection />

          {/* About section */}
          <AboutSection />

          {/* Projects section */}
          <ProjectsSection />

          {/* Cinematic moment */}
          <CinematicSection />

          {/* Contact section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
