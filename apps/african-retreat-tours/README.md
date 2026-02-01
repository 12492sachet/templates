# African Retreat Tours – Next.js Website

Modern Next.js 14 + Tailwind CSS + React website for **African Retreat Tours & Travel Limited** (https://africanretreattours.com/). Built from the travel-agency landing concept and tailored for Kenya wildlife safaris and mission trips.

## Features

- **Home** – Hero, welcome, core services, why choose us, featured safaris, top destinations, CTA
- **About Us** – Company story, mission, why book with us
- **Services** – Wildlife safaris, mission trips, vehicle hire, air ticketing, hotels, meetings & conferencing
- **Kenya Safaris** – Safaris from Nairobi, experiences (balloon, Masai village), safaris from Mombasa/Diani
- **Mission Trips** – Types of mission work, featured mission trip packages
- **Destinations** – Wildlife parks, reserves, conservancies, beach destinations
- **Travel Info (FAQ)** – FAQs on mission trips, safety, vehicles, payment, packing
- **Gallery** – Safari and mission trip photos
- **Contact** – Location, email, phone, WhatsApp, social links
- **Enquire** – Quick trip request form (name, dates, travellers, requests)

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **next/image** – Remote images from `africanretreattours.com` and `images.unsplash.com` (see `next.config.mjs`)

## Run locally

```bash
cd apps/african-retreat-tours
npm install   # if not already done
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Using African Retreat Tours images

`next.config.mjs` allows images from:

- `https://africanretreattours.com/**`
- `https://images.unsplash.com/**`

To use their site’s images, replace any `src` in components/pages with the full URL from their site (e.g. from their WordPress media). Placeholder safari/beach images currently use Unsplash for layout and design.

## Project structure

```
src/
  app/
    layout.tsx      # Root layout with Header & Footer
    page.tsx        # Home
    globals.css
    about/
    services/
    kenya-safaris/
    mission-trips/
    destinations/
    faq/
    gallery/
    contact/
    enquire/
  components/
    Header.tsx
    Footer.tsx
    Hero.tsx
    SafariCard.tsx
    ServiceCard.tsx
```
