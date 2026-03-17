import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signin } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Beef, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function SignIn() {
  const navigate       = useNavigate();
  const { login }      = useAuth();
  const [loading,      setLoading]      = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form,         setForm]         = useState({ email: '', password: '' });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signin(form);
      login(res.data);
      toast.success(`Welcome back, ${res.data.name}!`);
      if (res.data.role === 'SELLER') navigate('/seller/dashboard');
      else navigate('/buyer/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Sign in failed.');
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

      {/* Background decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-200
                      dark:bg-primary-900 rounded-full opacity-20
                      -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200
                      dark:bg-emerald-900 rounded-full opacity-20
                      translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="relative w-full max-w-md animate-slide-up">

        {/* Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl
                        dark:shadow-black/40 border border-gray-100
                        dark:border-gray-800 p-8 overflow-hidden">

          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r
                          from-primary-400 via-primary-600 to-emerald-500" />

          {/* Logo */}
          <div className="flex items-center gap-3 justify-center mb-8">
            <div className="bg-primary-100 dark:bg-primary-900/50 p-2.5
                            rounded-2xl">
              <Beef className="text-primary-600 dark:text-primary-400
                               w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black text-gradient">
              CattleTrade
            </h1>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white
                         text-center mb-1">
            Welcome back 👋
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400
                        text-center mb-8">
            Sign in to continue to your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="group">
              <label className="block text-sm font-semibold
                                text-gray-700 dark:text-gray-300 mb-1.5">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold
                                  text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <Link to="/forgot-password"
                  className="text-xs text-primary-600 dark:text-primary-400
                             font-semibold hover:underline transition">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className="input-field pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                             text-gray-400 hover:text-gray-600
                             dark:hover:text-gray-300 transition p-1
                             rounded-lg hover:bg-gray-100
                             dark:hover:bg-gray-700">
                  {showPassword
                    ? <EyeOff className="w-4 h-4" />
                    : <Eye    className="w-4 h-4" />
                  }
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 flex items-center
                         justify-center gap-2 text-base mt-2">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white
                                  border-t-transparent rounded-full
                                  animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          <p className="text-center text-sm text-gray-600
                        dark:text-gray-400">
            Don't have an account?{' '}
            <Link to="/signup"
              className="text-primary-600 dark:text-primary-400
                         font-bold hover:underline">
              Create one free
            </Link>
          </p>
        </div>

        {/* Bottom label */}
        <p className="text-center text-xs text-gray-400
                      dark:text-gray-600 mt-4">
          AI-Driven Cattle & Buffalo Trading Platform
        </p>
      </div>
    </div>
  );
}