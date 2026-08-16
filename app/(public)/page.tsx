import Link from 'next/link'
import { places } from '@/data/places'

export default function Home() {
  const featured = places.slice(0, 3)

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 text-white">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
            Campus Guide
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-bold leading-tight">
            สำรวจทุกมุมของมหาวิทยาลัย ได้ในที่เดียว
          </h1>
          <p className="mt-5 max-w-xl text-lg text-emerald-100">
            ค้นหาห้องสมุด โรงอาหาร พื้นที่ทำกิจกรรม และบริการต่างๆ
            พร้อมข้อมูลอาคาร เวลาเปิด และสิ่งอำนวยความสะดวกครบถ้วน
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/places"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              ดูสถานที่ทั้งหมด →
            </Link>
            <Link
              href="/about"
              className="rounded-lg border border-emerald-300 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700/50"
            >
              เกี่ยวกับโครงการ
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-5 px-5 py-10 text-center">
          <div>
            <p className="text-3xl font-bold text-emerald-700">{places.length}</p>
            <p className="mt-1 text-sm text-slate-500">สถานที่ทั้งหมด</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-emerald-700">24/7</p>
            <p className="mt-1 text-sm text-slate-500">ค้นหาได้ทุกเมื่อ</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-emerald-700">1</p>
            <p className="mt-1 text-sm text-slate-500">แพลตฟอร์มเดียว</p>
          </div>
        </div>
      </section>

      {/* Featured places */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-700">Popular</p>
            <h2 className="mt-1 text-3xl font-bold">สถานที่แนะนำ</h2>
          </div>
          <Link href="/places" className="font-medium text-emerald-700 hover:underline">
            ดูทั้งหมด →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((place) => (
            <Link
              key={place.slug}
              href={`/places/${place.slug}`}
              className="group h-full rounded-2xl border bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold group-hover:text-emerald-700">
                {place.name}
              </h3>
              <p className="mt-3 text-slate-600">{place.summary}</p>
              <p className="mt-5 text-sm font-medium text-emerald-700">
                ดูรายละเอียด →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}