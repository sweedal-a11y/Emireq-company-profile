import { HiOutlineGlobeAlt, HiOutlineCreditCard, HiOutlineLibrary, HiOutlineCurrencyDollar, HiOutlineCube, HiOutlineLink } from 'react-icons/hi';

const products = [
  {
    icon: HiOutlineCreditCard,
    title: 'Payment Gateway',
    description: '200+ methods, instant settlements, international',
  },
  {
    icon: HiOutlineLibrary,
    title: 'VaultaraX Banking',
    description: 'Current accounts, corporate cards, deposits',
  },
  {
    icon: HiOutlineCurrencyDollar,
    title: 'Capital — Lending',
    description: '200+ methods, instant settlements, international',
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Payroll',
    description: 'Full HR, payroll & compliance automation',
  },
  {
    icon: HiOutlineCube,
    title: 'Rize — B2B SaaS',
    description: 'Subscription billing & invoicing',
  },
  {
    icon: HiOutlineLink,
    title: 'Payment Links',
    description: 'No-code payment collection',
  },
];

const techTags = [
  { label: 'Java', filled: true },
  { label: 'Go', filled: true },
  { label: 'React', filled: false },
  { label: 'AWS', filled: false },
  { label: 'Kafka', filled: false },
];

const ProductSection = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-border p-6 sm:p-8">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-6">About</h2>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <div
            key={product.title}
            className="bg-[#f5f7fa] rounded-xl p-5 sm:p-6 cursor-pointer hover:bg-[#eef1f6] transition-colors"
          >
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
              <product.icon size={20} className="text-[#6b7280]" />
            </div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-text-dark mb-1.5">
              {product.title}
            </h3>
            <p className="text-[13px] sm:text-[14px] text-[#6b7280] leading-[1.5]">
              {product.description}
            </p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-[#e5e7eb] my-6 sm:my-8"></div>

      {/* Technology Section */}
      <h2 className="text-[22px] sm:text-[26px] font-bold text-text-dark mb-4">Technology</h2>
      <div className="flex flex-wrap gap-2.5">
        {techTags.map((tag) => (
          <span
            key={tag.label}
            className={`px-4 py-1.5 sm:px-5 sm:py-2 text-[13px] sm:text-[14px] font-medium rounded-full cursor-default ${
              tag.filled
                ? 'bg-[#111] text-white'
                : 'bg-white border border-[#d1d5db] text-[#374151]'
            }`}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProductSection;
