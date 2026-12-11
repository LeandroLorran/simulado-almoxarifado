import Link from "next/link";
import { prisma } from "@/lib/prisma";

const usuarios = [
  { nome: "Dionathan", email: "dionathan@instituicao.edu.br", perfil: "Administrador", areas: "-" },
  { nome: "Henrique", email: "henrique@instituicao.edu.br", perfil: "Administrador", areas: "-" },
  { nome: "Ana Paula Ribeiro", email: "ana.ribeiro@instituicao.edu.br", perfil: "Instrutor", areas: "TI, Artes" },
  { nome: "Carlos Henrique", email: "carlos.henrique@instituicao.edu.br", perfil: "Instrutor", areas: "Moda" },
];

const colunas = ["Nome", "E-mail institucional", "Perfil", "Áreas de atuação", "Ações"];

export default async function Page() {

  const users = await prisma.user.findMany();
  const areas = await prisma.areas.findMany();

  
  return (
    <div>
      <div className="flex justify-between items-center mb-14">
        <h1 className="text-4xl font-bold">Listagem de usuários</h1>
        <Link href="/usuarios/novo" className="bg-[#16245A] text-white font-bold rounded-lg h-12 w-[235] flex items-center justify-center">
          Novo usuário
        </Link>
      
      </div>

      <div className="border border-[#e2e8f0] rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#d9d9d9] text-xs text-slate-500">
            <tr>
              {colunas.map((c) => <th key={c} className="p-3 font-medium">{c}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            {users.map((u) => (
              <tr key={u.email}>
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3">{u.banned ? "Sim" : "-"}</td>
                <td className="p-3 text-blue-700 underline">
                  <Link href={`/usuarios/1`}>Ver detalhes</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}