"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ── Dados ────────────────────────────────────────────────────

const LOCATIONS = [
  { value: "luanda",   label: "Luanda",   province: "Luanda" },
  { value: "benguela", label: "Benguela", province: "Benguela" },
  { value: "huila",    label: "Lubango",  province: "Huíla" },
  { value: "cabinda",  label: "Cabinda",  province: "Cabinda" },
  { value: "namibe",   label: "Moçâmedes",province: "Namibe" },
  { value: "malanje",  label: "Malanje",  province: "Malanje" },
  { value: "huambo",   label: "Huambo",   province: "Huambo" },
];

const STAYS = [
  { value: "short",  label: "Curta duração",  desc: "Até 30 dias",      icon: "⚡" },
  { value: "medium", label: "Média duração",  desc: "1 a 6 meses",      icon: "📅" },
  { value: "long",   label: "Longa duração",  desc: "Mais de 6 meses",  icon: "🏠" },
];

const PRICES = [
  { value: "0-50",     label: "Até 50.000",           range: [0, 50_000] },
  { value: "50-100",   label: "50.000 – 100.000",     range: [50_000, 100_000] },
  { value: "100-200",  label: "100.000 – 200.000",    range: [100_000, 200_000] },
  { value: "200+",     label: "200.000 +",            range: [200_000, Infinity] },
];

// ── Tipos ────────────────────────────────────────────────────

type DropdownId = "location" | "stay" | "price" | null;

interface FilterState {
  location: (typeof LOCATIONS)[number] | null;
  stay:     (typeof STAYS)[number]     | null;
  price:    (typeof PRICES)[number]    | null;
}

// ── Hook: fecha ao clicar fora ───────────────────────────────

function useOutsideClick(cb: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cb();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [cb]);
  return ref;
}

// ── Componente principal ─────────────────────────────────────

export default function HeaderSearch() {
  const [open, setOpen] = useState<DropdownId>(null);
  const [filters, setFilters] = useState<FilterState>({
    location: null,
    stay:     null,
    price:    null,
  });

  const containerRef = useOutsideClick(useCallback(() => setOpen(null), []));

  const toggle = (id: DropdownId) => setOpen((prev) => (prev === id ? null : id));

  const select = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setOpen(null);
  };

  const clearAll = () => {
    setFilters({ location: null, stay: null, price: null });
    setOpen(null);
  };

  const hasFilters = Object.values(filters).some(Boolean);

  const handleSearch = () => {
    console.log("Pesquisar com:", filters);
    // router.push(`/imoveis?...`)
  };

  return (
    <div
      ref={containerRef}
      className="w-full max-w-3xl mx-auto"
    >
      {/* Barra de pesquisa */}
      <div className="flex items-stretch bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-visible">

        {/* Local */}
        <FilterPill
          isOpen={open === "location"}
          onToggle={() => toggle("location")}
          label="Local"
          value={filters.location?.label ?? null}
          icon={<MapPinIcon />}
          first
        >
          <DropdownList>
            {LOCATIONS.map((loc) => (
              <DropdownItem
                key={loc.value}
                selected={filters.location?.value === loc.value}
                onClick={() => select("location", loc)}
              >
                <span className="font-medium">{loc.label}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">{loc.province}</span>
              </DropdownItem>
            ))}
          </DropdownList>
        </FilterPill>

        <Divider />

        {/* Estadia */}
        <FilterPill
          isOpen={open === "stay"}
          onToggle={() => toggle("stay")}
          label="Estadia"
          value={filters.stay?.label ?? null}
          icon={<CalendarIcon />}
        >
          <DropdownList>
            {STAYS.map((s) => (
              <DropdownItem
                key={s.value}
                selected={filters.stay?.value === s.value}
                onClick={() => select("stay", s)}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{s.icon}</span>
                  <div>
                    <p className="font-medium">{s.label}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{s.desc}</p>
                  </div>
                </div>
              </DropdownItem>
            ))}
          </DropdownList>
        </FilterPill>

        <Divider />

        {/* Preço */}
        <FilterPill
          isOpen={open === "price"}
          onToggle={() => toggle("price")}
          label="Preço"
          value={filters.price?.label ?? null}
          icon={<PriceIcon />}
        >
          <DropdownList>
            {PRICES.map((p) => (
              <DropdownItem
                key={p.value}
                selected={filters.price?.value === p.value}
                onClick={() => select("price", p)}
              >
                <span className="font-medium tabular-nums">{p.label}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">AOA / mês</span>
              </DropdownItem>
            ))}
          </DropdownList>
        </FilterPill>

        {/* Botão de pesquisa */}
        <div className="flex items-center p-1.5 pl-2">
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black
              px-5 py-2.5 rounded-xl text-sm font-semibold
              hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            <SearchIcon />
            <span>Pesquisar</span>
          </button>
        </div>
      </div>

      {/* Filtros activos + limpar */}
      {hasFilters && (
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="text-xs text-gray-400 dark:text-gray-500">Filtros:</span>

          {filters.location && (
            <Tag label={filters.location.label} onRemove={() => select("location", null)} />
          )}
          {filters.stay && (
            <Tag label={filters.stay.label} onRemove={() => select("stay", null)} />
          )}
          {filters.price && (
            <Tag label={filters.price.label} onRemove={() => select("price", null)} />
          )}

          <button
            onClick={clearAll}
            className="text-xs text-gray-400 hover:text-black dark:hover:text-white underline underline-offset-2 transition-colors ml-1"
          >
            Limpar tudo
          </button>
        </div>
      )}
    </div>
  );
}

// ── Sub-componentes ──────────────────────────────────────────

interface FilterPillProps {
  isOpen:   boolean;
  onToggle: () => void;
  label:    string;
  value:    string | null;
  icon:     React.ReactNode;
  children: React.ReactNode;
  first?:   boolean;
}

function FilterPill({ isOpen, onToggle, label, value, icon, children, first }: FilterPillProps) {
  return (
    <div className={`relative flex-1 ${first ? "" : ""}`}>
      <button
        onClick={onToggle}
        className={`w-full h-full flex flex-col items-start justify-center px-4 py-3 text-left
          rounded-xl transition-colors gap-0.5
          ${isOpen
            ? "bg-gray-50 dark:bg-gray-900"
            : "hover:bg-gray-50 dark:hover:bg-gray-900"
          }`}
      >
        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          {icon}
          {label}
        </span>
        <span className={`text-sm truncate max-w-full ${value ? "text-black dark:text-white font-medium" : "text-gray-400 dark:text-gray-600"}`}>
          {value ?? `Qualquer ${label.toLowerCase()}`}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 min-w-[220px] animate-in fade-in slide-in-from-top-1 duration-150">
          {children}
        </div>
      )}
    </div>
  );
}

function Divider() {
  return <div className="w-px self-stretch my-3 bg-gray-200 dark:bg-gray-800 flex-shrink-0" />;
}

function DropdownList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl shadow-xl overflow-hidden">
      {children}
    </ul>
  );
}

function DropdownItem({
  children,
  selected,
  onClick,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick:  () => void;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between gap-4 px-4 py-3 text-sm text-left transition-colors
          ${selected
            ? "bg-gray-50 dark:bg-gray-900 text-black dark:text-white"
            : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 hover:text-black dark:hover:text-white"
          }`}
      >
        {children}
        {selected && <CheckIcon />}
      </button>
    </li>
  );
}

function Tag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300">
      {label}
      <button
        onClick={onRemove}
        className="text-gray-400 hover:text-black dark:hover:text-white transition-colors leading-none"
        aria-label={`Remover ${label}`}
      >
        ×
      </button>
    </span>
  );
}

// ── Ícones ───────────────────────────────────────────────────

function MapPinIcon() {
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function PriceIcon() {
  return (
    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-black dark:text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}