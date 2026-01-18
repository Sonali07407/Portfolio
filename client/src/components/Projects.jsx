import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-zinc-900 dark:text-white"
                    >
                        Featured <span className="text-gradient">Projects</span>
                    </motion.h2>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-lg">
                        A collection of projects that demonstrate my technical skills and problem-solving abilities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group h-full"
                        >
                            <SpotlightCard className="h-full flex flex-col p-6 hover:shadow-2xl hover:shadow-blue-500/10 transition-shadow duration-500">
                                {/* Project Image Area - Placeholder if no image provided */}
                                <div className="relative w-full h-48 mb-6 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-white/5 group-hover:border-blue-500/30 transition-colors">
                                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900">
                                        <Layers className="text-zinc-400 dark:text-zinc-700 w-16 h-16 group-hover:text-blue-500 transition-colors duration-500" />
                                    </div>
                                    <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-zinc-600 dark:text-zinc-400 mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs font-medium bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 rounded-full border border-zinc-200 dark:border-white/5 group-hover:border-blue-500/20 transition-colors"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-4 mt-auto">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-zinc-800 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors text-sm font-semibold"
                                    >
                                        <Github size={16} />
                                        Code
                                    </a>
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-white text-zinc-900 rounded-lg hover:bg-zinc-200 transition-colors text-sm font-semibold border border-zinc-200 dark:border-transparent"
                                    >
                                        <ExternalLink size={16} />
                                        Demo
                                    </a>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
