# Menuverse — Laravel + Inertia + React

این همون صفحه‌ی **«Choose Your World»** توئه که ۵ تا تم داره (NOIR / PAPER / NEON / KAZE / EMBER)، تبدیل شده به یه پروژه‌ی کامل **Laravel 12 + Inertia.js + React (TypeScript)**.

کامپوننت‌ها جدا شدن:

```
resources/js/
├── app.tsx                    ← نقطه‌ی ورود Inertia
├── bootstrap.ts
├── types/
│   └── theme.ts               ← تایپ‌های مشترک (ThemeDefinition, ThemeId ...)
├── data/
│   └── themes.ts              ← تعریف ۵ تم + داده‌ی کارت‌ها
├── hooks/
│   └── useThemeVars.ts        ← اعمال متغیرهای CSS تم روی document
├── Components/
│   ├── Layout.tsx             ← Background (مدارها/دانه/ستاره‌ها) + Navbar
│   ├── ThemeCard.tsx          ← کارت هر تم
│   ├── GateScreen.tsx         ← صفحه‌ی انتخاب تم
│   ├── FormInput.tsx          ← فیلد ورودی قابل استفاده‌ی مجدد
│   └── LoginScreen.tsx        ← فرم لاگین (با Inertia به لاراول وصله)
└── Pages/
    └── Menuverse.tsx          ← صفحه‌ی اصلی که همه رو می‌چینه
```

> توجه: استایل‌ها که قبلاً inline داخل `<style>` بودن، کشیده شدن بیرون توی `resources/css/app.css`.

---

## پیش‌نیازها (روی مک خودت)

- **PHP 8.2+** → تست: `php -v`
- **Composer** → تست: `composer -V`
- **Node.js 18+** و **npm** → تست: `node -v`

روی مک ساده‌ترین راه نصب PHP و Composer، استفاده از [Laravel Herd](https://herd.laravel.com) یا Homebrew هست:
```bash
brew install php composer node
```

---

## اجرا توی VS Code — قدم به قدم

۱. زیپ رو اکسترکت کن و فولدر `menuverse-laravel` رو توی VS Code باز کن.

۲. ترمینال: `` Ctrl + ` ``

۳. پکیج‌های PHP:
   ```bash
   composer install
   ```

۴. پکیج‌های JavaScript:
   ```bash
   npm install
   ```

۵. کلید اپ:
   ```bash
   php artisan key:generate
   ```

۶. دیتابیس SQLite (روی مک):
   ```bash
   touch database/database.sqlite
   ```
   مطمئن شو توی `.env` این خط هست: `DB_CONNECTION=sqlite`

۷. جدول‌ها + کاربر تستی:
   ```bash
   php artisan migrate --seed
   ```

۸. دو تا ترمینال جدا (دکمه‌ی `+`):

   ```bash
   php artisan serve     # ترمینال ۱
   ```
   ```bash
   npm run dev           # ترمینال ۲
   ```

۹. مرورگر: `http://localhost:8000`

---

## کاربر تستی

```
ایمیل:    test@example.com
رمز عبور: password
```

---

## جریان کار

- اول صفحه‌ی **انتخاب تم** میاد. روی هر کارت hover کنی، کل صفحه پیش‌نمایش اون تم رو نشون می‌ده.
- یه تم انتخاب کنی → فرم لاگین اون تم باز می‌شه.
- فرم با `useForm` فیلدهای `email`, `password` و `theme` رو می‌فرسته به `AuthController@login`. تم انتخابی توی session ذخیره می‌شه.

## نکته‌ها
- build پروداکشن: `npm run build`
- صفحه‌های `Create account` و `Forgot password` لینک دارن ولی روت ندارن — هر وقت خواستی بگو تا بسازم.
- اگه MySQL می‌خوای، توی `.env` خط‌های `DB_*` مربوط به mysql رو از کامنت دربیار و `DB_CONNECTION=mysql` بذار.
