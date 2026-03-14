import PropertyCard from "./PropertyCard"

type Property = {
  id: number
  title: string
  price: number
  city: string
  image: string
}

export default function PropertyGrid({ properties }: { properties: Property[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}