import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Header from "@/components/Header/page";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/auth");

  const perfil = session.user.role === "admin" ? "ADMINISTRADOR" : "INSTRUTOR";

  return (
    <div className="flex h-screen">
      <Header nome={session.user.name} perfil={perfil} />
      <main className="flex-1 overflow-auto px-24 pt-28 pb-10">{children}</main>
    </div>
  );
}