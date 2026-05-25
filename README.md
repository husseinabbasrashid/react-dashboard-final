<div align="center">

# ⬡ React Auth Dashboard

**تطبيق ويب احترافي مبني بـ React + TypeScript مع تصميم Dark Mode Glassmorphism**

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![React Query](https://img.shields.io/badge/React_Query-5.17-FF4154?style=flat-square&logo=reactquery&logoColor=white)](https://tanstack.com/query)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

</div>

---

## 📸 لمحة عن المشروع

تطبيق ويب حديث يتضمن:
- **صفحة تسجيل دخول** آمنة مع التحقق من البيانات
- **لوحة تحكم محمية** لعرض بيانات المستخدمين بتصميم زجاجي (Glassmorphism)
- **نظام مصادقة كامل** مبني على React Context + Token
- **أداء عالي** باستخدام Lazy Loading, React Query Caching, Skeleton Loaders

---

## ✨ المميزات

| الميزة | التفاصيل |
|--------|----------|
| 🔐 **تسجيل دخول** | تحقق كامل من البيانات + API حقيقي |
| 🛡️ **Protected Routes** | لوحة التحكم محمية بـ Token |
| ⚡ **React Query** | Caching + Auto-retry + Background refetch |
| 💀 **Skeleton Loading** | تحميل أنيق بدلاً من Spinner |
| 🔔 **Toast Alerts** | إشعارات نجاح وخطأ بمكتبة Sonner |
| 🚧 **Error Boundary** | منع كراش التطبيق بالكامل |
| 📦 **Lazy Loading** | Code Splitting لكل صفحة |
| ✅ **Unit Tests** | Vitest + Testing Library |
| ♿ **Accessibility** | ARIA labels + Keyboard navigation |
| 📱 **Responsive** | يعمل على جميع الشاشات |
| 🎨 **Glassmorphism** | Dark Mode + Neon Accents |

---

## 🛠 التقنيات المستخدمة

```
React 18 · Vite 5 · TypeScript 5 · React Router v6
TanStack React Query v5 · Axios v1 · Sonner
Vitest · Testing Library · ESLint · Prettier
CSS3 Custom Properties · Glassmorphism Design
reqres.in (Mock API)
```

---

## 🚀 خطوات تشغيل المشروع

### المتطلبات الأساسية

تأكد من تثبيت الأدوات التالية على جهازك:

| الأداة | الإصدار المطلوب | رابط التحميل |
|--------|----------------|-------------|
| **Node.js** | v18 أو أحدث | [nodejs.org](https://nodejs.org) |
| **npm** | يأتي مع Node.js | — |
| **Git** | أي إصدار | [git-scm.com](https://git-scm.com) |

للتحقق من التثبيت:
```bash
node --version   # يجب أن يظهر v18.x.x أو أعلى
npm --version
git --version
```

---

### 1️⃣ استنساخ المشروع

```bash
git clone https://github.com/YOUR_USERNAME/react-dashboard-final.git
cd react-dashboard-final
```

> 💡 استبدل `YOUR_USERNAME` باسم مستخدمك على GitHub

---

### 2️⃣ إعداد ملف البيئة (Environment Variables)

```bash
# على Mac/Linux
cp .env.example .env

# على Windows (PowerShell)
Copy-Item .env.example .env
```

ثم افتح ملف `.env` وتأكد أن المحتوى يشبه:
```env
VITE_API_URL=https://reqres.in/api
VITE_API_KEY=reqres-free-v1
```

---

### 3️⃣ تثبيت الحزم

```bash
npm install
```

> ⏱ قد يستغرق هذا 30-60 ثانية في أول مرة

---

### 4️⃣ تشغيل بيئة التطوير

```bash
npm run dev
```

ثم افتح المتصفح على الرابط:

```
http://localhost:5173
```

---

### 🔑 بيانات تسجيل الدخول التجريبية

```
البريد الإلكتروني : eve.holt@reqres.in
كلمة المرور      : cityslicka
```

---

## 📜 الأوامر المتاحة

```bash
npm run dev           # ▶️  تشغيل بيئة التطوير
npm run build         # 📦  بناء المشروع للإنتاج
npm run preview       # 👁️  معاينة نسخة الإنتاج
npm run test          # 🧪  تشغيل الاختبارات
npm run test:coverage # 📊  تقرير تغطية الاختبارات
npm run lint          # 🔍  فحص جودة الكود
npm run lint:fix      # 🔧  إصلاح أخطاء ESLint تلقائياً
npm run format        # ✨  تنسيق الكود بـ Prettier
```

---

## 📂 هيكل المشروع

```
src/
├── api/
│   ├── axiosInstance.ts     # Axios + interceptors + env vars
│   ├── authApi.ts           # دوال المصادقة
│   └── usersApi.ts          # دوال جلب المستخدمين
│
├── components/
│   ├── layout/
│   │   └── Navbar.tsx       # شريط التنقل العلوي
│   └── ui/
│       ├── InputField.tsx   # حقل إدخال + Accessibility
│       ├── Spinner.tsx      # مؤشر تحميل
│       ├── SkeletonCard.tsx # Skeleton loader
│       ├── UserCard.tsx     # بطاقة مستخدم (memo)
│       ├── ProtectedRoute.tsx
│       ├── PublicRoute.tsx
│       └── ErrorBoundary.tsx
│
├── context/
│   └── AuthContext.tsx      # إدارة حالة المصادقة
│
├── hooks/
│   ├── useLogin.ts          # منطق تسجيل الدخول
│   └── useUsers.ts          # React Query + pagination
│
├── pages/
│   ├── Login/LoginPage.tsx
│   └── Dashboard/DashboardPage.tsx
│
├── styles/
│   └── global.css           # Design System + Glassmorphism
│
├── tests/
│   ├── setup.ts
│   ├── validators.test.ts
│   ├── UserCard.test.tsx
│   └── InputField.test.tsx
│
├── types/index.ts            # TypeScript Interfaces
├── utils/validators.ts       # دوال التحقق
├── App.tsx                   # Router + Providers
└── main.tsx
```

---

## 🐛 حل المشاكل الشائعة

**❌ المشروع لا يعمل بعد `npm run dev`**
```bash
# احذف node_modules وأعد التثبيت
rm -rf node_modules package-lock.json
npm install
```

**❌ خطأ `VITE_API_URL is not defined`**
```bash
# تأكد من وجود ملف .env في جذر المشروع
# ويجب أن تبدأ متغيرات Vite بـ VITE_
```

**❌ البورت 5173 مشغول**
```bash
# تحقق من البورت الذي يعمل عليه vite في الطرفية
# أو اضبط بورت مختلف في vite.config.ts
```

---

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة [MIT](./LICENSE).

---

<div align="center">
صُنع بـ ❤️ باستخدام React + TypeScript
</div>
