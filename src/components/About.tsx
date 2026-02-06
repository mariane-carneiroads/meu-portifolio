'use client';

import { motion } from 'framer-motion';

export default function About() {
    return (
        <section className="py-20 px-6 bg-slate-900 border-t border-slate-800">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                        Sobre Mim
                    </h2>

                    <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-xl">
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Sou estudante de <span className="text-purple-400 font-semibold">Análise e Desenvolvimento de Sistemas</span> (previsão de conclusão em 12/2026),
                            atualmente em transição para a área de tecnologia. Meu foco é construir uma carreira sólida como desenvolvedora,
                            combinando teoria acadêmica com prática intensiva.
                        </p>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Tenho me dedicado ao desenvolvimento de projetos práticos para fortalecer minhas habilidades em
                            <span className="text-cyan-400 font-semibold"> Lógica de Programação, Python e Git/GitHub</span>.
                            Também possuo conhecimentos em manipulação de dados e bancos de dados.
                        </p>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            Sou uma profissional <span className="text-white font-medium">proativa e organizada</span>,
                            com facilidade de aprendizado e forte interesse em resolver problemas complexos através da tecnologia.
                        </p>

                        <div className="mt-8 p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                            <p className="text-purple-200 font-medium text-center">
                                🚀 Busco minha primeira oportunidade de estágio para aplicar meus conhecimentos,
                                evoluir tecnicamente e gerar impacto positivo.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
