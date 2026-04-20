const AboutSection = () => {
  return (
    <section id="aboutus" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">About Mark Education Center</h2>
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Established with a vision to provide quality education, Mark Education Center Bansur has been serving the community for over a decade, nurturing young minds and building successful futures.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-2">Our Mission</h3>
              <p className="text-gray-600">To provide quality education that empowers students with knowledge, skills, and values needed for success in the modern world.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
              <div className="text-3xl mb-3">👁️</div>
              <h3 className="text-xl font-bold mb-2">Our Vision</h3>
              <p className="text-gray-600">To be the leading educational institution in the region, recognized for academic excellence and innovative teaching methods.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
              <div className="text-3xl mb-3">⭐</div>
              <h3 className="text-xl font-bold mb-2">Our Values</h3>
              <p className="text-gray-600">Excellence, integrity, innovation, and student-centered learning are at the core of everything we do.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;