import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'motion/react';
import { Server, Activity, DollarSign, Database, Zap, Users } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: 2, suffix: '+', icon: <Server className="text-cyber-primary" size={40} /> },
  { label: 'System Availability', value: 99.9, suffix: '%', icon: <Activity className="text-cyber-accent" size={40} /> },
  { label: 'Cost Reduction', value: 15, suffix: '%', icon: <DollarSign className="text-cyber-warning" size={40} /> },
  { label: 'Storage Reclaimed', value: 1.2, suffix: 'TB', icon: <Database className="text-cyber-secondary" size={40} /> },
  { label: 'Faster Queries', value: 22, suffix: '%', icon: <Zap className="text-cyber-primary" size={40} /> },
  { label: 'Enterprise Clients', value: 10, suffix: '+', icon: <Users className="text-cyber-accent" size={40} /> },
];

export const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 bg-cyber-bg border-y justify-center items-center border-cyber-secondary/30 relative overflow-hidden">
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
        <div className="container mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bento-card group hover:border-cyber-primary/50 transition-colors cursor-default items-center text-center justify-center h-full min-h-[160px]"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform">
                  {stat.icon}
              </div>
              <div className="bento-label">
                {stat.label}
              </div>
              <div className="bento-stat !text-4xl md:!text-5xl">
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} decimals={stat.value % 1 !== 0 ? 1 : 0} />
                ) : (
                  '0'
                )}
                {stat.suffix}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
