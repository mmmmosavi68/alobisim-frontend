# الوبیسیم — فروشگاه بی‌سیم (React + Vite + Tailwind)

## اجرا
نیاز به Node.js نسخه 20.19 یا بالاتر.

```bash
npm install
npm run dev      # اجرای محلی
npm run build    # خروجی نهایی در پوشه dist
npm run preview  # مشاهده خروجی
```

برای انتشار، کل محتوای پوشه `dist` را (همراه پوشه images) روی ریشه دامنه آپلود کنید.

## ویرایش اسلایدر
| چه چیزی | کجا |
|---|---|
| متن، تصویر و لینک اسلایدها | `src/data/heroSlides.ts` |
| تصاویر اسلایدها | `public/images/hero/` |
| مدت هر اسلاید | `SLIDE_MS` در `src/components/home/Hero.tsx` |
| سرعت اسلایدر محصولات | عدد `3000` در `src/components/home/NewArrivalsRail.tsx` |

تصاویر اسلایدر با هوش مصنوعی ساخته شده‌اند.

## نکته
این نسخه نمایشی است: محصولات از `src/data/store-data.json` خوانده می‌شوند و پرداخت و سرور واقعی ندارد.
