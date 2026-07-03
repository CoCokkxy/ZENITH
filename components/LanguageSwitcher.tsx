'use client';

import { useI18n } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-full p-1">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-sm rounded-full transition ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-gray-600 hover:text-primary'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('zh')}
        className={`px-3 py-1 text-sm rounded-full transition ${
          language === 'zh'
            ? 'bg-primary text-white'
            : 'text-gray-600 hover:text-primary'
        }`}
      >
        中文
      </button>
    </div>
  );
}
