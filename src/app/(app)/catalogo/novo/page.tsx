import React from "react";

export default function NovoCatalogo() {
  return (
    <div className="flex flex-col w-full h-full">
      <h3 className="font-bold text-5xl">Criação de item</h3>
      <p className="text-2xl mb-20">Preencha todos os campos</p>

      <form
        action=""
        className="flex flex-col gap-6 border border-[#E2E8F0] h-[50%] rounded-2xl pl-10 pt-10 mb-20"
      >
        <div className="flex flex-col gap-2 h-[20%]">
          <label htmlFor="" className="text-[22px]">
            {" "}
            Digite o nome do item
          </label>
          <input
            type="text"
            className="w-[95%] border border-[#E2E8F0] h-full"
          />
        </div>
        <div className="flex flex-col gap-2 h-[20%]">
          <label htmlFor="" className="text-[22px]">
            {" "}
            Selecione a unidade
          </label>
          <input
            type="text"
            className="w-[95%] border border-[#E2E8F0] h-full"
          />
        </div>
        <div className="flex flex-col gap-2 h-[20%]">
          <label htmlFor="" className="text-[22px]">
            {" "}
            Cole o link de referencia
          </label>
          <input
            type="text"
            className="w-[95%] border border-[#E2E8F0] h-full"
          />
        </div>
      </form>

      <div className="flex w-[95%] justify-end gap-5">
        <button
          type="reset"
          className="bg-[#16245A] text-white px-14 py-5 rounded-2xl hover:bg-[#2f49b1]"
        >
          Limpar
        </button>
        <button
          type="submit"
          className="bg-[#16245A] text-white px-14 py-5 rounded-2xl hover:bg-[#2f49b1]v"
        >
          Cadastrar
        </button>
      </div>
    </div>
  );
}
