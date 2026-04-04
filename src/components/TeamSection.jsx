const teamMembers = [
  { id: 1, name: 'Amira Rahman', role: 'Founder & CEO', initials: 'AR' },
  { id: 2, name: 'Amira Rahman', role: 'Founder & CEO', initials: 'AR' },
  { id: 3, name: 'Amira Rahman', role: 'Founder & CEO', initials: 'AR' },
  { id: 4, name: 'Amira Rahman', role: 'Founder & CEO', initials: 'AR' },
  { id: 5, name: 'Amira Rahman', role: 'Founder & CEO', initials: 'AR' },
];

const TeamSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-border p-6 sm:p-8 lg:p-10">
      <h2 className="text-[24px] sm:text-[28px] font-bold text-text-dark mb-6">Leadership</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-4 bg-[#f5f7fa] rounded-xl p-4 sm:p-5 border border-[#e5e7eb] cursor-pointer hover:bg-[#eef1f6] transition-colors"
          >
            <div className="w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#1a2332] flex items-center justify-center text-white text-[16px] sm:text-[18px] font-semibold shrink-0">
              {member.initials}
            </div>
            <div>
              <p className="text-[16px] sm:text-[18px] font-semibold text-text-dark leading-tight">
                {member.name}
              </p>
              <p className="text-[13px] sm:text-[14px] text-[#6b7280] mt-0.5">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
