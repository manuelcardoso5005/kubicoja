import { notFound } from "next/navigation";

interface Props {
  params: { id: string };
}

const properties = [
  { id: 1, title: "Apartamento T2 em Luanda", price: 250000, city: "Luanda", image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg" },
  { id: 2, title: "Casa moderna em Talatona", price: 450000, city: "Luanda", image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg" },
  { id: 3, title: "Apartamento T1 em Benguela", price: 180000, city: "Benguela", image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg" },
];

export default async function ImovelPage({ params }: Props) {
  const { id } = await params; // para Turbopack / App Router

  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
      <img src={property.image} alt={property.title} className="w-full h-64 object-cover rounded-lg mb-4"/>
      <p className="text-gray-700 mb-2"><strong>Cidade:</strong> {property.city}</p>
      <p className="text-green-600 font-bold mb-2">Preço: ${property.price.toLocaleString()}</p>
      <p className="text-gray-600">Descrição: Aqui você pode colocar detalhes extras sobre o imóvel.</p>
    </div>
  );
}