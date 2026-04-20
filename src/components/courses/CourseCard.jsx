const CourseCard = ({ course }) => {
  return (
    <div className="card group">
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{course.icon}</span>
        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full">
          {course.category}
        </span>
      </div>
      <h3 className="text-xl font-bold mb-2">{course.title}</h3>
      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
        <span>📘 {course.range}</span>
        <span>⏱️ {course.duration}</span>
        <span>👥 {course.students}</span>
      </div>
      <div className="mb-3">
        <p className="font-semibold text-sm mb-1">What you'll learn:</p>
        <ul className="space-y-1 text-sm text-gray-600">
          {course.whatLearn.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="text-green-500">✓</span> {item}
            </li>
          ))}
        </ul>
      </div>
      <button className="text-primary font-semibold hover:gap-2 transition-all inline-flex items-center gap-1">
        Enroll Now →
      </button>
    </div>
  );
};

export default CourseCard;