'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const projects = [
    {
        title: "Portfolio Pessoal",
        description: "Este site! Desenvolvido com Next.js, Tailwind CSS e Framer Motion para apresentar meus projetos e habilidades.",
        tags: ["Next.js", "React", "Tailwind", "Framer Motion"],
        github: "https://github.com/mariane-carneiroads/portfolio-mariane",
        demo: null,
    },
    {
        title: "Gerenciador de Tarefas",
        description: "Aplicação desenvolvida em Python para auxílio na organização e gerenciamento de tarefas diárias.",
        tags: ["Python", "Produtividade"],
        github: "https://github.com/mariane-carneiroads/Gerenciador-de-tarefas",
        demo: null,
    },
    {
        title: "Sistema de Clientes",
        description: "Sistema para cadastro e gerenciamento de clientes, implementando operações de manipulação de dados.",
        tags: ["Python", "CRUD"],
        github: "https://github.com/mariane-carneiroads/Sistema-de-clientes",
        demo: null,
    },
    {
        title: "Sistema de Notas",
        description: "Ferramenta para cálculo e gerenciamento de notas escolares, com foco em lógica de programação.",
        tags: ["Python", "Lógica"],
        github: "https://github.com/mariane-carneiroads/Sistema-de-notas",
        demo: null,
    },
    {
        title: "Divisão de Tarefas",
        description: "Sistema desenvolvido para otimizar a divisão e atribuição de tarefas em grupos ou equipes.",
        tags: ["Python", "Gestão"],
        github: "https://github.com/mariane-carneiroads/Sistema-de-divis-o-de-tarefas",
        demo: null,
    },
];

export default function Projects() {
    return (
        <section className="py-20 px-6 bg-slate-900 border-t border-slate-800">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center text-white"
                >
                    Projetos
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all border border-slate-700 flex flex-col"
                        >
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                                        <Folder size={24} />
                                    </div>
                                    <div className="flex gap-2">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors"
                                                aria-label="Ver Código"
                                            >
                                                <Github size={20} />
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors"
                                                aria-label="Ver Demo"
                                            >
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-slate-400 mb-6 flex-1">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-slate-700 text-purple-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
