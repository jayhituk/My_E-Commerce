import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

const UserLogin = () => {
  const [step, setStep] = useState(1); // 1 = Login, 2 = Verify OTP
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRole, setOtpRole] = useState("user");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { setUser, setIsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLoginSuccess = (data, role) => {
    if (!data?.token) return false;
    if (role === "admin") {
      localStorage.removeItem("userToken");
      localStorage.setItem("adminToken", data.token);
      setUser(null);
      setIsAdmin(true);
      navigate("/admin/orders");
    } else {
      localStorage.removeItem("adminToken");
      localStorage.setItem("userToken", data.token);
      setUser(data.user || null);
      setIsAdmin(false);
      navigate("/");
    }
    return true;
  };

  const showOtpIfNeeded = (err, role) => {
    const data = err.response?.data;
    const message = data?.message || err.message || "Login failed";

    if (
      data?.needsVerification ||
      message.toLowerCase().includes("not verified")
    ) {
      setMsg(message);
      setOtp("");
      setOtpRole(role);
      setStep(2);
      return true;
    }
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);

    try {
      const res = await API.post("/api/auth/login", {
        email: email.trim(),
        password,
      });

      const { type } = res.data;
      if (!handleLoginSuccess(res.data, type)) {
        setError("Token not received from server.");
      }
    } catch (err) {
      const detectedType = err.response?.data?.type || "user";
      if (!showOtpIfNeeded(err, detectedType)) {
        setError(err.response?.data?.message || "Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);

    try {
      const endpoint =
        otpRole === "admin" ? "/admin/verify-otp" : "/users/verify-otp";
      const res = await API.post(endpoint, {
        email: email.trim(),
        otp: otp.trim(),
      });

      if (res.data?.token) {
        handleLoginSuccess(res.data, otpRole);
      } else {
        // Admin verify-otp ke baad unified login se fresh token le lein
        const loginRes = await API.post("/api/auth/login", {
          email: email.trim(),
          password,
        });
        if (!handleLoginSuccess(loginRes.data, loginRes.data.type || otpRole)) {
          setMsg(res.data?.message || "Account verified! Please login now.");
          setOtp("");
          setStep(1);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">
          {step === 2
            ? otpRole === "admin"
              ? "Verify Admin OTP"
              : "Verify Email OTP"
            : "Login"}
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
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="text-right mt-2">
                <Link
                  to="/forgot-password"
                  className="text-xs text-rose-600 hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-xs text-gray-600 text-center">
              Enter the 6-digit OTP sent to <strong>{email}</strong>.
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
              className="w-full bg-rose-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setError("");
                setMsg("");
              }}
              className="w-full text-xs text-gray-500 hover:underline cursor-pointer"
            >
              Back to Login
            </button>
          </form>
        )}

        <p className="text-xs text-center text-gray-600 mt-5">
          New here?{" "}
          <Link
            to="/register"
            className="text-rose-600 font-medium hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
