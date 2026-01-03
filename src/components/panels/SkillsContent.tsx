import { motion } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Language' },
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'Three.js / WebGL', level: 80, category: 'Graphics' },
  { name: 'PostgreSQL', level: 75, category: 'Database' },
  { name: 'AWS / Cloud', level: 70, category: 'DevOps' },
];

export const SkillsContent = () => {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-3 gap-2 text-center mb-4"
      >
        <div className="p-2 bg-primary/10 rounded border border-primary/30">
          <div className="text-2xl font-display text-primary text-glow-primary">20+</div>
          <div className="text-xs text-muted-foreground">Technologies</div>
        </div>
        <div className="p-2 bg-secondary/10 rounded border border-secondary/30">
          <div className="text-2xl font-display text-secondary text-glow-secondary">50+</div>
          <div className="text-xs text-muted-foreground">Projects</div>
        </div>
        <div className="p-2 bg-accent/10 rounded border border-accent/30">
          <div className="text-2xl font-display text-accent text-glow-accent">100%</div>
          <div className="text-xs text-muted-foreground">Passion</div>
        </div>
      </motion.div>

      <div className="space-y-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-1"
          >
            <div className="flex justify-between items-center">
              <span className="text-sm font-body text-foreground">{skill.name}</span>
              <span className="text-xs font-mono text-muted-foreground">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <motion.div
                className="skill-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ delay: 0.3 + index * 0.1, duration: 1, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-wrap gap-2 pt-2"
      >
        {['Git', 'Docker', 'GraphQL', 'Redux', 'Tailwind'].map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs font-mono bg-muted text-muted-foreground rounded"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
