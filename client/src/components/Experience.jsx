import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';

const Experience = () => {
    return (
        <section id="experience" className="py-32 relative">
            <div className="max-w-4xl mx-auto px-6 sm:px-8">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-zinc-900 dark:text-white"
                    >
                        Work <span className="text-gradient">Experience</span>
                    </motion.h2>
                </div>

                <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-3 md:ml-6 space-y-12">
                    {portfolioData.experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute top-0 left-0 -translate-x-[calc(50%+1px)] w-6 h-6 rounded-full bg-white dark:bg-black border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10" />

                            <SpotlightCard className="p-8 group border-l-4 border-l-transparent hover:border-l-blue-500 transition-all shadow-sm dark:shadow-none">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {exp.role}
                                    </h3>
                                    <span className="text-sm font-mono text-zinc-600 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800">
                                        {exp.duration}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 mb-6 text-zinc-700 dark:text-zinc-300 font-medium">
                                    <Briefcase size={16} className="text-blue-500" />
                                    <span>{exp.company}</span>
                                </div>

                                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {exp.description}
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
