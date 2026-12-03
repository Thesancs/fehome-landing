"use client";

import { useEffect, useRef, useState } from "react";
import { linkWhatsApp, oferta, slides } from "@/lib/content";
import { IconAlert, IconArrow, IconChat, IconKit, IconStar, IconTools, IconTruck } from "./Icons";

const giftIcons = { truck: IconTruck, kit: IconKit, tools: IconTools };
const stars = [
  { size: 40, style: { top: 24, left: "18%" } },
  { size: 56, style: { top: 80, right: "4%" } },
  { size: 34, style: { top: 300, left: "3%" } },
  { size: 44, style: { top: 470, right: "6%" } },
  { size: 28, style: { top: 520, left: "9%" } },
];

export default function HeroBanner() {
  const [atual, setAtual] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const reiniciar = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => setAtual((i) => (i + 1) % slides.length), 5500);
  };

  useEffect(() => {
    reiniciar();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const ir = (i: number) => {
    setAtual(i);
    reiniciar();
  };

  return (
    <section id="topo" className="banner" aria-label="Oferta de Natal FEHOME">
      <div className="banner-top">
        {stars.map((s, i) => (
          <span key={i} className="star" style={s.style}>
            <IconStar size={s.size} />
          </span>
        ))}
        <h1 className="banner-title">
          <span className="banner-value">{oferta.desconto}</span>
          <span className="banner-claim">
            de <b>desconto</b>
            <br />
            na compra de
            <br />
            <b>qualquer peça</b>
          </span>
        </h1>
        <p className="banner-sub">
          A gente trabalha com metal todo dia. Agora faz prateleira, sapateira e mesa com estrutura de aço, por um
          preço bem longe do móvel planejado.
        </p>
        <div className="pills">
          <div className="pill pill-dark">
            <IconAlert color="#E7A371" />
            <span>
              Promoção válida
              <br />
              até o dia <b>{oferta.validade}</b>
            </span>
          </div>
          <a className="pill pill-copper" href={linkWhatsApp()}>
            <IconChat size={36} width={1.8} />
            <span>
              Chame no <b>WhatsApp</b> e<br />
              ganhe {oferta.brinde}
            </span>
          </a>
        </div>
        <div className="gifts">
          {oferta.brindes.map((g) => {
            const Icon = giftIcons[g.icone];
            return (
              <div key={g.titulo} className="gift">
                <div className="gift-icon">
                  <Icon size="44%" color="#E7A371" width={1.5} />
                </div>
                <span className="gift-title">{g.titulo}</span>
                <span className="gift-value">
                  <s>{g.valor}</s> <b>GRÁTIS</b>
                </span>
              </div>
            );
          })}
        </div>
        <div className="banner-cta">
          <a className="btn btn-light" href="#colecao">
            Quero meu desconto <IconArrow color="#B87342" />
          </a>
          <small>
            Peças a partir de <b>{oferta.precoMinimo}</b> · Pix ou cartão
          </small>
        </div>
      </div>

      <div className="banner-photo">
        {slides.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.imagem}
            src={s.imagem}
            alt={s.alt}
            aria-hidden={i !== atual}
            style={{ opacity: i === atual ? 1 : 0, transform: `scale(${i === atual ? 1.06 : 1})` }}
          />
        ))}
        <div className="banner-fade" />
        <div className="natal">
          <span>
            Natal<i>.</i>
          </span>
          <span>FEHOME</span>
        </div>
        <div className="dots">
          {slides.map((_, i) => (
            <button key={i} className={i === atual ? "on" : ""} aria-label={`Ir para o slide ${i + 1}`} onClick={() => ir(i)}>
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
