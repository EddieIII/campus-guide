export const metadata = {
  title: 'เกี่ยวกับ | Campus Guide',
  description: 'เกี่ยวกับโครงการ Campus Guide',
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-sm font-semibold text-emerald-700">About</p>
      <h1 className="mt-2 text-4xl font-bold">เกี่ยวกับโครงการ</h1>
      <p className="mt-4 text-lg text-slate-600">
        Campus Guide เป็นเว็บไซต์ตัวอย่างที่พัฒนาขึ้นเพื่อฝึกฝนการออกแบบ
        Route และ Layout ด้วย Next.js App Router
      </p>

      <section className="mt-10 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-semibold">ผู้จัดทำ</h2>
        <dl className="mt-4 space-y-2 text-slate-600">
          <div>
            <dt className="inline font-medium text-slate-900">ชื่อ: </dt>
            <dd className="inline">นายภราดา สว่างไพศาลกุล</dd>
          </div>
          <div>
            <dt className="inline font-medium text-slate-900">รหัสนักศึกษา: </dt>
            <dd className="inline">673450198-8</dd>
          </div>
        </dl>
      </section>
    </main>
  )
}