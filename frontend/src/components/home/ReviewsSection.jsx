import { REVIEWS } from '../../data/homeData';

const ReviewsSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="font-luxury text-3xl font-medium">Loved by You!</h2>
        <p className="text-xs text-[#6d6052] mt-1">★★★★★ 5.0 · Verified buyers</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {REVIEWS.map((r, i) => (
          <div
            key={i}
            className="bg-white/80 border border-[#ddd3c2] rounded-xl p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-[#2a2118] text-[#efe9dc] flex items-center justify-center text-xs font-semibold">
                {r.name[0]}
              </div>
              <div>
                <p className="text-xs font-semibold">{r.name}</p>
                <p className="text-[10px] text-amber-600">★★★★★</p>
              </div>
            </div>
            <p className="text-xs text-[#5c5043] leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSection;
