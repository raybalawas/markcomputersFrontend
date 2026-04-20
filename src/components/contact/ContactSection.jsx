const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Courses', 'Facilities', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-gray-600 hover:text-primary transition-colors">
                    📌 {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-gray-600">
              <li>📐 Mathematics</li>
              <li>🔬 Science</li>
              <li>📖 English</li>
              <li>💻 Computer Science</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-600">
              <li>📍 Bansur, Rajasthan</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ info@markeducation.com</li>
            </ul>
            <button className="btn-primary mt-6 w-full md:w-auto">Get in Touch</button>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-lg text-gray-700 mb-3">Join Our Learning Community — Experience the difference of quality education at Mark Education Center</p>
          <button className="btn-outline">Contact Us Today →</button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;