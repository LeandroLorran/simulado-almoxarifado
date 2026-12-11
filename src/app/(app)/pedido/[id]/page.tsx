const pedido = {
  codigo: "#PED-0125",
  solicitante: "Pedro Almeida",
  status: "Aguardando",
  area: "Línguas",
  solicitacao: "20 nov. 2026",
  limite: "05 dez. 2026 (vencido)",
  descricao: "Materiais para as aulas de inglês do próximo semestre.",
};

const itens = [
  { nome: "Papel sulfite A4 (500 folhas)", unidade: "Pacote", quantidade: 10 },
  { nome: "Caneta esferográfica azul", unidade: "Caixa", quantidade: 2 },
];

const infos = [
  { rotulo: "Área", valor: pedido.area, cor: "" },
  { rotulo: "Data de solicitação", valor: pedido.solicitacao, cor: "" },
  { rotulo: "Data limite", valor: pedido.limite, cor: "text-red-600" },
];

const statusLista = ["Aguardando", "Confirmado", "Compra Solicitada", "Negado", "Cancelado", "Finalizado"];
const colunas = ["Item", "Unidade", "Quantidade"];

export default function Page() {
  return (
    <div>
      <div className="flex items-center gap-4">
        <h1 className="text-4xl font-bold">Pedido {pedido.codigo}</h1>
        <span className="bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full px-2.5 py-1">{pedido.status}</span>
      </div>
      <p className="text-xl mt-2 mb-8">Solicitado por {pedido.solicitante}</p>

      <div className="bg-white border border-[#adadb2] rounded-[10px] p-10 max-w-[889] flex flex-col gap-6">
        <div className="grid grid-cols-3 gap-6">
          {infos.map((i) => (
            <div key={i.rotulo}>
              <p className="text-sm font-bold text-slate-500">{i.rotulo}</p>
              <p className={`text-lg ${i.cor}`}>{i.valor}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-500">Descrição</p>
          <p className="text-lg">{pedido.descricao}</p>
        </div>

        <div className="border border-[#e2e8f0] rounded-xl overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#d9d9d9] text-xs text-slate-500">
              <tr>
                {colunas.map((c) => <th key={c} className="p-3 font-medium">{c}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {itens.map((i) => (
                <tr key={i.nome}>
                  <td className="p-3">{i.nome}</td>
                  <td className="p-3">{i.unidade}</td>
                  <td className="p-3">{i.quantidade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-end gap-4 flex-wrap">
          <label className="font-bold flex flex-col gap-2">
            Alterar status (administrador)
            <select defaultValue={pedido.status} className="border border-[#adadb2] rounded-[5px] h-[42] px-3 w-[260] font-normal">
              {statusLista.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <button className="bg-navy text-white font-bold rounded-lg h-12 px-6">Salvar status</button>
          <div className="flex gap-3 ml-auto">
            <button className="bg-navy text-white font-bold rounded-lg h-12 px-6">Editar pedido</button>
            <button className="bg-navy text-white font-bold rounded-lg h-12 px-6">Cancelar pedido</button>
          </div>
        </div>
        <p className="text-xs text-gray-500">Editar e cancelar (instrutor): somente com status Aguardando</p>
      </div>
    </div>
  );
}