import Image from "next/image";
import Collection from "@/components/Collection";
import HeroBanner from "@/components/HeroBanner";
import { IconCart, IconChat, IconFactory, IconSearch, IconShelf, IconTruck } from "@/components/Icons";
import { contato, linkWhatsApp, oferta, perguntas } from "@/lib/content";

const problemas = [
  { titulo: "Sapatos na entrada", texto: "A sapateira-banco organiza os pares e ainda serve de apoio para calçar." },
  { titulo: "Canto vazio sem função", texto: "A prateleira dupla cabe ao lado do sofá, no corredor ou no escritório." },
  { titulo: "Mesa que aguenta o uso", texto: "Tampo de madeira maciça sobre pés de aço, para comer, trabalhar ou estudar." },
];

const comparacao = [
  { item: "Estrutura", mdf: "Chapa de madeira prensada", fehome: "Aço pintado" },
  { item: "Umidade", mdf: "Pode inchar e descascar", fehome: "Aço não incha" },
  { item: "Visual", mdf: "Fechado e pesado", fehome: "Aberto, deixa o ambiente mais leve" },
];

const passos = [
  { titulo: "Escolha a peça", texto: 'Confira a medida e toque em "Quero esta".' },
  { titulo: "Feche pelo WhatsApp", texto: "A conversa abre com o produto já escrito. Você pergunta o que quiser e paga no Pix ou no cartão." },
  { titulo: "Receba em casa", texto: `Quando o pedido sai, mandamos o código de rastreio. Prazo: ${oferta.prazoEntrega}.` },
];

export default function Home() {
  const instagram = `https://instagram.com/${contato.instagram}`;

  return (
    <main>
      <div className="topbar">
        <strong>NATAL FEHOME</strong>
        <span>
          {oferta.desconto.replace("R$", "R$ ")} de desconto em qualquer peça · até {oferta.validade}
        </span>
        <a href="#colecao">Ver preços</a>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a href="#topo" className="header-logo" aria-label="FEHOME, início">
            <Image src="/images/fehome-logo.png" alt="FEHOME" width={138} height={36} priority />
          </a>
          <nav className="header-nav" aria-label="Principal">
            <a href="#colecao">Prateleiras</a>
            <a href="#colecao">Sapateiras</a>
            <a href="#colecao">Mesas</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <div className="header-icons">
            <button className="icon-btn" aria-label="Buscar">
              <IconSearch />
            </button>
            <button className="icon-btn" aria-label="Carrinho">
              <IconCart />
            </button>
          </div>
        </div>
      </header>

      <HeroBanner />

      <section className="benefits">
        <div className="container benefits-grid">
          <div className="benefit">
            <IconShelf color="#B87342" />
            <div>
              <strong>Estrutura em aço</strong>
              <span>Não incha com umidade como o MDF</span>
            </div>
          </div>
          <div className="benefit">
            <IconFactory color="#B87342" />
            <div>
              <strong>Direto de quem fabrica</strong>
              <span>Uma marca da Glass Metal</span>
            </div>
          </div>
          <div className="benefit">
            <IconChat size={28} color="#B87342" width={1.8} />
            <div>
              <strong>Dúvida na medida?</strong>
              <span>Pergunta no WhatsApp</span>
            </div>
          </div>
          <div className="benefit">
            <IconTruck color="#B87342" />
            <div>
              <strong>Entrega com rastreio</strong>
              <span>{oferta.regiaoEntrega}</span>
            </div>
          </div>
        </div>
      </section>

      <Collection />

      <section className="section bg-gray">
        <div className="container stack" style={{ gap: 40 }}>
          <div className="stack" style={{ gap: 12, maxWidth: 720 }}>
            <span className="eyebrow">PARA O SEU ESPAÇO</span>
            <h2 className="h2">Sapato espalhado na entrada, canto vazio na sala. Dá para resolver.</h2>
            <p className="lead">
              Quase sempre o problema é onde guardar. Uma peça no lugar certo tira as coisas do chão e a casa já parece
              outra.
            </p>
          </div>
          <div className="grid-cards">
            {problemas.map((p, i) => (
              <div key={p.titulo} className="pcard">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
          <a className="btn btn-dark" href="#colecao" style={{ alignSelf: "flex-start" }}>
            Ver as peças com desconto
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container stack" style={{ gap: 32, maxWidth: 980 }}>
          <div className="stack" style={{ gap: 12 }}>
            <span className="eyebrow">POR QUE AÇO</span>
            <h2 className="h2">A gente usa aço porque ele aguenta o dia a dia da casa.</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }}>Item</span>
                  </th>
                  <th scope="col">Móvel comum de MDF</th>
                  <th scope="col" className="us">
                    FEHOME
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparacao.map((c) => (
                  <tr key={c.item}>
                    <th scope="row">{c.item}</th>
                    <td>{c.mdf}</td>
                    <td className="us">{c.fehome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-gray">
        <div className="container stack" style={{ gap: 36 }}>
          <div className="stack" style={{ gap: 12 }}>
            <span className="eyebrow">COMO COMPRAR</span>
            <h2 className="h2">Comprar leva três passos</h2>
          </div>
          <div className="grid-cards">
            {passos.map((p, i) => (
              <div key={p.titulo} className="step">
                <span className={`step-n${i === passos.length - 1 ? " copper" : ""}`}>{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section origin">
        <div className="container origin-inner">
          <div className="origin-text">
            <span className="eyebrow light">FEHOME · GLASS METAL</span>
            <h2 className="h2">Quem faz o seu móvel é uma metalúrgica de verdade.</h2>
            <p>
              A FEHOME é a marca de casa da Glass Metal. A gente já fazia estrutura metálica, peça em metal e vidro e
              pintura. Um dia resolveu usar isso em móvel. Aqui, estrutura e acabamento vêm antes do enfeite.
            </p>
          </div>
          <div className="pillars">
            <div className="pillar">
              <strong>Fé</strong>
              <span>A coragem de construir.</span>
            </div>
            <div className="pillar">
              <strong>Ferro</strong>
              <span>Resistência e estrutura.</span>
            </div>
            <div className="pillar">
              <strong>Home</strong>
              <span>Onde a vida acontece.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="duvidas" className="section">
        <div className="container faq stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 10 }}>
            <span className="eyebrow">DÚVIDAS</span>
            <h2 className="h2">Perguntas frequentes</h2>
          </div>
          <div className="faq-list">
            {perguntas.map((q) => (
              <details key={q.q}>
                <summary>
                  {q.q}
                  <span className="faq-plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="section cta">
        <div className="container cta-inner">
          <div className="cta-text">
            <span className="eyebrow light">OFERTA DE NATAL VÁLIDA ATÉ {oferta.validade}</span>
            <h2 className="h2">Não sabe qual peça cabe? Manda uma foto.</h2>
            <p>Fotografa o canto, manda a medida e a gente diz qual peça encaixa. Perguntar não obriga a comprar.</p>
          </div>
          <div className="cta-buttons">
            <a className="btn btn-copper" href={linkWhatsApp()}>
              <IconChat /> Chamar no WhatsApp
            </a>
            <a className="btn btn-outline" href={instagram}>
              Instagram
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-cols">
            <div className="footer-brand">
              <Image src="/images/fehome-logo.png" alt="FEHOME" width={130} height={34} />
              <span>UMA MARCA DA GLASS METAL</span>
            </div>
            <div className="footer-col">
              <span>COMPRA</span>
              <a href="#colecao">Coleção</a>
              <a href="#duvidas">Entrega e frete</a>
              <a href="#duvidas">Trocas e devoluções</a>
            </div>
            <div className="footer-col">
              <span>ATENDIMENTO</span>
              <a href={linkWhatsApp()}>WhatsApp</a>
              <a href={instagram}>Instagram</a>
              <span style={{ fontWeight: 400, letterSpacing: 0, fontSize: 14, color: "#cfcfcf" }}>{contato.horario}</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} FEHOME · {contato.razaoSocial} · CNPJ {contato.cnpj}
            </span>
            <span>Design que transforma. Preço que aproxima.</span>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={linkWhatsApp()} aria-label="Falar no WhatsApp">
        <IconChat size={26} />
      </a>
    </main>
  );
}
