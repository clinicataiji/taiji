"use client";

import { useEffect } from "react";

import ScrollReveal from "@/components/ScrollReveal";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackTratamentoView, trackWhatsAppClick } from "@/lib/tracking";
import { Activity, Zap, Heart, Clock, Stethoscope, Sparkles, Check, Brain } from "lucide-react";

const WA = getWhatsAppUrl("Olá, gostaria de agendar uma avaliação na Clínica Taiji.");

const conditions = [
    "Dor lombar", "Cervicalgia", "Dor no ombro", "Hérnia de disco", "Ciática", "Enxaqueca", "Fibromialgia", "Ansiedade e estresse",
];

export default function Tratamentos() {
    useEffect(() => {
        trackTratamentoView();
        document.title = "Tratamentos — Acupuntura para Dor, Ansiedade, Recuperação e Fertilidade | Clínica Taiji";
        const meta = document.querySelector('meta[name="description"]');
        if (meta) {
            meta.setAttribute("content", "Tratamentos de acupuntura em Vitória-ES: resolução de dor, ansiedade e estresse, performance esportiva e saúde da mulher. Agende sua avaliação.");
        }
    }, []);

    return (
        <>
            {/* Header */}
            <section className="py-20 lg:py-28 bg-card">
                <div className="container-taiji text-center">
                    <ScrollReveal>
                        <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Tratamentos</p>
                        <h1 className="font-serif text-4xl lg:text-5xl font-semibold mb-6 text-balance">
                            Tratamentos especializados em acupuntura em Vitória-ES
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Cada protocolo é desenhado individualmente, com base no seu diagnóstico e nas melhores
                            técnicas da Medicina Tradicional Chinesa.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Resolução de Dor */}
            <section id="dor" className="py-20 lg:py-28">
                <div className="container-taiji">
                    <ScrollReveal>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                <Activity size={20} />
                            </div>
                            <h2 className="font-serif text-3xl font-semibold">Resolução de Dor</h2>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-2xl mb-10 leading-relaxed">
                            Se você convive com dor crônica em Vitória-ES, nosso tratamento foca na causa raiz do problema, não apenas no alívio temporário. Utilizamos Balance Method
                            e eletroacupuntura para resultados rápidos e duradouros.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {conditions.map((item, i) => (
                            <ScrollReveal key={i} delay={i * 60}>
                                <div className="p-5 rounded-xl bg-card border border-border text-center">
                                    <p className="font-medium text-sm">{item}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Performance */}
            <section id="performance" className="py-20 lg:py-28 bg-muted">
                <div className="container-taiji">
                    <ScrollReveal>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                <Zap size={20} />
                            </div>
                            <h2 className="font-serif text-3xl font-semibold">Recuperação e Atletas</h2>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-2xl mb-10 leading-relaxed">
                            Acupuntura como aliada na recuperação esportiva em Vitória-ES. Acelere a recuperação, previna lesões
                            e cuide do seu corpo de forma integrativa.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {["Recuperação de lesões", "Prevenção e fortalecimento", "Melhora de rendimento"].map((item, i) => (
                            <ScrollReveal key={i} delay={i * 100}>
                                <div className="p-6 rounded-xl bg-card border border-border">
                                    <Sparkles size={20} className="text-primary mb-3" />
                                    <p className="font-medium">{item}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Saúde da Mulher */}
            <section id="mulher" className="py-20 lg:py-28">
                <div className="container-taiji">
                    <ScrollReveal>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                <Heart size={20} />
                            </div>
                            <h2 className="font-serif text-3xl font-semibold">Saúde da Mulher e Fertilidade</h2>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-2xl mb-10 leading-relaxed">
                            Mulheres em Vitória-ES que buscam equilíbrio hormonal, fertilidade e bem-estar encontram na acupuntura uma abordagem integrativa e acolhedora.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {["SOP", "Endometriose", "Ciclo irregular", "Fertilidade", "Suporte à FIV", "Equilíbrio hormonal"].map(
                            (item, i) => (
                                <ScrollReveal key={i} delay={i * 60}>
                                    <div className="p-5 rounded-xl bg-card border border-border text-center">
                                        <p className="font-medium text-sm">{item}</p>
                                    </div>
                                </ScrollReveal>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* Ansiedade e Estresse */}
            <section id="ansiedade" className="py-20 lg:py-28 bg-muted">
                <div className="container-taiji">
                    <ScrollReveal>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                <Brain size={20} />
                            </div>
                            <h2 className="font-serif text-3xl font-semibold">Ansiedade e Estresse</h2>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-2xl mb-10 leading-relaxed">
                            A acupuntura regula o sistema nervoso autônomo, reduz os níveis de cortisol e melhora
                            a qualidade do sono. Uma abordagem natural e eficaz para restaurar o equilíbrio emocional
                            e físico.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {["Ansiedade generalizada", "Estresse crônico", "Insônia", "Bruxismo", "Tensão muscular", "Irritabilidade"].map(
                            (item, i) => (
                                <ScrollReveal key={i} delay={i * 60}>
                                    <div className="p-5 rounded-xl bg-card border border-border text-center">
                                        <p className="font-medium text-sm">{item}</p>
                                    </div>
                                </ScrollReveal>
                            )
                        )}
                    </div>
                </div>
            </section>


            <section className="py-20 lg:py-28 bg-card">
                <div className="container-taiji">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-12 text-balance">
                            Como funciona a primeira sessão?
                        </h2>
                    </ScrollReveal>
                    <div className="max-w-3xl mx-auto">
                        {[
                            { icon: <Stethoscope size={22} />, title: "Avaliação completa", desc: "20 minutos de escuta ativa e exame clínico detalhado." },
                            { icon: <Clock size={22} />, title: "Diagnóstico e raciocínio clínico", desc: "Tradução dos seus sintomas para o diagnóstico da Medicina Chinesa." },
                            { icon: <Sparkles size={22} />, title: "Início do tratamento", desc: "Primeira aplicação na mesma sessão, com resultado perceptível." },
                        ].map((step, i) => (
                            <ScrollReveal key={i} delay={i * 120}>
                                <div className="flex gap-6 items-start mb-8 last:mb-0">
                                    <div className="flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                                            {step.icon}
                                        </div>
                                        {i < 2 && <div className="w-px h-12 bg-border mt-2" />}
                                    </div>
                                    <div className="pt-2">
                                        <h3 className="font-serif text-xl font-semibold mb-1">{step.title}</h3>
                                        <p className="text-muted-foreground">{step.desc}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pacotes */}
            <section className="py-20 lg:py-28">
                <div className="container-taiji">
                    <ScrollReveal>
                        <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-12">Pacotes</h2>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                name: "Essencial",
                                sessions: "4 sessões",
                                price: "R$ 880",
                                features: ["Avaliação inicial completa", "4 sessões de acupuntura", "Protocolo personalizado", "Acompanhamento via WhatsApp"],
                                highlight: false,
                            },
                            {
                                name: "Resolução",
                                sessions: "6 sessões",
                                price: "R$ 1.350",
                                features: ["Avaliação inicial completa", "6 sessões de acupuntura", "Protocolo personalizado", "Eletroacupuntura incluída", "Reavaliação na 3ª sessão", "Acompanhamento via WhatsApp"],
                                highlight: true,
                            },
                            {
                                name: "Continuidade",
                                sessions: "8 sessões",
                                price: "R$ 1.700",
                                features: ["Avaliação inicial completa", "8 sessões de acupuntura", "Protocolo personalizado", "Eletroacupuntura incluída", "2 reavaliações", "Acompanhamento prioritário"],
                                highlight: false,
                            },
                        ].map((pkg, i) => (
                            <ScrollReveal key={i} delay={i * 100}>
                                <div
                                    className={`p-8 rounded-2xl border ${pkg.highlight ? "border-primary bg-primary/5 shadow-lg" : "border-border bg-card"
                                        } flex flex-col h-full`}
                                >
                                    {pkg.highlight && (
                                        <span className="text-xs font-medium text-primary uppercase tracking-wider mb-3">
                                            Mais escolhido
                                        </span>
                                    )}
                                    <h3 className="font-serif text-2xl font-semibold">{pkg.name}</h3>
                                    <p className="text-muted-foreground text-sm mt-1 mb-4">{pkg.sessions}</p>
                                    <p className="text-3xl font-semibold font-serif mb-6">{pkg.price}</p>
                                    <div className="space-y-3 flex-1 mb-8">
                                        {pkg.features.map((f, j) => (
                                            <div key={j} className="flex items-center gap-2 text-sm">
                                                <Check size={16} className="text-primary flex-shrink-0" />
                                                <span>{f}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <a
                                        href={getWhatsAppUrl(`Olá, tenho interesse no pacote ${pkg.name} (${pkg.sessions}).`)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackWhatsAppClick(`Pacote ${pkg.name}`)}
                                        className={`inline-flex items-center justify-center w-full py-3 font-medium rounded-lg transition-all duration-200 active:scale-[0.97] ${pkg.highlight
                                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                            : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                                            }`}
                                    >
                                        Agendar
                                    </a>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
