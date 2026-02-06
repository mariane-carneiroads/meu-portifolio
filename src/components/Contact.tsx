'use client';

import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, MessageCircle } from 'lucide-react';

export default function Contact() {
    return (
        <section className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-900 to-purple-900/20 border-t border-slate-800">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
                        Vamos Conversar?
                    </h2>
                    <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
                        Estou disponível para novas oportunidades e parcerias.
                        Entre em contato e vamos construir algo incrível juntos!
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <a
                            href="https://wa.me/5511940876487"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-green-500/20"
                        >
                            <MessageCircle size={24} />
                            Chamar no WhatsApp
                        </a>

                        <a
                            href="https://www.linkedin.com/in/mariane-santos-1aa705371"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-blue-700 hover:bg-blue-600 text-white rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
                        >
                            <Linkedin size={24} />
                            Conectar no LinkedIn
                        </a>
                    </div>

                    <div className="mt-12 pt-8 border-t border-slate-800 flex justify-center gap-8 text-slate-400">
                        <a href="https://github.com/mariane-carneiroads" className="hover:text-purple-400 transition-colors">
                            <Github size={24} />
                        </a>
                        {/* Add email if available, for now just these */}
                    </div>

                    <p className="mt-8 text-slate-500 text-sm">
                        © {new Date().getFullYear()} Mariane Carneiro Santos. Todos os direitos reservados.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
