import { useState } from 'react';
import { X } from 'lucide-react';
import API from '../../api/axios';

const ForgotPasswordModal = ({ initialEmail = '', loading, setLoading, onClose }) => {
  const [forgotEmail, setForgotEmail] = useState(initialEmail);
  const [forgotMsg, setForgotMsg] = useState('');

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotMsg('Please enter your email address.');
      return;
    }
    setLoading(true);
    try {
      await API.post('/users/forgot-password', { email: forgotEmail.trim() });

      setForgotMsg("Password reset OTP sent! Please check your email.");
    } catch (err) {
      setForgotMsg(err.response?.data?.message || 'Could not send reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-[460px] rounded-2xl bg-[#1f191d] border border-white/10 p-6 shadow-2xl text-[#f5f0e6]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-[#f07b29]">
          Forgot password
        </h2>
        <button
          onClick={onClose}
          aria-label="Close"
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#c8bfb0] hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleForgotSubmit} className="space-y-4">
        <input
          type="email"
          value={forgotEmail}
          onChange={(e) => setForgotEmail(e.target.value)}
          placeholder="Enter Your Email"
          className="w-full bg-[#151114] border border-[#f07b29]/70 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#f07b29]"
        />

        {forgotMsg && <p className="text-xs text-[#e8dec8]">{forgotMsg}</p>}

        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 rounded-full bg-[#efe9dc] text-[#0b0908] text-xs font-semibold hover:bg-white transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-1.5 rounded-full bg-[#f07b29] hover:bg-[#dc6a1b] disabled:opacity-60 text-white text-xs font-semibold transition"
          >
            {loading ? 'Sending...' : 'Ok'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPasswordModal;
