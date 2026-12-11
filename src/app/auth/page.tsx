"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    const res = await signIn.email({
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    });

    if (res.error) {
      setError(res.error.message || "Algo deu errado!.");
      console.log(res.error);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="flex items-center justify-center flex-col w-full h-full bg-[#E3E3E3]">
      <div className="bg-white w-[40%] h-[60%] rounded-2xl border border-[#bdbdbd] shadow-lg pl-15 pt-15">
        <h1 className="text-2xl font-bold mb-10">Almoxarifado</h1>
        <h1 className="text-1xl font-bold mb-5">
          Sistemas de gestão de materias
        </h1>
        {error && <p className="text-red-500 mb-5">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-15">
          <div className="flex flex-col w-[90%] gap-4">
            <label htmlFor="">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Email"
              required
              className="w-full rounded-md border border-[#E3E3E3] px-3 py-2"
            />
          </div>
          <div className="flex flex-col w-[90%] gap-4">
            <label htmlFor="">Senha</label>
            <input
              name="password"
              type="password"
              placeholder="Password"
              required
              className="w-full rounded-md border border-[#E3E3E3] px-3 py-2"
            />
          </div>
          <div className="flex w-[90%] justify-between">
            <button
              type="reset"
              className="w-[20%] bg-[#16245A] font-medium rounded-md px-4 py-2 hover:bg-[#253b94] text-white"
            >
              Limpar
            </button>
            <button
              type="submit"
              className="w-[20%] bg-[#16245A] font-medium rounded-md px-4 py-2 hover:bg-[#253b94]  text-white"
            >
              Entrar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
