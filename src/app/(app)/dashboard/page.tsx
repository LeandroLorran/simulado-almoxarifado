const periodos = ["Dia", "Semana", "Mês", "Ano"];
const periodoAtivo = "Mês";

const cards = [
  { titulo: "Total de pedidos", valor: 25 },
  { titulo: "Pedidos Confirmados", valor: 5 },
  { titulo: "Pedidos em atrasos", valor: 2 },
  { titulo: "Pedidos Aguardando", valor: 11 },
];

const pedidos = [
  { codigo: "#PED-0128", solicitante: "Ana Paula Ribeiro", area: "TI", prazo: "30 nov. 2026", status: "Finalizado" },
  { codigo: "#PED-0127", solicitante: "Carlos Henrique", area: "Moda", prazo: "04 dez. 2026", status: "Confirmado" },
  { codigo: "#PED-0125", solicitante: "Pedro Almeida", area: "Línguas", prazo: "05 dez. 2026", status: "Atraso" },
  { codigo: "#PED-0124", solicitante: "Fernanda Lima", area: "Saúde", prazo: "01 dez. 2026", status: "Aguardando" },
];

const colunas = ["Código", "Solicitante", "Área", "Prazo", "Status"];

export default function DashboardPage() {
  return (
    <div className="w-full h-full pt-30 px-20">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          {periodos.map((p) => (
            <button
              key={p}
              className={`rounded-lg w-20 h-9 text-sm font-bold border border-[#adadb2] ${
                p === periodoAtivo ? "bg-navy text-white" : "text-navy"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-8 mb-12">
        {cards.map((c) => (
          <div key={c.titulo} className="bg-[#d9d9d9] border border-[#b8bbbe] rounded-[10px] h-[150] px-7 flex flex-col justify-center">
            <p>{c.titulo}</p>
            <p className="text-4xl font-bold">{c.valor}</p>
          </div>
        ))}
      </div>

      <div className="border border-[#e2e8f0] rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#d9d9d9] text-xs text-slate-500">
            <tr>
              {colunas.map((c) => (
                <th key={c} className="p-3 font-medium">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            {pedidos.map((p) => (
              <tr key={p.codigo}>
                <td className="p-3">{p.codigo}</td>
                <td className="p-3">{p.solicitante}</td>
                <td className="p-3">{p.area}</td>
                <td className={`p-3 ${p.status === "Atraso" ? "text-red-600" : ""}`}>{p.prazo}</td>
                <td className={`p-3 ${p.status === "Atraso" ? "text-red-600" : ""}`}>{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}