const fundingRounds = [
  { stage: 'SEED', amount: '$2M', date: '2015', current: false },
  { stage: 'SEED', amount: '$75M', date: 'JUN 2019', current: false },
  { stage: 'SERIES D', amount: '$100M', date: 'OCT 2020', current: false },
  { stage: 'SERIES E', amount: '$160M', date: 'APR 2021', current: false },
  { stage: 'Series F ← Current', amount: '$375M', date: 'DEC 2021', current: true },
];

const fundingTable = [
  {
    round: 'Series F',
    roundColor: 'bg-[#fff3e0] text-[#e5940b]',
    amount: '$120,000',
    date: 'DEC 2021',
    leadInvestor: 'Arcadia Capital',
    valuation: '$7.5B',
    status: 'Valuation',
    statusColor: 'bg-[#fff3e0] text-[#e5940b]',
  },
  {
    round: 'Series E',
    roundColor: 'bg-[#e8f5e9] text-[#0f9d58]',
    amount: '$45,000',
    date: 'APR 2021',
    leadInvestor: 'Caspian Growth Fund',
    valuation: '$3B',
    status: 'growth',
    statusColor: 'bg-[#e8f5e9] text-[#0f9d58]',
  },
  {
    round: 'Series D',
    roundColor: 'bg-[#e3f2fd] text-[#1a56db]',
    amount: '$19,000',
    date: 'OCT 2020',
    leadInvestor: 'Sequoia India',
    valuation: '$1B',
    status: 'growth',
    statusColor: 'bg-[#e8f5e9] text-[#0f9d58]',
  },
  {
    round: 'Series C',
    roundColor: 'bg-[#f3f4f6] text-[#6b7280]',
    amount: '$19,000',
    date: 'JUN 2019',
    leadInvestor: 'Finbridge Partners',
    valuation: '$450M',
    status: 'growth',
    statusColor: 'bg-[#e8f5e9] text-[#0f9d58]',
  },
];

const FundingSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-border p-6 sm:p-8 lg:p-10">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-6">Leadership</h2>

      {/* Funding Timeline */}
      <div className="rounded-xl border border-[#e5e7eb] overflow-hidden mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
          {fundingRounds.map((round, i) => (
            <div
              key={i}
              className={`px-4 py-4 sm:px-5 sm:py-5 ${
                round.current
                  ? 'bg-[#1a2332] text-white'
                  : 'bg-white text-text-dark'
              } ${i < fundingRounds.length - 1 ? 'border-r border-[#e5e7eb]' : ''}`}
            >
              <p
                className={`text-[11px] sm:text-[12px] uppercase tracking-[0.08em] font-semibold mb-1 ${
                  round.current ? 'text-[#f5a623]' : 'text-[#6b7280]'
                }`}
              >
                {round.stage}
              </p>
              <p
                className={`text-[20px] sm:text-[24px] font-bold leading-tight ${
                  round.current ? 'text-white' : 'text-text-dark'
                }`}
              >
                {round.amount}
              </p>
              <p
                className={`text-[11px] sm:text-[12px] mt-1 ${
                  round.current ? 'text-white/60' : 'text-[#9ca3af]'
                }`}
              >
                {round.date}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Funding Table - Desktop */}
      <div className="hidden sm:block rounded-xl border border-[#e5e7eb] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#f9fafb]">
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Round
              </th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Amount
              </th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Date
              </th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Lead Investor
              </th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Valuation
              </th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-[0.1em] text-[#9ca3af] font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eef0f3]">
            {fundingTable.map((row, i) => (
              <tr key={i} className="hover:bg-[#f9fafb] transition-colors cursor-pointer">
                <td className="px-5 py-4">
                  <span
                    className={`px-3 py-1 text-[12px] sm:text-[13px] font-semibold rounded-md ${row.roundColor}`}
                  >
                    {row.round}
                  </span>
                </td>
                <td className="px-5 py-4 text-[14px] sm:text-[15px] text-text-dark font-medium">
                  {row.amount}
                </td>
                <td className="px-5 py-4 text-[14px] sm:text-[15px] text-[#6b7280]">
                  {row.date}
                </td>
                <td className="px-5 py-4 text-[14px] sm:text-[15px] text-text-dark">
                  {row.leadInvestor}
                </td>
                <td className="px-5 py-4 text-[14px] sm:text-[15px] text-text-dark font-medium">
                  {row.valuation}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`px-3 py-1 text-[12px] sm:text-[13px] font-semibold rounded-md ${row.statusColor}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Funding Table - Mobile Cards */}
      <div className="sm:hidden flex flex-col gap-4">
        {fundingTable.map((row, i) => (
          <div
            key={i}
            className="rounded-xl border border-[#e5e7eb] p-4 bg-[#f9fafb] cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className={`px-3 py-1 text-[12px] font-semibold rounded-md ${row.roundColor}`}
              >
                {row.round}
              </span>
              <span
                className={`px-3 py-1 text-[12px] font-semibold rounded-md ${row.statusColor}`}
              >
                {row.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-y-2.5 text-[13px]">
              <div>
                <p className="text-[#9ca3af] text-[11px] uppercase tracking-[0.08em] font-semibold">Amount</p>
                <p className="text-text-dark font-medium">{row.amount}</p>
              </div>
              <div>
                <p className="text-[#9ca3af] text-[11px] uppercase tracking-[0.08em] font-semibold">Date</p>
                <p className="text-[#6b7280]">{row.date}</p>
              </div>
              <div>
                <p className="text-[#9ca3af] text-[11px] uppercase tracking-[0.08em] font-semibold">Lead Investor</p>
                <p className="text-text-dark">{row.leadInvestor}</p>
              </div>
              <div>
                <p className="text-[#9ca3af] text-[11px] uppercase tracking-[0.08em] font-semibold">Valuation</p>
                <p className="text-text-dark font-medium">{row.valuation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FundingSection;
