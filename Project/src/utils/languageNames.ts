export const getFullLanguageName = (code: string, locale: string = 'ru-RU'): string => {
  try {
    if (!code) return "Нет информации";

    const displayNames = new Intl.DisplayNames([locale], { type: 'language' });
    return displayNames.of(code) || code;
  } catch (error) {
    console.warn(`Cannot get language name for code: ${code}`, error);
    return code;
  }
};