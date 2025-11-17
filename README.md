# Monite Shop

Full-stack Next.js (TypeScript) storefront for selling Monite Free Fire digital keys. Includes authentication, checkout with key reservation, user dashboard, and admin key management. Tailwind CSS + shadcn-style UI components with dark theme.

## Getting started

```bash
npm install
npm run dev
```

Create a `.env` file using `.env.example` and provide:

```
MONGODB_URI=<your mongodb connection>
JWT_SECRET=<secure secret>
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Features
- Registration/login with hashed passwords and secure JWT cookie
- Portuguese/English copy selection via `Accept-Language`
- Plan cards for Basic/Pro with durations
- Checkout that verifies available keys and creates orders
- User dashboard with sidebar, order history, and downloads
- Admin page for key inventory (requires `role: "admin"` in the user document)
