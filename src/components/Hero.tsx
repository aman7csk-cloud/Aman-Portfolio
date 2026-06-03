import React, { useEffect, useState } from 'react';
import { Typewriter } from './Typewriter';
import { CloudScene } from './CloudScene';
import { motion } from 'motion/react';
import { Download, Terminal, ChevronDown } from 'lucide-react';

export const Hero = () => {
    const isMobile = window.innerWidth < 768;

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cyber-bg pt-20">
            {/* 3D Background */}
            <CloudScene />

            {/* Content overlay */}
            <div className="relative z-10 container mx-auto px-6 lg:px-12 flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-cyber-primary text-xl md:text-3xl mb-4 tracking-widest uppercase">
                        &gt; SYSTEM_READY
                    </h2>
                    
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-cyber-muted to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] mb-4 md:mb-6">
                        AMAN SINGH
                    </h1>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-4 text-lg md:text-3xl text-white mb-8">
                        <span>Cloud Engineer</span>
                        <span className="hidden md:inline text-cyber-muted">|</span>
                        <span>DevOps Engineer</span>
                        <span className="hidden md:inline text-cyber-muted">|</span>
                        <span>MSc Candidate</span>
                    </div>

                    <div className="text-lg sm:text-xl md:text-3xl text-cyber-text h-16 md:h-12 mb-12 flex flex-col md:flex-row items-center justify-center gap-1">
                        <span>&gt; Specializing in:</span>{' '}
                        <Typewriter 
                            words={[
                                'AWS Infrastructure',
                                'Terraform Automation',
                                'CI/CD Pipelines',
                                'Distributed Systems',
                                'PostgreSQL Optimization',
                                'Cloud Cost Optimization'
                            ]}
                            className="text-cyber-accent"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mt-8 w-full max-w-sm sm:max-w-none">
                        <motion.a 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-cyber-primary text-cyber-primary rounded hover:bg-cyber-primary/10 transition-colors flex items-center justify-center gap-2 text-lg md:text-xl"
                        >
                            <Terminal size={20} className="md:w-6 md:h-6" />
                            <span>Contact_Me</span>
                        </motion.a>
                        
                        <motion.a 
                            href="/Aman-Singh-Resume.pdf"
                            download="Aman-Singh-Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(108, 99, 255, 0.5)" }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-cyber-secondary text-white rounded font-bold transition-all flex items-center justify-center gap-2 text-lg md:text-xl cursor-pointer"
                        >
                            <Download size={20} className="md:w-6 md:h-6" />
                            <span className="whitespace-nowrap">Download_Resume.pdf</span>
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            <motion.div 
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyber-primary z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ChevronDown size={40} />
            </motion.div>
        </section>
    );
};
