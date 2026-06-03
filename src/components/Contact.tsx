import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Linkedin } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export const Contact = () => {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <section id="contact" className="py-24 bg-cyber-bg relative z-10 border-t border-cyber-secondary/20">
            <div className="container mx-auto px-6 lg:px-12" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5 }}
                    className="bento-card max-w-4xl mx-auto p-6 md:p-10 overflow-hidden shadow-[0_0_40px_rgba(0,245,255,0.05)] flex flex-col items-center text-center bg-cyber-primary/5 border-cyber-primary/20"
                >
                    <h2 className="text-3xl md:text-5xl text-white font-bold mb-4 uppercase mt-4">Let&apos;s Connect !</h2>
                    <p className="text-cyber-muted text-lg md:text-xl mb-8 md:mb-12">Looking for a Cloud DevOps Engineer? Let's connect.</p>
                    
                    <div className="flex flex-col md:flex-row flex-wrap justify-center gap-8 md:gap-12 w-full">
                        <div className="flex flex-col items-center gap-3 text-lg md:text-xl">
                            <div className="p-4 bg-cyber-primary/20 text-cyber-primary rounded-full">
                                <Mail size={24} className="md:w-8 md:h-8" />
                            </div>
                            <a href="mailto:aman7csk@gmail.com" className="text-white hover:text-cyber-primary transition-colors">aman7csk@gmail.com</a>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-lg md:text-xl">
                            <div className="p-4 bg-cyber-accent/20 text-cyber-accent rounded-full">
                                <Phone size={24} className="md:w-8 md:h-8" />
                            </div>
                            <a href="tel:+3530894948770" className="text-white hover:text-cyber-accent transition-colors">+353 0894948770</a>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-lg md:text-xl">
                            <div className="p-4 bg-cyber-secondary/20 text-cyber-secondary rounded-full">
                                <Linkedin size={24} className="md:w-8 md:h-8" />
                            </div>
                            <a href="https://linkedin.com/in/aman-singh-163a9b1b0" target="_blank" rel="noreferrer" className="text-white hover:text-cyber-secondary transition-colors break-words text-center px-4">
                                linkedin.com/in/aman-singh-163a9b1b0
                            </a>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-lg md:text-xl mt-0 md:mt-0 md:w-full">
                             <div className="p-4 bg-cyber-warning/20 text-cyber-warning rounded-full">
                                <MapPin size={24} className="md:w-8 md:h-8" />
                            </div>
                            <span className="text-white">Dublin, Ireland</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
