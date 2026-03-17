import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyOtp } from '../api/auth';
import toast from 'react-hot-toast';
import { MailCheck, ArrowRight, Beef } from 'lucide-react';

export default function OtpVerify() {
  const navigate = useNavigate();
  const location = useLocation();
  const email    = location.state?.email || '';

  const [otp,     setOtp]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await verifyOtp({ email, otp });
      toast.success('Email verified! Please sign in.');
      navigate('/signin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50
                    via-emerald-50 to-teal-50
                    dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
                    flex items-center justify-center px-4 relative
                    overflow-hidden">

      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-200
                      dark:bg-primary-900 rounded-full opacity-20
                      translate-x-1/2 -translate-y-1/2 blur-3xl" />

      <div className="relative w-full max-w-md animate-slide-up">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl
                        dark:shadow-black/40 border border-gray-100
                        dark:border-gray-800 p-8 text-center overflow-hidden">

          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r
                          from-primary-400 via-primary-600
                          to-emerald-500" />

          {/* Logo */}
          <div className="flex items-center gap-2 justify-center mb-6">
            <Beef className="text-primary-600 dark:text-primary-400 w-6 h-6"/>
            <span className="text-lg font-black text-gradient">
              CattleTrade
            </span>
          </div>

          {/* Icon */}
          <div className="flex justify-center mb-5">
            <div className="bg-primary-100 dark:bg-primary-900/50 p-5
                            rounded-3xl animate-float">
              <MailCheck className="w-10 h-10 text-primary-600
                                    dark:text-primary-400" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white
                         mb-2">
            Check your email
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            We sent a 6-digit code to
          </p>
          <p className="font-bold text-primary-600 dark:text-primary-400
                        mb-7 text-sm bg-primary-50 dark:bg-primary-900/30
                        px-4 py-2 rounded-xl inline-block">
            {email}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
              placeholder="0  0  0  0  0  0"
              className="w-full border-2 border-gray-200
                         dark:border-gray-700 rounded-2xl px-4 py-4
                         text-center text-3xl font-black tracking-[0.5em]
                         focus:outline-none focus:border-primary-500
                         dark:focus:border-primary-400
                         bg-gray-50 dark:bg-gray-800
                         text-gray-900 dark:text-white
                         transition-all duration-200"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 flex items-center
                         justify-center gap-2">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white
                                  border-t-transparent rounded-full
                                  animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Verify Email
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-gray-400 dark:text-gray-600 mt-5">
            OTP is valid for 10 minutes. Check your spam folder too.
          </p>
        </div>
      </div>
    </div>
  );
}