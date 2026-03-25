const WhatMakesUsDifferent = () => {
  const tags = [
    { label: 'Full-stack financial OS', textColor: 'text-[#0f9d58]', borderColor: 'border-[#b8e6cd]', bgColor: 'bg-[#eefaf3]' },
    { label: '200+ payment methods', textColor: 'text-[#1a56db]', borderColor: 'border-[#bdd3f7]', bgColor: 'bg-[#eef4ff]' },
    { label: '$7.5B valuation', textColor: 'text-[#e5940b]', borderColor: 'border-[#f5d89a]', bgColor: 'bg-[#fef9ec]' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-border p-6 sm:p-8">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-4">What Makes Us Different</h2>
      <p className="text-[15px] sm:text-[17px] text-[#3a4a5c] leading-[1.75] mb-6">
        India's only company offering a full payments + banking + lending + payroll stack via a
        single unified API. Processing over $100B in annualised payments volume with 200+
        payment methods and sub-100ms response times.
      </p>
      <div className="flex flex-wrap gap-3 sm:gap-4">
        {tags.map((tag) => (
          <span
            key={tag.label}
            className={`px-5 py-2 text-[14px] sm:text-[15px] font-medium border rounded-full cursor-default ${tag.textColor} ${tag.borderColor} ${tag.bgColor}`}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default WhatMakesUsDifferent;
