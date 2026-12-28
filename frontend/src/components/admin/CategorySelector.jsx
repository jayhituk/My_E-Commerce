const CategorySelector = ({
  categories,
  selectedCategory,
  onSelectCategory,
  newCategory,
  setNewCategory,
  onAddCategory,
  addingCat,
}) => {
  return (
    <div className="space-y-2">
      <select
        required
        value={selectedCategory}
        onChange={(e) => onSelectCategory(e.target.value)}
        className="w-full px-3 py-2 bg-[#161210] border border-white/15 rounded-lg text-sm text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="New category name (e.g., Mugs, Frames)"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="flex-1 px-3 py-1.5 bg-[#161210] border border-white/15 rounded-lg text-xs text-[#f5f0e6] focus:outline-none focus:border-[#e8dec8]/50"
        />
        <button
          type="button"
          onClick={onAddCategory}
          disabled={addingCat}
          className="px-3 py-1.5 bg-[#e8dec8] text-[#0b0908] text-xs font-medium rounded-lg hover:bg-white disabled:opacity-60 transition cursor-pointer"
        >
          {addingCat ? 'Adding...' : '+ Add'}
        </button>
      </div>
    </div>
  );
};

export default CategorySelector;
