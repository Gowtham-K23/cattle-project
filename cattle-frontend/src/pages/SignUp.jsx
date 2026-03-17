import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../api/auth';
import toast from 'react-hot-toast';
import { Beef, ArrowRight } from 'lucide-react';

export default function SignUp() {
  const navigate  = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'SELLER',
    age: '', gender: 'MALE', phoneNumber: '',
    address: '', city: '', state: '', country: '',
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup({ ...form, age: Number(form.age) });
      toast.success('Account created! Check your email for OTP.');
      navigate('/verify-otp', { state: { email: form.email } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  const selectClass = `input-field cursor-pointer`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50
                    via-emerald-50 to-teal-50
                    dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
                    flex items-center justify-center px-4 py-10
                    relative overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-200
                      dark:bg-primary-900 rounded-full opacity-20
                      -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200
                      dark:bg-emerald-900 rounded-full opacity-20
                      translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="relative w-full max-w-2xl animate-slide-up">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl
                        dark:shadow-black/40 border border-gray-100
                        dark:border-gray-800 p-8 overflow-hidden">

          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r
                          from-primary-400 via-primary-600
                          to-emerald-500" />

          {/* Header */}
          <div className="flex items-center gap-3 justify-center mb-6">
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
            Create your account
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400
                        text-center mb-8">
            Join the smart cattle trading platform
          </p>

          {/* Role selector — prominent */}
          <div className="flex gap-3 mb-6 p-1 bg-gray-100
                          dark:bg-gray-800 rounded-2xl">
            {['SELLER', 'BUYER'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm({ ...form, role: r })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold
                  transition-all duration-200
                  ${form.role === r
                    ? 'bg-white dark:bg-gray-700 text-primary-700 dark:text-primary-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}>
                {r === 'SELLER' ? '🐄 I am a Seller' : '🛒 I am a Buyer'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {[
                { name: 'name',        label: 'Full Name *',    placeholder: 'Gowtham Kumar',       type: 'text'   },
                { name: 'email',       label: 'Email *',        placeholder: 'you@example.com',     type: 'email'  },
                { name: 'password',    label: 'Password *',     placeholder: 'Min 6 characters',    type: 'password'},
                { name: 'phoneNumber', label: 'Phone Number',   placeholder: '+91 99999 99999',     type: 'text'   },
                { name: 'age',         label: 'Age',            placeholder: '25',                  type: 'number' },
                { name: 'address',     label: 'Address',        placeholder: 'Street / Village',    type: 'text'   },
                { name: 'city',        label: 'City',           placeholder: 'Madurai',             type: 'text'   },
                { name: 'state',       label: 'State',          placeholder: 'Tamil Nadu',          type: 'text'   },
                { name: 'country',     label: 'Country',        placeholder: 'India',               type: 'text'   },
              ].map(({ name, label, placeholder, type }) => (
                <div key={name} className={name === 'address' ? 'md:col-span-2' : ''}>
                  <label className="block text-sm font-semibold
                                    text-gray-700 dark:text-gray-300 mb-1.5">
                    {label}
                  </label>
                  <input
                    name={name}
                    type={type}
                    value={form[name]}
                    onChange={handleChange}
                    required={['name','email','password'].includes(name)}
                    placeholder={placeholder}
                    className="input-field"
                  />
                </div>
              ))}

              {/* Gender */}
              <div>
                <label className="block text-sm font-semibold
                                  text-gray-700 dark:text-gray-300 mb-1.5">
                  Gender
                </label>
                <select name="gender" value={form.gender}
                  onChange={handleChange} className={selectClass}>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 flex items-center
                         justify-center gap-2 text-base mt-6">
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white
                                  border-t-transparent rounded-full
                                  animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          <p className="text-center text-sm text-gray-600
                        dark:text-gray-400">
            Already have an account?{' '}
            <Link to="/signin"
              className="text-primary-600 dark:text-primary-400
                         font-bold hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}