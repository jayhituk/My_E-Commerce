import { useState } from 'react';
import API from '../../api/axios';
import { Eye, EyeOff } from 'lucide-react';

const EmailLoginForm = ({
  loading,
  setLoading,
  onSuccess,
  onForgotClick,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [needsOtp, setNeedsOtp] = useState(false);
  const [otpType, setOtpType] = useState('user'); // 'user' | 'admin'
  const [otp, setOtp] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    if (needsOtp) {
      if (otp.trim().length < 4) {
        setAuthError('Enter the OTP sent to your email.');
        return;
      }
      setLoading(true);
      try {
        const verifyEndpoint =
          otpType === 'admin' ? '/admin/verify-otp' : '/users/verify-otp';
        const res = await API.post(verifyEndpoint, {
          email: email.trim(),
          otp: otp.trim(),
        });

        if (res.data?.token) {
          onSuccess({ ...res.data, type: res.data.type || otpType });
        } else {
          // Verify ke baad token na mile to unified login se fresh token le lein
          const loginRes = await API.post('/api/auth/login', {
            email: email.trim(),
            password,
          });
          onSuccess(loginRes.data);
        }
      } catch (err) {
        setAuthError(err.response?.data?.message || 'Invalid OTP.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!email || !password) {
      setAuthError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await API.post('/api/auth/login', {
        email: email.trim(),
        password,
        rememberMe,
      });
      onSuccess(res.data);
    } catch (err) {
      if (err.response?.status === 403 && err.response?.data?.needsVerification) {
        setOtpType(err.response.data.type || 'user');
        setNeedsOtp(true);
        setAuthError(err.response.data.message);
      } else {
        setAuthError(err.response?.data?.message || 'Invalid email or password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        disabled={needsOtp}
        className="w-full bg-[#151114] border border-white/20 rounded-lg px-3 py-2.5 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#f07b29] disabled:opacity-60"
      />

      {!needsOtp ? (
        <>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-[#151114] border border-white/20 rounded-lg px-3 py-2.5 pr-10 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#f07b29]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a89f91] hover:text-white transition"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between text-xs pt-0.5">
            <label className="flex items-center gap-2 text-[#d6cbb9] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#f07b29] w-3.5 h-3.5"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => onForgotClick(email)}
              className="text-[#f07b29] hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </>
      ) : (
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit email OTP"
          className="w-full bg-[#151114] border border-[#f07b29]/70 rounded-lg px-3 py-2.5 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#f07b29]"
        />
      )}

      {authError && <p className="text-[11px] text-rose-400">{authError}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-lg bg-[#f07b29] hover:bg-[#dc6a1b] disabled:opacity-60 text-white text-sm font-semibold transition"
      >
        {loading
          ? 'Please wait...'
          : needsOtp
            ? 'Verify & Login'
            : 'Login'}
      </button>
    </form>
  );
};

export default EmailLoginForm;
