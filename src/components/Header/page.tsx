import React from "react";
import Link from "next/link";
import {
  Package,
  LayoutGrid,
  CirclePlus,
  PackagePlus,
  UserRoundPlus,
  UsersRound,
  UserRound,
  LockKeyhole,
} from "lucide-react";

type HeaderProps = {
  nome: string;
  perfil: "ADMINISTRADOR" | "INSTRUTOR";
};

function Item({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-3 text-white font-bold text-base hover:opacity-80">
      {icon}
      {children}
    </Link>
  );
}

export default function Header({ nome, perfil }: HeaderProps) {
  const isAdmin = perfil === "ADMINISTRADOR";

  return (
    <aside className="h-full w-[15%] bg-[#16245A] flex flex-col px-[53] pt-[49] pb-6">
      <div className="flex items-center gap-2 text-white font-bold text-base">
        <Package size={24} />
        Almoxarifado
      </div>

      <nav className="flex flex-col gap-[34] mt-[90]">
        <Item href="/dashboard" icon={<LayoutGrid size={24} />}>Dashboard</Item>
        <Item href="/pedido" icon={<CirclePlus size={24} />}>Pedidos</Item>
        <Item href="/catalogo" icon={<PackagePlus size={24} />}>Catálogo de Items</Item>
        <Item href="/senha" icon={<LockKeyhole size={24} />}>Alterar senha</Item>
        {isAdmin && (
          <>
            <Item href="/usuarios/novo" icon={<UserRoundPlus size={24} />}>Cadastro de Usuários</Item>
            <Item href="/usuarios" icon={<UsersRound size={24} />}>Listagem de Usuários</Item>
          </>
        )}
      </nav>

      <div className="mt-auto -ml-7 flex items-center gap-3 text-white">
        <div className="relative">
          <UserRound size={44} />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 border-2 border-navy" />
        </div>
        <div className="flex flex-col">
          <p className="font-bold text-base">{nome}</p>
          <p className="font-bold text-[13px]">{isAdmin ? "Administrador" : "Instrutor"}</p>
        </div>
      </div>
    </aside>
  );
}