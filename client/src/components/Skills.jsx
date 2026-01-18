import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Cloud, Database, Terminal, Cpu, GitBranch, Box } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';

const Skills = () => {
    const getIcon = (title) => {
        switch (title) {
            case 'Frontend': return <Layout className="text-violet-500 dark:text-violet-400" />;
            case 'Backend & DB': return <Server className="text-emerald-500 dark:text-emerald-400" />;
            case 'DevOps': return <Cloud className="text-amber-500 dark:text-amber-400" />;
            default: return <Terminal />;
        }
    };

    return (
        <section id="skills" className="py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-zinc-900 dark:text-white"
                    >
                        Tools & Tech<span className="text-zinc-500">.</span>
                    </motion.h2>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-lg">
                        The technologies I use to build robust and scalable applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {portfolioData.skills.map((cat, index) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <SpotlightCard className="p-8 h-full flex flex-col">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-white/5">
                                        {getIcon(cat.title)}
                                    </div>
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{cat.title}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {cat.skills.map((skill) => (
                                        <div
                                            key={skill}
                                            className="px-4 py-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/5 hover:text-black dark:hover:text-white transition-colors cursor-default"
                                        >
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>

                {/* Floating Background Icons */}
                <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-10 filter grayscale pointer-events-none">
                    <Database size={40} className="text-black dark:text-white" />
                    <Box size={40} className="text-black dark:text-white" />
                    <Terminal size={40} className="text-black dark:text-white" />
                    <Cpu size={40} className="text-black dark:text-white" />
                    <GitBranch size={40} className="text-black dark:text-white" />
                </div>
            </div>
        </section>
    );
};

export default Skills;
