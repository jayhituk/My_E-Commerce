import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

const AdminLogin = () => {
  const [step, setStep] = useState(1); // 1 = Login, 2 = Verify OTP
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { setUser, setIsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLoginSuccess = (data) => {
    if (!data.token) return false;
    localStorage.removeItem('userToken');
    localStorage.setItem('adminToken', data.token);
    setIsAdmin(true);
    setUser(null);
    navigate('/');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setLoading(true);

    try {
      const res = await API.post('/admin/login', {
        email: email.trim(),
        password,
      });
      if (!handleLoginSuccess(res.data)) {
        throw new Error('Token response me nahi mila');
      }
    } catch (err) {
      const status = err.response?.status;
      const data = err.response?.data;
      const message = data?.message || err.message || 'Admin login failed';

      if (
        data?.needsVerification ||
        status === 403 ||
        message.toLowerCase().includes('not verified')
      ) {
        setMsg(message);
        setOtp('');
        setStep(2);
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setLoading(true);

    try {
      const res = await API.post('/admin/verify-otp', {
        email: email.trim(),
        otp: otp.trim(),
      });

      if (res.data?.token) {
        handleLoginSuccess(res.data);
      } else {
        setMsg(res.data?.message || 'Admin account verified! Ab login kar sakte hain.');
        setOtp('');
        setStep(1);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
          {step === 2 ? 'Verify Admin OTP' : 'Admin Login'}
        </h2>

        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5 mb-4">
            {error}
          </p>
        )}

        {msg && (
          <p className="text-xs text-green-700 bg-green-50 border border-green-200 rounded-lg p-2.5 mb-4">
            {msg}
          </p>
        )}

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>


            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-rose-700 disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Login as Admin'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-xs text-gray-600 text-center">
              <strong>{email}</strong> par aaya 6-digit OTP enter karein.
            </p>
            <input
              type="text"
              required
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-rose-700 disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setError('');
                setMsg('');
              }}
              className="w-full text-xs text-gray-500 hover:underline"
            >
              ← Back to Admin Login
            </button>
          </form>
        )}

        <p className="text-xs text-center text-gray-600 mt-5">
          Need an admin account?{' '}
          <Link to="/admin/register" className="text-rose-600 font-medium hover:underline">
            Register as Admin
          </Link>
        </p>
        <p className="text-xs text-center text-gray-600 mt-1">
          <Link to="/login" className="text-rose-600 font-medium hover:underline">
            User account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
