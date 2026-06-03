import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, User, Code, Briefcase, GraduationCap, Mail } from 'lucide-react';

const navItems = [
    { name: 'HOME', href: '#', icon: <Home size={20} /> },
    { name: 'SYS_INFO', href: '#about', icon: <User size={20} /> },
    { name: 'SKILLS', href: '#skills', icon: <Code size={20} /> },
    { name: 'LOGS', href: '#experience', icon: <Briefcase size={20} /> },
    { name: 'DEPLOYMENTS', href: '#projects', icon: <Code size={20} /> },
    { name: 'EDU', href: '#education', icon: <GraduationCap size={20} /> },
    { name: 'PING', href: '#contact', icon: <Mail size={20} /> },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Desktop Navigation */}
            <motion.nav 
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 hidden md:flex h-[80px] border-b border-cyber-primary/20 flex-col justify-center ${scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center w-full">
                    <a href="#" className="flex items-center shrink-0">
                        <span className="font-sans font-bold text-[20px] lg:text-[24px] uppercase tracking-[-1px] text-cyber-primary">AMAN SINGH</span>
                    </a>
                    
                    <div className="hidden lg:flex items-center justify-center space-x-4 xl:space-x-8 text-sm xl:text-base font-sans tracking-widest text-cyber-muted flex-1 px-4">
                        {navItems.map((item) => (
                            <a 
                                key={item.name} 
                                href={item.href}
                                className="hover:text-cyber-primary transition-colors flex items-center gap-2 group whitespace-nowrap"
                            >
                                <span>{item.name}</span>
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center space-x-6 text-xs text-cyber-muted font-sans tracking-wide shrink-0">
                        <div className="hidden xl:block">REGION: <span className="text-white">EU-WEST-1 (DUBLIN)</span></div>
                        <div className="hidden sm:flex items-center"><span className="bento-status-dot"></span>SYSTEM OPERATIONAL</div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Bottom Navigation (Preferred) */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-lg border-t border-cyber-secondary/30 md:hidden pb-safe overflow-x-auto [&::-webkit-scrollbar]:hidden">
                <div className="flex items-center p-3 gap-6 justify-start sm:justify-around min-w-max px-6">
                    {navItems.map((item) => (
                        <a 
                            key={item.name} 
                            href={item.href}
                            className="flex flex-col items-center gap-1 text-cyber-muted hover:text-cyber-primary transition-colors min-w-[60px]"
                        >
                            {item.icon}
                            <span className="text-[10px] font-sans font-bold tracking-widest">{item.name}</span>
                        </a>
                    ))}
                </div>
            </nav>
        </>
    );
};
