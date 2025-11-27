"use client";
import { useMemo } from 'react';
import { motion } from 'framer-motion';

// Galaxy-inspired animated stars (deterministic for SSR)
const STAR_COUNT = 80;
const NEBULA_COUNT = 6;

function StarField() {
  const stars = useMemo(() => {
    return Array.from({ length: STAR_COUNT }).map((_, i) => {
      const size = 1 + ((i * 17) % 3); // 1-3px stars
      const x = (i * 71) % 100;
      const y = (i * 97) % 100;
      const delay = ((i * 23) % 100) / 10;
      const duration = 2 + ((i * 31) % 4); // 2-5s twinkle
      const opacity = 0.3 + ((i * 13) % 7) / 10; // 0.3-0.9
      return { size, x, y, delay, duration, opacity, key: i };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map(s => (
        <motion.div
          key={s.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, s.opacity, 0] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            width: s.size,
            height: s.size,
            left: `${s.x}%`,
            top: `${s.y}%`,
          }}
          className="absolute rounded-full bg-amber-200 shadow-[0_0_4px_rgba(251,191,36,0.8)]"
        />
      ))}
    </div>
  );
}

function NebulaCloud() {
  const nebulae = useMemo(() => [
    { color: 'from-orange-400/20 via-amber-500/15 to-yellow-600/10', size: 600, x: 15, y: 10, blur: 'blur-3xl' },
    { color: 'from-amber-500/15 via-orange-400/10 to-red-500/10', size: 500, x: 70, y: 20, blur: 'blur-[100px]' },
    { color: 'from-red-500/20 via-orange-500/15 to-amber-600/10', size: 550, x: 35, y: 65, blur: 'blur-3xl' },
    { color: 'from-yellow-400/15 via-amber-500/10 to-orange-500/10', size: 450, x: -5, y: 75, blur: 'blur-[100px]' },
    { color: 'from-orange-400/10 via-red-500/15 to-amber-500/10', size: 520, x: 80, y: 70, blur: 'blur-3xl' },
    { color: 'from-amber-400/10 via-orange-500/10 to-yellow-400/15', size: 480, x: 50, y: 40, blur: 'blur-[120px]' },
  ], []);

  return (
    <div className="pointer-events-none absolute inset-0">
      {nebulae.map((n, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{
            opacity: [0.4, 0.6, 0.4],
            scale: [0.95, 1.05, 0.95],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 20 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5
          }}
          style={{
            width: n.size,
            height: n.size,
            left: `${n.x}%`,
            top: `${n.y}%`,
          }}
          className={`absolute bg-gradient-to-br ${n.color} ${n.blur} rounded-full`}
        />
      ))}
    </div>
  );
}

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Warm food-inspired base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,146,60,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.12),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(239,68,68,0.10),transparent_50%)]" />
      
      {/* Nebula clouds */}
      <NebulaCloud />
      
      {/* Twinkling stars */}
      <StarField />
      
      {/* Subtle grain texture for depth */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-soft-light">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
      </div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
}

export default AuroraBackground;
