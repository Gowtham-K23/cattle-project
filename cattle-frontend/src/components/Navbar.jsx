import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';
import ThemeToggle from './ThemeToggle';
import { LogOut, Beef } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getProfile } from '../api/profile';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const [avatar,     setAvatar]     = useState(null);
  const [scrolled,   setScrolled]   = useState(false);

  useEffect(() => {
    if (user) {
      getProfile()
        .then(res => setAvatar(res.data.avatarUrl))
        .catch(() => {});
    }
  }, [user]);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  return (
    <nav className={`bg-white dark:bg-gray-900 sticky top-0 z-40
                     border-b border-gray-100 dark:border-gray-800
                     transition-all duration-300
                     ${scrolled ? 'shadow-lg' : 'shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center
                      justify-between">

        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => navigate(
            user?.role === 'SELLER'
              ? '/seller/dashboard'
              : '/buyer/dashboard'
          )}>
          <div className="bg-primary-100 dark:bg-primary-900 p-1.5
                          rounded-xl group-hover:bg-primary-200
                          dark:group-hover:bg-primary-800
                          transition-colors duration-200">
            <Beef className="text-primary-600 dark:text-primary-400
                             w-6 h-6" />
          </div>
          <span className="text-xl font-black text-gradient">
            CattleTrade
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Notification bell */}
          <NotificationBell />

          {/* Profile button */}
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 hover:bg-gray-100
                       dark:hover:bg-gray-800 rounded-xl px-3 py-2
                       transition-all duration-200 group">
            <div className="w-8 h-8 rounded-full overflow-hidden
                            bg-primary-100 dark:bg-primary-900
                            flex items-center justify-center
                            border-2 border-primary-300
                            dark:border-primary-700
                            group-hover:border-primary-500
                            transition-colors duration-200">
              {avatar ? (
                <img src={avatar} alt="avatar"
                  className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm font-bold text-primary-600
                                 dark:text-primary-400">
                  {user?.name?.[0]?.toUpperCase()}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-gray-700
                            dark:text-gray-200 leading-tight">
                {user?.name}
              </p>
              <p className={`text-xs font-medium ${
                user?.role === 'SELLER'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-green-600 dark:text-green-400'}`}>
                {user?.role}
              </p>
            </div>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-gray-500
                       dark:text-gray-400 hover:text-red-500
                       dark:hover:text-red-400 transition-all duration-200
                       px-3 py-2 rounded-xl hover:bg-red-50
                       dark:hover:bg-red-950">
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline font-medium">Logout</span>
          </button>

        </div>
      </div>
    </nav>
  );
}