
# Hospital Pharmacy PWA (Complete)

## เตรียมค่าแวดล้อม
แก้ไฟล์ `.env` หรือ `.env.example`:
```
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```

## ติดตั้งและทดสอบ
```
npm install
npm run dev
```

## สร้าง PWA และ Deploy
```
npm run build
```
อัปโหลดโฟลเดอร์ `dist/` ไป Netlify/Vercel/Supabase Hosting

## เมนูในแอป
- รายการยา, สต็อกต่ำ, หมดอายุ ≤ 30/90/180/270 วัน
- พิมพ์ฉลาก (RPC: fn_print_label_th)
- ค้นหาผู้ป่วยตาม HN
- Table Browser เหมือน Table Editor (แก้ inventory_items บางคอลัมน์)

## หมายเหตุ
- ต้องตั้ง RLS/Policy ให้สิทธิ์อ่าน/แก้ตามต้องการ
- ห้ามใส่ service-role key ใน .env ฝั่ง client
