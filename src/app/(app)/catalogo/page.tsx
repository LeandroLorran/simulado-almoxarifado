import Link from "next/link";
import React from "react";

const colunas = ["Codigo", "Nome do item", "Unidade", "Link de referência"];

const items = [
  {
    codigo: "#PED-0128",
    solicitante: "Papel sulfite A4 (500 folhas)",
    area: "Pacote",
    link: "www.loja.com/papel-a4",
  },
  {
    codigo: "#PED-0129",
    solicitante: "Caneta esferográfica azul",
    area: "Caixa",
    link: "www.loja.com/caneta-azul",
  },
  {
    codigo: "#PED-0130",
    solicitante: "Fita adesiva transparente",
    area: "Unidade",
    link: "www.loja.com/fita",
  },
  {
    codigo: "#PED-0131",
    solicitante: "Cabo HDMI 2 metros",
    area: "Unidade",
    link: "www.loja.com/cabo-hdmi",
  },
];

export default function CatalogoPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex w-full h-[8%] justify-between mb-20">
        <h2 className="text-5xl font-bold">Catálogo de items</h2>
        <Link href="/catalogo/novo" className="bg-[#16245A] text-white w-[20%] rounded-2xl flex items-center justify-center">
          Novo item
        </Link>
      </div>

      <div className="flex flex-col w-full h-[10%] mb-18">
        <h3 className="font-bold">Filtro de item</h3>
        <input
          type="text"
          className="w-full h-full border border-[#B8BBBE] rounded-2xl"
        />
      </div>
      <div />

      <div className="border border-[#e2e8f0] rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#d9d9d9] text-xs text-slate-500">
            <tr>
              {colunas.map((c) => (
                <th key={c} className="p-3 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            {items.map((p) => (
              <tr key={p.codigo}>
                <td className="p-3">{p.codigo}</td>
                <td className="p-3">{p.solicitante}</td>
                <td className="p-3">{p.area}</td>
                <td className="p-3">{p.link}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
