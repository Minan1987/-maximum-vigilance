/**
 * Central source for company details that still need client confirmation.
 * Replace every value marked isPlaceholder before publishing final business info.
 */
export const siteConfig = {
  contact: {
    phone: {
      value: "+49 69 0000 0000",
      isPlaceholder: true,
    },
    address: {
      de: "Frankfurt am Main, Deutschland",
      en: "Frankfurt am Main, Germany",
      isPlaceholder: true,
    },
    emails: [
      "info@maximum-vigilance.de",
      "geschaeftsfuehrung@maximum-vigilance.de",
    ],
  },
  socialLinks: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/replace-with-mv-security",
      isPlaceholder: true,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/maximum.vigilance.security/",
      isPlaceholder: false,
    },
  ],
  // Example figures only. Replace these temporary values with client-confirmed statistics.
  statistics: [
    {
      value: "10+",
      label: { de: "Jahre Erfahrung", en: "Years of experience" },
      isPlaceholder: true,
    },
    {
      value: "500+",
      label: { de: "Erfolgreiche Einsätze", en: "Successful assignments" },
      isPlaceholder: true,
    },
    {
      value: "100+",
      label: { de: "Zufriedene Kunden", en: "Satisfied clients" },
      isPlaceholder: true,
    },
  ],
};
