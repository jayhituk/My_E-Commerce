const pillClass = (isActive) =>
  `px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
    isActive
      ? 'bg-[#f07b29] text-white shadow-[0_0_18px_rgba(240,123,41,0.35)]'
      : 'bg-[#141210] text-[#c7beb0] border border-white/10 hover:border-[#f07b29]/50 hover:text-white'
  }`;

const CollectionFilters = ({
  occasions,
  categories,
  totalProducts,
  selectedOccasion,
  onSelectOccasion,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <>
      {/* Row 1: Occasion Pills */}
      {occasions.length > 0 && (
        <div className="flex flex-wrap gap-2.5 mb-3">
          <button
            type="button"
            onClick={() => onSelectOccasion('all')}
            className={pillClass(selectedOccasion === 'all')}
          >
            All Occasions
          </button>

          {occasions.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => onSelectOccasion(occ)}
              className={pillClass(selectedOccasion === occ)}
            >
              {occ}
            </button>
          ))}
        </div>
      )}

      {/* Row 2: Category Pills */}
      {/* {categories.length > 0 && (
        <div className="flex flex-wrap gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={pillClass(selectedCategory === 'all')}
          >
            Everyone ({totalProducts})
          </button>

          {categories.map((cat) => (
            <button
              key={cat._id}
              type="button"
              onClick={() => onSelectCategory(cat._id)}
              className={`${pillClass(selectedCategory === cat._id)} capitalize`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )} */}
    </>
  );
};

export default CollectionFilters;
