const WhyChoose = () => {
  const features = [
    { icon: "👩‍🏫", title: "Expert Faculty", desc: "Learn from experienced educators dedicated to your success." },
    { icon: "📘", title: "Modern Curriculum", desc: "Up-to-date courses aligned with industry standards." },
    { icon: "👥", title: "Small Class Size", desc: "Personalized attention for every student." },
    { icon: "🎯", title: "Proven Results", desc: "Consistent excellent results year after year." }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Why Choose Mark Education Center?</h2>
        <p className="section-subtitle">We provide the best learning environment with modern facilities and expert guidance.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="card text-center group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;