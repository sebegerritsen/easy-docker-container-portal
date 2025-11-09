'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Container as ContainerType } from '@/lib/docker';
import { Play, Square, RotateCw, ExternalLink, Search, Eye, EyeOff, Settings, Edit2, Check, X, Package } from 'lucide-react';
import Link from 'next/link';
import { getContainerLogo, getDefaultIcon } from '@/lib/logos';

interface PortalSettings {
  baseUrl: string;
  containerNames: { [key: string]: string };
  hiddenContainers: string[];
}

export default function Design2() {
  const [containers, setContainers] = useState<ContainerType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState<PortalSettings>({
    baseUrl: '192.168.178.2',
    containerNames: {},
    hiddenContainers: [],
  });
  const [editingName, setEditingName] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [showHidden, setShowHidden] = useState(false);

  useEffect(() => {
    loadContainers();
    loadSettings();
    const interval = setInterval(loadContainers, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadSettings = () => {
    const stored = localStorage.getItem('portalSettings');
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  };

  const saveSettings = (newSettings: PortalSettings) => {
    localStorage.setItem('portalSettings', JSON.stringify(newSettings));
    setSettings(newSettings);
  };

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

  const toggleHidden = (id: string) => {
    const newHidden = settings.hiddenContainers.includes(id)
      ? settings.hiddenContainers.filter(h => h !== id)
      : [...settings.hiddenContainers, id];
    saveSettings({ ...settings, hiddenContainers: newHidden });
  };

  const startEditingName = (id: string, currentName: string) => {
    setEditingName(id);
    setEditValue(settings.containerNames[id] || currentName);
  };

  const saveContainerName = (id: string) => {
    const newNames = { ...settings.containerNames, [id]: editValue };
    saveSettings({ ...settings, containerNames: newNames });
    setEditingName(null);
  };

  const cancelEdit = () => {
    setEditingName(null);
    setEditValue('');
  };

  const getContainerUrl = (container: ContainerType) => {
    if (!container.ports || container.ports.length === 0) return null;
    const port = container.ports[0];
    const baseUrl = settings.baseUrl.startsWith('http')
      ? settings.baseUrl
      : `http://${settings.baseUrl}`;
    return `${baseUrl}:${port}`;
  };

  const getDisplayName = (container: ContainerType) => {
    return settings.containerNames[container.id] || container.name;
  };

  const filteredContainers = containers.filter(container => {
    const isHidden = settings.hiddenContainers.includes(container.id);

    // If not showing hidden and container is hidden, exclude it
    if (!showHidden && isHidden) return false;

    // If showing hidden only, only show hidden containers
    if (showHidden && !isHidden) return false;

    // Apply search filter
    if (!searchQuery) return true;
    const name = getDisplayName(container).toLowerCase();
    return name.includes(searchQuery.toLowerCase());
  });

  const stats = {
    total: containers.length,
    visible: filteredContainers.length,
    running: filteredContainers.filter(c => c.status === 'running').length,
    hidden: settings.hiddenContainers.length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Container Portal</h1>
            <p className="text-slate-400 text-sm">
              {stats.visible} containers ({stats.running} running, {stats.hidden} hidden)
            </p>
          </div>

          <div className="flex gap-3">
            {settings.hiddenContainers.length > 0 && (
              <motion.button
                onClick={() => setShowHidden(!showHidden)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 ${
                  showHidden
                    ? 'bg-teal-500 text-white'
                    : 'glass text-white'
                }`}
              >
                <EyeOff size={18} />
                <span className="hidden sm:inline">
                  {showHidden ? 'Show All' : `Hidden (${settings.hiddenContainers.length})`}
                </span>
              </motion.button>
            )}
            <Link href="/settings">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 glass rounded-xl text-white font-medium flex items-center gap-2"
              >
                <Settings size={18} />
                <span className="hidden sm:inline">Settings</span>
              </motion.button>
            </Link>
            <motion.button
              onClick={loadContainers}
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 glass rounded-xl text-white font-medium flex items-center gap-2"
            >
              <RotateCw size={18} />
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search containers..."
              className="w-full pl-12 pr-4 py-3 glass border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="glass rounded-2xl p-16 text-center border border-white/20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <RotateCw size={48} className="text-white" />
            </motion.div>
            <p className="text-white text-xl mt-4">Loading containers...</p>
          </div>
        ) : (
          <div className="glass rounded-2xl overflow-hidden border border-white/20">
            {/* Mobile View */}
            <div className="block md:hidden divide-y divide-white/10">
              {filteredContainers.map((container, index) => (
                <motion.div
                  key={container.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 flex gap-3">
                      <ContainerIcon container={container} size="md" />
                      <div className="flex-1">
                        {editingName === container.id ? (
                          <div className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="flex-1 px-2 py-1 bg-white/10 border border-white/20 rounded text-white text-sm"
                              autoFocus
                            />
                            <button onClick={() => saveContainerName(container.id)} className="text-green-400">
                              <Check size={16} />
                            </button>
                            <button onClick={cancelEdit} className="text-red-400">
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-white font-bold text-lg">{getDisplayName(container)}</h3>
                            <button
                              onClick={() => startEditingName(container.id, container.name)}
                              className="text-slate-400 hover:text-white"
                            >
                              <Edit2 size={14} />
                            </button>
                          </div>
                        )}
                        <p className="text-slate-400 text-xs">{container.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={container.status} />
                      <button
                        onClick={() => toggleHidden(container.id)}
                        className="text-slate-400 hover:text-white"
                        title={settings.hiddenContainers.includes(container.id) ? 'Unhide container' : 'Hide container'}
                      >
                        {settings.hiddenContainers.includes(container.id) ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div className="text-slate-400">
                      Ports: <span className="text-white">{container.ports.join(', ') || 'None'}</span>
                    </div>
                    <div className="text-slate-400">
                      Health: <span className="text-white">{container.health}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {getContainerUrl(container) && (
                      <motion.a
                        href={getContainerUrl(container)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold flex items-center justify-center gap-1"
                      >
                        <ExternalLink size={14} />
                        Open
                      </motion.a>
                    )}
                    {container.status === 'running' ? (
                      <>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleAction(container.id, 'stop')}
                          className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 text-white text-sm font-semibold flex items-center justify-center gap-1"
                        >
                          <Square size={14} />
                          Stop
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleAction(container.id, 'restart')}
                          className="py-2 px-3 rounded-lg bg-gradient-to-r from-amber-600 to-yellow-600 text-white text-sm font-semibold"
                        >
                          <RotateCw size={14} />
                        </motion.button>
                      </>
                    ) : (
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAction(container.id, 'start')}
                        className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 text-white text-sm font-semibold flex items-center justify-center gap-1"
                      >
                        <Play size={14} />
                        Start
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left px-6 py-4 text-slate-300 font-semibold text-sm">Name</th>
                    <th className="text-left px-6 py-4 text-slate-300 font-semibold text-sm">Status</th>
                    <th className="text-left px-6 py-4 text-slate-300 font-semibold text-sm">Ports</th>
                    <th className="text-left px-6 py-4 text-slate-300 font-semibold text-sm">Health</th>
                    <th className="text-right px-6 py-4 text-slate-300 font-semibold text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredContainers.map((container, index) => (
                    <motion.tr
                      key={container.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4">
                        {editingName === container.id ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white text-sm"
                              autoFocus
                            />
                            <button
                              onClick={() => saveContainerName(container.id)}
                              className="text-green-400 hover:text-green-300"
                            >
                              <Check size={18} />
                            </button>
                            <button onClick={cancelEdit} className="text-red-400 hover:text-red-300">
                              <X size={18} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            <ContainerIcon container={container} size="sm" />
                            <div className="flex-1">
                              <div className="text-white font-semibold">{getDisplayName(container)}</div>
                              <div className="text-slate-400 text-xs">{container.id}</div>
                            </div>
                            <button
                              onClick={() => startEditingName(container.id, container.name)}
                              className="text-slate-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => toggleHidden(container.id)}
                              className="text-slate-400 hover:text-white"
                              title={settings.hiddenContainers.includes(container.id) ? 'Unhide container' : 'Hide container'}
                            >
                              {settings.hiddenContainers.includes(container.id) ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={container.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-300 text-sm">{container.ports.join(', ') || 'None'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div
                          className={`text-sm font-medium ${
                            container.health === 'healthy'
                              ? 'text-teal-400'
                              : container.health === 'unhealthy'
                              ? 'text-red-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {container.health}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-end">
                          {getContainerUrl(container) && (
                            <motion.a
                              href={getContainerUrl(container)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                              title="Open"
                            >
                              <ExternalLink size={16} />
                            </motion.a>
                          )}
                          {container.status === 'running' ? (
                            <>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAction(container.id, 'stop')}
                                className="p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
                                title="Stop"
                              >
                                <Square size={16} />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.05, rotate: 90 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleAction(container.id, 'restart')}
                                className="p-2 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                                title="Restart"
                              >
                                <RotateCw size={16} />
                              </motion.button>
                            </>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleAction(container.id, 'start')}
                              className="p-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700 transition-colors"
                              title="Start"
                            >
                              <Play size={16} />
                            </motion.button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredContainers.length === 0 && (
              <div className="p-16 text-center">
                <p className="text-slate-400 text-lg">
                  {showHidden ? 'No hidden containers' : 'No containers found'}
                </p>
                {searchQuery && (
                  <p className="text-slate-500 text-sm mt-2">
                    Try adjusting your search or{' '}
                    <button onClick={() => setSearchQuery('')} className="text-teal-400 hover:underline">
                      clear the filter
                    </button>
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusColors = {
    running: 'from-teal-500 to-cyan-600',
    stopped: 'from-orange-500 to-red-500',
    paused: 'from-yellow-500 to-amber-500',
  };

  const statusColor = statusColors[status as keyof typeof statusColors] || 'from-slate-400 to-slate-500';

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${statusColor} text-white text-xs font-semibold uppercase tracking-wide`}
    >
      {status}
    </span>
  );
}

function ContainerIcon({ container, size = 'sm' }: { container: ContainerType; size?: 'sm' | 'md' }) {
  const logo = getContainerLogo(container.image);
  const sizeClasses = size === 'md' ? 'w-12 h-12 text-lg' : 'w-10 h-10 text-sm';

  if (logo?.iconUrl) {
    return (
      <div className={`${sizeClasses} rounded-lg bg-white/10 border border-white/20 p-2 flex items-center justify-center overflow-hidden`}>
        <img
          src={logo.iconUrl}
          alt={logo.name}
          className="w-full h-full object-contain"
          onError={(e) => {
            // Fallback to emoji/letter if image fails to load
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
    );
  }

  if (logo?.emoji) {
    return (
      <div
        className={`${sizeClasses} rounded-lg border border-white/20 flex items-center justify-center`}
        style={{ backgroundColor: logo.bgColor || '#1e293b' }}
      >
        <span className="text-2xl">{logo.emoji}</span>
      </div>
    );
  }

  // Default fallback - first letter
  return (
    <div className={`${sizeClasses} rounded-lg bg-slate-700 border border-white/20 flex items-center justify-center`}>
      <Package className="text-slate-400" size={size === 'md' ? 24 : 20} />
    </div>
  );
}
