# Crystal Auth — Laravel + Inertia + React

این همون صفحه‌ی لاگین کریستالی توئه که از React/Vite تبدیل شده به یه پروژه‌ی کامل **Laravel + Inertia.js + React (TypeScript)**.

کامپوننت‌ها جدا شدن:

```
resources/js/
├── app.tsx                  ← نقطه‌ی ورود Inertia
├── bootstrap.ts
├── Components/
│   ├── Background.tsx       ← لایه‌های پس‌زمینه + ذرات
│   ├── Navbar.tsx
│   ├── Crystal.tsx          ← خود کریستال
│   └── InputField.tsx       ← فیلد ورودی قابل استفاده‌ی مجدد
├── Pages/
│   └── Login.tsx            ← صفحه‌ی لاگین (با Inertia به لاراول وصله)
└── hooks/
    └── useCrystalAnimation.ts  ← انیمیشن شناوری + پارالاکس موس + پالس سابمیت
```

---

## پیش‌نیازها

قبل از شروع این‌ها باید روی سیستمت نصب باشن:

- **PHP 8.2+**  → تست: `php -v`
- **Composer**  → تست: `composer -V`
- **Node.js 18+** و **npm** → تست: `node -v`

اگه نداری: PHP و Composer رو از [getcomposer.org](https://getcomposer.org) و [php.net](https://www.php.net/downloads)، و Node رو از [nodejs.org](https://nodejs.org) بگیر. (روی ویندوز ساده‌ترین راه نصب PHP با [Laravel Herd](https://herd.laravel.com) هست.)

---

## اجرا توی VS Code — قدم به قدم

۱. فایل زیپ رو اکسترکت کن و فولدر `laravel-crystal-auth` رو توی VS Code باز کن:
   `File → Open Folder...`

۲. ترمینال VS Code رو باز کن: `` Ctrl + ` `` (یا `Terminal → New Terminal`)

۳. **پکیج‌های PHP** رو نصب کن:
   ```bash
   composer install
   ```

۴. **پکیج‌های JavaScript** رو نصب کن:
   ```bash
   npm install
   ```

۵. **کلید اپلیکیشن** رو بساز:
   ```bash
   php artisan key:generate
   ```

۶. **دیتابیس SQLite** رو بساز (ساده‌ترین حالت، نیازی به MySQL نیست):
   ```bash
   # ویندوز (PowerShell):
   New-Item database/database.sqlite

   # مک / لینوکس:
   touch database/database.sqlite
   ```
   بعد توی فایل `.env` این خط رو مطمئن شو که اینطوریه:
   ```
   DB_CONNECTION=sqlite
   ```

۷. **جدول‌ها رو بساز و یه کاربر تستی اضافه کن:**
   ```bash
   php artisan migrate --seed
   ```

۸. حالا **دو تا ترمینال جدا** لازم داری (دکمه‌ی `+` کنار ترمینال):

   ترمینال اول — سرور لاراول:
   ```bash
   php artisan serve
   ```

   ترمینال دوم — Vite (برای React و استایل‌ها):
   ```bash
   npm run dev
   ```

۹. مرورگر رو باز کن:
   ```
   http://localhost:8000
   ```

---

## کاربر تستی برای لاگین

```
ایمیل:    test@example.com
رمز عبور: password
```

---

## نکته‌ها

- اگه می‌خوای فقط برای **پروداکشن build** بگیری (به جای `npm run dev`):
  ```bash
  npm run build
  ```
- اگه با MySQL راحت‌تری، توی `.env` خط‌های `DB_*` مربوط به mysql رو از کامنت دربیار و `DB_CONNECTION=mysql` بذار.
- صفحه‌ی `Create account` و `Forgot password` فعلاً روت ندارن — هر وقت خواستی بگو تا براشون کنترلر و صفحه بسازم.
- جریان کار Inertia: کامپوننت `Login.tsx` با `useForm` فرم رو می‌گیره و با `post('/login')` می‌فرسته به `AuthController@login` توی لاراول. هیچ API جدایی لازم نیست.
