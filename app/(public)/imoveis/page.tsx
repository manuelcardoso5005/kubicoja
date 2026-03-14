import Link from "next/link"

const properties = [
  { id: 1, title: "Apartamento T2 em Luanda", price: 250000, city: "Luanda", image: "https://i.ibb.co/tPKqrk3b/e68ab7e13a5a7fb81c26f5b1fe0b5a09.jpg" },
  { id: 2, title: "Casa moderna em Talatona", price: 450000, city: "Luanda", image: "https://i.ibb.co/sdCy3Jss/0deb3ad82eb27232b88115b0a08aed23.jpg" },
  { id: 3, title: "Apartamento T1 em Benguela", price: 180000, city: "Benguela", image: "https://i.ibb.co/Y4XmbyQs/12210e817bc81b3c098f358fe631496c.jpg" },
]

export default function ImoveisPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Imóveis disponíveis</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Link key={property.id} href={`/imoveis/${property.id}`}>
            <div className="border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition">
              <img src={property.image} alt={property.title} className="w-full h-48 object-cover"/>
              <div className="p-4">
                <h2 className="text-xl font-semibold">{property.title}</h2>
                <p className="text-gray-600">{property.city}</p>
                <p className="text-green-600 font-bold">${property.price.toLocaleString()}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}