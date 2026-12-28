import { MapPin, Pencil, Trash2, CheckCircle2 } from 'lucide-react';

const AddressCard = ({ addr, onEdit, onSetDefault, onDelete }) => {
  return (
    <div
      className={`rounded-xl bg-[#0b0908] border p-4 space-y-2 ${
        addr.isDefault ? 'border-[#e8dec8]/50' : 'border-white/10'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#e8dec8] uppercase">
          <MapPin className="w-3.5 h-3.5" /> {addr.label}
        </span>
        {addr.isDefault && (
          <span className="inline-flex items-center gap-1 text-[10px] text-[#4ade80]">
            <CheckCircle2 className="w-3 h-3" /> Default
          </span>
        )}
      </div>

      <div className="text-xs text-[#c8bfb0] space-y-0.5">
        <p className="text-[#f5f0e6] font-medium">{addr.recipientName}</p>
        <p>{addr.street}</p>
        {addr.landmark && (
          <p className="text-[#a89f91]">Landmark: {addr.landmark}</p>
        )}
        <p>
          {addr.city}
          {addr.state ? `, ${addr.state}` : ''} - {addr.pincode}
        </p>
        <p className="text-[#a89f91]">Phone: {addr.recipientPhone}</p>
      </div>

      <div className="flex items-center gap-3 pt-2 border-t border-white/10 text-[11px]">
        <button
          onClick={() => onEdit(addr)}
          className="inline-flex items-center gap-1 text-[#e8dec8] hover:underline cursor-pointer"
        >
          <Pencil className="w-3 h-3" /> Edit
        </button>
        {!addr.isDefault && (
          <button
            onClick={() => onSetDefault(addr._id)}
            className="text-[#4ade80] hover:underline cursor-pointer"
          >
            Set Default
          </button>
        )}
        <button
          onClick={() => onDelete(addr._id)}
          className="inline-flex items-center gap-1 text-rose-400 hover:underline ml-auto cursor-pointer"
        >
          <Trash2 className="w-3 h-3" /> Delete
        </button>
      </div>
    </div>
  );
};

export default AddressCard;

