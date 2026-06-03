import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Layout, Server, Shield, Database, Activity } from 'lucide-react';

const projects = [
    {
        title: 'Incident Management System',
        tags: ['AWS', 'Microservices', 'CI/CD', 'REST APIs'],
        color: 'text-[#00F5FF]',
        border: 'border-[#00F5FF]',
        bg: 'bg-[#00F5FF]/10',
        icon: <Activity className="text-[#00F5FF]" size={40} />,
        features: [
            'Architected a fault-tolerant AWS infrastructure.',
            'Built distributed microservices for high scalability.',
            'Implemented automated testing and deployment pipelines.',
            'Integrated CloudWatch for real-time system monitoring.'
        ]
    },
    {
        title: 'AutoTrack Pro',
        tags: ['Python', 'Django', 'PostgreSQL', 'Docker'],
        color: 'text-[#F59E0B]',
        border: 'border-[#F59E0B]',
        bg: 'bg-[#F59E0B]/10',
        icon: <Shield className="text-[#F59E0B]" size={40} />,
        features: [
            'Developed robust Role-Based Access Control (RBAC) security.',
            'Deployed using Docker containerization and secure auth.',
            'Optimized PostgreSQL for concurrent transaction handling.',
            'Streamlined database structure for high performance.'
        ]
    }
];

export const Projects = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="projects" className="py-24 bg-cyber-bg relative z-10 border-t border-cyber-secondary/20">
            <div className="container mx-auto px-6 lg:px-12" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl text-white font-bold mb-4">DEPLOYMENTS</h2>
                    <div className="h-1 w-24 bg-cyber-primary mx-auto mb-16"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className={`bento-card group overflow-hidden`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="z-10 relative">
                                    <div className="bento-label">Deployment</div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h3>
                                    <div className="flex flex-wrap gap-1">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="bento-tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="opacity-50 group-hover:opacity-100 transition-opacity z-10 relative">
                                    {project.icon}
                                </div>
                            </div>
                            
                            <div className="mt-4 flex-grow flex flex-col justify-between">
                                <ul className="space-y-4 mb-6 relative z-10">
                                    {project.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-cyber-primary"></div>
                                            <span className="text-base md:text-xl text-gray-300">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Pseudo-architecture visualization element */}
                                <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center text-cyber-muted text-sm px-4 relative z-10">
                                    <div className="flex flex-col items-center gap-1"><Server size={20} /><span>Node_1</span></div>
                                    <div className="h-px bg-white/20 flex-grow mx-4 relative overflow-hidden">
                                        <motion.div 
                                            className="h-full w-4 bg-cyber-primary absolute left-0" 
                                            animate={{ left: ['0%', '100%'] }} 
                                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center gap-1"><Database size={20} /><span>DB_Cluster</span></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
