const AboutSection = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-border p-6 sm:p-8">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-4">About</h2>
      <p className="text-[15px] sm:text-[17px] text-[#3a4a5c] leading-[1.75] mb-6">
        India's leading full-stack financial solutions company, enabling 8M+ businesses — including Noon,
        Talabat, and du Telecom — to accept, process, and disburse payments through a single API. Beyond
        payments, Vaultara operates banking, lending, and payroll verticals.
      </p>

      {/* Target Customers */}
      <div className="pl-4 mb-6 border-l-[3px] border-l-[#d1d5db]">
        <p className="text-[11px] uppercase tracking-[0.1em] text-text-label font-semibold mb-2">Target Customers</p>
        <p className="text-[15px] sm:text-[17px] text-text-dark leading-[1.6]">
          SMEs, startups, enterprises, e-commerce, and D2C brands across UAE, KSA, and UAE
        </p>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-border mb-5"></div>

      {/* Highlights */}
      <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-[14px] sm:text-[16px] text-[#4a5568]">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#68d897]"></span>
          <span>8M+ active businesses</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6b8cce]"></span>
          <span>Pre-IPO · 2025–26</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f5a623]"></span>
          <span>6 product lines</span>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
