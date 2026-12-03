// Tudo que muda com frequência fica aqui: contato, oferta, produtos e perguntas.
// Os valores entre [COLCHETES] precisam ser preenchidos antes de publicar.

export const contato = {
  whatsapp: "[NUMERO]", // só números, com DDI e DDD. Ex.: 5519999999999
  instagram: "[PERFIL]",
  horario: "[HORÁRIO DE ATENDIMENTO]",
  razaoSocial: "[RAZÃO SOCIAL]",
  cnpj: "[00.000.000/0000-00]",
};

export const oferta = {
  desconto: "R$XX",
  validade: "[DD/MM]",
  brinde: "[BRINDE]",
  prazoEntrega: "[PRAZO]",
  regiaoEntrega: "[PRAZO E REGIÃO]",
  parcelas: "[N]",
  precoMinimo: "R$ 189,90",
  brindes: [
    { titulo: "Frete", valor: "R$ XX,XX", icone: "truck" },
    { titulo: "Kit de fixação", valor: "R$ XX,XX", icone: "kit" },
    { titulo: "Montagem", valor: "R$ XX,XX", icone: "tools" },
  ] as const,
};

export function linkWhatsApp(mensagem?: string) {
  const base = `https://wa.me/${contato.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export type Categoria = "PRATELEIRAS" | "SAPATEIRAS" | "MESAS";

export type Produto = {
  categoria: Categoria;
  selo: string;
  nome: string;
  uso: string;
  especificacao: string;
  preco: string;
  imagem: string;
  alt: string;
};

export const produtos: Produto[] = [
  {
    categoria: "PRATELEIRAS",
    selo: "NOVO",
    nome: "Prateleira Dupla em Aço Preto 80 cm FEHOME",
    uso: "Cabe ao lado do sofá, no corredor ou no escritório",
    especificacao: "Aço preto e madeira · 80 cm de largura",
    preco: "R$ 189,90",
    imagem: "/images/prateleira-dupla.jpg",
    alt: "Prateleira dupla com estrutura de aço preto e tampo e prateleiras de madeira",
  },
  {
    categoria: "SAPATEIRAS",
    selo: "NOVO",
    nome: "Sapateira-Banco em Aço Preto 80 cm FEHOME",
    uso: "Organiza os pares e serve de apoio para calçar",
    especificacao: "Estrutura tubular em aço · 80 cm de largura",
    preco: "R$ 229,90",
    imagem: "/images/sapateira.jpg",
    alt: "Sapateira com estrutura tubular de aço preto e quatro prateleiras de madeira",
  },
  {
    categoria: "MESAS",
    selo: "MADEIRA MACIÇA",
    nome: "Mesa em Madeira Maciça e Aço Preto FEHOME",
    uso: "Tampo de madeira maciça com cantos reforçados em aço",
    especificacao: "Pés em aço preto e tampo de madeira maciça · [MEDIDAS]",
    preco: "R$ 319,90",
    imagem: "/images/mesa-preta.jpg",
    alt: "Mesa com pés de aço preto e tampo de madeira maciça",
  },
];

export const filtros: { rotulo: string; categoria: Categoria | null }[] = [
  { rotulo: "Todos", categoria: null },
  { rotulo: "Prateleiras", categoria: "PRATELEIRAS" },
  { rotulo: "Sapateiras", categoria: "SAPATEIRAS" },
  { rotulo: "Mesas", categoria: "MESAS" },
];

export const slides = produtos.map((p) => ({ imagem: p.imagem, alt: p.alt }));

export const perguntas = [
  {
    q: "Balança? Aguenta peso?",
    a: "A estrutura é de aço e cada peça aguenta [PESO TESTADO]. Esse número vem de teste nosso, não de chute.",
  },
  {
    q: "Como sei se cabe no meu espaço?",
    a: "Cada produto tem a medida na página. Se ainda ficar na dúvida, manda no WhatsApp uma foto do espaço com a medida e a gente fala qual serve.",
  },
  {
    q: "Vem montado? É difícil montar?",
    a: "[CONFIRMAR: vem montado ou desmontado, tempo médio de montagem e se acompanha manual e ferragens].",
  },
  {
    q: "Qual o prazo de entrega?",
    a: "[PRAZO POR REGIÃO]. Assim que o pedido sai, você recebe o código de rastreio no WhatsApp.",
  },
  {
    q: "Quais as formas de pagamento?",
    a: "Pix ou cartão de crédito em até [N]x. [CONFIRMAR CONDIÇÕES].",
  },
  {
    q: "E se eu me arrepender?",
    a: "Você pode desistir em até 7 dias depois de receber, como prevê o Código de Defesa do Consumidor para compras on-line. [CONFIRMAR POLÍTICA DE DEVOLUÇÃO].",
  },
];
