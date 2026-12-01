export interface Theme {
  id: string;
  name: string;
  background: string;
  text: string;
  glow: string | null;
  panelBg: string;
}

export type FontFamily = 'font-sans' | 'font-mono' | 'font-serif' | 'font-display';

export interface ClockSettings {
  is24Hour: boolean;
  showSeconds: boolean;
  showDate: boolean;
  fontFamily: FontFamily;
  themeId: string;
  glowEffect: boolean;
}
