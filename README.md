# Sagar Gore — Developer Portfolio

Premium animated portfolio built with **React, Vite, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide React, and React Router**.

## Quick Commands

```bash
npm install
npm run dev      # Starts dev server on http://127.0.0.1:5174
npm run test     # Runs Vitest unit & component test suite
npm run build    # Type-checks and builds production bundle
```

## Personalizing Your Real Assets

1. **Profile Photo**: Place your photo at `public/assets/profile.jpg` (or update `profileImageUrl` in `src/config/portfolioConfig.ts`).
2. **Resume PDF**: Place your resume PDF at `public/Sagar_Gore_Resume.pdf`. The **Download Resume** buttons automatically verify the PDF and download it once present.
3. **Certificate Images**: Place certificate scans inside `public/assets/certificates/` matching:
   - `microsoft-elevate-azure.png`
   - `softjs3-mern.png`
   - `edunet-foundation.png`
   - `codemore-internship.png`
   - `tekloomy-selection.png`
4. **Contact Form & Direct Email**: Copy `.env.example` to `.env` and configure:
   - `VITE_CONTACT_ENDPOINT` (e.g., Formspree, Web3Forms, or custom backend endpoint) for live form submission.
   - `VITE_CONTACT_EMAIL` when ready to publish your direct email address.
