const companyData = [
  { label: 'Legal Name', value: 'Vaultara Software Pvt. Ltd.' },
  { label: 'Type', value: 'Private Limited' },
  { label: 'Founded', value: '2014 · Dubai, UAE' },
  { label: 'Operating In', value: 'India · Malaysia · UAE' },
  { label: 'Reg. Number', value: 'AE100202100497520' },
  { label: 'IPO Status', value: 'Pre-IPO · Expected 2025–26', highlight: true },
  { label: 'Parent Company', value: 'Independent · Board-governed' },
];

const CompanyProfile = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-border p-6 sm:p-8 lg:p-10">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-6">Company Profile</h2>
      <div className="divide-y divide-[#eef0f3]">
        {companyData.map((item) => (
          <div key={item.label} className="flex justify-between items-center py-4 sm:py-5">
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">{item.label}</span>
            <span className={`text-[15px] sm:text-[17px] font-medium ${item.highlight ? 'text-accent-yellow' : 'text-text-dark'}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyProfile;
