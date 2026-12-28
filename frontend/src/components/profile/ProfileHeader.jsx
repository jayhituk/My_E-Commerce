import { User, ShieldCheck, LogOut } from 'lucide-react';

const ProfileHeader = ({ fullName, initials, role, isVerified, onLogout }) => {
  return (
    <div className="rounded-2xl bg-[#161210] border border-[#e8dec8]/20 p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5">
      <div className="w-20 h-20 rounded-full bg-[#e8dec8]/15 border border-[#e8dec8]/30 flex items-center justify-center text-[#e8dec8] font-luxury text-2xl shrink-0">
        {initials || <User className="w-8 h-8" />}
      </div>

      <div className="flex-1 text-center sm:text-left space-y-1.5">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <h1 className="font-luxury text-2xl sm:text-3xl text-[#f5f0e6] capitalize">
            {fullName}
          </h1>
          <span className="px-2.5 py-0.5 rounded-full bg-[#e8dec8]/15 border border-[#e8dec8]/30 text-[#e8dec8] text-[10px] font-semibold uppercase tracking-wide">
            {role || 'user'}
          </span>
        </div>

        {isVerified && (
          <p className="inline-flex items-center gap-1 text-xs text-[#4ade80]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Account
          </p>
        )}
      </div>

      <button
        onClick={onLogout}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rose-500/40 text-rose-400 hover:bg-rose-950/40 text-xs font-semibold transition cursor-pointer"
      >
        <LogOut className="w-3.5 h-3.5" />
        Logout
      </button>
    </div>
  );
};

export default ProfileHeader;
