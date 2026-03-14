import Link from "next/link";

// ── Dados ────────────────────────────────────────────────────

const properties = [
  {
    id: 1,
    title: "Apartamento T2 em Luanda",
    price: 250000,
    city: "Luanda",
    type: "Apartamento",
    beds: 2,
    baths: 1,
    area: 85,
    image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg",
    badge: "Novo",
  },
  {
    id: 2,
    title: "Casa moderna em Talatona",
    price: 450000,
    city: "Luanda",
    type: "Casa",
    beds: 4,
    baths: 3,
    area: 220,
    image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg",
    badge: "Destaque",
  },
  {
    id: 3,
    title: "Apartamento T1 em Benguela",
    price: 180000,
    city: "Benguela",
    type: "Apartamento",
    beds: 1,
    baths: 1,
    area: 52,
    image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg",
    badge: null,
  },
];

const SECTIONS = [
  { title: "Mais Procurados",    subtitle: "Os imóveis com maior procura este mês",   properties },
  { title: "Em Destaque",        subtitle: "Selecção curada pela nossa equipa",        properties },
  { title: "Hotéis e Pousadas",  subtitle: "Estadias de conforto por todo o país",    properties },
  { title: "Na Sua Cidade",      subtitle: "Imóveis perto de si em Luanda",           properties },
  { title: "Curta Estadia",      subtitle: "Disponíveis para arrendamento imediato",  properties },
  { title: "Outras Localidades", subtitle: "Explore todo o território angolano",      properties },
];

// ── Componente de card ───────────────────────────────────────

type Property = (typeof properties)[number];

function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/imoveis/${property.id}`} className="group block">
      <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl transition-all duration-300">

        {/* Imagem */}
        <div className="relative overflow-hidden h-52">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badge */}
          {property.badge && (
            <span className="absolute top-3 left-3 bg-black dark:bg-white text-white dark:text-black text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              {property.badge}
            </span>
          )}

          {/* Preço flutuante */}
          <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm">
            <span className="text-sm font-bold text-black dark:text-white tabular-nums">
              {property.price.toLocaleString("pt-AO")}
            </span>
            <span className="text-xs text-gray-400 ml-1">AOA/mês</span>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-4">
          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
            {property.type} · {property.city}
          </p>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug group-hover:text-black dark:group-hover:text-gray-100 transition-colors line-clamp-2">
            {property.title}
          </h3>

          {/* Especificações */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
            <Spec icon={<BedIcon />} value={`${property.beds} qto`} />
            <Spec icon={<BathIcon />} value={`${property.baths} wc`} />
            <Spec icon={<AreaIcon />} value={`${property.area} m²`} />
          </div>
        </div>
      </div>
    </Link>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
      {icon}
      {value}
    </span>
  );
}

// ── Secção de listagem ───────────────────────────────────────

function PropertySection({
  title,
  subtitle,
  properties,
}: {
  title: string;
  subtitle: string;
  properties: Property[];
}) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      {/* Cabeçalho */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            {title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
        </div>
        <Link
          href="/imoveis"
          className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 group"
        >
          Ver todos
          <ChevronRightIcon />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </section>
  );
}

// ── Componente principal ─────────────────────────────────────

export default function RealState() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen divide-y divide-gray-100 dark:divide-gray-900">
      {SECTIONS.map((section) => (
        <PropertySection
          key={section.title}
          title={section.title}
          subtitle={section.subtitle}
          properties={section.properties}
        />
      ))}
    </div>
  );
}

// ── Ícones ───────────────────────────────────────────────────

function BedIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12v6m0-6a2 2 0 012-2h14a2 2 0 012 2m-18 0h18m-9-4V4m0 4H9m3-4h3" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M4 12a2 2 0 01-2-2V7a2 2 0 012-2h3m13 7a2 2 0 002-2V7a2 2 0 00-2-2h-3M7 5v7m10-7v7M4 20h16" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}