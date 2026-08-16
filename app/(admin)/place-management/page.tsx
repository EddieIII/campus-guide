import { places } from '@/data/places'

export const metadata = {
  title: 'จัดการสถานที่ | Campus Guide Admin',
}

export default function PlaceManagementPage() {
  return (
    <div>
      <p className="text-sm font-semibold text-emerald-400">Backoffice</p>
      <h1 className="mt-2 text-3xl font-bold">จัดการสถานที่</h1>
      <p className="mt-2 text-slate-400">
        รายการสถานที่ทั้งหมดในระบบ (ยังไม่รองรับการแก้ไข)
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">ชื่อ</th>
              <th className="px-4 py-3">อาคาร</th>
              <th className="px-4 py-3">เวลาเปิด</th>
              <th className="px-4 py-3">สิ่งอำนวยความสะดวก</th>
              <th className="px-4 py-3">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {places.map((place) => (
              <tr key={place.slug}>
                <td className="px-4 py-3 text-slate-400">{place.slug}</td>
                <td className="px-4 py-3 font-medium">{place.name}</td>
                <td className="px-4 py-3 text-slate-400">{place.building}</td>
                <td className="px-4 py-3 text-slate-400">{place.openHours}</td>
                <td className="px-4 py-3 text-slate-400">
                  {place.facilities.join(', ')}
                </td>
                <td className="px-4 py-3">
                  <button
                    disabled
                    className="cursor-not-allowed rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-500"
                  >
                    แก้ไข (ยังไม่เปิดใช้งาน)
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}