import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { whatsappLink, defaultMessage } from "@/lib/clinic";

export const navItems = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <a href="#inicio" aria-label="Baitariso Jacintinho — início" className="text-primary"><Logo /></a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {navItems.map((i) => (
            <a key={i.href} href={i.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">{i.label}</a>
          ))}
        </nav>
        <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg lg:inline-flex">
          Agendar consulta
        </a>
        <button type="button" className="rounded-full p-2 text-foreground lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu móvel" className="border-t border-border bg-background px-5 pb-6 lg:hidden">
          {navItems.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-lg font-medium">{i.label}</a>
          ))}
          <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="mt-5 flex justify-center rounded-full bg-primary px-5 py-3.5 font-semibold text-primary-foreground">Agendar consulta</a>
        </nav>
      )}
    </header>
  );
}
