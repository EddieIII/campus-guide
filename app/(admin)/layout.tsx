import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex">
        <aside className="w-56 shrink-0 border-r border-slate-800 bg-slate-900 p-5">
          <p className="text-sm font-semibold text-emerald-400">
            Campus Guide
          </p>
          <p className="text-xs text-slate-500">Backoffice</p>

          <nav aria-label="เมนูจัดการ" className="mt-8">
            <ul className="space-y-2">
              <li>
                <Link
                  href="/place-management"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-800"
                >
                  จัดการสถานที่
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="block rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800"
                >
                  ← กลับหน้าเว็บหลัก
                </Link>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  )
}