import { statsData } from '../../data/data';

const Stats = () => {
  return (
    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
      {statsData.map((stat) => (
        <div key={stat.label} className="bg-white rounded-2xl px-6 py-3 shadow-md text-center min-w-[100px]">
          <div className="text-2xl font-bold text-secondary">{stat.number}</div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;