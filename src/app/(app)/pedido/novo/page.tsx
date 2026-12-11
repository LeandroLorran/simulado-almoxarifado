const areas = ["TI", "Artes", "Moda", "Línguas", "Saúde"];
const catalogo = ["Papel sulfite A4 (500 folhas)", "Caneta esferográfica azul", "Fita adesiva transparente", "Cabo HDMI 2 metros"];
const itensDoPedido = [
  { item: "Papel sulfite A4 (500 folhas)", quantidade: 10 },
  { item: "Caneta esferográfica azul", quantidade: 2 },
];

const campo = "border border-[#adadb2] rounded-[5px] h-[42px] px-3";

export default function Page() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Novo pedido</h1>
      <p className="text-xl mt-2 mb-8">Preencha os dados e adicione os itens</p>

      <form className="bg-white border border-[#adadb2] rounded-[10px] p-10 max-w-[889px] flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-6 mb-3">
          <label className="flex flex-col gap-2 text-xl">
            Selecione a área
            <select className={`${campo} text-base`}>
              {areas.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xl">
            Data limite de atendimento
            <input type="date" className={`${campo} text-base`} />
          </label>
        </div>

        <label className="text-xl">Descrição do pedido</label>
        <textarea rows={3} className="border border-[#adadb2] rounded-[5px] p-3 mb-3" />

        <label className="text-xl">Itens do pedido</label>
        {itensDoPedido.map((it) => (
          <div key={it.item} className="flex gap-4 items-center">
            <select defaultValue={it.item} className={`${campo} flex-1`}>
              {catalogo.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input type="number" defaultValue={it.quantidade} className={`${campo} w-[120px]`} />
            <span className="text-red-600 text-sm">Remover</span>
          </div>
        ))}
        <button type="button" className="border border-navy text-navy font-bold rounded-lg h-10 w-[190px] mb-3">
          + Adicionar item
        </button>

        <div className="flex justify-end gap-5">
          <button type="reset" className="bg-navy text-white font-bold rounded-lg h-12 w-[167px]">Limpar</button>
          <button className="bg-navy text-white font-bold rounded-lg h-12 w-[167px]">Criar pedido</button>
        </div>
      </form>
    </div>
  );
}