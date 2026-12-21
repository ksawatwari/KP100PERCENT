# KorPor — เว็บฝึกทำข้อสอบ ก.พ.

Next.js 14 (App Router) + Tailwind CSS + ฟอนต์ Anuphan

## Deploy (ไม่ต้องรันในเครื่อง)
1. สร้าง repo บน GitHub แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้
2. เข้า vercel.com → Add New Project → เลือก repo → Deploy (ไม่ต้องตั้งค่าอะไร)

## โครงสร้าง
- `lib/types.ts` — Data Schema ทั้งหมด (พร้อม path ของ Firestore)
- `lib/data/*` — ข้อมูลตัวอย่าง แยกเป็น subjects / sets / questions
- `lib/data/index.ts` — จุดเดียวที่หน้าเว็บดึงข้อมูล เปลี่ยนเป็น Firestore ได้โดยแก้ไฟล์นี้ไฟล์เดียว
- `components/ExamRoom.tsx` — ห้องสอบ + แถบวงกลมข้อสอบ
- `app/` — หน้า: `/`, `/practice`, `/practice/[setId]`, `/results`

## เพิ่มข้อสอบ
เพิ่มชุดใน `lib/data/sets.ts` (status: 'published') แล้วเพิ่มข้อใน `lib/data/questions.ts` โดยใช้ setId เดียวกัน

## ปุ่มโดเนท
แก้เลขพร้อมเพย์/ชื่อบัญชีที่ `lib/config.ts` และวางรูป QR ที่ `public/promptpay.png`

## ข้อสอบจากกฎหมาย
ใส่ฟิลด์ `source: { title, section }` ในแต่ละข้อ ระบบจะแสดง "อ้างอิง: ..." ใต้เฉลยให้อัตโนมัติ
ข้อที่ยังไม่ได้ตรวจเฉลยให้ตั้ง `status: 'draft'` แล้วเปลี่ยนเป็น `'reviewed'` เมื่อตรวจแล้ว
