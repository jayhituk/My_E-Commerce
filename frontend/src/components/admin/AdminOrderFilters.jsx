import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

const TABS = [
  { key: 'ALL', label: 'All Orders' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'DELIVERED', label: 'Delivered' },
  { key: 'CANCELLED', label: 'Cancelled' },
];

const AdminOrderFilters = ({
  activeTab,
  onTabChange,
  counts,
  searchQuery,
  onSearchChange,
}) => {
  const [inputValue, setInputValue] = useState(searchQuery || '');

  useEffect(() => {
    setInputValue(searchQuery || '');
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearchChange(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    onSearchChange('');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 space-y-3">
      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onTabChange(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({counts[tab.key] ?? 0})
            </button>
          );
        })}
      </div>

      {/* Search Bar with Button */}
      <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by customer name, phone, email, or order ID..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full text-black rounded-xl border border-gray-300 pl-9 pr-8 py-2 text-xs focus:outline-none focus:border-gray-900"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-900 hover:bg-black text-white text-xs font-semibold transition shrink-0 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          Search
        </button>
      </form>
    </div>
  );
};

export default AdminOrderFilters;
