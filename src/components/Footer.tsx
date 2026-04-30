"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

const InstagramIcon = ({ className, size = 24 }: { className?: string; size?: number | string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80 py-16 lg:py-20">
      <div className="container-taiji">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div>
            <h3 className="font-serif text-2xl text-background mb-4">Taiji</h3>
            <p className="text-sm leading-relaxed text-background/60">
              Acupuntura em Vitória-ES. Tratamento individualizado, resultado real.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-background mb-4 text-sm uppercase tracking-wider">Navegação</h4>
            <nav className="flex flex-col gap-2.5">
              {[
                { label: "Início", path: "/" },
                { label: "Sobre", path: "/sobre" },
                { label: "Tratamentos", path: "/tratamentos" },
                { label: "Método TAO", path: "/metodo-tao" },
                { label: "Blog", path: "/blog" },
                { label: "Contato", path: "/contato" },
              ].map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-sm text-background/60 hover:text-background transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-medium text-background mb-4 text-sm uppercase tracking-wider">Contato</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-background/60">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>Avenida Saturnino Rangel Mauro, 645 - Loja 01, Jardim da Penha, Vitória - ES, CEP 29060-770</span>
              </div>
              <a href="tel:+5527981915251" className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <Phone size={16} />
                <span>(27) 98191-5251</span>
              </a>
              <a href="https://instagram.com/clinicataiji" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors">
                <InstagramIcon size={16} />
                <span>@clinicataiji</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/40">
            Clínica Taiji © {new Date().getFullYear()} — Acupuntura em Vitória-ES
          </p>
          <Link href="/privacidade" className="text-xs text-background/40 hover:text-background/60 transition-colors">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}