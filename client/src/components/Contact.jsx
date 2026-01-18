import React from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Github, Linkedin, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SpotlightCard from './ui/SpotlightCard';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-zinc-50 dark:bg-zinc-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter text-zinc-900 dark:text-white">
                            Let's build <br />
                            something <span className="text-zinc-500">great.</span>
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-12 max-w-md leading-relaxed">
                            Whether you have a question about my work, want to collaborate on a project, or just want to say hi, my inbox is always open.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800/50 flex items-center justify-center border border-zinc-200 dark:border-white/5 group-hover:bg-white dark:group-hover:bg-white group-hover:text-black transition-all duration-300">
                                    <Mail size={22} className="text-zinc-600 dark:text-zinc-400 group-hover:text-black" />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-1">Email</p>
                                    <p className="font-semibold text-zinc-900 dark:text-white text-lg">{portfolioData.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800/50 flex items-center justify-center border border-zinc-200 dark:border-white/5 group-hover:bg-white dark:group-hover:bg-white group-hover:text-black transition-all duration-300">
                                    <MapPin size={22} className="text-zinc-600 dark:text-zinc-400 group-hover:text-black" />
                                </div>
                                <div>
                                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest mb-1">Location</p>
                                    <p className="font-semibold text-zinc-900 dark:text-white text-lg">{portfolioData.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-16">
                            <a href={portfolioData.socials.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white transition-all transform hover:-translate-y-1">
                                <Github size={20} />
                            </a>
                            <a href={portfolioData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white transition-all transform hover:-translate-y-1">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white transition-all transform hover:-translate-y-1">
                                <MessageSquare size={20} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <SpotlightCard className="p-10">
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Name</label>
                                        <input type="text" className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 focus:border-blue-500 dark:focus:border-white/20 focus:outline-none transition-colors text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-700" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Email</label>
                                        <input type="email" className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 focus:border-blue-500 dark:focus:border-white/20 focus:outline-none transition-colors text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-700" placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Subject</label>
                                    <input type="text" className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 focus:border-blue-500 dark:focus:border-white/20 focus:outline-none transition-colors text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-700" placeholder="Project Inquiry" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Message</label>
                                    <textarea rows="4" className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 focus:border-blue-500 dark:focus:border-white/20 focus:outline-none transition-colors text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-700 resize-none" placeholder="Tell me about your project..."></textarea>
                                </div>
                                <button className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-black font-bold rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 mt-4 hover:scale-105 active:scale-95">
                                    <Send size={18} />
                                    <span>Send Message</span>
                                </button>
                            </form>
                        </SpotlightCard>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
