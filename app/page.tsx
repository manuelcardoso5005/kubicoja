import { cookies } from "next/headers";
import Dashboard from "@/app/dashboard/page";
import ImoveisPage from "./(public)/imoveis/page";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  return <div>{token ? <Dashboard /> : <ImoveisPage />}</div>;
}