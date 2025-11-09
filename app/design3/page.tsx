'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Container as ContainerType } from '@/lib/docker';
import { Play, Square, RotateCw, ExternalLink, Terminal, Zap, Skull } from 'lucide-react';
import Link from 'next/link';
import { gsap } from 'gsap';

export default function Design3() {
  const [containers, setContainers] = useState<ContainerType[]>([]);
  const [loading, setLoading] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadContainers();
    const interval = setInterval(loadContainers, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // GSAP grid animation
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
        }
      );
    }
  }, [containers]);

  const loadContainers = async () => {
    try {
      const res = await fetch('/api/containers');
      const data = await res.json();
      setContainers(data);
    } catch (error) {
      console.error('Error loading containers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id: string, action: 'start' | 'stop' | 'restart') => {
    try {
      await fetch(`/api/containers/${id}/${action}`, { method: 'POST' });
      setTimeout(loadContainers, 1000);
    } catch (error) {
      console.error(`Error ${action}ing container:`, error);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Cyberpunk grid background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      </div>

      {/* Scanline effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(transparent 50%, rgba(0, 255, 255, 0.03) 50%)',
          backgroundSize: '100% 4px',
        }}
        animate={{ y: [0, 4] }}
        transition={{ duration: 0.1, repeat: Infinity, ease: 'linear' }}
      />

      {/* Glitch overlay */}
      <GlitchOverlay />

      <div className="relative z-10 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-7xl mx-auto mb-8"
        >
          <div className="border-2 border-cyan-500 rounded-none p-8 mb-6 relative bg-black/80">
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-pink-500" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-pink-500" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-pink-500" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-pink-500" />

            <GlitchText text="< DOCKER_PORTAL />" className="text-5xl font-mono mb-2" />
            <p className="text-cyan-400 font-mono text-sm flex items-center gap-2">
              <Terminal size={16} />
              DESIGN_3: CYBERPUNK_TERMINAL.EXE
            </p>

            <div className="flex gap-3 mt-6">
              <Link href="/">
                <CyberButton>DESIGN_1</CyberButton>
              </Link>
              <Link href="/design2">
                <CyberButton>DESIGN_2</CyberButton>
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: 'TOTAL', value: containers.length, icon: <Zap /> },
              { label: 'ONLINE', value: containers.filter(c => c.status === 'running').length, icon: <Zap /> },
              { label: 'OFFLINE', value: containers.filter(c => c.status !== 'running').length, icon: <Skull /> },
              { label: 'HEALTHY', value: containers.filter(c => c.health === 'healthy').length, icon: <Zap /> },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="border-2 border-cyan-500 bg-black/80 p-4 relative"
              >
                <div className="absolute top-0 right-0 text-pink-500">{stat.icon}</div>
                <div className="text-cyan-400 text-xs font-mono mb-1">{stat.label}</div>
                <div className="text-pink-500 text-3xl font-mono font-bold">
                  {String(stat.value).padStart(2, '0')}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Container grid */}
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="border-2 border-cyan-500 bg-black/80 p-16 text-center">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-cyan-400 font-mono text-2xl"
              >
                &gt; LOADING_CONTAINERS...
              </motion.div>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-1 gap-4">
              {containers.map((container) => (
                <CyberCard
                  key={container.id}
                  container={container}
                  onAction={handleAction}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating refresh */}
      <motion.button
        onClick={loadContainers}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 border-2 border-cyan-500 bg-black flex items-center justify-center text-cyan-400"
      >
        <RotateCw size={24} />
      </motion.button>
    </div>
  );
}

function GlitchText({ text, className }: { text: string; className?: string }) {
  return (
    <motion.h1
      className={`font-mono font-bold relative ${className}`}
      animate={{
        textShadow: [
          '0 0 0px #0ff, 0 0 0px #f0f',
          '2px 2px 0px #0ff, -2px -2px 0px #f0f',
          '0 0 0px #0ff, 0 0 0px #f0f',
        ],
      }}
      transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
      style={{
        color: '#00ffff',
      }}
    >
      {text}
    </motion.h1>
  );
}

function GlitchOverlay() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.1, 0] }}
      transition={{
        duration: 0.1,
        repeat: Infinity,
        repeatDelay: Math.random() * 5 + 2,
      }}
      style={{
        background: 'linear-gradient(90deg, transparent, rgba(255, 0, 255, 0.1), transparent)',
        transform: `translateX(${Math.random() * 100}%)`,
      }}
    />
  );
}

function CyberButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-2 border-2 border-cyan-500 bg-black text-cyan-400 font-mono text-sm relative overflow-hidden group"
    >
      <motion.div
        className="absolute inset-0 bg-cyan-500"
        initial={{ x: '-100%' }}
        whileHover={{ x: 0 }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10 group-hover:text-black">{children}</span>
    </motion.button>
  );
}

function CyberCard({ container, onAction }: any) {
  const isRunning = container.status === 'running';

  return (
    <motion.div
      whileHover={{ x: 5 }}
      className="border-2 border-cyan-500 bg-black/80 p-6 relative overflow-hidden"
    >
      {/* Animated border */}
      {isRunning && (
        <motion.div
          className="absolute inset-0 border-2 border-pink-500"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}

      <div className="relative z-10 flex items-center justify-between">
        {/* Left: Info */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <motion.div
              className={`w-3 h-3 ${isRunning ? 'bg-cyan-400' : 'bg-pink-500'}`}
              animate={isRunning ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <h3 className="text-2xl font-mono text-cyan-400 font-bold">
              {container.name}
            </h3>
            <span className="text-pink-500 font-mono text-sm border border-pink-500 px-3 py-1">
              {container.status.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-cyan-400/50">IMAGE:</span>
              <div className="text-cyan-400">{container.image.split(':')[0].split('/').pop()}</div>
            </div>
            <div>
              <span className="text-cyan-400/50">PORTS:</span>
              <div className="text-cyan-400">{container.ports.join(',') || 'NONE'}</div>
            </div>
            <div>
              <span className="text-cyan-400/50">ID:</span>
              <div className="text-cyan-400">{container.id}</div>
            </div>
            <div>
              <span className="text-cyan-400/50">HEALTH:</span>
              <div className="text-pink-500">{container.health.toUpperCase()}</div>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex gap-2 ml-6">
          {container.url && (
            <motion.a
              href={container.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-cyan-500 bg-cyan-500/10 text-cyan-400 font-mono flex items-center gap-2"
            >
              <ExternalLink size={18} />
              OPEN
            </motion.a>
          )}
          {isRunning ? (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAction(container.id, 'stop')}
                className="px-6 py-3 border-2 border-pink-500 bg-pink-500/10 text-pink-500 font-mono flex items-center gap-2"
              >
                <Square size={18} />
                STOP
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAction(container.id, 'restart')}
                className="px-4 py-3 border-2 border-yellow-500 bg-yellow-500/10 text-yellow-500 font-mono"
              >
                <RotateCw size={18} />
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAction(container.id, 'start')}
              className="px-6 py-3 border-2 border-green-500 bg-green-500/10 text-green-500 font-mono flex items-center gap-2"
            >
              <Play size={18} />
              START
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
