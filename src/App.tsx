import { ClockDisplay } from './components/ClockDisplay';
import { SettingsPanel } from './components/SettingsPanel';
import { useSettings } from './hooks/useSettings';
import { THEMES } from './themes';

export default function App() {
  const { settings, updateSettings } = useSettings();
  const activeTheme = THEMES.find(t => t.id === settings.themeId) || THEMES[0];

  return (
    <div className={`relative overflow-hidden selection:bg-current/20 font-sans w-full min-h-screen flex flex-row ${activeTheme.background} ${activeTheme.text}`}>
      {/* Mesh Background Elements */}
      {activeTheme.id === 'frosted-glass' && (
        <>
          <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-[-100px] right-[200px] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute top-[100px] right-[-50px] w-[400px] h-[400px] bg-purple-600/25 rounded-full blur-[110px] pointer-events-none"></div>
        </>
      )}

      <div className="flex-1 flex flex-col z-10 relative">
        <ClockDisplay settings={settings} activeTheme={activeTheme} />
      </div>
      <SettingsPanel settings={settings} updateSettings={updateSettings} activeTheme={activeTheme} />
    </div>
  );
}
