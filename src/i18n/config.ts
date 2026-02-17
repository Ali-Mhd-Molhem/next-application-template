// Supported locales for the application (BCP 47 format for URL routing)
export const locales = ['en-US', 'es-ES', 'fr-FR'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en-US';

// Map URL locale (BCP 47) to message file name
export const localeToMessageFile: Record<Locale, string> = {
  'en-US': 'en',
  'es-ES': 'es',
  'fr-FR': 'fr',
};

// Language names for display
export const languageNames: Record<Locale, string> = {
  'en-US': 'English',
  'es-ES': 'Español',
  'fr-FR': 'Français',
};
