"use client";

import Link from "next/link";
import Image from "next/image";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/tracking";
import ScrollReveal from "@/components/ScrollReveal";
import { Activity, Target, TrendingUp, Zap, Heart, Star, ArrowRight, ClipboardList, Stethoscope, Sparkles } from "lucide-react";


const WHATSAPP_AGENDAR = getWhatsAppUrl("Olá, gostaria de agendar uma avaliação na Clínica Taiji.");

export default function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/hero-clinic.webp" alt="Ambiente da Clínica Taiji" className="w-full h-full object-cover" loading="eager" fetchPriority="high" width={1200} height={675} />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <div className="container-taiji relative z-10 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] text-balance animate-fade-up"
              style={{ opacity: 0 }}
            >
              Acupuntura para dor e fertilidade em Vitória-ES
            </h1>
            <p
              className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed animate-fade-up delay-200"
              style={{ opacity: 0 }}
            >
              Agende sua sessão e cuide-se com a Medicina Chinesa. Atendimento em Jardim da Penha.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-up delay-300" style={{ opacity: 0 }}>
              <a
                href={WHATSAPP_AGENDAR}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("Hero - Agendar minha avaliação")}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-[0.97]"
              >
                Agendar minha avaliação
              </a>
              <Link
                href="/metodo-tao"
                className="inline-flex items-center justify-center px-7 py-3.5 text-white font-medium border border-white/30 rounded-lg hover:bg-white/10 transition-all duration-200"
              >
                Conhecer o método
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Proposta de Valor */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container-taiji">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                icon: <Target size={28} />,
                title: "Diagnóstico aprofundado",
                text: "Não tratamos só o sintoma. Identificamos a causa real do problema.",
              },
              {
                icon: <Zap size={28} />,
                title: "Técnicas avançadas",
                text: "Balance Method, eletroacupuntura e Medicina Tradicional Chinesa com rigor clínico.",
              },
              {
                icon: <TrendingUp size={28} />,
                title: "Resultado progressivo",
                text: "Protocolos personalizados com evolução mensurável desde a primeira sessão.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="py-20 lg:py-28">
        <div className="container-taiji">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-4 text-balance">
              Especialidades
            </h2>
            <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
              Tratamentos focados em resultados reais para condições específicas.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Activity size={24} />,
                title: "Resolução de Dor",
                desc: "Se você sofre com dor lombar, cervical, enxaqueca ou ciática em Vitória-ES, a acupuntura pode ajudar a tratar a causa raiz e trazer alívio duradouro.",
              },
              {
                icon: <Zap size={24} />,
                title: "Recuperação e Atletas",
                desc: "Atletas e praticantes de atividade física em Vitória-ES contam com a acupuntura para acelerar a recuperação, prevenir lesões e melhorar o rendimento.",
              },
              {
                icon: <Heart size={24} />,
                title: "Saúde da Mulher e Fertilidade",
                desc: "Mulheres que buscam equilíbrio hormonal, tratamento de SOP, endometriose ou suporte à FIV encontram na acupuntura um cuidado integrativo em Vitória-ES.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Link
                  href="/tratamentos"
                  className="group block p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  <span className="inline-flex items-center mt-4 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                    Saiba mais <ArrowRight size={14} className="ml-1" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Já tentou de tudo? */}
      <section className="py-20 lg:py-28 bg-muted">
        <div className="container-taiji">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold mb-6 text-balance">
                Se você já fez fisioterapia, tomou remédios, passou por cirurgia e a dor voltou, existe uma razão.
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                Quando o tratamento foca apenas no sintoma, o alívio é temporário. A acupuntura com tratamento individualizado
                identifica e trata a causa raiz do problema, promovendo uma recuperação duradoura e mensurável.
                Nosso método integra diagnóstico da Medicina Tradicional Chinesa com técnicas avançadas
                como Balance Method e eletroacupuntura.
              </p>
              <Link
                href="/metodo-tao"
                className="inline-flex items-center px-7 py-3.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-[0.97]"
              >
                Entenda como funciona o tratamento
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container-taiji">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-12 text-balance">
              Como funciona
            </h2>
          </ScrollReveal>
          <div className="max-w-3xl mx-auto">
            {[
              { icon: <ClipboardList size={22} />, title: "Agende sua avaliação", desc: "Entre em contato pelo WhatsApp e marque o melhor horário para você." },
              { icon: <Stethoscope size={22} />, title: "Receba um diagnóstico completo em MTC", desc: "Avaliação detalhada baseada na Medicina Tradicional Chinesa para identificar a causa raiz." },
              { icon: <Sparkles size={22} />, title: "Inicie seu tratamento personalizado", desc: "Protocolo individualizado com técnicas avançadas e acompanhamento contínuo." },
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

      {/* Sobre o Especialista */}
      <section className="py-20 lg:py-28">
        <div className="container-taiji">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/dr-guilherme.webp"
                  alt="Dr. Guilherme Bozi"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={1200}
                  height={1600}
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div>
                <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Seu especialista</p>
                <h2 className="font-serif text-3xl lg:text-4xl font-semibold mb-6">
                  Guilherme Bozi
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                  Acupunturista com formação internacional na China. Desde 2018, atua com experiência clínica
                  em casos complexos de dor, saúde da mulher e recuperação esportiva. Experiência com atletas
                  da seleção brasileira feminina.
                </p>
                <Link
                  href="/sobre"
                  className="inline-flex items-center text-primary font-medium hover:gap-2 transition-all"
                >
                  Conhecer mais sobre Guilherme <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container-taiji">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-center mb-12">
              O que dizem nossos pacientes
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Marina Costa",
                condition: "Dor lombar crônica",
                text: "Depois de 3 anos tentando tratamentos convencionais, em 6 sessões na Clínica Taiji consegui voltar a treinar sem dor. O diagnóstico foi certeiro.",
              },
              {
                name: "Ricardo Almeida",
                condition: "Recuperação esportiva",
                text: "Como triatleta, a acupuntura se tornou parte essencial da minha preparação. A recuperação entre treinos melhorou absurdamente.",
              },
              {
                name: "Camila Ferreira",
                condition: "Fertilidade",
                text: "O acompanhamento do Guilherme foi fundamental no meu processo de FIV. Regulou meu ciclo e me ajudou a lidar com a ansiedade do tratamento.",
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-8 bg-background rounded-2xl border border-border">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} className="fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6">`{item.text}`</p>
                  <div>
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.condition}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container-taiji text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-primary-foreground mb-6 text-balance">
              Chega de melhorar e piorar. Vamos tratar a causa.
            </h2>
            <a
              href={WHATSAPP_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("CTA final - Falar com Guilherme")}
              className="inline-flex items-center px-8 py-4 bg-white text-foreground font-medium rounded-lg hover:bg-white/90 transition-all duration-200 active:scale-[0.97]"
            >
              Falar com Guilherme
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}