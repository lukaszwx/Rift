// Textos editoriais ficam nos dados dos sabores. Esta camada resolve o idioma.
export const detectLanguage = language => String(language).toLowerCase().startsWith('pt') ? 'pt' : 'en';
export const translate = (value, language) => typeof value === 'string' ? value : value?.[language] ?? value?.en ?? '';
