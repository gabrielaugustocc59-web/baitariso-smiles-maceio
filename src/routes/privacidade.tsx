import { createFileRoute, Link } from "@tanstack/react-router";
import { clinic } from "@/lib/clinic";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | Baitariso Jacintinho" },
      { name: "description", content: "Como a Baitariso Jacintinho trata os dados enviados pelo site." },
      { property: "og:title", content: "Política de Privacidade | Baitariso Jacintinho" },
      { property: "og:description", content: "Como a Baitariso Jacintinho trata os dados enviados pelo site." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link to="/" className="text-sm font-semibold text-primary">← Voltar ao início</Link>
      <h1 className="mt-6 text-5xl font-semibold">Política de Privacidade</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>Este site pertence à {clinic.fullName}. Respeitamos sua privacidade e a Lei Geral de Proteção de Dados (LGPD).</p>
        <p>O formulário de agendamento não armazena seus dados neste site: as informações preenchidas (nome, telefone e tratamento de interesse) são usadas apenas para montar uma mensagem enviada por você mesmo ao WhatsApp da clínica.</p>
        <p>Os dados recebidos pelo WhatsApp são utilizados exclusivamente para contato e agendamento, e não são compartilhados com terceiros para fins comerciais.</p>
        <p>O mapa exibido no site é fornecido pelo Google Maps, que possui sua própria política de privacidade.</p>
        <p>Para dúvidas ou solicitações sobre seus dados, entre em contato pelo telefone {clinic.phoneDisplay}.</p>
      </div>
    </main>
  );
}
