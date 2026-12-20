import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMaximize2, FiMinimize2 } from 'react-icons/fi';

export const FullscreenToggle: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    handleFullscreenChange();

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  if (
    typeof document === 'undefined' ||
    (!document.fullscreenEnabled && !document.documentElement.requestFullscreen)
  ) {
    return null;
  }

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen rejections (e.g., unsupported browser context)
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      onClick={toggleFullscreen}
      className="relative p-2.5 rounded-full glass-panel text-slate-800 dark:text-slate-100 hover:text-sky-500 dark:hover:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md transition-colors overflow-hidden"
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={isFullscreen ? 'exit' : 'enter'}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {isFullscreen ? (
            <FiMinimize2 className="w-5 h-5 text-sky-500 dark:text-sky-400" />
          ) : (
            <FiMaximize2 className="w-5 h-5" />
          )}
        </motion.div>
      </AnimatePresence>

      <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400/20 to-purple-500/20 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.button>
  );
};
