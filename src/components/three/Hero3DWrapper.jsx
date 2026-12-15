import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Coins, Hourglass } from 'lucide-react';

const LazyHeroScene = lazy(() => import('./HeroScene.jsx'));

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticHeroFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#7C5CFF]/30 via-[#22D3EE]/25 to-[#FBBF24]/25 blur-2xl animate-pulse" />
      <div className="relative flex items-center justify-center w-44 h-44 rounded-3xl glass-panel border-[#7C5CFF]/40 shadow-glow-violet animate-float-slow">
        <Hourglass className="w-20 h-20 text-[#22D3EE] drop-shadow" />
        <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#FBBF24] flex items-center justify-center shadow-glow-gold">
          <Coins className="w-6 h-6 text-[#0B1020]" />
        </div>
        <div className="absolute -bottom-3 -left-3 w-10 h-10 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#FBBF24] flex items-center justify-center shadow-glow-gold">
          <Coins className="w-5 h-5 text-[#0B1020]" />
        </div>
      </div>
    </div>
  );
}

export default function Hero3DWrapper() {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const isDesktopOrTablet = window.innerWidth >= 640;
    const hasWebGL = detectWebGL();
    setCanRender3D(isDesktopOrTablet && hasWebGL);

    const handleResize = () => {
      setCanRender3D(window.innerWidth >= 640 && detectWebGL());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const fallback = <StaticHeroFallback />;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[260px] sm:h-[340px] lg:h-[380px] select-none"
      aria-label="Interactive 3D Time-Credit Hourglass and Coins"
    >
      {canRender3D ? (
        <ThreeErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <LazyHeroScene active={inView} />
          </Suspense>
        </ThreeErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
