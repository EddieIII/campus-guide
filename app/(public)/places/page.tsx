import Link from 'next/link'
import { places } from '@/data/places'

export const metadata = {
  title: 'สถานที่ทั้งหมด | Campus Guide',
  description: 'ข้อมูลสถานที่และบริการภายในมหาวิทยาลัย',
}

export default function PlacesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm font-semibold text-emerald-700">Explore campus</p>
      <h1 className="mt-2 text-4xl font-bold">สถานที่ทั้งหมด</h1>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <li key={place.slug}>
            <article className="h-full rounded-2xl border bg-white p-6">
              <h2 className="text-xl font-semibold">{place.name}</h2>
              <p className="mt-3 text-slate-600">{place.summary}</p>
              <Link
                href={`/places/${place.slug}`}
                className="mt-6 inline-block font-medium text-emerald-700"
              >
                ดูรายละเอียด →
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </main>
  )
}