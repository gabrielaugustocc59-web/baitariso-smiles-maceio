// Dados de contato editáveis — confirmar com a administração antes de publicar.
export const clinic = {
  name: "Baitariso",
  unit: "Unidade Jacintinho",
  fullName: "Clínica Odontológica Baitariso – Unidade Jacintinho",
  address: "Rua Cleto Campelo, Jacintinho, Maceió - AL", // número e CEP a confirmar
  mapQuery: "Rua Cleto Campelo, Jacintinho, Maceió - AL",
  phoneDisplay: "(82) 99184-5695",
  whatsapp: "5582991845695", // somente números, com DDI 55
  hours: "", // ex.: "Seg a Sex, 8h às 18h" — vazio exibe "Horário a confirmar"
  instagram: "", // ex.: "https://instagram.com/perfil" — vazio oculta o link
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${clinic.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const defaultMessage = "Olá! Gostaria de agendar um atendimento na Baitariso Jacintinho.";
