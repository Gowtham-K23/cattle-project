import {
  createContext, useContext, useState,
  useEffect, useRef, useCallback
} from 'react';

const AuthContext = createContext(null);

const INACTIVITY_LIMIT = 2 * 60 * 60 * 1000; // 2 hours in milliseconds
const WARNING_BEFORE   = 60 * 1000;           // warn 1 minute before logout
const CHECK_INTERVAL   = 30 * 1000;           // check every 30 seconds

export function AuthProvider({ children }) {
  const [user,        setUser]        = useState(null);
  const [token,       setToken]       = useState(null);
  const [loading,     setLoading]     = useState(true); // true on first load
  const [showWarning, setShowWarning] = useState(false);

  const lastActivityRef = useRef(Date.now());
  const intervalRef     = useRef(null);
  const warningRef      = useRef(null);

  // ── On app start — restore session from localStorage ──────────
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser  = localStorage.getItem('user');
    const lastActive  = localStorage.getItem('lastActivity');

    if (storedToken && storedUser) {
      const lastActivityTime = lastActive
        ? parseInt(lastActive) : Date.now();
      const timeSinceActive = Date.now() - lastActivityTime;

      // If inactive for more than 2 hours → auto logout on page load
      if (timeSinceActive >= INACTIVITY_LIMIT) {
        clearSession();
      } else {
        // Restore session
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        lastActivityRef.current = lastActivityTime;
      }
    }
    setLoading(false);
  }, []);

  // ── Start inactivity timer when user logs in ──────────────────
  useEffect(() => {
    if (user) {
      startInactivityWatcher();
      attachActivityListeners();
    } else {
      stopInactivityWatcher();
      detachActivityListeners();
    }
    return () => {
      stopInactivityWatcher();
      detachActivityListeners();
    };
  }, [user]);

  // ── Track user activity ───────────────────────────────────────
  const updateActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    localStorage.setItem('lastActivity', Date.now().toString());
    // Hide warning if user becomes active again
    if (showWarning) setShowWarning(false);
  }, [showWarning]);

  const attachActivityListeners = () => {
    const events = [
      'mousemove', 'mousedown', 'keydown',
      'touchstart', 'scroll', 'click'
    ];
    events.forEach(e =>
      window.addEventListener(e, updateActivity, { passive: true }));
  };

  const detachActivityListeners = () => {
    const events = [
      'mousemove', 'mousedown', 'keydown',
      'touchstart', 'scroll', 'click'
    ];
    events.forEach(e =>
      window.removeEventListener(e, updateActivity));
  };

  // ── Inactivity watcher ────────────────────────────────────────
  const startInactivityWatcher = () => {
    stopInactivityWatcher(); // clear any existing
    intervalRef.current = setInterval(() => {
      const timeSinceActive =
        Date.now() - lastActivityRef.current;

      // Show warning 1 minute before logout
      if (timeSinceActive >= INACTIVITY_LIMIT - WARNING_BEFORE) {
        setShowWarning(true);
      }

      // Auto logout after 2 hours of inactivity
      if (timeSinceActive >= INACTIVITY_LIMIT) {
        setShowWarning(false);
        clearSession();
      }
    }, CHECK_INTERVAL);
  };

  const stopInactivityWatcher = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (warningRef.current) {
      clearTimeout(warningRef.current);
      warningRef.current = null;
    }
  };

  // ── Session helpers ───────────────────────────────────────────
  const clearSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('lastActivity');
    setToken(null);
    setUser(null);
  };

  const login = (authResponse) => {
    const userData = {
      name:   authResponse.name,
      email:  authResponse.email,
      role:   authResponse.role,
      userId: authResponse.userId,
    };
    localStorage.setItem('token',        authResponse.token);
    localStorage.setItem('user',         JSON.stringify(userData));
    localStorage.setItem('lastActivity', Date.now().toString());

    setToken(authResponse.token);
    setUser(userData);
    lastActivityRef.current = Date.now();
  };

  const logout = () => {
    clearSession();
    setShowWarning(false);
  };

  // ── Inactivity warning banner ─────────────────────────────────
  const WarningBanner = () => {
    const [secondsLeft, setSecondsLeft] = useState(60);

    useEffect(() => {
      const tick = setInterval(() => {
        const remaining = Math.max(0, Math.round(
          (INACTIVITY_LIMIT -
            (Date.now() - lastActivityRef.current)) / 1000
        ));
        setSecondsLeft(remaining);
        if (remaining <= 0) clearInterval(tick);
      }, 1000);
      return () => clearInterval(tick);
    }, []);

    return (
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50
                      animate-slide-up">
        <div className="bg-gray-900 dark:bg-gray-800 text-white
                        rounded-2xl shadow-2xl px-6 py-4 flex
                        items-center gap-4 border border-gray-700
                        max-w-sm w-[calc(100vw-2rem)]">
          {/* Warning icon */}
          <div className="bg-amber-500/20 p-2 rounded-xl flex-shrink-0">
            <span className="text-xl">⏱️</span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white">
              Session expiring soon
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Auto logout in{' '}
              <span className="text-amber-400 font-bold">
                {secondsLeft}s
              </span>
            </p>
          </div>

          {/* Stay logged in button */}
          <button
            onClick={() => {
              updateActivity();
              setShowWarning(false);
            }}
            className="bg-primary-600 hover:bg-primary-700 text-white
                       text-xs font-bold px-4 py-2 rounded-xl
                       transition flex-shrink-0 active:scale-95">
            Stay in
          </button>

          {/* Logout now button */}
          <button
            onClick={logout}
            className="text-gray-400 hover:text-white text-xs
                       font-medium transition flex-shrink-0">
            Logout
          </button>
        </div>
      </div>
    );
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
      {/* Show warning banner when near timeout */}
      {showWarning && user && <WarningBanner />}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);