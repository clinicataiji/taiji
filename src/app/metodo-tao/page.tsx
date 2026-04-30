"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import Image from "next/image";


const WA = getWhatsAppUrl("Olá, gostaria de saber mais sobre o Método TAO.");

export default function MetodoTao() {
    return (
        <>
            <section className="py-20 lg:py-28">
                <div className="container-taiji">
                    <div className="max-w-3xl mx-auto">
                        <ScrollReveal>
                            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Método</p>
                            <h1 className="font-serif text-4xl lg:text-5xl font-semibold mb-6 leading-tight text-balance">
                                Metodologia TAO
                            </h1>
                            <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
                                O caminho clínico que guia cada tratamento na Clínica Taiji.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                Na filosofia da Medicina Chinesa, TAO (道) significa "o caminho" — a ordem natural que rege
                                o equilíbrio do corpo e da mente. Na Clínica Taiji, transformamos esse conceito milenar em
                                um método clínico estruturado, com três pilares que garantem precisão diagnóstica e
                                resultados mensuráveis.
                            </p>
                        </ScrollReveal>

                        <div className="my-12 rounded-2xl overflow-hidden">
                            <ScrollReveal>
                                <Image src="/wellness-zen.webp" alt="Equilíbrio e harmonia" className="w-full h-64 lg:h-80 object-cover" loading="lazy" width={1200} height={800} />
                            </ScrollReveal>
                        </div>

                        {[
                            {
                                letter: "T",
                                title: "Tradução do quadro clínico",
                                content: `O primeiro passo é ouvir. Profundamente. Não apenas os sintomas que incomodam, mas o histórico completo, os hábitos, o sono, a alimentação, o estado emocional. Na Medicina Chinesa, o corpo é um sistema integrado — e cada sinal conta.\n\nTraduzimos tudo isso para a linguagem diagnóstica da MTC: identificamos padrões de desequilíbrio energético, bloqueios, deficiências e excessos que explicam por que o problema persiste, mesmo após tratamentos anteriores.`,
                            },
                            {
                                letter: "A",
                                title: "Ajuste da raiz do problema",
                                content: `Com o diagnóstico em mãos, montamos um protocolo sob medida. Cada ponto de acupuntura escolhido tem um propósito clínico específico — nenhum é aleatório.\n\nUtilizamos técnicas avançadas como Balance Method (que frequentemente promove alívio imediato durante a sessão) e eletroacupuntura (que potencializa o estímulo em casos mais complexos). O objetivo não é mascarar o sintoma, mas ajustar a causa raiz.`,
                            },
                            {
                                letter: "O",
                                title: "Otimização da resposta do corpo",
                                content: `O corpo tem uma capacidade extraordinária de se curar — quando recebe o estímulo certo. A cada sessão, reavaliamos sua resposta, ajustamos o protocolo e potencializamos essa capacidade natural.\n\nMonitoramos indicadores objetivos de evolução: intensidade da dor, amplitude de movimento, qualidade do sono, regularidade hormonal. Você vê seu progresso de forma concreta, sessão após sessão.`,
                            },
                        ].map((pillar, i) => (
                            <ScrollReveal key={i} delay={i * 100}>
                                <div className="mt-16 first:mt-12">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-serif text-xl font-bold flex-shrink-0">
                                            {pillar.letter}
                                        </span>
                                        <h2 className="font-serif text-2xl lg:text-3xl font-semibold">{pillar.title}</h2>
                                    </div>
                                    <div className="ml-16 space-y-4">
                                        {pillar.content.split("\n\n").map((p, j) => (
                                            <p key={j} className="text-muted-foreground leading-relaxed">{p}</p>
                                        ))}
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}

                        <ScrollReveal>
                            <div className="mt-20 p-8 lg:p-12 bg-muted rounded-2xl">
                                <h2 className="font-serif text-2xl lg:text-3xl font-semibold mb-4">
                                    Como isso se diferencia dos tratamentos convencionais?
                                </h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    A maioria dos tratamentos foca no sintoma: anti-inflamatórios para dor, relaxantes para
                                    tensão, analgésicos para enxaqueca. Quando o efeito passa, o problema volta — porque a
                                    causa nunca foi tratada. A Metodologia TAO inverte essa lógica: primeiro entendemos por
                                    que seu corpo está gerando aquele sintoma, depois tratamos a origem. O resultado é uma
                                    melhora progressiva e sustentável.
                                </p>
                                <a
                                    href={WA}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-[0.97]"
                                >
                                    Agendar avaliação
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </>
    );
}
