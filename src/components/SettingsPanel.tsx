import { Settings2, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ClockSettings, Theme } from '../types';
import { THEMES } from '../themes';

interface Props {
  settings: ClockSettings;
  updateSettings: (updates: Partial<ClockSettings>) => void;
  activeTheme: Theme;
}

export function SettingsPanel({ settings, updateSettings, activeTheme }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const isLight = activeTheme.id.includes('light');
  const isFrosted = activeTheme.id === 'frosted-glass';
  
  const textColor = isLight ? 'text-zinc-900' : 'text-zinc-100';
  const labelColor = isFrosted ? 'text-indigo-400' : isLight ? 'text-zinc-600' : 'text-zinc-400';
  const inputBg = isFrosted ? 'bg-white/5 border-white/10 hover:bg-white/10' : isLight ? 'bg-zinc-200/50 border-transparent hover:bg-zinc-200/80' : 'bg-zinc-800/50 border-transparent hover:bg-zinc-800/80';
  const panelBackdrop = isFrosted ? 'backdrop-blur-3xl' : 'backdrop-blur-xl';

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 lg:bottom-10 lg:right-10 p-4 rounded-full backdrop-blur-md shadow-lg transition-transform duration-300 hover:scale-105 active:scale-95 ${activeTheme.panelBg} ${textColor} z-40 border`}
        aria-label="Settings"
      >
        <Settings2 size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className={`fixed top-0 right-0 h-full w-full max-w-md border-l overflow-y-auto ${panelBackdrop} ${activeTheme.panelBg} ${textColor} z-50 shadow-2xl p-6 lg:p-8`}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-medium tracking-tight">Configuration</h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className={`p-2 rounded-full transition-colors ${inputBg}`}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className={`text-xs font-semibold uppercase tracking-wider mb-4 ${labelColor}`}>Display Format</h3>
                  <div className="space-y-3">
                    <Toggle 
                      label="Use 24-Hour Time" 
                      checked={settings.is24Hour} 
                      onChange={(c) => updateSettings({ is24Hour: c })} 
                      inputBg={inputBg}
                    />
                    <Toggle 
                      label="Show Seconds" 
                      checked={settings.showSeconds} 
                      onChange={(c) => updateSettings({ showSeconds: c })} 
                      inputBg={inputBg}
                    />
                    <Toggle 
                      label="Show Date" 
                      checked={settings.showDate} 
                      onChange={(c) => updateSettings({ showDate: c })} 
                      inputBg={inputBg}
                    />
                  </div>
                </section>

                <section>
                  <h3 className={`text-xs font-semibold uppercase tracking-wider mb-4 ${labelColor}`}>Typography</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {(['font-sans', 'font-serif', 'font-mono', 'font-display'] as const).map(font => {
                      const labels: Record<string, string> = {
                        'font-sans': 'Sans',
                        'font-serif': 'Serif',
                        'font-mono': 'Mono',
                        'font-display': 'Display'
                      };
                      const isActive = settings.fontFamily === font;
                      
                      return (
                        <button
                          key={font}
                          onClick={() => updateSettings({ fontFamily: font })}
                          className={`flex items-center justify-center py-3 px-4 rounded-xl border transition-all ${font} ${isActive ? 'border-current bg-current/10' : inputBg}`}
                        >
                          {labels[font]}
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section>
                  <h3 className={`text-xs font-semibold uppercase tracking-wider mb-4 ${labelColor}`}>Visual Theme</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {THEMES.map(theme => {
                      const isActive = settings.themeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          onClick={() => updateSettings({ themeId: theme.id })}
                          className={`relative flex items-center p-3 rounded-xl border transition-all ${isActive ? 'border-current bg-current/10' : inputBg}`}
                        >
                          <div className={`w-4 h-4 rounded-full mr-3 border border-white/20 ${theme.background}`} style={{ boxShadow: theme.glow ? `0 0 10px ${theme.text}` : 'none' }}>
                            <div className={`w-full h-full rounded-full opacity-50 ${theme.text} bg-current`} />
                          </div>
                          <span className="text-sm font-medium">{theme.name}</span>
                          {isActive && <Check size={14} className="absolute right-3 opacity-70" />}
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section>
                  <h3 className={`text-xs font-semibold uppercase tracking-wider mb-4 ${labelColor}`}>Effects</h3>
                  <Toggle 
                    label="Enable Neon Glow" 
                    checked={settings.glowEffect} 
                    onChange={(c) => updateSettings({ glowEffect: c })} 
                    disabled={!activeTheme.glow}
                    inputBg={inputBg}
                  />
                  {!activeTheme.glow && (
                    <p className={`text-xs mt-2 ${labelColor}`}>Glow effect is not available for the current theme.</p>
                  )}
                </section>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Toggle({ label, checked, onChange, disabled, inputBg }: { label: string, checked: boolean, onChange: (c:boolean)=>void, disabled?: boolean, inputBg: string }) {
  return (
    <label className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${inputBg}`}>
      <span className="text-sm font-medium">{label}</span>
      <div className="relative flex items-center max-w-[40px] w-full h-6">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={checked} 
          onChange={(e) => !disabled && onChange(e.target.checked)}
          disabled={disabled}
        />
        <div className={`w-10 h-6 rounded-full transition-colors duration-300 border ${checked ? 'bg-current/20 border-current/30' : 'bg-black/10 border-black/10 dark:bg-white/10 dark:border-white/10'}`}></div>
        <div className={`absolute w-4 h-4 rounded-full transition-transform duration-300 shadow-sm ${checked ? 'translate-x-5 bg-current border border-current' : 'translate-x-1 bg-zinc-500'}`}></div>
      </div>
    </label>
  );
}
