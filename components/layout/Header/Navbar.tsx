"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type Props = {
  isAuth: boolean;
  userName?: string;
};

const LANGUAGES = [
  { code: "pt", label: "PT", flag: "🇦🇴" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
  { code: "zh", label: "ZH", flag: "🇨🇳" },
];

export default function Navbar({ isAuth, userName }: Props) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState(LANGUAGES[0]);
  const [dark, setDark] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Dark mode — aplica classe no <html>
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // Fecha dropdowns ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.refresh();
  };

  const selectLang = (l: (typeof LANGUAGES)[number]) => {
    setLang(l);
    setLangOpen(false);
    // Aqui podes chamar i18n.changeLanguage(l.code) ou router.replace com locale
  };

  return (
    <nav className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-black dark:text-white sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto relative flex items-center h-16 px-4    ">

        {/* Logo */}
        <div className="absolute left-0">
          <Link href="/" className="text-xl font-bold tracking-tight hover:opacity-70 transition-opacity">
          Kubicoja
        </Link>
        </div>
      

        {/* Links centrais */}
        <div className="mx-auto flex items-center gap-6">
          {!isAuth ? (
            <>
              <NavLink href="/imoveis">Ver Imóveis</NavLink>
              <NavLink href="/pesquisar">Pesquisar</NavLink>
            </>
          ) : (
            <>
              <NavLink href="/dashboard/imoveis">Ver Imóveis</NavLink>
              <NavLink href="/dashboard/perfil/imoveis">Meus Imóveis</NavLink>
              <NavLink href="/dashboard/imoveis/novo">Adicionar Imóvel</NavLink>
            </>
          )}
        </div>

        {/* Lado direito: língua + dark mode + auth */}
        <div className="absolute right-0 flex items-center gap-2">

          {/* Trocador de língua */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm font-medium
                text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
              <ChevronIcon open={langOpen} />
            </button>

            {langOpen && (
              <ul className="absolute right-0 mt-1.5 w-32 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      onClick={() => selectLang(l)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors
                        hover:bg-gray-50 dark:hover:bg-gray-800
                        ${lang.code === l.code ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            aria-label="Alternar tema"
            className="p-1.5 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Separador */}
          <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1" />

          {/* Auth */}
          {isAuth ? (
            <div ref={menuRef} className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="w-7 h-7 bg-gray-800 dark:bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white dark:text-gray-900">
                    {userName?.[0]?.toUpperCase() || "U"}
                  </span>
                </div>
                <span className="text-sm font-medium">{userName || "Usuário"}</span>
                <ChevronIcon open={menuOpen} />
              </button>

              {menuOpen && (
                <ul className="absolute right-0 mt-1.5 w-44 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden">
                  <li>
                    <Link
                      href="/dashboard/perfil"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <ProfileIcon />
                      Perfil
                    </Link>
                  </li>
                  <li className="border-t border-gray-100 dark:border-gray-800">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                    >
                      <LogoutIcon />
                      Sair
                    </button>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                Entrar
              </Link>
              <Link
                href="/register"
                className="bg-black dark:bg-white text-white dark:text-black text-sm font-medium px-4 py-2 rounded-md hover:opacity-80 transition-opacity"
              >
                Criar conta
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// ── Sub-componentes ──────────────────────────────────────────

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors
        after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-black dark:after:bg-white
        after:transition-all after:duration-300 hover:after:w-full"
    >
      {children}
    </Link>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
    </svg>
  );
}