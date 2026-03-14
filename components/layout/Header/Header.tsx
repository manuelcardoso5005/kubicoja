import { cookies } from "next/headers";
import Navbar from "./Navbar";
import HeaderSearch from "./HeaderSearch";

export default async function Header() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <Navbar isAuth={!!token} />
        <HeaderSearch />
      </div>
    </header>
  );
}