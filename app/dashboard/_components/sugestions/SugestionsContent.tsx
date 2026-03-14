"use client";

import { useRef, useState } from "react";
import Link from "next/link";

// ── Dados ────────────────────────────────────────────────────

const CATEGORIES = [
  { id: "todos",      label: "Tudo",          emoji: "✦" },
  { id: "destinos",   label: "Destinos",       emoji: "📍" },
  { id: "imoveis",    label: "Imóveis",        emoji: "🏠" },
  { id: "experiencias", label: "Experiências", emoji: "🌊" },
  { id: "hoteis",     label: "Hotéis",         emoji: "🏨" },
];

const ITEMS = [
  // Destinos
  {
    id: 1, category: "destinos", label: "Luanda",
    sub: "Capital · 20+ imóveis",
    image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg",
    href: "/imoveis?cidade=luanda",
  },
  {
    id: 2, category: "destinos", label: "Benguela",
    sub: "Litoral · 12 imóveis",
    image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg",
    href: "/imoveis?cidade=benguela",
  },
  {
    id: 3, category: "destinos", label: "Huambo",
    sub: "Planalto · 8 imóveis",
    image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg",
    href: "/imoveis?cidade=huambo",
  },
  {
    id: 4, category: "destinos", label: "Cabinda",
    sub: "Norte · 5 imóveis",
    image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg",
    href: "/imoveis?cidade=cabinda",
  },
  // Imóveis
  {
    id: 5, category: "imoveis", label: "Apartamentos T2",
    sub: "A partir de 150.000 AOA",
    image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg",
    href: "/imoveis?tipo=apartamento&quartos=2",
  },
  {
    id: 6, category: "imoveis", label: "Vivendas",
    sub: "Espaço e privacidade",
    image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg",
    href: "/imoveis?tipo=vivenda",
  },
  {
    id: 7, category: "imoveis", label: "Studios",
    sub: "Compactos e modernos",
    image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg",
    href: "/imoveis?tipo=studio",
  },
  // Experiências
  {
    id: 8, category: "experiencias", label: "Praia do Mussulo",
    sub: "Ilha · Curta estadia",
    image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg",
    href: "/pesquisar?tag=praia",
  },
  {
    id: 9, category: "experiencias", label: "Kissama",
    sub: "Safari · Natureza",
    image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg",
    href: "/pesquisar?tag=safari",
  },
  {
    id: 10, category: "experiencias", label: "Trilhas no Tundavala",
    sub: "Huíla · Aventura",
    image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg",
    href: "/pesquisar?tag=natureza",
  },
  // Hotéis
  {
    id: 11, category: "hoteis", label: "Hotéis em Luanda",
    sub: "4 e 5 estrelas",
    image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg",
    href: "/imoveis?tipo=hotel&cidade=luanda",
  },
  {
    id: 12, category: "hoteis", label: "Pousadas Rurais",
    sub: "Fuga da cidade",
    image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg",
    href: "/imoveis?tipo=pousada",
  },
];

// ── Componente principal ─────────────────────────────────────

export default function SuggestionsContent() {
  const [activeCategory, setActiveCategory] = useState("todos");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const filtered =
    activeCategory === "todos"
      ? ITEMS
      : ITEMS.filter((i) => i.category === activeCategory);

  // Drag-to-scroll
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.pageX - (scrollRef.current?.offsetLeft ?? 0);
    scrollLeft.current = scrollRef.current?.scrollLeft ?? 0;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    scrollRef.current.scrollLeft = scrollLeft.current - (x - startX.current);
  };
  const stopDrag = () => { isDragging.current = false; };

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -380 : 380, behavior: "smooth" });
  };

  return (
    <section className="mt-16 max-w-6xl mx-auto px-4">

      {/* Cabeçalho */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1">
            Descubra Angola
          </p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Onde quer ir a seguir?
          </h2>
        </div>
        <Link
          href="/pesquisar"
          className="text-sm text-gray-400 hover:text-black dark:hover:text-white transition-colors hidden sm:block"
        >
          Ver tudo →
        </Link>
      </div>

      {/* Filtros de categoria */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 border
              ${activeCategory === cat.id
                ? "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white scale-[1.02]"
                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600"
              }`}
          >
            <span className="text-base leading-none">{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Carrossel */}
      <div className="relative group/carousel">

        {/* Botão esquerda */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10
            w-9 h-9 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700
            shadow-md flex items-center justify-center
            opacity-0 group-hover/carousel:opacity-100 transition-opacity
            hover:scale-110 active:scale-95"
          aria-label="Scroll esquerda"
        >
          <ChevronLeft />
        </button>

        {/* Lista */}
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          className="flex gap-4 overflow-x-auto pb-2 scroll-smooth cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filtered.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              draggable={false}
              className="group flex-shrink-0 w-52"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {/* Imagem */}
              <div className="relative rounded-2xl overflow-hidden h-64 bg-gray-100 dark:bg-gray-800">
                <img
                  src={item.image}
                  alt={item.label}
                  draggable={false}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Texto sobre imagem */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-semibold text-sm leading-tight">
                    {item.label}
                  </p>
                  <p className="text-white/70 text-xs mt-0.5">{item.sub}</p>
                </div>

                {/* Categoria badge */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider bg-white/20 backdrop-blur-sm text-white px-2 py-0.5 rounded-full border border-white/20">
                    {CATEGORIES.find((c) => c.id === item.category)?.label}
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {/* Card "Ver mais" */}
          <Link
            href="/pesquisar"
            className="group flex-shrink-0 w-52"
          >
            <div className="rounded-2xl h-64 border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center gap-3 hover:border-gray-400 dark:hover:border-gray-600 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-lg">→</span>
              </div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Ver tudo</p>
            </div>
          </Link>
        </div>

        {/* Botão direita */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10
            w-9 h-9 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700
            shadow-md flex items-center justify-center
            opacity-0 group-hover/carousel:opacity-100 transition-opacity
            hover:scale-110 active:scale-95"
          aria-label="Scroll direita"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

// ── Ícones ───────────────────────────────────────────────────

function ChevronLeft() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}