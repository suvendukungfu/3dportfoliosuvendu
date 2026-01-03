import { motion } from 'framer-motion';

interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  achievements: string[];
  type: 'legendary' | 'epic' | 'rare';
}

const experiences: Experience[] = [
  {
    id: '1',
    company: 'Tech Giants Inc.',
    role: 'Senior Frontend Engineer',
    period: '2022 - Present',
    achievements: [
      'Led team of 5 engineers',
      'Reduced load time by 60%',
      'Built design system',
    ],
    type: 'legendary',
  },
  {
    id: '2',
    company: 'Startup Labs',
    role: 'Full Stack Developer',
    period: '2020 - 2022',
    achievements: [
      'Built MVP in 3 months',
      'Scaled to 100k users',
      'Implemented CI/CD',
    ],
    type: 'epic',
  },
  {
    id: '3',
    company: 'Digital Agency',
    role: 'Junior Developer',
    period: '2019 - 2020',
    achievements: [
      'Delivered 15+ projects',
      'Client satisfaction 98%',
      'Learned core stack',
    ],
    type: 'rare',
  },
];

const typeStyles = {
  legendary: {
    border: 'border-l-4 border-l-secondary',
    badge: 'bg-secondary/20 text-secondary',
    glow: 'hover:shadow-[0_0_20px_hsl(320,100%,60%,0.3)]',
  },
  epic: {
    border: 'border-l-4 border-l-tertiary',
    badge: 'bg-tertiary/20 text-tertiary',
    glow: 'hover:shadow-[0_0_20px_hsl(270,100%,65%,0.3)]',
  },
  rare: {
    border: 'border-l-4 border-l-primary',
    badge: 'bg-primary/20 text-primary',
    glow: 'hover:shadow-[0_0_20px_hsl(185,100%,50%,0.3)]',
  },
};

export const ExperienceContent = () => {
  return (
    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
      {/* Timeline */}
      <div className="relative">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className={`
              relative pl-4 pb-4 last:pb-0
              ${typeStyles[exp.type].border}
              ${typeStyles[exp.type].glow}
              transition-shadow duration-300
            `}
          >
            {/* Timeline dot */}
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-current" 
              style={{ borderColor: exp.type === 'legendary' ? 'hsl(320, 100%, 60%)' : exp.type === 'epic' ? 'hsl(270, 100%, 65%)' : 'hsl(185, 100%, 50%)' }}
            />

            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-display text-sm text-foreground">{exp.role}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-mono ${typeStyles[exp.type].badge}`}>
                  {exp.type}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground">{exp.company}</span>
                <span className="text-border">•</span>
                <span className="text-muted-foreground font-mono">{exp.period}</span>
              </div>

              <ul className="space-y-1">
                {exp.achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.2 + i * 0.1 }}
                    className="text-xs text-foreground/70 flex items-center gap-2"
                  >
                    <span className="text-accent">▸</span>
                    {achievement}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
