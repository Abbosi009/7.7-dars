# My React App — Login & Register (Formik)

Bu kichik loyiha `Formik` va `Yup` bilan ishlaydigan to'liq frontend `Login` va `Register` formalarini o'z ichiga oladi.

Demo backend sifatida `https://reqres.in` ishlatilgan (faqat misol uchun). Siz haqiqiy API manzilingizni `src/services/auth.js` faylida `API_URL` o'zgartirib ulashingiz mumkin.

Tez boshlash:

```powershell
cd my-react-app
npm install
# agar kerak bo'lsa qo'shing:
npm install formik yup react-router-dom
npm run dev
```

Test login / register uchun `reqres.in` mavjud test credential-lari:
- Register: `eve.holt@reqres.in` + `pistol` (misol uchun)
- Login: `eve.holt@reqres.in` + `cityslicka`

Fayllar:
- `src/components/Register.jsx` — ro'yxatdan o'tish formasi
- `src/components/Login.jsx` — login formasi
- `src/services/auth.js` — auth API chaqiriqlari (reqres.in misol)

Keyingi qadamlar:
- Backendingizga moslashtirishni xohlaysizmi? Men `auth.js` ni real API bilan bog'lashga yordam beraman.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
