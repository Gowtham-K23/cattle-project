import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Beef, KeyRound, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function ResetPassword() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const email     = location.state?.email || '';

  const [otp,         setOtp]         = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass,    setShowPass]    = useState(false);
  const [loading,     setLoading]     = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPass) {
      toast.error('Passwords do not match!');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        'http://localhost:8080/api/auth/reset-password',
        { email, otp, newPassword }
      );
      toast.success('Password reset successfully! Please sign in.');
      navigate('/signin');
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Reset failed. Try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50
                    to-emerald-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">

        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-6">
          <Beef className="text-primary-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-primary-700">
            CattleTrade
          </h1>
        </div>

        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-primary-100 p-4 rounded-full">
            <KeyRound className="w-8 h-8 text-primary-600" />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800
                       text-center mb-1">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500 text-center mb-1">
          OTP sent to
        </p>
        <p className="font-semibold text-primary-600 text-center mb-6">
          {email}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* OTP input */}
          <div>
            <label className="block text-sm font-medium
                              text-gray-700 mb-1">
              Enter OTP
            </label>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
              placeholder="6-digit OTP"
              className="w-full border border-gray-200 rounded-xl
                         px-4 py-3 text-center text-2xl font-bold
                         tracking-widest focus:outline-none
                         focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>

          {/* New password */}
          <div>
            <label className="block text-sm font-medium
                              text-gray-700 mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                placeholder="Min 6 characters"
                className="w-full border border-gray-200 rounded-xl
                           px-4 py-3 pr-10 text-sm focus:outline-none
                           focus:ring-2 focus:ring-primary-500 transition"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2
                           text-gray-400 hover:text-gray-600">
                {showPass
                  ? <EyeOff className="w-4 h-4" />
                  : <Eye className="w-4 h-4" />
                }
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div>
            <label className="block text-sm font-medium
                              text-gray-700 mb-1">
              Confirm New Password
            </label>
            <input
              type={showPass ? 'text' : 'password'}
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
              placeholder="Re-enter new password"
              className={`w-full border rounded-xl px-4 py-3 text-sm
                focus:outline-none focus:ring-2 focus:ring-primary-500
                transition ${
                  confirmPass && newPassword !== confirmPass
                    ? 'border-red-400 bg-red-50'
                    : 'border-gray-200'
                }`}
            />
            {confirmPass && newPassword !== confirmPass && (
              <p className="text-xs text-red-500 mt-1">
                Passwords do not match
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || (confirmPass && newPassword !== confirmPass)}
            className="w-full bg-primary-600 hover:bg-primary-700
                       text-white font-semibold py-3 rounded-xl
                       transition disabled:opacity-60">
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        {/* Back link */}
        <div className="mt-4 text-center">
          <Link to="/forgot-password"
            className="flex items-center justify-center gap-1
                       text-sm text-gray-500 hover:text-primary-600
                       transition">
            <ArrowLeft className="w-4 h-4" />
            Resend OTP
          </Link>
        </div>
      </div>
    </div>
  );
}