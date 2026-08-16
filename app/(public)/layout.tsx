import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'

const links = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/places', label: 'สถานที่' },
  { href: '/about', label: 'เกี่ยวกับ' },
]

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      <header className="border-b bg-white">
        <nav
          aria-label="เมนูหลัก"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
        >
          <Link href="/" className="text-lg font-bold text-emerald-800">
            Campus Guide
          </Link>
          <ul className="flex gap-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-emerald-700">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-5 pt-5">
      <Breadcrumbs />
    </div>
      {children}
      <footer className="mt-16 border-t py-8 text-center text-sm text-slate-500">
        ข้อมูลตัวอย่างเพื่อการเรียนรู้
      </footer>
    </div>
  )
}