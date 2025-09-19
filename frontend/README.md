# GeekSynergy Full‑Stack App

This project includes a React (Vite) frontend and an Express + MongoDB backend implementing:

- User registration with encrypted passwords
- Login with JWT
- List all users
- Update a user's name/phone/profession
- Delete a user

## Quick start

1. Create a `.env` file in `backend/`:

```
MONGODB_URI=mongodb://localhost:27017/geeksynergy
JWT_SECRET=supersecret_change_me
PORT=5000
```

2. Install deps and run both servers:

```
npm install
npm run dev
```

Frontend runs at http://localhost:5173 and backend at http://localhost:5000

You can adjust the API base URL in `src/config.js` if needed.

## Available API

- POST `/api/auth/register` { name, password, email, phone, profession }
- POST `/api/auth/login` { email, password }
- GET `/api/users` (Bearer token)
- PUT `/api/users/:id` (Bearer token) { name, phone, profession }
- DELETE `/api/users/:id` (Bearer token)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
