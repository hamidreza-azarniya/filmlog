# FilmLog

A modern, responsive movie-discovery landing page built with React and Vite.  
یک لندینگ‌پیج مدرن و واکنش‌گرا برای کشف فیلم، ساخته‌شده با React و Vite.

**[English](#english)** | **[فارسی](#فارسی)**

---

## English

### Overview
**FilmLog** (`filmweb`) is a front-end movie website UI focused on clean visuals and smooth interactions. It includes a cinematic hero section, a glass-style header, responsive navigation, a search overlay, and dark/light theme support.

> This repository currently contains the UI/front-end implementation. Search, bookmarks, and navigation links are ready as interface elements and can be connected to real data or routing.

### Features
- **Responsive header** with desktop and mobile navigation
- **Search overlay** with auto-focus and `Esc` to close
- **Dark/Light theme toggle** with persistence via `localStorage`
- **Cinematic hero section** with image background and gradient overlay
- **Glassmorphism UI** using custom CSS variables and Tailwind CSS
- **Bootstrap Icons** for clean, lightweight iconography
- **Vite-powered development** for fast local development and builds

### Tech Stack
- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/)

### Project Structure
```text
filmweb/
├── public/
│   ├── img/                  # Hero and media images
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── header/
│   │   │   ├── header.jsx    # Main header layout
│   │   │   ├── desktop.jsx   # Desktop navigation
│   │   │   ├── mobile.jsx    # Mobile navigation
│   │   │   └── search.jsx    # Search modal/overlay
│   │   └── main/
│   │       └── mainPart.jsx  # Hero/main section
│   ├── css/
│   │   ├── app.css           # Tailwind/imports and global styles
│   │   └── style.css         # Theme variables and custom styles
│   ├── app.jsx               # App composition
│   ├── darkLight.jsx         # Theme toggle logic
│   └── main.jsx              # React entry point
├── index.html
├── package.json
└── vite.config.js
```

### Getting Started

#### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)

#### Installation
```bash
npm install
```

#### Run Development Server
```bash
npm run dev
```
Then open the local URL shown in the terminal (usually `http://localhost:5173`).

#### Build for Production
```bash
npm run build
```

#### Preview Production Build
```bash
npm run preview
```

#### Lint
```bash
npm run lint
```

### Customization
- **Theme colors and visual tokens:** `src/css/style.css`
- **Global/Tailwind styles:** `src/css/app.css`
- **Hero content and image:** `src/components/main/mainPart.jsx`
- **Navigation items:** `src/components/header/desktop.jsx` and `src/components/header/mobile.jsx`
- **Search UI behavior/text:** `src/components/header/search.jsx`
- **Default HTML metadata/theme:** `index.html`

### Notes
- The project uses local images from `public/img/`.
- Theme preference is stored in `localStorage` under the `theme` key.
- The UI is currently static and can be extended with APIs, routing, and real search/bookmark functionality.

---

## فارسی

<div dir="rtl">

### معرفی
**FilmLog** (با نام پکیج `filmweb`) یک رابط کاربری فرانت‌اند برای وب‌سایت فیلم است که با تمرکز روی ظاهر مدرن و تجربه کاربری روان طراحی شده. این پروژه شامل بخش Hero سینمایی، هدر شیشه‌ای (Glassmorphism)، منوی واکنش‌گرا، پنل جستجو و پشتیبانی از حالت روشن/تاریک است.

> این مخزن در حال حاضر شامل پیاده‌سازی UI/فرانت‌اند است. بخش‌های جستجو، بوکمارک و لینک‌های منو به‌صورت رابط کاربری آماده هستند و می‌توان آن‌ها را به داده واقعی یا سیستم مسیریابی متصل کرد.

### ویژگی‌ها
- **هدر واکنش‌گرا** با منوی دسکتاپ و موبایل
- **پنل جستجو** با فوکوس خودکار و امکان بستن با کلید `Esc`
- **تغییر حالت روشن/تاریک** با ذخیره تنظیم در `localStorage`
- **بخش Hero سینمایی** با تصویر پس‌زمینه و لایه گرادینت
- **طراحی Glassmorphism** با متغیرهای CSS سفارشی و Tailwind CSS
- **استفاده از Bootstrap Icons** برای آیکن‌های سبک و تمیز
- **توسعه سریع** با Vite

### تکنولوژی‌ها
- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/)

### ساختار پروژه
</div>

```text
filmweb/
├── public/
│   ├── img/                  # تصاویر Hero و رسانه
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── header/
│   │   │   ├── header.jsx    # ساختار اصلی هدر
│   │   │   ├── desktop.jsx   # منوی دسکتاپ
│   │   │   ├── mobile.jsx    # منوی موبایل
│   │   │   └── search.jsx    # مودال/اورلی جستجو
│   │   └── main/
│   │       └── mainPart.jsx  # بخش اصلی/Hero
│   ├── css/
│   │   ├── app.css           # ایمپورت Tailwind و استایل‌های عمومی
│   │   └── style.css         # متغیرهای تم و استایل‌های سفارشی
│   ├── app.jsx               # ترکیب کامپوننت‌های اپ
│   ├── darkLight.jsx         # منطق تغییر تم
│   └── main.jsx              # نقطه ورود React
├── index.html
├── package.json
└── vite.config.js
```

<div dir="rtl">

### شروع به کار

#### پیش‌نیازها
- [Node.js](https://nodejs.org/) (نسخه LTS پیشنهاد می‌شود)
- npm (همراه Node.js نصب می‌شود)

#### نصب وابستگی‌ها
</div>

```bash
npm install
```

<div dir="rtl">

#### اجرای پروژه در حالت توسعه
</div>

```bash
npm run dev
```

<div dir="rtl">
سپس آدرس نمایش‌داده‌شده در ترمینال را باز کنید (معمولاً `http://localhost:5173`).
</div>

<div dir="rtl">

#### ساخت نسخه Production
</div>

```bash
npm run build
```

<div dir="rtl">

#### پیش‌نمایش خروجی Production
</div>

```bash
npm run preview
```

<div dir="rtl">

#### بررسی lint
</div>

```bash
npm run lint
```

<div dir="rtl">

### سفارشی‌سازی
- **رنگ‌ها و متغیرهای ظاهری تم:** `src/css/style.css`
- **استایل‌های عمومی/Tailwind:** `src/css/app.css`
- **محتوا و تصویر بخش Hero:** `src/components/main/mainPart.jsx`
- **آیتم‌های منو:** `src/components/header/desktop.jsx` و `src/components/header/mobile.jsx`
- **متن و رفتار پنل جستجو:** `src/components/header/search.jsx`
- **متادیتا و تم پیش‌فرض HTML:** `index.html`

### نکته‌ها
- پروژه از تصاویر محلی داخل `public/img/` استفاده می‌کند.
- وضعیت تم در `localStorage` با کلید `theme` ذخیره می‌شود.
- رابط کاربری فعلاً استاتیک است و می‌تواند با API، Routing و قابلیت واقعی جستجو/بوکمارک توسعه پیدا کند.

</div>
