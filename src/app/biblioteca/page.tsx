"use client";


import { useState, useEffect, useMemo } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Search, ExternalLink, FileDown, ArrowUpDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Artigo, CATEGORIAS_MAP } from "@/lib/types";
import { trackBibliotecaDownload } from "@/lib/tracking";

type SortMode = "recente" | "antigo" | "alfa";

export default function BibliotecaCientifica() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("todos");
    const [sortMode, setSortMode] = useState<SortMode>("recente");
    const [artigos, setArtigos] = useState<Artigo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetch() {
            const { data } = await (supabase as any)
                .from("artigos")
                .select("*")
                .eq("publicado", true)
                .order("criado_em", { ascending: false });
            setArtigos((data as Artigo[]) || []);
            setLoading(false);
        }
        fetch();
    }, []);

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { todos: artigos.length };
        for (const a of artigos) {
            if (a.categoria) counts[a.categoria] = (counts[a.categoria] || 0) + 1;
        }
        return counts;
    }, [artigos]);

    const filtered = useMemo(() => {
        let list = artigos;
        if (activeCategory !== "todos") {
            list = list.filter((a) => a.categoria === activeCategory);
        }
        if (search) {
            const q = search.toLowerCase();
            list = list.filter(
                (a) =>
                    a.titulo.toLowerCase().includes(q) ||
                    (a.autores && a.autores.toLowerCase().includes(q))
            );
        }
        switch (sortMode) {
            case "antigo":
                list = [...list].sort((a, b) => (a.ano || 0) - (b.ano || 0));
                break;
            case "alfa":
                list = [...list].sort((a, b) => a.titulo.localeCompare(b.titulo));
                break;
            default:
                list = [...list].sort((a, b) => (b.ano || 0) - (a.ano || 0));
        }
        return list;
    }, [artigos, activeCategory, search, sortMode]);

    const categoryButtons = [
        { key: "todos", label: "Todos" },
        ...Object.entries(CATEGORIAS_MAP).map(([key, label]) => ({ key, label })),
    ];

    return (
        <section className="py-20 lg:py-28">
            <div className="container-taiji">
                <ScrollReveal>
                    <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                        Biblioteca
                    </p>
                    <h1 className="font-serif text-4xl lg:text-5xl font-semibold mb-4 text-balance leading-[1.1]">
                        Biblioteca Científica
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mb-10">
                        Artigos revisados por pares selecionados por Guilherme Bozi.
                        Evidências sobre acupuntura e medicina chinesa.
                    </p>
                </ScrollReveal>

                <ScrollReveal>
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="relative flex-1 max-w-md">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />
                            <input
                                type="text"
                                placeholder="Buscar por título ou autor..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                        </div>
                        <div className="relative">
                            <select
                                value={sortMode}
                                onChange={(e) => setSortMode(e.target.value as SortMode)}
                                className="appearance-none pl-10 pr-8 py-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
                            >
                                <option value="recente">Mais recente</option>
                                <option value="antigo">Mais antigo</option>
                                <option value="alfa">A–Z</option>
                            </select>
                            <ArrowUpDown
                                size={16}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-10">
                        {categoryButtons.map((cat) => (
                            <button
                                key={cat.key}
                                onClick={() => setActiveCategory(cat.key)}
                                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 active:scale-95 ${activeCategory === cat.key
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                    }`}
                            >
                                {cat.label}
                                <span className="ml-1.5 opacity-70">
                                    ({categoryCounts[cat.key] || 0})
                                </span>
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-40 bg-muted rounded-2xl animate-pulse"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filtered.map((article, i) => (
                            <ScrollReveal key={article.id} delay={i * 60}>
                                <div className="p-6 lg:p-8 bg-card rounded-2xl border border-border hover:border-primary/20 transition-colors">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2 flex-wrap">
                                                {article.categoria && (
                                                    <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary">
                                                        {CATEGORIAS_MAP[article.categoria]}
                                                    </span>
                                                )}
                                                {article.ano && (
                                                    <span className="text-xs text-muted-foreground">
                                                        {article.ano}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="font-serif text-lg font-semibold mb-1">
                                                {article.titulo}
                                            </h3>
                                            {article.autores && (
                                                <p className="text-sm text-muted-foreground mb-1">
                                                    {article.autores}
                                                </p>
                                            )}
                                            {article.journal && (
                                                <p className="text-xs text-muted-foreground italic mb-3">
                                                    {article.journal}
                                                </p>
                                            )}
                                            {article.resumo && (
                                                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                                    {article.resumo}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex flex-col gap-2 flex-shrink-0">
                                            {article.doi_link && (
                                                <a
                                                    href={article.doi_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-95"
                                                >
                                                    <ExternalLink size={14} />
                                                    <span className="hidden sm:inline">DOI</span>
                                                </a>
                                            )}
                                            {article.pdf_url && (
                                                <a
                                                    href={article.pdf_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => {
                                                        trackBibliotecaDownload(article.titulo, article.id);
                                                        supabase.from("download_log").insert({ artigo_id: article.id });
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:bg-muted transition-all duration-200 active:scale-95"
                                                >
                                                    <FileDown size={14} />
                                                    <span className="hidden sm:inline">PDF</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                        {filtered.length === 0 && (
                            <div className="text-center py-16 text-muted-foreground">
                                <p>Nenhum artigo encontrado.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
