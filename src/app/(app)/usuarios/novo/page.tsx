import { criarUsuario } from "./actions"


const areas = ["TI", "Artes", "Moda", "Línguas", "Saúde"];
const perfis = ["Instrutor", "Administrador"];
const campo = "border border-[#adadb2] rounded-[5px] h-[42px] px-3";

export default function Page() {


  return (
    <div>
      <h1 className="text-4xl font-bold">Cadastro de usuário</h1>
      <p className="text-xl mt-2 mb-8">Preencha todos os campos</p>

      <form action={criarUsuario} className="bg-white border border-[#adadb2] rounded-[10px] p-10 max-w-[889] flex flex-col gap-3">
        <label className="text-xl">Nome completo</label>
        <input className={`${campo} mb-3`} name="nome" />
        <label className="text-xl">E-mail institucional</label>
        <input type="email" className={`${campo} mb-3`} name="email"/>

        <div className="grid grid-cols-2 gap-6 mb-3">
          <label className="flex flex-col gap-2 text-xl">
            Senha
            <input type="password" name="senha" className={campo} />
          </label>
          <label className="flex flex-col gap-2 text-xl">
            Perfil de acesso
            <select className={`${campo} text-base`}>
              {perfis.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
        </div>

        <p className="text-xl">Áreas de atuação do instrutor</p>
        <div className="flex gap-8 mb-3 text-lg">
          {areas.map((a) => (
            <label key={a} className="flex items-center gap-2">
              <input type="checkbox" className="size-5" /> {a}
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-5">
          <button type="reset" className="bg-[#16245A] text-white font-bold rounded-lg h-12 w-[167]">Limpar</button>
          <button type="submit" className="bg-[#16245A] text-white font-bold rounded-lg h-12 w-[167]">Cadastrar</button>
        </div>
      </form>
    </div>
  );
}

