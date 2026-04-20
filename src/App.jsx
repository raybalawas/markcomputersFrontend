import Layout from './components/layout/Layout';
import Hero from './components/home/Hero';
import WhyChoose from './components/home/WhyChoose';
import CoursesSection from './components/courses/CoursesSection';
import FacilitiesSection from './components/facilities/FacilitiesSection';
import AboutSection from './components/about/AboutSection';
import ContactSection from './components/contact/ContactSection';

function App() {
  return (
    <Layout>
      <Hero />
      <WhyChoose />
      <CoursesSection />
      <FacilitiesSection />
      <AboutSection />
      <ContactSection />
    </Layout>
  );
}

export default App;