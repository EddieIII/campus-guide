# Campus Guide


#นายภราดา สว่างไพศาลกุล 673450198-8

เว็บไซต์แนะนำสถานที่ภายในมหาวิทยาลัย พัฒนาด้วย Next.js App Router
เพื่อฝึกฝนการออกแบบ Route, Layout และ Route Group

## Route map

| Route                | Layout   | คำอธิบาย                              |
|-----------------------|----------|-----------------------------------------|
| `/`                   | public   | หน้าแรก                                 |
| `/about`              | public   | เกี่ยวกับโครงการ                        |
| `/places`             | public   | รายการสถานที่ทั้งหมด                    |
| `/places/[slug]`      | public   | รายละเอียดสถานที่ (Dynamic Route)       |
| `/place-management`   | admin    | จัดการสถานที่ (Backoffice, ยังแก้ไขไม่ได้) |

> Route Group `(public)` และ `(admin)` ใช้จัดกลุ่มไฟล์และเลือก Layout เท่านั้น
> **ไม่ปรากฏใน URL จริง** เช่น หน้า `place-management` แม้จะอยู่ในโฟลเดอร์ `(admin)`
> แต่ URL คือ `/place-management` ไม่ใช่ `/admin/place-management`

## โครงสร้างโปรเจกต์

\```
campus-guide/
├── app/
│   ├── (public)/                    # โซนเว็บไซต์หลัก — ใช้ public layout
│   │   ├── layout.tsx               # Header + Navigation + Footer
│   │   ├── page.tsx                 # หน้าแรก
│   │   ├── about/
│   │   │   └── page.tsx             # หน้าเกี่ยวกับ
│   │   └── places/
│   │       ├── page.tsx             # รายการสถานที่ทั้งหมด
│   │       └── [slug]/
│   │           ├── page.tsx         # รายละเอียดสถานที่ (Dynamic Segment)
│   │           └── not-found.tsx    # หน้าแสดงเมื่อไม่พบ slug
│   │
│   ├── (admin)/                     # โซน Backoffice — ใช้ admin layout แยกจาก public
│   │   ├── layout.tsx               # Sidebar navigation, ธีมมืด
│   │   └── place-management/
│   │       └── page.tsx             # ตารางจัดการสถานที่ (view only)
│   │
│   ├── layout.tsx                   # Root layout (html, body, font ของทั้งแอป)
│   ├── globals.css
│   └── favicon.ico
│
├── components/
│   └── Breadcrumbs.tsx              # แสดงตำแหน่งหน้าปัจจุบัน (ใช้ในทั้งสอง layout)
│
├── data/
│   └── places.ts                    # ข้อมูลสถานที่ + ฟังก์ชัน findPlace (ใช้ร่วมกันทุกหน้า)
│
├── package.json
└── README.md
\```

## แนวคิดการออกแบบ Layout

โปรเจกต์นี้แบ่ง Layout ออกเป็น 2 ส่วนตาม Route Group:

- **`(public)`** — สำหรับผู้เข้าชมทั่วไป มี Header พร้อมเมนูนำทาง, Breadcrumbs และ Footer
  ครอบคลุมหน้า `/`, `/about`, `/places`, `/places/[slug]`

- **`(admin)`** — สำหรับฝั่งจัดการข้อมูล (Backoffice) มี Sidebar navigation แยกจาก public
  โทนสีต่างกันชัดเจน (พื้นหลังเข้ม) เพื่อสื่อว่าเป็นคนละโซนกับหน้าเว็บหลัก
  ครอบคลุมหน้า `/place-management`

ทั้งสอง Layout ไม่ปะปนกัน แต่ละกลุ่มมีไฟล์ `layout.tsx` ของตัวเอง
และไม่ได้อยู่ภายใต้ Layout เดียวกัน (นอกจาก Root Layout ที่ครอบทั้งแอปอยู่ชั้นนอกสุด)

## เทคนิคที่ใช้

- Nested Route และ Dynamic Segment (`[slug]`)
- Route Group (`(public)`, `(admin)`) — จัดกลุ่ม Layout โดยไม่กระทบ URL
- `generateStaticParams` — สร้างหน้า static ล่วงหน้าตาม slug ที่มีอยู่จริง
- `generateMetadata` — ตั้ง title/description แบบ dynamic ตามข้อมูลแต่ละหน้า
- `notFound()` + `not-found.tsx` — จัดการกรณี slug ไม่ถูกต้อง
- แยกข้อมูล (`data/places.ts`) ออกจาก UI

## วิธีรันโปรเจกต์

\```bash
npm install
npm run dev
\```

เปิด [http://localhost:3000](http://localhost:3000)
