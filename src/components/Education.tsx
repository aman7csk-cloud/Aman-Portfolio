import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, HeartPulse } from 'lucide-react';

const education = [
    {
        degree: 'MSc Cloud Computing',
        school: 'National College of Ireland',
        date: 'Current (Expected 2027)',
        status: 'Active',
        primary: true
    },
    {
        degree: 'Bachelor of Engineering',
        school: 'Lokmanya Tilak College of Engineering',
        date: 'Completed',
        score: 'CGPA: 7.93'
    },
    {
        degree: 'Diploma in Computer Engineering',
        school: 'Muchhala Polytechnic',
        date: 'Completed',
        score: '87.03%'
    }
];

const certifications = ['AWS', 'Cloud Engineering', 'Infrastructure Automation', 'DevOps Practices', 'Database Optimization', 'Leadership'];
const extracul = ['Rotaract Club Coordinator', 'Blood Donation Drive', 'Community Tutor', 'Environmental Awareness Campaigns'];

export const EducationAndMore = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="education" className="py-24 bg-cyber-bg relative z-10 border-t border-cyber-secondary/20">
            <div className="container mx-auto px-6 lg:px-12" ref={ref}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Education Side */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="flex items-center gap-3 text-3xl md:text-5xl text-white font-bold mb-6 md:mb-8">
                                <GraduationCap className="text-cyber-secondary sm:w-10 sm:h-10 w-8 h-8 shrink-0" />
                                <span className="break-words">EDU_RECORDS</span>
                            </h2>
                            
                            <div className="space-y-6">
                                {education.map((edu, idx) => (
                                    <motion.div 
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={inView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                                        className={`bento-card overflow-hidden`}
                                    >
                                        {edu.primary && (
                                            <div className="absolute top-0 right-0 bg-cyber-primary text-black px-2 md:px-3 py-1 font-bold text-xs md:text-sm tracking-wider z-10 rounded-bl-lg">
                                                IN_PROGRESS
                                            </div>
                                        )}
                                        <div className="bento-label pr-20 md:pr-0">Academic Node</div>
                                        <h3 className="text-xl md:text-2xl text-white font-bold mb-1 mt-2">{edu.degree}</h3>
                                        <div className="text-lg md:text-xl text-cyber-muted mb-3">{edu.school}</div>
                                        <div className="flex flex-wrap items-center gap-2 text-base md:text-lg">
                                            <span className="text-cyber-secondary whitespace-nowrap">{edu.date}</span>
                                            {edu.score && <span className="bento-tag ml-0 md:ml-2">{edu.score}</span>}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Certs and Extracurricular Side */}
                    <div className="space-y-12">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <h2 className="flex items-center gap-3 text-3xl md:text-5xl text-white font-bold mb-6 md:mb-8">
                                <Award className="text-cyber-warning sm:w-10 sm:h-10 w-8 h-8 shrink-0" />
                                <span className="break-words">CLOUD_BADGES</span>
                            </h2>
                            <div className="flex flex-wrap gap-2 md:gap-4">
                                {certifications.map((cert, idx) => (
                                    <div key={idx} className="px-3 md:px-4 py-2 bg-black/50 border border-cyber-warning/40 text-cyber-warning text-sm md:text-xl rounded-full shadow-[0_0_10px_rgba(245,158,11,0.1)] hover:bg-cyber-warning/20 transition-colors">
                                        {cert}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <h2 className="flex items-center gap-3 text-3xl md:text-5xl text-white font-bold mb-6 md:mb-8 mt-12 md:mt-0">
                                <HeartPulse className="text-cyber-danger sm:w-10 sm:h-10 w-8 h-8 shrink-0" />
                                <span className="break-words">IMPACT_LOGS</span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                                {extracul.map((item, idx) => (
                                    <div key={idx} className="p-3 md:p-4 bg-black/30 border border-cyber-danger/30 rounded flex items-center justify-center text-center text-sm md:text-xl text-gray-300 hover:border-cyber-danger/80 transition-colors">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
