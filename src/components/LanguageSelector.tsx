import { useState, useRef, useEffect } from "react";
import { Languages, ChevronDown } from "lucide-react";
import { Language } from "../translations";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const languageOptions = [
  { code: 'it' as Language, label: 'Italiano [ITA]', flag: '🇮🇹' },
  { code: 'es' as Language, label: 'Español [SPA]', flag: '🇪🇸' },
  { code: 'en' as Language, label: 'English [ENG]', flag: '🇬🇧' },
];

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = languageOptions.find(lang => lang.code === currentLanguage) || languageOptions[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageSelect = (lang: Language) => {
    onLanguageChange(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
      >
        <Languages className="w-5 h-5 text-primary" />
        <span className="text-lg">{currentLang.flag}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-card border-2 border-border rounded-lg shadow-lg overflow-hidden z-50">
          {languageOptions.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors ${
                currentLanguage === lang.code ? 'bg-primary/10' : ''
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className={currentLanguage === lang.code ? 'text-primary' : ''}>
                {lang.label}
              </span>
              {currentLanguage === lang.code && (
                <span className="ml-auto text-primary">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
