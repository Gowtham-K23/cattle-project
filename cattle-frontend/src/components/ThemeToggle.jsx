import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-all
                 duration-300 focus:outline-none focus:ring-2
                 focus:ring-primary-500 focus:ring-offset-2
                 dark:focus:ring-offset-gray-900"
      style={{
        background: isDark
          ? 'linear-gradient(135deg, #1e3a5f, #0f172a)'
          : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
      }}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>

      {/* Track icons */}
      <Sun  className="absolute left-1.5 top-1.5 w-4 h-4
                       text-yellow-100 opacity-80" />
      <Moon className="absolute right-1.5 top-1.5 w-4 h-4
                       text-blue-200 opacity-80" />

      {/* Sliding circle */}
      <div className={`absolute top-0.5 w-6 h-6 rounded-full shadow-md
                       transition-all duration-300 flex items-center
                       justify-center
                       ${isDark
                         ? 'translate-x-7 bg-gray-900'
                         : 'translate-x-0.5 bg-white'}`}>
        {isDark
          ? <Moon className="w-3.5 h-3.5 text-blue-400" />
          : <Sun  className="w-3.5 h-3.5 text-yellow-500" />
        }
      </div>
    </button>
  );
}