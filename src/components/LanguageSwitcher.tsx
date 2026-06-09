import React, { useState, useRef, useEffect } from "react";
import { Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { useSettings } from "../contexts/SettingsContext";

export function LanguageSwitcher() {
  const { language, setLanguage } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleOpen = () => setIsOpen(!isOpen);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'sw', label: 'Kiswahili' },
    { code: 'fr', label: 'Français' },
  ] as const;

  return (
    <div className="relative group" ref={ref}>
      <button 
        onClick={toggleOpen}
        className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
        title="Change Language"
      >
        <Globe className="h-5 w-5" />
        <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-slate-200 dark:bg-slate-700 w-4 h-4 rounded-full flex items-center justify-center border border-white dark:border-slate-900 leading-none">
          {language.toUpperCase()}
        </span>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-32 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          {languages.map(l => (
            <button 
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                setIsOpen(false);
              }}
              className={cn(
                "w-full text-left px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors",
                language === l.code ? "font-bold text-emerald-600 dark:text-emerald-400" : "text-slate-700 dark:text-slate-300"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
