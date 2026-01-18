import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Code, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
    return (
        <section id="about" className="relative min-h-screen flex items-center justify-center pt-28 pb-12 overflow-hidden bg-zinc-50 dark:bg-black transition-colors duration-300">
            {/* Minimal Spotlight Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-violet-500/10 rounded-full blur-[120px] opacity-20" />
                <div className="absolute top-[20%] -right-[20%] w-[60%] h-[60%] bg-indigo-500/10 rounded-full blur-[120px] opacity-20" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full">
                <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-24">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left"
                    >
                        {/* Status Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 text-sm font-medium mb-8 shadow-sm"
                        >
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                            <span>Available for work</span>
                        </motion.div>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-zinc-900 dark:text-white leading-[1.1]">
                            Hi, I'm <br />
                            <span className="text-gradient">
                                {portfolioData.name.split(' ')[0]}
                            </span>.
                        </h1>

                        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-500 dark:text-blue-400">
                            {portfolioData.role}
                        </h2>

                        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                            <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-1 py-0.5 rounded">
                                {portfolioData.heroDescription?.split(' passionate')[0] || ""}
                            </span>
                             {portfolioData.heroDescription?.split(' passionate')[1] || ""}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 mb-16">
                            <button
                                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                                className="hover-shine w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full flex items-center justify-center space-x-2 hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-blue-500/25"
                            >
                                <span>See my work</span>
                                <ArrowRight size={18} />
                            </button>

                            <a
                                href={portfolioData.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-bold rounded-full flex items-center justify-center space-x-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all active:scale-95"
                            >
                                <Download size={18} />
                                <span>Resume</span>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center justify-center lg:justify-start gap-8">
                            <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all transform hover:scale-110">
                                <Github size={28} />
                            </a>
                            <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all transform hover:scale-110">
                                <Linkedin size={28} />
                            </a>
                            <a href={`mailto:${portfolioData.email}`} className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all transform hover:scale-110">
                                <Mail size={28} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Image (Profile) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.4 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">
                            {/* Glowing rings */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-violet-500/20 rounded-full blur-[80px] animate-pulse-slow pointer-events-none" />

                            {/* Image Container */}
                            <div className="relative w-full h-full rounded-[2rem] rotate-3 overflow-hidden border border-white/20 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-2xl group">
                                <div className="absolute inset-0 bg-transparent group-hover:bg-violet-500/10 transition-colors duration-500 z-10" />
                                <img
                                    src={portfolioData.profileImage}
                                    alt={portfolioData.name}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                                />
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 flex items-center justify-center animate-float shadow-xl z-20">
                                <Code size={40} className="text-violet-500 dark:text-violet-400" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-400 dark:text-zinc-600 hidden md:flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-400 dark:from-zinc-600 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
