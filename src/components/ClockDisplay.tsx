import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClockSettings, Theme } from '../types';

export function ClockDisplay({ settings, activeTheme }: { settings: ClockSettings, activeTheme: Theme }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Sync to start of next second for better accuracy
    const msUntilNextSecond = 1000 - new Date().getMilliseconds();
    
    let timerId: NodeJS.Timeout;
    
    const startTick = () => {
      setTime(new Date());
      timerId = setInterval(() => {
        setTime(new Date());
      }, 1000);
    };

    const initialTimeout = setTimeout(startTick, msUntilNextSecond);

    return () => {
      clearTimeout(initialTimeout);
      if (timerId) clearInterval(timerId);
    };
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const displayHours = settings.is24Hour ? hours : hours % 12 || 12;
  const ampm = hours >= 12 ? 'PM' : 'AM';

  const pad = (n: number) => n.toString().padStart(2, '0');

  const glowStyle = settings.glowEffect && activeTheme.glow 
    ? activeTheme.glow 
    : '';

  return (
    <div className={`flex flex-col items-center justify-center min-h-[100dvh] w-full transition-colors duration-1000 ${settings.fontFamily}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={`flex flex-col items-center tracking-tight transition-all duration-700 w-full ${glowStyle}`}
      >
        <div className="flex-1 flex flex-col items-center justify-center -mt-10 sm:-mt-20">
          <div className="flex flex-row items-baseline justify-center relative select-none">
            <span className="text-[5rem] sm:text-[8rem] md:text-[10rem] lg:text-[180px] font-black tracking-tighter leading-none mb-4 drop-shadow-2xl" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {pad(displayHours)}<span className={activeTheme.id === 'frosted-glass' ? 'opacity-80' : 'opacity-90'}>:</span>{pad(minutes)}
            </span>
            
            <AnimatePresence>
              {settings.showSeconds && (
                <motion.span 
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 0.85, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`text-[2.5rem] sm:text-[4rem] md:text-[6rem] lg:text-[180px] font-black tracking-tighter leading-none mb-4 drop-shadow-2xl ml-1 overflow-hidden ${activeTheme.id === 'frosted-glass' ? 'text-indigo-400/80' : 'opacity-80'}`}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  :{pad(seconds)}
                </motion.span>
              )}
            </AnimatePresence>

            {!settings.is24Hour && (
              <span className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bold opacity-60 ml-3 sm:ml-6 ml-auto">
                {ampm}
              </span>
            )}
          </div>

          {settings.showDate && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-wrap items-center justify-center gap-4 text-sm sm:text-lg md:text-xl tracking-[0.2em] uppercase font-light translate-y-[-1rem] md:translate-y-[-2rem] ${activeTheme.id === 'frosted-glass' ? 'text-slate-300' : 'opacity-70'}`}
            >
              <span>{time.toLocaleDateString(undefined, { weekday: 'long' })}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${activeTheme.id === 'frosted-glass' ? 'bg-indigo-500' : 'bg-current opacity-50'}`}></div>
              <span>{time.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
