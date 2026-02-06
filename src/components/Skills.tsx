'use client';

import { motion } from 'framer-motion';
import { Code2, Database, GitBranch, Brain, Rocket, Users, Clock, Lightbulb } from 'lucide-react';

const hardSkills = [
    { name: "Python", icon: <Code2 size={24} />, color: "text-blue-400", bg: "bg-blue-400/10" },
    { name: "Lógica de Programação", icon: <Brain size={24} />, color: "text-purple-400", bg: "bg-purple-400/10" },
    { name: "Git & GitHub", icon: <GitBranch size={24} />, color: "text-orange-400", bg: "bg-orange-400/10" },
    { name: "Banco de Dados", icon: <Database size={24} />, color: "text-green-400", bg: "bg-green-400/10" },
    { name: "Manipulação de Dados", icon: <Code2 size={24} />, color: "text-yellow-400", bg: "bg-yellow-400/10" },
];

const softSkills = [
    { name: "Proatividade", icon: <Rocket size={24} />, color: "text-red-400", bg: "bg-red-400/10" },
    { name: "Organização", icon: <Users size={24} />, color: "text-indigo-400", bg: "bg-indigo-400/10" },
    { name: "Facilidade de Aprendizado", icon: <Lightbulb size={24} />, color: "text-amber-400", bg: "bg-amber-400/10" },
    { name: "Resolução de Problemas", icon: <Brain size={24} />, color: "text-teal-400", bg: "bg-teal-400/10" },
];

export default function Skills() {
    return (
        <section className="py-20 px-6 bg-slate-950 border-t border-slate-900">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
                >
                    Habilidades
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Hard Skills */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-slate-300 flex items-center gap-2">
                            <Code2 className="text-purple-500" /> Hard Skills
                        </h3>
                        <div className="grid gap-4">
                            {hardSkills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`p-4 rounded-xl border border-slate-800 ${skill.bg} flex items-center gap-4 hover:scale-[1.02] transition-transform`}
                                >
                                    <div className={skill.color}>{skill.icon}</div>
                                    <span className="text-slate-200 font-medium">{skill.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Soft Skills */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-slate-300 flex items-center gap-2">
                            <Users className="text-cyan-500" /> Soft Skills
                        </h3>
                        <div className="grid gap-4">
                            {softSkills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`p-4 rounded-xl border border-slate-800 ${skill.bg} flex items-center gap-4 hover:scale-[1.02] transition-transform`}
                                >
                                    <div className={skill.color}>{skill.icon}</div>
                                    <span className="text-slate-200 font-medium">{skill.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
