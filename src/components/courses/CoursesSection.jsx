import { coursesData } from '../../data/data';
import CourseCard from './CourseCard';
import CustomCourse from './CustomCourse';

const CoursesSection = () => {
  return (
    <section id="courses" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Our Courses</h2>
        <p className="section-subtitle">Explore our comprehensive range of courses designed to help students excel in academics and develop essential skills.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesData.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <CustomCourse />
      </div>
    </section>
  );
};

export default CoursesSection;