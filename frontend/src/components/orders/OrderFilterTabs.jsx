const TABS = [
  { key: 'ALL', label: 'All Orders' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'DELIVERED', label: 'Delivered' },
];

const OrderFilterTabs = ({ activeTab, onTabChange, counts }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {TABS.map((tab) => {
        const active = activeTab === tab.key;
        const count = counts[tab.key] ?? 0;

        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
              active
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-gray-400 text-gray-700 border-gray-200 hover:bg-gray-200'
            }`}
          >
            {tab.label} ({count})
          </button>
        );
      })}
    </div>
  );
};

export default OrderFilterTabs;
