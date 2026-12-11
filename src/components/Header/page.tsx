import React from "react";
import { Package, LayoutGrid, CirclePlus, PackagePlus, UserRoundPlus, UsersRound, UserRound } from "lucide-react";
import Link from "next/link";


export default function Header() {
  return (
    <div className=" h-full w-[20%] ">
      <div className="flex flex-col items-center pt-15 h-full bg-[#16245A] gap-5">
        <div className="flex items-center gap-5 mb-20">
          <Package size={50} color="#ffff" />
          <h1 className="text-white text-3xl">Almoxarifado</h1>
        </div>

        <div className="flex flex-col gap-7 mb-140">
          <div className="flex gap-5 items-center">
            <LayoutGrid size={32} color="#ffff" />
            <Link href="./dashboard" className="text-white text-2xl">Dashboard</Link>
          </div>
          <div className="flex gap-5 items-center">
            <CirclePlus size={32} color="#ffff" />
            <Link href="/pedidos" className="text-white text-2xl">Pedidos</Link>
          </div>
          <div className="flex gap-5 items-center">
            <PackagePlus size={32} color="#ffff" />
            <Link href="/catalogo" className="text-white text-2xl">Catalogo de Items</Link>
          </div>
          <div className="flex gap-5 items-center">
            <UserRoundPlus size={32} color="#ffff" />
            <Link href="/usuarios/novo" className="text-white text-2xl">Cadastro de Usuarios</Link>
          </div>
          <div className="flex gap-5 items-center">
            <UsersRound size={32} color="#ffff" />
            <Link href="/usuarios" className="text-white text-2xl">Listagem de Usuarios</Link>
          </div>
        </div>

        <div className="flex items-center">
            <UserRound size={62} color="#fff" />

            <div className="flex flex-col gap-2 text-white">
                <p>Mariana costa</p>
                <p>Administrador</p>
            </div>
        </div>
      </div>
    </div>
  );
}
