# 🏠 PenginapanTerUpdate V2

Platform pencarian penginapan terlengkap di Indonesia. Sewa kosan, villa, kontrakan, dan ruko dengan mudah.

## ✨ Features

✅ **Guest Mode** - Browse tanpa login  
✅ **Multi-Period Pricing** - Harian, Mingguan, Bulanan, Tahunan  
✅ **Multiple Property Types** - Kosan, Villa, Kontrakan, Ruko  
✅ **Feed System** - Seperti FB Marketplace  
✅ **Google OAuth** - Login super simple  
✅ **Optional Login** - Untuk reviews & favorites  

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 📁 Project Structure

```
penginapanterupdate/
├── app/              # Next.js 14 App Router
├── components/       # React components
├── lib/             # Utilities & database
├── types/           # TypeScript types
├── hooks/           # Custom React hooks
├── config/          # Configuration
├── public/          # Static files
└── docs/            # Documentation
```

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Auth:** NextAuth.js (Google OAuth)
- **Images:** Cloudinary
- **UI:** shadcn/ui + Radix UI
- **State:** React Query + SWR

## 📄 License

MIT
