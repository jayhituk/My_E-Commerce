import { useState } from 'react';

const ProductTabs = ({ product, categoryName, wrapCharge }) => {
  const [activeTab, setActiveTab] = useState('description');

  const specs = [
    { label: 'Category', value: categoryName },
    {
      label: 'Stock Available',
      value: product.stock > 0 ? `${product.stock} units` : 'Out of Stock',
    },
    {
      label: 'Occasions',
      value: (product.occasions || []).join(', ') || 'All Occasions',
    },
    {
      label: 'Best For',
      value: (product.recipients || []).join(', ') || 'Everyone',
    },
    {
      label: 'Gift Wrap',
      value: product.giftOptions?.giftWrapAvailable
        ? `Available (+₹${wrapCharge})`
        : 'Not Available',
    },
    {
      label: 'Greeting Card',
      value: product.giftOptions?.freeGreetingCard ? 'Free Included' : 'Optional',
    },
    { label: 'Customizable', value: product.isCustomizable ? 'Yes' : 'No' },
    {
      label: 'Added On',
      value: product.createdAt
        ? new Date(product.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })
        : '—',
    },
    { label: 'Delivery Time', value: 'Min. 2 Days || Max. 5 Days' },
  ];

  const tags = [
    ...(product.occasions || []),
    ...(product.recipients || []),
    ...(product.tags || []),
  ];

  return (
    <div>
      <div className="flex gap-7 border-b border-white/10 pb-3 mb-6 text-sm">
        {[
          { key: 'description', label: 'Description' },
          { key: 'occasions', label: 'Keywords' },
          { key: 'reviews', label: 'Reviews' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`font-semibold transition ${
              activeTab === tab.key
                ? 'text-[#f07b29]'
                : 'text-[#c8bfb0] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'description' && (
        <div>
          <p className="text-xs text-[#d6cbb9] leading-relaxed mb-6 max-w-xl">
            {product.description ||
              'A thoughtfully curated gift from JK Gift Store, perfect for celebrating your special moments.'}
          </p>

          <div className="divide-y divide-white/5 text-xs max-w-lg">
            {specs.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-[140px_20px_1fr] py-2 items-center"
              >
                <span className="text-[#e8dec8] font-medium">{row.label}</span>
                <span className="text-white/40">|</span>
                <span className="text-[#b6aa96]">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'occasions' && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#e8dec8]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="text-xs text-[#c8bfb0] space-y-2">
          <p className="text-amber-400">
            ★★★★★ {product.ratings?.average || '5.0'} (
            {product.ratings?.count || 0} reviews)
          </p>
          <p>No written reviews yet. Be the first to review this gift!</p>
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
