import Stats from './Stats';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Proven track record <br />
              <span className="text-primary">of student success</span>
            </h1>
            <p className="text-xl text-gray-700 mt-4">Ready to Start Your Learning Journey?</p>
            <p className="text-gray-600 mt-2 mb-6">Join hundreds of students who are already learning with us</p>
            <button className="btn-primary">Explore Courses →</button>
            <Stats />
          </div>
          <div className="flex-1 max-w-md">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8 text-center backdrop-blur-sm">
              <div className="text-6xl mb-4">🎓✨</div>
              <h3 className="text-2xl font-bold text-gray-800">Quality Education</h3>
              <p className="text-gray-600 mt-2">100% Pass Rate • Expert Faculty</p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">✅ Consistent Results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;