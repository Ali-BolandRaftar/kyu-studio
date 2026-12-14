# وب‌سایت کیو استودیو (Kyu Studio)

لندینگ‌پیج تک‌صفحه‌ای، سبک «ژئومتریک بازیگوش»، فارسی/RTL با فونت وزیرمتن،
تم قرمز برند `#f54647` و پشتیبانی کامل از حالت روشن/تاریک.

بدون بیلد و بدون وابستگی؛ فقط HTML/CSS/JS خالص. مستقیم روی
Vercel / Netlify / GitHub Pages قابل انتشار است.

## ساختار

```
index.html              صفحهٔ اصلی
assets/css/styles.css   استایل‌ها و توکن‌های طراحی
assets/js/main.js       تم، زبان، منو، انیمیشن اسکرول
assets/js/i18n.js       دیکشنری فارسی/انگلیسی (آمادهٔ دوزبانه)
assets/img/             لوگو
```

## پیش‌نمایش محلی

هر سرور استاتیک کافی است، مثلاً:

```bash
npx serve .
# یا
python -m http.server 8000
```

سپس `http://localhost:8000` را باز کن.

## انتشار

- **Vercel:** پوشه را ایمپورت کن؛ Framework Preset را `Other` بگذار، Build Command خالی و
  Output Directory برابر `.` باشد.
- **Netlify:** پوشه را Drag & Drop کن یا ریپو را وصل کن؛ Build Command خالی، Publish directory = `.`.
- **GitHub Pages:** فایل‌ها را در ریشهٔ ریپو بگذار و از Settings → Pages شاخهٔ `main` و پوشهٔ
  `/root` را انتخاب کن.

## جایگزینی تصاویر و تریلر

در بخش «رسانه» (`#media`) هر پلیس‌هولدر یک بلوک است:

```html
<div class="media-placeholder"> ... </div>
```

برای جایگزینی، کل بلوک را با تصویر نهایی عوض کن:

```html
<img class="media-img" src="assets/img/shot-1.webp" alt="نمای بازی زالزالک" />
```

برای تریلر، محتوای `.media-video` را با ویدیو یا ایمبد جایگزین کن:

```html
<video class="media-img" controls poster="assets/img/poster.webp">
  <source src="assets/video/trailer.mp4" type="video/mp4" />
</video>
```

## ویرایش متن‌ها و دوزبانه کردن

- متن‌های صفحه در `index.html` داخل `data-i18n="key"` هستند.
- ترجمهٔ هر کلید در `assets/js/i18n.js` در دو شیء `fa` و `en` نگهداری می‌شود.
- برای افزودن زبان جدید (مثلاً `ar`): یک شیء با همان کلیدها اضافه کن و در `main.js`
  مقدار `currentLang` را گسترش بده.

## تم و رنگ

- رنگ برند فقط `--brand: #f54647` است؛ بقیهٔ رنگ‌ها خنثی هستند.
- تم‌ها در `styles.css` زیر `[data-theme="dark"]` و `[data-theme="light"]` تعریف شده‌اند.
- انتخاب کاربر در `localStorage` ذخیره می‌شود و در اولین بازدید از تنظیمات سیستم پیروی می‌کند.

## کارهای باقی‌مانده (Placeholder)

- آدرس ایمیل واقعی: الان `hello@kyustudio.ir` است.
- لینک شبکه‌های اجتماعی: الان `#` است.
- تصاویر اسکرین‌شات و تریلر نهایی.
- جایگزینی لوگوی PNG با SVG در صورت آماده شدن.
