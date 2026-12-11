import React from "react";

export default function NovoUsuariosPage() {
  return (
    <div className="flex flex-col flex-1 pl-20 pt-20">
      <h2 className="text-3xl font-bold mb-3">Cadastro de usuário</h2>
      <p className="text-[18px] mb-20">Preencha todos os campos</p>

      <div className="border border-[#AEAEB2] rounded-2xl w-[70%] h-[60%] pt-10">
        <form action="" className="flex flex-col gap-17 w-full h-full px-20">
          <div className="w-full h-[10%]">
            <label htmlFor="">Nome completo</label>
            <input
              type="text"
              name="nome"
              id="nome"
              required
              className="w-full h-full border border-[#AEAEB2] rounded-[8]"
            />
          </div>

          <div className="w-full h-[10%]">
            <label htmlFor="">E-mail institucional</label>
            <input
              type="text"
              name="email"
              id="email"
              required
              className="w-full h-full border border-[#AEAEB2] rounded-[8]"
            />
          </div>

          <div className="flex items-center justify-between w-full h-[10%]">
            <div className="w-[40%] h-full">
              <label htmlFor="">Senha</label>
              <input
                type="password"
                name="senha"
                id="senha"
                className="w-full h-full border border-[#AEAEB2] rounded-[8]"
                required
              />
            </div>

            <div className="flex w-[40%] h-full">
              <label htmlFor="">Perfil de acesso</label>
              <select
                name=""
                id=""
                className="w-full h-full border border-[#AEAEB2] rounded-[8]"
                required
              >
                <option value="default">Escolha um</option>
                <option value="1">Instrutor</option>
                <option value="2">Administrador</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col w-full h-[10%]">
            <h3>Áreas de atuação do instrutor</h3>

            <div className="w-full flex justify-between">
              <div className="flex w-[10%] h-full gap-3">
                <button className="h-full w-[25%] border border-[#AEAEB2] rounded-[6]"></button>
                <p>TI</p>
              </div>
              <div className="flex w-[10%] h-full gap-3">
                <button className="h-full w-[25%] border border-[#AEAEB2] rounded-[6]"></button>
                <p>Artes</p>
              </div>
              <div className="flex w-[10%] h-full gap-3">
                <button className="h-full w-[25%] border border-[#AEAEB2] rounded-[6]"></button>
                <p>Moda</p>
              </div>
              <div className="flex w-[10%] h-full gap-3">
                <button className="h-full w-[25%] border border-[#AEAEB2] rounded-[6]"></button>
                <p>Línguas</p>
              </div>
              <div className="flex w-[10%] h-full gap-3">
                <button className="h-full w-[25%] border border-[#AEAEB2] rounded-[6]"></button>
                <p>Saúde</p>
              </div>
            </div>
          </div>

          <div className="flex gap-10 justify-end w-full h-[10%] ">
            <button type="reset" className="h-full bg-[#16245A] w-[15%] text-white rounded-2xl hover:bg-[#304cb9]">Limpar</button>
            <button type="submit" className="h-full bg-[#16245A] w-[15%] text-white rounded-2xl hover:bg-[#304cb9]">Cadastrar</button>
          </div>
        </form>
      </div>
    </div>
  );
}
