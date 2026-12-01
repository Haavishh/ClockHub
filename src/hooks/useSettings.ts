import { useState, useEffect } from 'react';
import { ClockSettings } from '../types';

const DEFAULT_SETTINGS: ClockSettings = {
  is24Hour: false,
  showSeconds: true,
  showDate: true,
  fontFamily: 'font-sans',
  themeId: 'frosted-glass',
  glowEffect: false,
};

export function useSettings() {
  const [settings, setSettings] = useState<ClockSettings>(() => {
    try {
      const saved = localStorage.getItem('chrono-settings');
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to parse settings", e);
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem('chrono-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (updates: Partial<ClockSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return { settings, updateSettings };
}
