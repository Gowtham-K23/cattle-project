import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { getNotifications, getUnreadCount, markAllRead } from '../api/notifications';

export default function NotificationBell() {
  const [open,         setOpen]         = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount,  setUnreadCount]  = useState(0);

  useEffect(() => {
    fetchUnreadCount();
    // Poll every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchUnreadCount = async () => {
    try {
      const res = await getUnreadCount();
      setUnreadCount(res.data.count);
    } catch (_) {}
  };

  const handleOpen = async () => {
    setOpen(!open);
    if (!open) {
      try {
        const res = await getNotifications();
        setNotifications(res.data);
        await markAllRead();
        setUnreadCount(0);
      } catch (_) {}
    }
  };

  return (
    <div className="relative">
      <button onClick={handleOpen}
        className="relative p-2 rounded-full hover:bg-gray-100 transition">
        <Bell className="w-5 h-5 text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white
                           text-xs rounded-full w-4 h-4 flex items-center
                           justify-center font-bold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl
                        shadow-lg border border-gray-100 z-50">
          <div className="p-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="p-4 text-sm text-gray-400 text-center">
                No notifications yet
              </p>
            ) : (
              notifications.map((n) => (
                <div key={n.id}
                  className="px-4 py-3 border-b border-gray-50
                             hover:bg-gray-50 transition">
                  <p className="text-sm text-gray-700">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}