'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Container as ContainerType } from '@/lib/docker';
import { Play, Square, RotateCw, ExternalLink, Activity, Box } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [containers, setContainers] = useState<ContainerType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContainers();
    const interval = setInterval(loadContainers, 10000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="min-h-screen bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 p-8 overflow-hidden relative">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: '10%', right: '10%' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <motion.h1
            className="text-6xl font-bold text-white mb-4 drop-shadow-2xl"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            🚀 Link Portal
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Design 1: Animated 3D Cards
          </motion.p>

          <div className="flex gap-4 justify-center">
            <Link href="/design2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white font-semibold"
              >
                Design 2
              </motion.button>
            </Link>
            <Link href="/design3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white font-semibold"
              >
                Design 3
              </motion.button>
            </Link>
          </div>
        </div>

        {loading ? (
          <motion.div
            className="text-center text-white text-2xl"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading containers...
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {containers.map((container, index) => (
              <AnimatedCard
                key={container.id}
                container={container}
                index={index}
                onAction={handleAction}
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* Floating refresh button */}
      <motion.button
        onClick={loadContainers}
        className="fixed bottom-8 right-8 w-16 h-16 bg-white rounded-full shadow-2xl flex items-center justify-center text-purple-600 hover:bg-purple-50"
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <RotateCw size={24} />
      </motion.button>
    </div>
  );
}

function AnimatedCard({
  container,
  index,
  onAction,
}: {
  container: ContainerType;
  index: number;
  onAction: (id: string, action: 'start' | 'stop' | 'restart') => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]));
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const statusColor = {
    running: 'bg-green-500',
    stopped: 'bg-red-500',
    paused: 'bg-yellow-500',
  }[container.status] || 'bg-gray-500';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Status badge */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <Box className="text-white" size={24} />
            <h3 className="text-xl font-bold text-white truncate">
              {container.name}
            </h3>
          </div>
          <motion.div
            className={`w-3 h-3 rounded-full ${statusColor}`}
            animate={{ scale: container.status === 'running' ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        {/* Container info */}
        <div className="space-y-2 mb-4 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <Activity size={16} />
            <span className="capitalize">{container.status}</span>
          </div>
          <div>Image: {container.image.split(':')[0].split('/').pop()}</div>
          <div>Ports: {container.ports.join(', ') || 'None'}</div>
          <div>ID: {container.id}</div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {container.url && (
            <motion.a
              href={container.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center gap-2 font-semibold"
            >
              <ExternalLink size={16} />
              Open
            </motion.a>
          )}
          {container.status === 'running' ? (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAction(container.id, 'stop')}
                className="flex-1 py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center gap-2 font-semibold"
              >
                <Square size={16} />
                Stop
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, rotate: 180 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAction(container.id, 'restart')}
                className="py-2 px-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg flex items-center justify-center"
              >
                <RotateCw size={16} />
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAction(container.id, 'start')}
              className="flex-1 py-2 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center gap-2 font-semibold"
            >
              <Play size={16} />
              Start
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
