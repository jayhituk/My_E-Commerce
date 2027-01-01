import { useMemo, useState } from 'react';
import { Search, Gem } from 'lucide-react';
import { getImgUrl } from '../../utils/media';
import CollectionMarquee from './collection/CollectionMarquee';
import CollectionFilters from './collection/CollectionFilters';
import ProductCard from './collection/ProductCard';

const toSlug = (text = '') =>
  text.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');

const CollectionSection = ({
  products = [],
  categories = [],
  occasions = [],
  selectedCategory,
  setSelectedCategory,
  selectedOccasion,
  setSelectedOccasion,
  loading,
  isAdmin = false,
  onEdit,
  onDelete,
  onAddToCart
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const baseProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catId = typeof p.category === 'object' ? p.category?._id : p.category;
      const matchesCat = selectedCategory === 'all' || catId === selectedCategory;
      const matchesSearch =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    const groups = [];
    const assignedIds = new Set();

    if (occasions.length > 0) {
      occasions.forEach((occ) => {
        const occLower = occ.toLowerCase();
        const items = baseProducts.filter((p) => {
          const occList = Array.isArray(p.occasions)
            ? p.occasions
            : p.occasion
            ? [p.occasion]
            : [];
          return (
            occList.some((o) => o?.toLowerCase() === occLower) ||
            p.name?.toLowerCase().includes(occLower)
          );
        });

        if (items.length > 0) {
          items.forEach((item) => assignedIds.add(item._id));
          groups.push({
            id: `section-${toSlug(occ)}`,
            title: occ,
            coverImg: getImgUrl(items[0]?.images?.[0]),
            items,
          });
        }
      });

      const remaining = baseProducts.filter((p) => !assignedIds.has(p._id));
      if (remaining.length > 0) {
        groups.push({
          id: 'section-more-gifts',
          title: 'More Curated Gifts',
          coverImg: getImgUrl(remaining[0]?.images?.[0]),
          items: remaining,
        });
      }
    } else if (baseProducts.length > 0) {
      groups.push({
        id: 'section-all-gifts',
        title: 'All Gifts',
        coverImg: getImgUrl(baseProducts[0]?.images?.[0]),
        items: baseProducts,
      });
    }

    return groups.map((g) => ({
      ...g,
      items: [...g.items].sort((a, b) => (a.name || '').localeCompare(b.name || '')),
    }));
  }, [baseProducts, occasions]);

  const marqueeCards = useMemo(() => {
    if (groupedSections.length === 0) return [];
    const base =
      groupedSections.length < 6
        ? [...groupedSections, ...groupedSections, ...groupedSections]
        : groupedSections;
    return [...base, ...base];
  }, [groupedSections]);

  const scrollToSection = (title) => {
    setSelectedOccasion(title);
    const targetId = title === 'all' ? 'collection-sections' : `section-${toSlug(title)}`;
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedOccasion('all');
    setSearchQuery('');
  };

  return (
    <section id="collection" className="w-full bg-[#0b0908] py-20 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8772e] mb-2">
              The Collection
            </p>
            <h2 className="font-luxury text-3xl sm:text-4xl text-[#f5f0e6]">
              Curated for every occasion
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#787066] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gifts..."
              className="w-full rounded-full bg-[#141210] border border-white/10 pl-10 pr-4 py-2.5 text-sm text-[#f5f0e6] placeholder:text-[#787066] focus:outline-none focus:border-[#f07b29]/60 transition"
            />
          </div>
        </div>

        {!loading && (
          <CollectionMarquee cards={marqueeCards} onSelect={scrollToSection} />
        )}

        <CollectionFilters
          occasions={occasions}
          categories={categories}
          totalProducts={products.length}
          selectedOccasion={selectedOccasion}
          onSelectOccasion={scrollToSection}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div id="collection-sections" className="scroll-mt-24">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="aspect-[3/4] rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : groupedSections.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#110f0d] py-20 px-6 text-center">
              <Gem className="w-8 h-8 text-[#787066] mx-auto mb-4" />
              <p className="font-luxury text-2xl text-[#f5f0e6] mb-2">
                Our collection is being curated
              </p>
              <p className="text-xs text-[#a89f91] mb-6">
                Try resetting your filters or check back shortly.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-full border border-white/20 text-xs text-[#f5f0e6] hover:bg-white/5 transition cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {groupedSections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-3 mb-6">
                    <h3 className="font-luxury text-2xl sm:text-3xl text-[#f5f0e6] capitalize">
                      {section.title}
                    </h3>
                    <span className="text-xs text-[#a89f91]">
                      {section.items.length} {section.items.length === 1 ? 'gift' : 'gifts'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {section.items.map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                        isAdmin={isAdmin}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onAddToCart={onAddToCart}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;
