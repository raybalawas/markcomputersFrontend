const Footer = () => {
  return (
    <footer className="bg-dark text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Mark Education Center</h4>
            <p className="text-sm">Nurturing young minds, building successful futures for over a decade.</p>
          </div>
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Courses', 'Facilities', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Popular Courses</h4>
            <ul className="space-y-2">
              {['Mathematics', 'Science', 'English', 'Computer Science'].map(course => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>📍 Bansur, Rajasthan</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ info@markeducation.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Mark Education Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;