'use client';

import dynamic from 'next/dynamic';

// Dynamically import the Portfolio component to avoid SSR issues with GSAP/Lenis
const Portfolio = dynamic(() => import('@/components/portfolio/Portfolio'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-[#050505] flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          {/* Pulse rings */}
          <div 
            className="absolute inset-0 -m-8 rounded-full border border-white/10 animate-ping"
            style={{ animationDuration: '2s' }}
          />
          <div 
            className="absolute inset-0 -m-16 rounded-full border border-white/5 animate-ping"
            style={{ animationDuration: '3s' }}
          />
          
          {/* Name */}
          <div className="relative text-5xl md:text-6xl font-bold text-white mb-6">
            <span 
              className="inline-block animate-pulse"
              style={{ animationDuration: '2s' }}
            >
              Hajira
            </span>
          </div>
        </div>
        
        {/* Loading bar */}
        <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-transparent via-[#ff2a2a] to-transparent animate-pulse"
            style={{ 
              animation: 'loading 1.5s ease-in-out infinite',
            }}
          />
        </div>
        
        <p className="mt-4 text-sm text-white/30 animate-pulse">Loading experience...</p>
      </div>
      
      <style jsx>{`
        @keyframes loading {
          0% { transform: translateX(-100%); width: 100%; }
          50% { transform: translateX(0%); width: 100%; }
          100% { transform: translateX(100%); width: 100%; }
        }
      `}</style>
    </div>
  ),
});

export default function Home() {
  return <Portfolio />;
}
