import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale, Locale, localeToMessageFile } from './src/i18n/config';

export default getRequestConfig(async ({ requestLocale }) => {
  // Get locale from URL segment (provided by next-intl middleware)
  let locale = await requestLocale;

  // Validate locale, fallback to default
  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale;
  }

  // Get the message file name for this locale
  const messageFileName = localeToMessageFile[locale as Locale] || 'en';
  const defaultMessageFileName = localeToMessageFile[defaultLocale] || 'en';

  // Load default locale messages as fallback
  let defaultMessages: Record<string, unknown> = {};
  try {
    defaultMessages = (await import(`./messages/${defaultMessageFileName}.json`)).default;
  } catch (error) {
    console.error(`Failed to load default locale (${defaultMessageFileName}) messages:`, error);
  }

  // Load requested locale messages
  let localeMessages: Record<string, unknown> = {};
  try {
    localeMessages = (await import(`./messages/${messageFileName}.json`)).default;
  } catch (error) {
    console.error(`Failed to load locale (${messageFileName}) messages:`, error);
    localeMessages = defaultMessages;
  }

  // Merge: default -> locale
  const messages = locale === defaultLocale
    ? localeMessages
    : { ...defaultMessages, ...localeMessages };

  return {
    locale,
    messages,
    onError(error) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Translation error:', error);
      }
    },
    getMessageFallback({ namespace, key }) {
      const path = [namespace, key].filter((part) => part != null).join('.');
      if (process.env.NODE_ENV === 'development') {
        console.warn(`Missing translation key: ${path}`);
      }
      return path;
    },
  };
});
