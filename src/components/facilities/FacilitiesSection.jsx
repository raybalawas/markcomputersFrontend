import { facilitiesData } from '../../data/data';
import FacilityCard from './FacilityCard';

const FacilitiesSection = () => {
  return (
    <section id="facilities" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Our Facilities</h2>
        <p className="section-subtitle">We provide world-class infrastructure and facilities to create the best learning environment for our students.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilitiesData.map((facility, idx) => (
            <FacilityCard key={idx} facility={facility} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <div className="inline-block bg-blue-50 rounded-full px-6 py-3">
            <p className="text-gray-700 font-medium">✨ Everything you need for an excellent learning experience ✨</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;