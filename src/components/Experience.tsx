import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'DBA',
    company: 'Hitachi Systems India',
    period: 'January 2025 – December 2025',
    color: 'text-[#F59E0B]',
    borderColor: 'border-[#F59E0B]',
    achievements: [
        'Managed database operations for enterprise clients including SBI, PhonePe, and Volkswagen.',
        'Successfully reclaimed 1.2TB of storage through optimization strategies.',
        'Improved query performance by 22% using advanced indexing and tuning.',
        'Maintained robust 99.9% system uptime across mission-critical environments.'
    ]
  },
  {
    role: 'Cloud Support Engineer',
    company: 'Marco Express',
    period: 'September 2023 – December 2024',
    color: 'text-[#00F5FF]',
    borderColor: 'border-[#00F5FF]',
    achievements: [
        'Orchestrated comprehensive AWS infrastructure management and optimization.',
        'Developed scalable Go microservices for distributed system architecture.',
        'Implemented streamlined CI/CD pipelines to accelerate deployment frequency.',
        'Automated infrastructure provisioning using Terraform.',
        'Achieved a 15% reduction in overall cloud architectural costs.'
    ]
  },
  {
    role: 'Software Intern',
    company: 'Jeet Techno Solutions',
    period: 'Internship',
    color: 'text-[#22C55E]',
    borderColor: 'border-[#22C55E]',
    achievements: [
        'Developed solutions using Python and PHP.',
        'Built a comprehensive Library Management System.',
        'Utilized Jupyter Notebooks for data analysis and python script testing.'
    ]
  }
];

export const Experience = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="experience" className="py-24 bg-cyber-bg relative z-10 border-t border-cyber-secondary/20">
            <div className="container mx-auto px-6 lg:px-12" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl text-white font-bold mb-4">EXP_LOG</h2>
                    <div className="h-1 w-24 bg-cyber-primary mx-auto mb-16"></div>
                </motion.div>

                <div className="relative max-w-4xl mx-auto px-4 md:px-0">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[2px] bg-cyber-secondary/30 -translate-x-1/2"></div>
                    
                    {experiences.map((exp, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: idx * 0.2 }}
                                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between mb-16 ${isEven ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Center Node */}
                                <div className={`absolute left-[30px] md:left-1/2 w-4 h-4 md:w-6 md:h-6 rounded-full bg-cyber-bg border-4 ${exp.borderColor} -translate-x-1/2 mt-8 md:mt-0 z-10 shadow-[0_0_15px_currentColor] ${exp.color}`}></div>

                                {/* Content Card */}
                                <div className={`w-full md:w-[45%] pl-[50px] md:pl-0`}>
                                    <div className="bento-card">
                                        <div className="bento-label">Experience Log</div>
                                        <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-2">
                                            <Briefcase className={exp.color} size={20} />
                                            <h3 className="text-2xl md:text-3xl text-white font-bold">{exp.role}</h3>
                                        </div>
                                        <div className="text-lg md:text-xl text-cyber-muted mb-1 font-bold">{exp.company}</div>
                                        <div className="flex items-center gap-2 text-base md:text-lg text-cyber-secondary mb-4">
                                            <Calendar size={16} />
                                            <span>{exp.period}</span>
                                        </div>
                                        
                                        <ul className="space-y-2">
                                            {exp.achievements.map((item, i) => (
                                                <li key={i} className="flex items-start gap-2 text-base md:text-lg text-gray-300">
                                                    <ChevronRight className={`shrink-0 mt-1 ${exp.color}`} size={16} />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
