import { useSettings } from '../contexts/SettingsContext';

export function useTranslation() {
  const { t, language, setLanguage } = useSettings();
  return { t, language, setLanguage };
}
