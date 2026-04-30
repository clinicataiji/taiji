"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import zenImage from "/wellness-zen.webp";

const categories = ["Todos", "Dor e coluna", "Performance", "Saúde da mulher", "Medicina Chinesa", "Acupuntura"];

const posts = [
    {
        id: "1",
        title: "Por que a dor lombar volta mesmo depois do tratamento?",
        category: "Dor e coluna",
        date: "15 Mar 2025",
        excerpt: "Entenda por que tratar apenas o sintoma não resolve e como a acupuntura atua na causa raiz da dor crônica.",
        image: "/wellness-zen.webp"
    },
    {
        id: "2",
        title: "Acupuntura e fertilidade: o que a ciência diz",
        category: "Saúde da mulher",
        date: "8 Mar 2025",
        excerpt: "Revisão das evidências científicas sobre acupuntura como suporte ao tratamento de fertilidade e FIV.",
        image: "/wellness-zen.webp"
    },
    {
        id: "3",
        title: "Como atletas de elite usam acupuntura para recuperação",
        category: "Performance",
        date: "1 Mar 2025",
        excerpt: "Da NBA aos Jogos Olímpicos: como a acupuntura acelera a recuperação muscular e previne lesões.",
        image: "/wellness-zen.webp"
    },
    {
        id: "4",
        title: "Balance Method: a técnica que muda tudo",
        category: "Acupuntura",
        date: "20 Fev 2025",
        excerpt: "Conheça o Balance Method, técnica avançada que frequentemente promove alívio imediato durante a sessão.",
        image: "/wellness-zen.webp"
    },
    {
        id: "5",
        title: "Endometriose e Medicina Chinesa: uma abordagem integrativa",
        category: "Saúde da mulher",
        date: "12 Fev 2025",
        excerpt: "Como a Medicina Chinesa pode complementar o tratamento da endometriose e melhorar a qualidade de vida.",
        image: "/wellness-zen.webp"
    },
    {
        id: "6",
        title: "Os meridianos e a neurociência moderna",
        category: "Medicina Chinesa",
        date: "5 Fev 2025",
        excerpt: "Estudos recentes mostram como os caminhos descritos pela MTC se correlacionam com vias neurológicas.",
        image: "/wellness-zen.webp"
    },
];

export default function Blog() {
    const [active, setActive] = useState("Todos");
    const filtered = active === "Todos" ? posts : posts.filter((p) => p.category === active);

    return (
        <section className="py-20 lg:py-28">
            <div className="container-taiji">
                <ScrollReveal>
                    <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Blog</p>
                    <h1 className="font-serif text-4xl lg:text-5xl font-semibold mb-6 text-balance">
                        Saúde, performance e medicina chinesa
                    </h1>
                </ScrollReveal>

                <ScrollReveal>
                    <div className="flex flex-wrap gap-2 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActive(cat)}
                                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 active:scale-95 ${active === cat
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((post, i) => (
                        <ScrollReveal key={post.id} delay={i * 80}>
                            <article className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
                                <div className="aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        width={1200}
                                        height={800}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary">
                                            {post.category}
                                        </span>
                                        <span className="text-xs text-muted-foreground">{post.date}</span>
                                    </div>
                                    <h2 className="font-serif text-lg font-semibold mb-2 leading-snug">{post.title}</h2>
                                    <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{post.excerpt}</p>
                                    <Link
                                        href={`/blog/${post.id}`}
                                        className="inline-flex mt-4 text-sm text-primary font-medium hover:underline"
                                    >
                                        Ler mais
                                    </Link>
                                </div>
                            </article>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
