import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Cloud, GitMerge, FileCode, Database, Server } from 'lucide-react';

const skills = [
  {
    category: 'Cloud',
    icon: <Cloud className="text-[#F59E0B]" size={30} />,
    color: 'border-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
    items: ['AWS', 'EC2', 'S3', 'Lambda', 'RDS', 'Elastic Beanstalk', 'CloudWatch'],
  },
  {
    category: 'DevOps',
    icon: <GitMerge className="text-[#00F5FF]" size={30} />,
    color: 'border-[#00F5FF]',
    bg: 'bg-[#00F5FF]/10',
    items: ['Terraform', 'CloudFormation', 'Docker', 'GitHub Actions', 'CI/CD Pipelines'],
  },
  {
    category: 'Programming',
    icon: <FileCode className="text-[#22C55E]" size={30} />,
    color: 'border-[#22C55E]',
    bg: 'bg-[#22C55E]/10',
    items: ['Go', 'Python', 'Java', 'PHP', 'Django', 'TypeScript'],
  },
  {
    category: 'Database',
    icon: <Database className="text-[#6C63FF]" size={30} />,
    color: 'border-[#6C63FF]',
    bg: 'bg-[#6C63FF]/10',
    items: ['PostgreSQL', 'Oracle', 'SQL', 'Performance Tuning'],
  },
  {
    category: 'Infrastructure',
    icon: <Server className="text-[#EF4444]" size={30} />,
    color: 'border-[#EF4444]',
    bg: 'bg-[#EF4444]/10',
    items: ['Microservices', 'REST APIs', 'Distributed Systems', 'Monitoring', 'Incident Mgmt'],
  },
];

export const TechStack = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-24 bg-cyber-bg relative z-10">
      <div className="container mx-auto px-6 lg:px-12" ref={ref}>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
            <h2 className="text-4xl md:text-6xl text-white font-bold mb-4">TECH_MATRIX</h2>
            <div className="h-1 w-24 bg-cyber-primary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`bento-card group hover:-translate-y-2 transition-transform duration-300`}
            >
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                <div className="p-3 bg-black/50 rounded-lg">
                    {skillGroup.icon}
                </div>
                <div>
                  <div className="bento-label">Skill Group</div>
                  <h3 className="text-3xl text-white font-bold tracking-wider">{skillGroup.category}</h3>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {skillGroup.items.map((item, itemIdx) => (
                  <span 
                    key={itemIdx}
                    className="bento-tag"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
