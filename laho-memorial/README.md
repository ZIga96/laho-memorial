# LaHo - LastHope (1903-2025) — Memorial Website

**Opis**
Projekt je enostavna React (Vite) aplikacija z Tailwind CSS in Leaflet zemljevidom. Namenjena je kot spletni memorial ladje LaHo (LastHope). Galerija je prazna — slike dodaj v `public/images/`.

## Kako zagnati lokalno
1. Namesti odvisnosti:
```bash
npm install
```
2. Zaženi razvojni strežnik:
```bash
npm run dev
```
Odpri `http://localhost:5173`.

## Build in deploy
Za Vercel:
1. Push repo na GitHub.
2. Poveži repo na https://vercel.com (New Project → Import Git Repository).
3. Framework: Vite, Build command: `npm run build`, Output directory: `dist`.
4. Deploy.

## Strukturа
- `public/images/` - tukaj dodaj svoje slike (npr. `laho-hero.jpg`, `laho-1.jpg` ...)
- `src/ShipMemorial.jsx` - glavna komponenta
- `src/main.jsx`, `src/index.css` - konfiguracija

## Opombe
- Če želiš povezavo za donacije (Stripe/PayPal), ti lahko dodam primer serverless funkcije in navodila.
