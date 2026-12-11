import React from "react";


const usuarios = [
  { nome: "Dionathan", email: "dionathan@instituicao.edu.br", perfil:"Administrador", areas:"-", acoes:"Editar"},
  { nome: "Henrique", email: "henrique@instituicao.edu.br", perfil:"Administrador", areas:"-", acoes:"Editar"},
  { nome: "Ana Paula Ribeiro", email: "ana.ribeiro@instituicao.edu.br", perfil:"Instrutor", areas:"TI, Artes", acoes:"Editar"},
  { nome: "Carlos Henrique", email: "carlos.henrique@instituicao.edu.br", perfil:"Instrutor", areas:"-", acoes:"Editar"},
  
];




export default function UsuariosPage() {
  return (
    <div className="flex flex-col flex-1 pl-20 pt-40 pr-20">
      <div className="flex w-full justify-between mb-30">
        <h2 className="font-bold text-4xl">Listagem de usuários</h2>
        <button className="bg-[#16245A] px-20 py-5 text-white rounded-2xl font-bold">
          Novo usuário
        </button>
      </div>

      <div className="flex flex-col w-full h-[10%] gap-5 mb-20">
        <h3 className="font-bold">Filtro de usuário</h3>
        <input
          type="text"
          className="w-full h-full border border-[#B8BBBE] rounded-2xl pl-3 "
        />
      </div>

      <table className="w-full h-[50%] border-3 border-[#E2E8F0] ">
        <tr className="bg-[#D9D9D9] h-[10%]"> 
          <th>Nome</th>
          <th>E-mail institucional</th>
          <th>Perfil</th>
          <th>Áreas de atuação</th>
          <th>Ações</th>
        </tr>
        <tr className="border ">
            <td>Dionathan</td>
            <td>dionathan@instituicao.edu.br</td>
            <td>Administrador</td>
            <td>-</td>
            <td>Editar</td>
        </tr>
       
      </table>
    </div>
  );
}
