import { motion } from 'framer-motion';
import { useState } from 'react';

interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  status: 'live' | 'development' | 'archived';
  difficulty: 'Boss' | 'Elite' | 'Standard';
}

const projects: Project[] = [
  {
    id: '1',
    name: 'Quantum Dashboard',
    description: 'Real-time analytics platform with 3D data visualization',
    tech: ['React', 'Three.js', 'D3.js'],
    status: 'live',
    difficulty: 'Boss',
  },
  {
    id: '2',
    name: 'Neural Commerce',
    description: 'AI-powered e-commerce with predictive recommendations',
    tech: ['Next.js', 'TensorFlow', 'Stripe'],
    status: 'live',
    difficulty: 'Elite',
  },
  {
    id: '3',
    name: 'Cyber Sync',
    description: 'Cross-platform collaboration tool with real-time sync',
    tech: ['TypeScript', 'WebSocket', 'Redis'],
    status: 'development',
    difficulty: 'Elite',
  },
];

const statusColors = {
  live: 'text-accent',
  development: 'text-primary',
  archived: 'text-muted-foreground',
};

const difficultyColors = {
  Boss: 'bg-destructive/20 text-destructive border-destructive/30',
  Elite: 'bg-secondary/20 text-secondary border-secondary/30',
  Standard: 'bg-muted text-muted-foreground border-border',
};

export const ProjectsContent = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15 }}
          onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
          className={`
            p-4 rounded-lg cursor-pointer transition-all duration-300
            bg-card/50 border border-border/50 hover:border-primary/50
            ${selectedProject === project.id ? 'border-primary box-glow-primary' : ''}
          `}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-display text-sm text-foreground">{project.name}</h4>
                <span className={`w-2 h-2 rounded-full ${project.status === 'live' ? 'bg-accent animate-pulse' : 'bg-primary'}`} />
              </div>
              <p className="text-xs text-muted-foreground">{project.description}</p>
            </div>
            <span className={`text-xs px-2 py-1 rounded border ${difficultyColors[project.difficulty]}`}>
              {project.difficulty}
            </span>
          </div>

          {selectedProject === project.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3 pt-3 border-t border-border/50"
            >
              <div className="flex flex-wrap gap-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-mono bg-primary/10 text-primary rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 mt-3">
                <button className="cyber-button text-xs py-1 px-3">
                  View Demo
                </button>
                <button className="cyber-button text-xs py-1 px-3">
                  Source Code
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
