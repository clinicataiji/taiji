"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from 'next/navigation';
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackAgendamentoIntent, trackWhatsAppClick } from "@/lib/tracking";

const navItems = [
  { label: "Início", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Tratamentos", path: "/tratamentos" },
  { label: "Método TAO", path: "/metodo-tao" },
  { label: "Blog", path: "/blog" },
  { label: "Biblioteca", path: "/biblioteca" },
  { label: "Contato", path: "/contato" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container-taiji flex items-center justify-between h-16 lg:h-20">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-taiji.webp" alt="Taiji" className="h-8 lg:h-9 w-auto" width={36} height={36} loading="lazy" />
          <span className="font-serif text-xl lg:text-2xl font-semibold text-foreground tracking-tight">Taiji</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${location === item.path ? "text-primary" : "text-muted-foreground"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => { trackAgendamentoIntent(); trackWhatsAppClick("Header - Agendar sessão"); }}
            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-all duration-200 active:scale-[0.97]"
          >
            Agendar sessão
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-foreground active:scale-95 transition-transform"
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <nav className="container-taiji py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium py-2 transition-colors ${location === item.path ? "text-primary" : "text-muted-foreground"
                  }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { trackAgendamentoIntent(); trackWhatsAppClick("Header mobile - Agendar sessão"); }}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-primary text-primary-foreground text-sm font-medium rounded-lg"
            >
              Agendar sessão
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
