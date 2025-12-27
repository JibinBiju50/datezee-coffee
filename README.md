# Datezee Coffee - Product Landing Website

A static product landing website for Datezee coffee, built with Astro. The site displays product information and routes customer purchases through Razorpay checkout links. Customer contact is handled via direct WhatsApp messaging.

**Live Site:** [https://datezee.in/]

## Tech Stack

- **Framework:** Astro 5.16.5
- **UI Library:** React 19.2.3
- **Styling:** Tailwind CSS 3.4.17

**External Services:**
- **Payments:** Razorpay Payment Links
- **Contact:** WhatsApp, Email, Phone

## Features

- Single-page application layout
- Responsive design using Tailwind CSS
- Razorpay checkout integration via payment link
- Floating WhatsApp button component with fixed positioning
- Contact information (phone and email) links in footer
- Anchor link navigation with smooth scroll behavior

## Payment Processing

Payments are handled via Razorpay Payment Links. The checkout button redirects to a Razorpay-hosted payment page (`https://rzp.io/rzp/xqGpmGF`). No backend server or API integration is required. Payment link URL is configured in `src/components/Checkout.astro`.

## Customer Contact

Customer contact is handled through direct links: WhatsApp (floating button), email (mailto), and phone (tel). All communication happens through external platforms; no contact forms or backend processing.

## Environment Variables

No environment variables are required. The site is fully static with hardcoded configuration values.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:4321`

3. Build for production:
   ```bash
   npm run build
   ```
   Output will be in the `dist/` directory

4. Preview production build:
   ```bash
   npm run preview
   ```

## Project Structure

```
/
├── public/                 # Static assets (images, favicon)
│   ├── Datezee-logo.png
│   ├── datezee-hero.png
│   ├── dates-seed-powder.png
│   └── ...
├── src/
│   ├── components/         # Astro components
│   │   ├── Checkout.astro        # Payment section
│   │   ├── FloatingWhatsApp.astro # WhatsApp contact button
│   │   ├── Hero.astro            # Landing section
│   │   ├── Features.astro        # Feature list
│   │   ├── ProductDetails.astro  # Product information
│   │   ├── Navbar.astro          # Navigation header
│   │   ├── Footer.astro          # Contact footer
│   │   └── DesertBanner.astro    # Banner component
│   ├── layouts/
│   │   └── Layout.astro          # Base HTML layout
│   ├── pages/
│   │   └── index.astro           # Main landing page
│   └── styles/
│       └── global.css             # Global styles
├── astro.config.mjs       # Astro configuration
├── tailwind.config.mjs    # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
```

## Deployment

The site builds to static HTML, CSS, and JavaScript files in the `dist/` directory. Deploy the contents of `dist/` to any static hosting platform:

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Any static file server

No server-side rendering or API endpoints are required.

## Author

Jibin Biju

