import { useState } from 'react';
import API from '../../api/axios';

const WhatsAppOtpForm = ({ loading, setLoading, onSuccess }) => {
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsapp, setWhatsapp] = useState('');
  const [waError, setWaError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = async () => {
    const cleaned = whatsapp.replace(/\D/g, '');
    if (cleaned.length < 10) {
      setWaError('Enter a valid WhatsApp number.');
      return;
    }
    setWaError('');
    setLoading(true);
    try {
      await API.post('/users/send-otp', {
        phone: `${countryCode}${cleaned}`,
      });
      setOtpSent(true);
    } catch (err) {
      setWaError(err.response?.data?.message || 'Failed to send OTP. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.trim().length < 4) {
      setWaError('Enter the OTP received on WhatsApp.');
      return;
    }
    setWaError('');
    setLoading(true);
    try {
      const res = await API.post('/users/verify-otp', {
        phone: `${countryCode}${whatsapp.replace(/\D/g, '')}`,
        otp: otp.trim(),
      });
      onSuccess(res.data);
    } catch (err) {
      setWaError(err.response?.data?.message || 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <select
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          disabled={otpSent}
          className="bg-[#151114] border border-white/20 rounded-lg px-2 py-2.5 text-xs text-[#f5f0e6] focus:outline-none focus:border-[#4ade80] disabled:opacity-60"
        >
          <option value="+91">+91</option>
          <option value="+1">+1</option>
          <option value="+44">+44</option>
          <option value="+971">+971</option>
        </select>
        <input
          type="tel"
          value={whatsapp}
          disabled={otpSent}
          onChange={(e) => {
            setWhatsapp(e.target.value);
            if (waError) setWaError('');
          }}
          placeholder="WhatsApp number"
          className="flex-1 bg-[#151114] border border-white/20 rounded-lg px-3 py-2.5 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#4ade80] disabled:opacity-60"
        />
      </div>

      {otpSent && (
        <>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            className="w-full bg-[#151114] border border-white/20 rounded-lg px-3 py-2.5 text-xs text-white placeholder:text-[#a89f91]/70 focus:outline-none focus:border-[#4ade80]"
          />
          <div className="flex items-center justify-between text-[11px] text-[#b6aa96]">
            <span>OTP sent to {countryCode} {whatsapp}</span>
            <button
              type="button"
              onClick={() => {
                setOtpSent(false);
                setOtp('');
                setWaError('');
              }}
              className="text-[#f07b29] hover:underline"
            >
              Change number
            </button>
          </div>
        </>
      )}

      <button
        type="button"
        disabled={loading}
        onClick={otpSent ? handleVerifyOtp : handleSendOtp}
        className="w-full py-2.5 rounded-lg bg-[#25a54d] hover:bg-[#1f8f42] disabled:opacity-60 text-white text-sm font-medium transition"
      >
        {loading ? 'Please wait...' : otpSent ? 'Verify OTP' : 'Send OTP'}
      </button>

      {waError && <p className="text-[11px] text-[#f07b29]">{waError}</p>}
    </div>
  );
};

export default WhatsAppOtpForm;
