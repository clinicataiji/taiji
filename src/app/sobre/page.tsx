"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

const WHATSAPP = getWhatsAppUrl("Olá, gostaria de agendar uma avaliação na Clínica Taiji.");

export default function Sobre() {
    return (
        <>
            <section className="py-20 lg:py-28">
                <div className="container-taiji">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <ScrollReveal>
                            <div className="aspect-[3/4] rounded-2xl overflow-hidden sticky top-28">
                                <Image src="/dr-guilherme.webp" alt="Guilherme Bozi" className="w-full h-full object-cover" loading="lazy" width={1200} height={1600} />
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={150}>
                            <div>
                                <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Sobre</p>
                                <h1 className="font-serif text-4xl lg:text-5xl font-semibold mb-8 leading-tight">
                                    Guilherme Bozi — Acupunturista
                                </h1>
                                <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                                    <p>
                                        Com formação internacional em Medicina Tradicional Chinesa na China, Guilherme Bozi dedica
                                        sua prática clínica à resolução de casos complexos que não responderam a tratamentos
                                        convencionais.
                                    </p>
                                    <p>
                                        Sua abordagem combina o rigor do diagnóstico clássico chinês com técnicas avançadas como
                                        Balance Method e eletroacupuntura, criando protocolos individualizados que buscam a causa
                                        raiz do problema — não apenas o alívio temporário dos sintomas.
                                    </p>
                                    <p>
                                        Desde 2018, especializou-se em três áreas onde a acupuntura
                                        demonstra resultados excepcionais: resolução de dor crônica, recuperação esportiva e saúde
                                        da mulher. Sua experiência inclui o trabalho com atletas da seleção brasileira feminina.
                                    </p>
                                </div>

                                <div className="mt-10 space-y-3">
                                    {[
                                        "Formação internacional na China",
                                        "Atuando desde 2018",
                                        "Especialista em Balance Method",
                                        "Eletroacupuntura e técnicas avançadas",
                                        "Referência em casos complexos de dor",
                                        "Experiência com atletas da seleção brasileira feminina",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <CheckCircle size={18} className="text-primary flex-shrink-0" />
                                            <span className="text-foreground">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <a
                                    href={WHATSAPP}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center mt-10 px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-[0.97]"
                                >
                                    Agende sua avaliação
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Metodologia TAO preview */}
            <section className="py-20 lg:py-28 bg-card">
                <div className="container-taiji">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-4">Metodologia TAO</h2>
                        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
                            O caminho clínico que guia cada tratamento na Clínica Taiji.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                letter: "T",
                                title: "Tradução do quadro clínico",
                                desc: "Ouvimos profundamente seus sintomas e traduzimos para a linguagem da Medicina Chinesa, identificando padrões que passam despercebidos.",
                            },
                            {
                                letter: "A",
                                title: "Ajuste da raiz do problema",
                                desc: "Atuamos na causa raiz, não apenas no sintoma. Cada ponto escolhido tem um propósito clínico específico no seu protocolo.",
                            },
                            {
                                letter: "O",
                                title: "Otimização da resposta do corpo",
                                desc: "Potencializamos a capacidade natural de cura do corpo, monitorando a evolução e ajustando o protocolo a cada sessão.",
                            },
                        ].map((item, i) => (
                            <ScrollReveal key={i} delay={i * 100}>
                                <div className="p-8 bg-background rounded-2xl border border-border text-center">
                                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground font-serif text-2xl font-bold mb-5">
                                        {item.letter}
                                    </span>
                                    <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
