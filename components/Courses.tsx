
import React from 'react';
import { COURSES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Courses: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">আমাদের কোর্স সমূহ</h2>
          <p className="text-gray-500">আপনার ভবিষ্যৎ গড়ার প্রথম ধাপ আইটি ঘর থেকে শুরু হোক</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course) => (
            <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  {course.category}
                </div>
              </div>
              <div className="p-8 text-center">
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{course.title}</h3>
                <button className="bg-primary text-white w-full py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all">
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
