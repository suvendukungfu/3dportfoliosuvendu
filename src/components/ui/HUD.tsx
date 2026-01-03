import { motion } from 'framer-motion';

export const HUD = () => {
  return (
    <>
      {/* Top HUD */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="fixed top-0 left-0 right-0 p-6 pointer-events-none z-10"
      >
        <div className="flex justify-between items-start">
          <div className="hud-element p-4">
            <h1 className="font-display text-2xl text-primary text-glow-primary tracking-wider">
              DEV_PORTFOLIO
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1">
              v2.0.25 // INTERACTIVE EXPERIENCE
            </p>
          </div>

          <div className="hud-element p-4 text-right">
            <div className="text-xs text-muted-foreground font-mono">SYSTEM STATUS</div>
            <div className="flex items-center gap-2 justify-end mt-1">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent font-mono text-sm">ONLINE</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom HUD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="fixed bottom-0 left-0 right-0 p-6 pointer-events-none z-10"
      >
        <div className="flex justify-between items-end">
          <div className="text-xs text-muted-foreground font-mono space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-primary">◈</span>
              <span>Drag to rotate view</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-secondary">◈</span>
              <span>Scroll to zoom</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent">◈</span>
              <span>Click panels to explore</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-muted-foreground font-mono">
              © 2025 // ALL RIGHTS RESERVED
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scan lines overlay */}
      <div className="fixed inset-0 pointer-events-none z-20 opacity-[0.02]">
        <div className="w-full h-full" style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.03) 2px, rgba(0,212,255,0.03) 4px)'
        }} />
      </div>
    </>
  );
};
