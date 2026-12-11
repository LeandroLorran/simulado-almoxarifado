import Link from "next/link";

const areas = ["TI", "Artes", "Moda", "Línguas", "Saúde"];
const statusLista = ["Aguardando", "Confirmado", "Compra Solicitada", "Negado", "Cancelado", "Finalizado"];

const cores: Record<string, string> = {
  Aguardando: "bg-yellow-100 text-yellow-800",
  Confirmado: "bg-blue-100 text-blue-800",
  "Compra Solicitada": "bg-purple-100 text-purple-800",
  Negado: "bg-red-100 text-red-700",
  Cancelado: "bg-gray-200 text-gray-600",
  Finalizado: "bg-green-100 text-green-700",
};

const pedidos = [
  { codigo: "#PED-0128", solicitante: "Ana Paula Ribeiro", area: "TI", prazo: "30 nov. 2026", status: "Finalizado" },
  { codigo: "#PED-0127", solicitante: "Carlos Henrique", area: "Moda", prazo: "04 dez. 2026", status: "Confirmado" },
  { codigo: "#PED-0126", solicitante: "Marcos Silva", area: "Artes", prazo: "12 dez. 2026", status: "Compra Solicitada" },
  { codigo: "#PED-0125", solicitante: "Pedro Almeida", area: "Línguas", prazo: "05 dez. 2026", status: "Aguardando" },
  { codigo: "#PED-0124", solicitante: "Fernanda Lima", area: "Saúde", prazo: "20 dez. 2026", status: "Negado" },
];

const colunas = ["Código", "Solicitante", "Área", "Prazo", "Status", "Ações"];

export default function Page() {
  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Pedidos</h1>
        <Link href="/pedido/novo" className="bg-[#16245A] text-white font-bold rounded-lg h-12 w-[235] flex items-center justify-center">
          Novo pedido
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-10">
        <label className="font-bold flex flex-col gap-2">
          Área de atuação
          <select className="border border-[#b8bbbe] rounded-md h-10 px-3 font-normal">
            <option>Todas</option>
            {areas.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label className="font-bold flex flex-col gap-2">
          Status
          <select className="border border-[#b8bbbe] rounded-md h-10 px-3 font-normal">
            <option>Todos</option>
            {statusLista.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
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
                <td className="p-3">{p.prazo}</td>
                <td className="p-3">
                  <span className={`text-xs font-bold rounded-full px-2.5 py-1 ${cores[p.status]}`}>{p.status}</span>
                </td>
                <td className="p-3">
                  <Link href="/pedido/1" className="text-blue-700 underline">Ver detalhes</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}