export const instant = false;
import getSession from "@/lib/getSession";
import { redirect } from "next/navigation";

export default async function Profile() {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return (
    <div>
      <h1>Página Perfil</h1>
    </div>
  );
}
