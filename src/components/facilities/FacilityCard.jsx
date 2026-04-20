const FacilityCard = ({ facility }) => {
  return (
    <div className="card text-center group">
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{facility.icon}</div>
      <h3 className="text-xl font-bold mb-2">{facility.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{facility.desc}</p>
      <div className="flex flex-wrap gap-2 justify-center">
        {facility.features.map((feature, idx) => (
          <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded-full">{feature}</span>
        ))}
      </div>
    </div>
  );
};

export default FacilityCard;