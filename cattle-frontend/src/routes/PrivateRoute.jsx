import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children, role }) {
  const { user, loading } = useAuth();

  // Wait for session restore before deciding redirect
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex
                      flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-600
                        border-t-transparent rounded-full
                        animate-spin mb-4" />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Restoring session...
        </p>
      </div>
    );
  }

  // Not logged in → go to signin
  if (!user) return <Navigate to="/signin" replace />;

  // Wrong role → go to unauthorized
  if (role && user.role !== role)
    return <Navigate to="/unauthorized" replace />;

  return children;
}