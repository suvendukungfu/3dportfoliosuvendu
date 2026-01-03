import { motion } from 'framer-motion';

export const AboutContent = () => {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl box-glow-primary">
          🎮
        </div>
        <div>
          <h4 className="font-display text-xl text-primary text-glow-primary">Player Name</h4>
          <p className="text-muted-foreground font-mono text-sm">Full Stack Developer</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-2"
      >
        <div className="flex items-center gap-2 text-sm">
          <span className="text-accent">◆</span>
          <span className="text-muted-foreground">Level:</span>
          <span className="text-foreground font-mono">Senior</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-accent">◆</span>
          <span className="text-muted-foreground">Class:</span>
          <span className="text-foreground font-mono">Code Architect</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-accent">◆</span>
          <span className="text-muted-foreground">XP:</span>
          <span className="text-foreground font-mono">5+ Years</span>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-foreground/80 leading-relaxed"
      >
        Passionate about crafting digital experiences that push boundaries. 
        Specializing in modern web technologies and interactive applications.
        Always leveling up skills and exploring new tech frontiers.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-3 pt-2"
      >
        <div className="px-3 py-1 text-xs font-mono bg-primary/20 text-primary rounded border border-primary/30">
          #Creative
        </div>
        <div className="px-3 py-1 text-xs font-mono bg-secondary/20 text-secondary rounded border border-secondary/30">
          #Innovator
        </div>
        <div className="px-3 py-1 text-xs font-mono bg-accent/20 text-accent rounded border border-accent/30">
          #Builder
        </div>
      </motion.div>
    </div>
  );
};