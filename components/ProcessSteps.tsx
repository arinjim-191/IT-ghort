
import React from 'react';
import { BookOpen, CheckCircle, Target, Users } from 'lucide-react';

const steps = [
  { icon: <BookOpen />, title: 'কোর্স বাছাই করো', color: 'bg-blue-50 text-blue-600' },
  { icon: <CheckCircle />, title: 'প্রতিটি লেসন শেষ করো', color: 'bg-green-50 text-green-600' },
  { icon: <Target />, title: 'প্র্যাকটিস এবং প্র্যাকটিস', color: 'bg-purple-50 text-purple-600' },
  { icon: <Users />, title: 'অন্যকে শিখাও', color: 'bg-orange-50 text-orange-600' }
];

const ProcessSteps: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">শিখার পদ্ধতি</h2>
        <p className="text-gray-500 mb-12">মাত্র ৪ টি ধাপ ফলো করেই শিখে নাও তোমার পছন্দের স্কিল</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${step.color}`}>
                {React.cloneElement(step.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="font-bold text-lg">{step.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
