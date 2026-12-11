export default function Page() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Alteração de senha</h1>
      <p className="text-xl mt-2 mb-8">Informe a senha atual e defina a nova senha</p>

      <form className="bg-white border border-[#adadb2] rounded-[10px] p-10 max-w-[889] flex flex-col gap-3">
        <label className="text-xl">Digite a senha atual</label>
        <input type="password" className="border border-[#adadb2] rounded-[5px] h-[42] px-3 mb-3" />
        <label className="text-xl">Digite a nova senha</label>
        <input type="password" className="border border-[#adadb2] rounded-[5px] h-[42] px-3 mb-3" />
        <label className="text-xl">Confirme a nova senha</label>
        <input type="password" className="border border-[#adadb2] rounded-[5px] h-[42] px-3 mb-3" />
        <div className="flex justify-end gap-5">
          <button type="reset" className="bg-navy text-white font-bold rounded-lg h-12 w-[167]">Limpar</button>
          <button className="bg-navy text-white font-bold rounded-lg h-12 w-[167]">Salvar</button>
        </div>
      </form>
    </div>
  );
}