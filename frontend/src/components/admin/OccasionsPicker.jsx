const OCCASIONS_LIST = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Valentine',
  'Diwali',
  'Raksha Bandhan',
  "Mother's Day",
  "Father's Day",
  'Housewarming',
  'Corporate',
  'Christmas',
  'Christmas Chocolates',
];

const OccasionsPicker = ({ selectedOccasions, onToggleOccasion }) => {
  return (
    <div>
      <p className="text-xs font-medium text-[#b8afa2] mb-1.5">Occasions</p>
      <div className="flex flex-wrap gap-2">
        {OCCASIONS_LIST.map((occ) => {
          const isSelected = selectedOccasions.includes(occ);
          return (
            <button
              key={occ}
              type="button"
              onClick={() => onToggleOccasion(occ)}
              className={`px-3 py-1 rounded-full text-xs border transition cursor-pointer ${
                isSelected
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-[#161210] text-[#c8bfb0] border-white/15 hover:border-[#e8dec8]/40'
              }`}
            >
              {occ}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OccasionsPicker;
