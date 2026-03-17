import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Beef, Mail, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(
        'http://localhost:8080/api/auth/forgot-password',
        { email }
      );
      toast.success('OTP sent! Check your Mailtrap inbox.');
      navigate('/reset-password', { state: { email } });
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Failed to send OTP.'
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
          <div className="bg-amber-100 p-4 rounded-full">
            <Mail className="w-8 h-8 text-amber-600" />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800
                       text-center mb-1">
          Forgot Password?
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Enter your registered email and we'll send you an OTP
          to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium
                              text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="ravi@example.com"
              className="w-full border border-gray-200 rounded-xl
                         px-4 py-3 text-sm focus:outline-none
                         focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 hover:bg-primary-700
                       text-white font-semibold py-3 rounded-xl
                       transition disabled:opacity-60">
            {loading ? 'Sending OTP...' : 'Send Reset OTP'}
          </button>
        </form>

        {/* Back to signin */}
        <div className="mt-4 text-center">
          <Link to="/signin"
            className="flex items-center justify-center gap-1
                       text-sm text-gray-500 hover:text-primary-600
                       transition">
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}