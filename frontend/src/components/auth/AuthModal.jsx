import { useState } from 'react';
import { X } from 'lucide-react';
import GoogleLoginButton from './GoogleLoginButton';
import EmailLoginForm from './EmailLoginForm';
import ForgotPasswordModal from './ForgotPasswordModal';
import { useAuth } from '../../context/AuthContext';

const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotInitialEmail, setForgotInitialEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser, setIsAdmin } = useAuth();

  if (!isOpen) return null;

  const handleSuccess = (data) => {
    if (data?.token) {
      if (data?.type === 'admin') {
        localStorage.removeItem('userToken');
        localStorage.removeItem('user');
        localStorage.setItem('adminToken', data.token);
        setUser(null);
        setIsAdmin(true);
      } else {
        localStorage.removeItem('adminToken');
        localStorage.setItem('userToken', data.token);
        if (data?.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
          setUser(data.user);
        }
        setIsAdmin(false);
      }
    }

    if (onAuthSuccess) {
      onAuthSuccess(data);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm px-4">
      {!showForgot ? (
        <div className="relative w-full max-w-[360px] rounded-2xl bg-[#1f191d] border border-white/10 p-6 shadow-2xl text-[#f5f0e6]">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-[#f07b29]">
              Login or Sign up
            </h2>
            <button
              onClick={onClose}
              aria-label="Close"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#c8bfb0] hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <GoogleLoginButton />

          {/* Divider */}
          <div className="flex items-center gap-3 my-4 text-xs text-[#a89f91]">
            <span className="flex-1 h-px bg-white/15" />
            <span>or</span>
            <span className="flex-1 h-px bg-white/15" />
          </div>

          {/* Toggle: Login using email */}
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowEmailLogin((prev) => !prev)}
              className="text-xs font-medium text-[#f07b29] underline underline-offset-4 hover:text-[#ff984f] transition"
            >
              Login using email
            </button>
          </div>

          {showEmailLogin && (
            <EmailLoginForm
              loading={loading}
              setLoading={setLoading}
              onSuccess={handleSuccess}
              onForgotClick={(email) => {
                setForgotInitialEmail(email);
                setShowForgot(true);
              }}
            />
          )}

          {/* Footer Note */}
          <p className="mt-5 text-[11px] text-center text-[#a89f91] leading-relaxed">
            By continuing, you agree to our{' '}
            <span className="text-[#e8dec8] underline">Terms of Use</span> and{' '}
            <span className="text-[#e8dec8] underline">Privacy Policy</span>.
          </p>
          <p className="mt-3 text-[11px] text-center text-[#e8dec8] font-medium">
            New here? Google will create your account automatically.
          </p>
        </div>
      ) : (
        <ForgotPasswordModal
          initialEmail={forgotInitialEmail}
          loading={loading}
          setLoading={setLoading}
          onClose={() => setShowForgot(false)}
        />
      )}
    </div>
  );
};

export default AuthModal;
