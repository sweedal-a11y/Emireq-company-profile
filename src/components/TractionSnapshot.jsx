import { HiGlobeAlt } from 'react-icons/hi';
import { FaLinkedinIn } from 'react-icons/fa';

const TractionSnapshot = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-border p-6 sm:p-8">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-6">Traction Snapshot</h2>

      <div className="divide-y divide-[#eef0f3]">
        {/* Revenue */}
        <div className="pb-5">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#0f9d58] font-semibold mb-1.5">Revenue</p>
          <div className="flex items-center gap-3">
            <span className="text-[17px] sm:text-[19px] font-bold text-text-dark">$1.2B ARR</span>
            <span className="flex items-center gap-1 text-[#0f9d58] text-[14px] sm:text-[15px] font-medium">
              ↑ 42% year-on-year
            </span>
          </div>
        </div>

        {/* Businesses Served */}
        <div className="py-5">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold mb-1.5">Businesses Served</p>
          <p className="text-[17px] sm:text-[19px] font-bold text-text-dark">8M+ active businesses on platform</p>
        </div>

        {/* Employees */}
        <div className="py-5">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#0f9d58] font-semibold mb-1.5">Employees</p>
          <div className="flex items-center gap-3">
            <span className="text-[17px] sm:text-[19px] font-bold text-text-dark">3,500+</span>
            <span className="flex items-center gap-1 text-[#0f9d58] text-[14px] sm:text-[15px] font-medium">
              ↑ 800 added this year
            </span>
          </div>
        </div>

        {/* Leadership */}
        <div className="py-5">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold mb-1.5">Leadership</p>
          <p className="text-[17px] sm:text-[19px] font-bold text-text-dark">Cyrus Farahani (CEO) · Priya Mehta (CTO)</p>
        </div>

        {/* Digital Presence */}
        <div className="pt-5">
          <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold mb-2">Digital Presence</p>
          <div className="flex items-center gap-3 mt-2">
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-2.5 border border-gray-border rounded-full text-[14px] sm:text-[15px] font-medium text-text-dark hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <HiGlobeAlt size={16} />
              Website
            </a>
            <a
              href="#"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded-full text-[14px] sm:text-[15px] font-medium transition-colors cursor-pointer"
            >
              <FaLinkedinIn size={14} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TractionSnapshot;
