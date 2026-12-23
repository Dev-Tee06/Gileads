import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';
import TiltFrame from '../components/TiltFrame';
import { TIP_CATEGORIES, TIPS_VIDEOS } from '../data/tipsData';

export default function TipsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleTips = useMemo(() => {
    if (activeCategory === 'All') return TIPS_VIDEOS;
    return TIPS_VIDEOS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-block px-3 py-1 rounded bg-[#25D366] text-[#10233F] border border-[#10233F] text-xs font-bold uppercase tracking-widest">
            Cleaning Tips
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#10233F]">
            See what your space is really telling you.
          </h1>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter cleaning tips">
          {TIP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-4 py-2 rounded text-sm font-bold border border-[#10233F] transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#25D366] text-[#10233F]'
                  : 'bg-white text-[#10233F] hover:bg-[#25D366]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 9:16 Vertical Video Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {visibleTips.map((tip) => (
            <article
              key={tip.id}
              className="border border-[#10233F] rounded bg-white shadow-luxury-sm flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* 9:16 Video Frame */}
                <TiltFrame maxTilt={3}>
                  <div className="relative aspect-[9/16] bg-[#F3FAF5] border-b border-[#10233F] flex flex-col items-center justify-center p-6 text-center">
                    {tip.videoUrl ? (
                      <video
                        src={tip.videoUrl}
                        controls
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="w-14 h-14 rounded-full bg-[#25D366] border-2 border-[#10233F] flex items-center justify-center mb-4">
                          <Play className="w-6 h-6 text-[#10233F] ml-0.5" />
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#10233F] px-3 py-1 rounded bg-white border border-[#10233F]">
                          Video coming soon
                        </p>
                        <span className="mt-2 text-xs font-semibold text-[#10233F]/70">
                          {tip.duration} vertical reel
                        </span>
                      </>
                    )}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#10233F] text-[#25D366] text-[11px] font-bold uppercase tracking-wider">
                      {tip.category}
                    </span>
                  </div>
                </TiltFrame>

                {/* 2-3 Lines of Text */}
                <div className="p-5 space-y-2">
                  <h2 className="font-display text-2xl font-bold text-[#10233F]">
                    {tip.title}
                  </h2>
                  <p className="text-sm text-[#10233F]/80 leading-relaxed line-clamp-3">
                    {tip.description}
                  </p>
                </div>
              </div>

              {/* Related Service Link + Book CTA */}
              <div className="px-5 pb-5 pt-3 border-t border-[#10233F]/15 flex flex-col gap-2.5">
                <Link
                  to={tip.relatedServiceRoute}
                  className="text-xs font-bold text-[#10233F] inline-flex items-center gap-1 hover:underline underline-offset-4"
                >
                  <span>Related: {tip.relatedServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/book"
                  className="w-full text-center py-2.5 rounded bg-[#25D366] text-[#10233F] font-bold text-xs border border-[#10233F] hover:bg-[#10233F] hover:text-[#25D366] transition-colors"
                >
                  Book your cleaning
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
