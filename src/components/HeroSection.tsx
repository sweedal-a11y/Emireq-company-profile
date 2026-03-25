import { HiLocationMarker } from 'react-icons/hi';

const HeroSection = () => {
  return (
    <section className="relative w-full">
      {/* Hero Background */}
      <div
        className="relative w-full h-[280px] sm:h-[320px] md:h-[360px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(20, 30, 48, 0.7), rgba(20, 30, 48, 0.8)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')`,
        }}
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-10 md:pb-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between w-full gap-6">
            {/* Company Info */}
            <div className="flex items-end gap-5">
              {/* Logo Mark */}
              <div className="w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] bg-[#2c3e6b] rounded-2xl flex items-center justify-center text-white text-[28px] sm:text-[34px] font-bold border border-white/10 shrink-0 shadow-lg">
                VT
              </div>
              <div className="pb-1">
                <h1 className="text-white text-[30px] sm:text-[38px] font-semibold leading-tight mb-2.5 tracking-[-0.02em]">Vaultara</h1>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="px-3.5 py-[4px] text-[12px] font-semibold bg-accent-yellow text-white rounded cursor-default tracking-wider uppercase">Valuation</span>
                  <span className="px-3.5 py-[4px] text-[12px] font-semibold bg-accent-green text-white rounded cursor-default tracking-wider uppercase">Verified</span>
                  <span className="px-3.5 py-[4px] text-[12px] font-semibold border border-white/30 text-white rounded cursor-default tracking-wider uppercase">Fintech · SAAS</span>
                  <span className="px-3.5 py-[4px] text-[12px] font-semibold border border-white/30 text-white rounded cursor-default tracking-wider uppercase">Pre-IPO</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 text-[15px]">
                  <HiLocationMarker className="text-blue-400" size={16} />
                  <span>Dubai, UAE</span>
                </div>
              </div>
            </div>

            {/* Platform Score */}
            <div className="bg-white/[0.08] backdrop-blur-xl border border-white/15 rounded-2xl px-8 py-5 flex items-center gap-8 shrink-0">
              <div className="text-center">
                <p className="text-white/50 text-[11px] uppercase tracking-[0.15em] font-semibold mb-1">Top 4%</p>
                <p className="text-white text-[42px] font-bold leading-none">Elite</p>
              </div>
              <div className="w-px h-16 bg-white/15"></div>
              <div className="text-center">
                <p className="text-white/50 text-[11px] uppercase tracking-[0.15em] font-semibold mb-1">Platform Score</p>
                <p className="text-accent-yellow text-[42px] font-bold leading-none">96</p>
                <p className="text-white/50 text-[13px] font-medium mt-1">High Potential</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
