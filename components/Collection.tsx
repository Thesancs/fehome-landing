"use client";

import Image from "next/image";
import { useState } from "react";
import { filtros, linkWhatsApp, oferta, produtos, type Categoria } from "@/lib/content";
import { IconCheck } from "./Icons";

export default function Collection() {
  const [filtro, setFiltro] = useState<Categoria | null>(null);
  const lista = produtos.filter((p) => !filtro || p.categoria === filtro);

  return (
    <section id="colecao" className="section">
      <div className="container stack" style={{ gap: 40 }}>
        <div className="collection-head">
          <div className="stack" style={{ gap: 10 }}>
            <span className="eyebrow">OFERTA DE NATAL · ATÉ {oferta.validade}</span>
            <h2 className="h2">Qual canto da sua casa precisa de ajuda?</h2>
            <p className="lead">Toda peça tem estrutura de aço. A madeira entra nas prateleiras e nos tampos.</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar">
            {filtros.map((f) => (
              <button
                key={f.rotulo}
                className={`filter${filtro === f.categoria ? " on" : ""}`}
                aria-pressed={filtro === f.categoria}
                onClick={() => setFiltro(f.categoria)}
              >
                {f.rotulo}
              </button>
            ))}
          </div>
        </div>

        <div className="products">
          {lista.map((p) => (
            <article key={p.nome} className="card">
              <div className="card-media">
                <Image src={p.imagem} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 400px" />
                <span className="badge">{p.selo}</span>
              </div>
              <div className="card-body">
                <span className="card-cat">{p.categoria}</span>
                <h3 className="card-name">{p.nome}</h3>
                <span className="card-spec">{p.especificacao}</span>
                <span className="card-use">
                  <IconCheck color="#B87342" />
                  {p.uso}
                </span>
                <span className="card-price">{p.preco}</span>
                <span className="card-pay">no Pix ou em até {oferta.parcelas}x no cartão</span>
                <a className="btn btn-dark" href={linkWhatsApp(`Olá! Quero a ${p.nome} (${p.preco}).`)}>
                  Quero esta
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="note">Medidas aproximadas.</p>
      </div>
    </section>
  );
}
