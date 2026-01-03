import { motion } from 'framer-motion';
import { useState } from 'react';

interface ContactLink {
  icon: string;
  label: string;
  value: string;
  href: string;
}

const contactLinks: ContactLink[] = [
  { icon: '📧', label: 'Email', value: 'hello@developer.dev', href: 'mailto:hello@developer.dev' },
  { icon: '💼', label: 'LinkedIn', value: '/in/developer', href: 'https://linkedin.com' },
  { icon: '🐙', label: 'GitHub', value: '@developer', href: 'https://github.com' },
  { icon: '🐦', label: 'Twitter', value: '@dev_player', href: 'https://twitter.com' },
];

export const ContactContent = () => {
  const [isHovered, setIsHovered] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border border-primary/20"
      >
        <div className="text-3xl mb-2">📡</div>
        <h4 className="font-display text-primary text-glow-primary">Transmission Portal</h4>
        <p className="text-xs text-muted-foreground mt-1">Ready to receive communications</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-2">
        {contactLinks.map((link, index) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(link.label)}
            onMouseLeave={() => setIsHovered(null)}
            className={`
              p-3 rounded-lg bg-card/50 border border-border/50 
              transition-all duration-300 cursor-pointer
              hover:border-primary/50 hover:bg-primary/5
              ${isHovered === link.label ? 'box-glow-primary' : ''}
            `}
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">{link.icon}</span>
              <div className="overflow-hidden">
                <div className="text-xs text-muted-foreground">{link.label}</div>
                <div className="text-sm font-mono text-foreground truncate">{link.value}</div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="pt-2"
      >
        <button className="cyber-button w-full text-sm font-display uppercase tracking-wider">
          <span className="relative z-10 flex items-center justify-center gap-2">
            <span>Download Resume</span>
            <span className="text-primary">↓</span>
          </span>
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-xs text-muted-foreground"
      >
        <span className="font-mono">Status: </span>
        <span className="text-accent animate-pulse">● Online</span>
        <span className="font-mono"> | Response time: &lt;24h</span>
      </motion.div>
    </div>
  );
};
