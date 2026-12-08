/**
 * Central customization configuration.
 * Drop your real assets into `public/` and update environment variables in `.env`
 * without digging through component code.
 */
export const portfolioConfig = {
  /**
   * Place your photo at `public/assets/profile.jpg`.
   * If missing, the UI renders a bespoke editorial monogram portrait frame automatically.
   */
  profileImageUrl: '/assets/profile.jpg',

  /**
   * Place your real PDF resume at `public/Sagar_Gore_Resume.pdf`.
   * Download button automatically verifies the PDF exists before downloading.
   */
  resumePdfUrl: '/Sagar_Gore_Resume.pdf',
  resumeFileName: 'Sagar_Gore_Resume.pdf',

  /**
   * Verified email address from Sagar Gore's official resume.
   * Override via VITE_CONTACT_EMAIL in `.env` if needed.
   */
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'sagargore067@gmail.com',

  /**
   * Configure a real backend form handler (Formspree, Web3Forms, or custom API endpoint)
   * via VITE_CONTACT_ENDPOINT in `.env`.
   * Without an endpoint configured, the contact form does NOT fake delivery.
   */
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '',

  /**
   * Public GitHub username for live GitHub REST API integration.
   */
  githubUsername: 'sagargore-dev',
} as const;
