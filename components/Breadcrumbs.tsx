'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { findPlace } from '@/data/places'

const labelMap: Record<string, string> = {
  places: 'สถานที่',
  about: 'เกี่ยวกับ',
  'place-management': 'จัดการสถานที่',
}

export default function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0) return null

  const items = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const isLast = index === segments.length - 1

    let label = labelMap[segment] ?? segment

    // ถ้า segment ตรงกับ slug ของสถานที่ ให้ใช้ชื่อจริงแทน
    const place = findPlace(segment)
    if (place) label = place.name

    return { href, label, isLast }
  })

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-emerald-700">
            หน้าแรก
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.isLast ? (
              <span aria-current="page" className="font-medium text-slate-800">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-emerald-700">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}