import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { findPlace, places } from '@/data/places'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) return { title: 'ไม่พบสถานที่' }

  return {
    title: `${place.name} | Campus Guide`,
    description: place.summary,
  }
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) notFound()

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <Link href="/places">สถานที่</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{place.name}</span>
      </nav>

      <article>
        <h1 className="text-4xl font-bold">{place.name}</h1>
        <p className="mt-4 text-lg text-slate-600">{place.summary}</p>

        <dl className="mt-8 grid gap-5 rounded-2xl bg-white p-6 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">อาคาร</dt>
            <dd className="mt-1 text-slate-600">{place.building}</dd>
          </div>
          <div>
            <dt className="font-semibold">เวลาเปิด</dt>
            <dd className="mt-1 text-slate-600">{place.openHours}</dd>
          </div>
        </dl>

        <h2 className="mt-10 text-2xl font-semibold">สิ่งอำนวยความสะดวก</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          {place.facilities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>
      </article>
    </main>
  )
}