import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, HeartHandshake, MapPin, MessageCircle, Phone, Clock, Route as RouteIcon, UserRound, Instagram, Sparkles } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Header, navItems } from "@/components/site/Header";
import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/site/Reveal";
import { WhatsIcon } from "@/components/site/WhatsIcon";
import { clinic, whatsappLink, defaultMessage } from "@/lib/clinic";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import implantes from "@/assets/implantes.jpg";
import proteses from "@/assets/proteses.jpg";
import ortodontia from "@/assets/ortodontia.jpg";
import limpeza from "@/assets/limpeza.jpg";
import geral from "@/assets/geral.jpg";
import alinhadores from "@/assets/alinhadores.jpg";
import avaliacao from "@/assets/avaliacao.jpg";

const title = "Dentista no Jacintinho, Maceió | Clínica Odontológica Baitariso";
const description =
  "Clínica Odontológica Baitariso – Unidade Jacintinho, em Maceió - AL. Implantes, próteses, aparelhos, alinhadores, limpeza e avaliação odontológica. Agende pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "dentista Jacintinho, clínica odontológica Maceió, implante dentário Maceió, aparelho ortodôntico Jacintinho, Baitariso" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "geo.region", content: "BR-AL" },
      { name: "geo.placename", content: "Maceió" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: clinic.fullName,
          telephone: `+${clinic.whatsapp}`,
          address: { "@type": "PostalAddress", streetAddress: "Rua Cleto Campelo", addressLocality: "Maceió", addressRegion: "AL", addressCountry: "BR" },
          areaServed: ["Jacintinho", "Maceió"],
        }),
      },
    ],
  }),
  component: Index,
});

const treatments = [
  { name: "Implantes dentários", img: implantes, text: "Opção para reposição de dentes perdidos, indicada após avaliação individual." },
  { name: "Próteses dentárias", img: proteses, text: "Soluções protéticas para devolver função e estética ao sorriso." },
  { name: "Aparelhos ortodônticos", img: ortodontia, text: "Tratamento para alinhar os dentes e ajustar a mordida." },
  { name: "Limpeza dental", img: limpeza, text: "Remoção de placa e tártaro como parte da rotina de prevenção." },
  { name: "Odontologia geral", img: geral, text: "Cuidados do dia a dia para manter a saúde bucal em dia." },
  { name: "Alinhadores", img: alinhadores, text: "Alternativa transparente e discreta para correção do alinhamento." },
  { name: "Avaliação odontológica", img: avaliacao, text: "O primeiro passo: entender suas necessidades e orientar o tratamento." },
];

const highlights = [
  { icon: HeartHandshake, title: "Atendimento atencioso", text: "Um ambiente acolhedor, com escuta e respeito em cada etapa da consulta." },
  { icon: UserRound, title: "Orientação individualizada", text: "Cada paciente recebe explicações claras sobre as opções indicadas para o seu caso." },
  { icon: MessageCircle, title: "Facilidade de contato", text: "Agende e tire dúvidas diretamente pelo WhatsApp, de forma prática." },
  { icon: RouteIcon, title: "Diferentes possibilidades", text: "Variedade de tratamentos odontológicos em uma única unidade, no Jacintinho." },
];

const faqs = [
  { q: "Como agendar?", a: "Você pode agendar pelo botão de WhatsApp ou preenchendo o formulário de agendamento nesta página. A equipe responderá para confirmar data e horário." },
  { q: "Quais tratamentos estão disponíveis?", a: "A unidade trabalha com implantes, próteses, aparelhos ortodônticos, alinhadores, limpeza, odontologia geral e avaliação. A disponibilidade de cada tratamento deve ser confirmada diretamente com a clínica." },
  { q: "Onde fica a clínica?", a: `A Baitariso – Unidade Jacintinho fica na ${clinic.address}. Veja o mapa na seção de localização.` },
  { q: "Como entrar em contato?", a: `Pelo WhatsApp ou telefone ${clinic.phoneDisplay}.` },
  { q: "Como funciona a avaliação?", a: "Na avaliação, o profissional examina sua saúde bucal, ouve suas necessidades e explica as possibilidades de tratamento. Informações sobre valores e duração são passadas pela clínica." },
];

const formSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100, "Nome muito longo"),
  phone: z.string().trim().regex(/^[\d\s()+-]{10,20}$/, "Informe um telefone válido com DDD"),
  treatment: z.string().min(1, "Escolha um tratamento"),
});

function SectionTag({ children }: { children: string }) {
  return <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-primary">{children}</p>;
}

function Index() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden bg-brand-soft pt-24 lg:pt-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-24">
            <div className="animate-rise">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-primary">
                <MapPin className="h-3.5 w-3.5" /> Jacintinho · Maceió - AL
              </p>
              <h1 className="text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
                Seu sorriso merece <em className="text-primary">cuidado especial.</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Encontre atendimento odontológico com atenção, cuidado e diferentes possibilidades de tratamento no Jacintinho.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5">
                  <WhatsIcon /> Agendar pelo WhatsApp
                </a>
                <a href="#tratamentos" className="inline-flex items-center justify-center gap-2 rounded-full border border-input bg-background px-7 py-4 font-semibold text-foreground transition hover:border-primary hover:text-primary">
                  Conhecer tratamentos <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            <div className="relative animate-rise [animation-delay:150ms]">
              <div className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-accent" aria-hidden="true" />
              <img src={hero} alt="Consultório odontológico moderno e iluminado" width={1600} height={900} fetchPriority="high" className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl lg:aspect-[5/6]" />
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="py-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <Reveal>
              <img src={about} alt="Ambiente de recepção acolhedor de clínica odontológica" loading="lazy" width={1200} height={900} className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
            </Reveal>
            <Reveal delay={100}>
              <SectionTag>Sobre a clínica</SectionTag>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Cuidando de sorrisos com atenção e dedicação.</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                A Clínica Odontológica Baitariso – Unidade Jacintinho oferece atendimento odontológico para quem busca cuidar da saúde bucal perto de casa, em Maceió.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Nosso compromisso é receber cada paciente com atenção, explicar com clareza as possibilidades de tratamento e tornar o contato com a clínica simples, desde o primeiro agendamento.
              </p>
              <a href="#agendamento" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">Solicitar atendimento <ArrowRight className="h-4 w-4" /></a>
            </Reveal>
          </div>
        </section>

        {/* TRATAMENTOS */}
        <section id="tratamentos" className="bg-brand-soft py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <SectionTag>Tratamentos</SectionTag>
              <h2 className="text-4xl font-semibold sm:text-5xl">Possibilidades para o seu sorriso</h2>
              <p className="mt-5 text-muted-foreground">Conheça os tratamentos da unidade. A disponibilidade de cada um deve ser confirmada com a clínica.</p>
            </Reveal>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {treatments.map((t, i) => (
                <Reveal key={t.name} delay={(i % 3) * 80} className={i === 6 ? "sm:col-span-2 lg:col-span-1" : ""}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="overflow-hidden">
                      <img src={t.img} alt={t.name} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="text-2xl font-semibold">{t.name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                      <a href={whatsappLink(`Olá! Gostaria de informações sobre ${t.name.toLowerCase()} na Baitariso Jacintinho.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                        <WhatsIcon className="h-4 w-4" /> Saber mais pelo WhatsApp
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section id="diferenciais" className="py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
              <Reveal>
                <SectionTag>Diferenciais</SectionTag>
                <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Um cuidado que começa no primeiro contato.</h2>
                <Sparkles className="mt-8 h-10 w-10 text-primary" aria-hidden="true" />
              </Reveal>
              <div className="grid gap-5 sm:grid-cols-2">
                {highlights.map((h, i) => (
                  <Reveal key={h.title} delay={i * 80}>
                    <div className="h-full rounded-3xl border border-border bg-card p-8 transition hover:border-primary/40">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary"><h.icon className="h-6 w-6" aria-hidden="true" /></span>
                      <h3 className="mt-6 text-2xl font-semibold">{h.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LOCALIZAÇÃO */}
        <section id="contato" className="bg-primary py-20 text-primary-foreground lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <Reveal>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] opacity-80">Localização</p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Estamos no Jacintinho, em Maceió!</h2>
              <ul className="mt-10 space-y-6">
                <li className="flex gap-4"><MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span>{clinic.address}</span></li>
                <li className="flex gap-4"><Phone className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><a href={`tel:+${clinic.whatsapp}`} className="hover:underline">{clinic.phoneDisplay}</a></li>
                <li className="flex gap-4"><Clock className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /><span>{clinic.hours || "Horário de atendimento a confirmar com a clínica"}</span></li>
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 font-semibold text-primary"><WhatsIcon /> Falar no WhatsApp</a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-primary-foreground/40 px-6 py-3.5 font-semibold">Como chegar</a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <iframe title="Mapa da Baitariso Jacintinho" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full rounded-[2rem] border-0 lg:h-full lg:min-h-[440px]" />
            </Reveal>
          </div>
        </section>

        <BookingSection />

        {/* FAQ */}
        <section id="faq" className="bg-brand-soft py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-5 lg:px-8">
            <Reveal className="text-center">
              <SectionTag>Dúvidas</SectionTag>
              <h2 className="text-4xl font-semibold sm:text-5xl">Perguntas frequentes</h2>
            </Reveal>
            <Accordion type="single" collapsible className="mt-12 space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`f${i}`} className="rounded-2xl border border-border bg-card px-6">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <span className="text-primary"><Logo /></span>
            <p className="mt-4 text-sm text-muted-foreground">Clínica Odontológica Baitariso – Unidade Jacintinho.</p>
          </div>
          <div className="text-sm">
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest">Contato</h3>
            <p className="text-muted-foreground">{clinic.address}</p>
            <a href={`tel:+${clinic.whatsapp}`} className="mt-2 block text-muted-foreground hover:text-primary">{clinic.phoneDisplay}</a>
            <p className="mt-2 text-muted-foreground">{clinic.hours || "Horário a confirmar"}</p>
          </div>
          <nav aria-label="Rodapé" className="text-sm">
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest">Navegação</h3>
            <ul className="space-y-2">
              {navItems.map((n) => <li key={n.href}><a href={n.href} className="text-muted-foreground hover:text-primary">{n.label}</a></li>)}
            </ul>
          </nav>
          <div className="text-sm">
            <h3 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest">Links</h3>
            <ul className="space-y-2">
              {clinic.instagram && <li><a href={clinic.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"><Instagram className="h-4 w-4" /> Instagram</a></li>}
              <li><Link to="/privacidade" className="text-muted-foreground hover:text-primary">Política de privacidade</Link></li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-muted-foreground lg:px-8">© {new Date().getFullYear()} Baitariso Jacintinho. Todos os direitos reservados.</p>
      </footer>

      <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp" className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl transition hover:scale-110">
        <WhatsIcon className="h-7 w-7" />
      </a>
    </div>
  );
}

function BookingSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = formSchema.safeParse({ name: fd.get("name"), phone: fd.get("phone"), treatment: fd.get("treatment") });
    if (!r.success) {
      const errs: Record<string, string> = {};
      for (const issue of r.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const msg = `Olá! Gostaria de solicitar um atendimento na Baitariso Jacintinho.\n\nNome: ${r.data.name}\nTelefone: ${r.data.phone}\nTratamento de interesse: ${r.data.treatment}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };
  const field = "mt-2 w-full rounded-2xl border border-input bg-background px-5 py-4 text-base outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/30";
  return (
    <section id="agendamento" className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <SectionTag>Agendamento</SectionTag>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Solicite seu atendimento.</h2>
          <p className="mt-6 text-lg text-muted-foreground">Preencha os dados abaixo e continue a conversa pelo WhatsApp com a mensagem já pronta.</p>
        </Reveal>
        <Reveal delay={100}>
          <form noValidate onSubmit={onSubmit} className="rounded-[2rem] border border-border bg-card p-7 shadow-xl sm:p-10">
            <label className="block text-sm font-semibold">Nome
              <input name="name" autoComplete="name" maxLength={100} className={field} aria-invalid={!!errors["name"]} />
            </label>
            {errors["name"] && <p role="alert" className="mt-1 text-sm text-destructive">{errors["name"]}</p>}
            <label className="mt-5 block text-sm font-semibold">Telefone
              <input name="phone" type="tel" autoComplete="tel" maxLength={20} placeholder="(82) 90000-0000" className={field} aria-invalid={!!errors["phone"]} />
            </label>
            {errors["phone"] && <p role="alert" className="mt-1 text-sm text-destructive">{errors["phone"]}</p>}
            <label className="mt-5 block text-sm font-semibold">Tratamento de interesse
              <select name="treatment" defaultValue="" className={field} aria-invalid={!!errors["treatment"]}>
                <option value="" disabled>Selecione</option>
                {treatments.map((t) => <option key={t.name}>{t.name}</option>)}
                <option>Ainda não sei</option>
              </select>
            </label>
            {errors["treatment"] && <p role="alert" className="mt-1 text-sm text-destructive">{errors["treatment"]}</p>}
            <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5">
              <WhatsIcon /> Solicitar atendimento
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
