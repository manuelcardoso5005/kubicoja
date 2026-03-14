import Link from "next/link"

type Property = {
  id: number
  title: string
  price: number
  city: string
  image: string
}

export default function PropertyCard({ property }: { property: Property }) {
    return (
    <Link href={`/imoveis/${property.id}`}>
      <div className="border rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition">
        <img src={property.image} alt={property.title} className="w-full h-48 object-cover"/>
        <div className="p-4">
          <h2 className="text-xl font-semibold">{property.title}</h2>
          <p className="text-gray-600">{property.city}</p>
          <p className="text-green-600 font-bold">${property.price}</p>
        </div>
      </div>
    </Link>
  )
}