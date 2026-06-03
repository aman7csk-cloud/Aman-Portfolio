import React from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export const About = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2
    });

    return (
        <section id="about" className="py-24 bg-cyber-bg relative z-10 flex items-center justify-center">
            <div className="container mx-auto px-6 lg:px-12" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="bento-card max-w-4xl mx-auto shadow-[0_0_30px_rgba(108,99,255,0.15)]"
                >
                    <div className="bento-label flex items-center gap-2 border-b border-cyber-secondary/20 pb-4 mb-4">
                        <Terminal size={12} className="text-cyber-primary" />
                        <span className="text-cyber-primary">profile.yaml</span>
                    </div>
                    
                    <div className="px-2 md:px-6 text-xl md:text-2xl text-cyber-muted leading-relaxed font-sans">
                        <div className="mb-6 flex flex-wrap gap-2">
                            <span className="bento-tag !text-cyber-primary !border-cyber-primary/30">Cloud Engineer</span>
                            <span className="bento-tag !text-cyber-secondary !border-cyber-secondary/30">DevOps Practitioner</span>
                            <span className="bento-tag !text-cyber-accent !border-cyber-accent/30">DBA</span>
                        </div>
                        
                        <p className="mb-6 text-white text-2xl md:text-3xl">
                            A highly motivated <span className="text-cyber-primary font-bold">Cloud & DevOps Engineer</span>, 
                            currently pursuing an <span className="text-cyber-secondary">MSc in Cloud Computing</span> at National College of Ireland.
                        </p>
                        
                        <p className="mb-6">
                            I specialize in designing, deploying, and maintaining highly scalable distributed systems. 
                            My expertise spans <span className="text-cyber-accent">AWS infrastructure</span>, infrastructure-as-code with <span className="text-cyber-accent">Terraform</span>, containerization with <span className="text-cyber-accent">Docker</span>, and CI/CD pipelines.
                        </p>

                        <p>
                            With hands-on experience in optimizing <span className="text-cyber-warning">PostgreSQL</span> databases and building performant microservices using <span className="text-cyber-primary">Go</span> and <span className="text-cyber-primary">Python Django</span>, I bridge the gap between development and resilient infrastructure.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
