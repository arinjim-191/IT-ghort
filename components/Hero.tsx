
import React from 'react';
import { Play } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="gradient-bg pt-32 pb-20 md:pt-48 md:pb-40 text-white overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="lg:w-1/2 text-center lg:text-left z-10">
          <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-medium mb-4 inline-block">স্বপ্ন নয়</span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            এবার ক্যারিয়ার শুরু <br /> হোক বাস্তবে
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-lg mx-auto lg:mx-0">
            ঘরে বসেই শিখুন প্রফেশনাল স্কিল আইটি ঘর ইনস্টিটিউট এর সাথে ইনরোল করুন আপনার পছন্দের কোর্সে আর বাড়ান সফল হবার এক ধাপ এগিয়ে
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <button className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all">
              চলুন শিখা শুরু করি
            </button>
            <button className="flex items-center gap-2 font-semibold hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 fill-current" />
              </div>
              ভিডিও দেখুন
            </button>
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] mx-auto">
             {/* Decorative circles as seen in image */}
             <div className="absolute inset-0 border-2 border-white/20 rounded-full animate-pulse"></div>
             <div className="absolute -inset-4 border border-white/10 rounded-full animate-spin-slow"></div>
             
             {/* Main circular image holder */}
             <div className="absolute inset-4 rounded-full border-4 border-white/30 overflow-hidden shadow-2xl">
               <img 
                 src="https://picsum.photos/seed/students/600/600" 
                 alt="Students" 
                 className="w-full h-full object-cover"
               />
             </div>

             {/* Icons floating around (mimicking the image) */}
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white p-2 rounded-full shadow-lg">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">W</div>
             </div>
             <div className="absolute bottom-1/4 -right-4 bg-white p-2 rounded-full shadow-lg">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">F</div>
             </div>
             <div className="absolute bottom-1/4 -left-4 bg-white p-2 rounded-full shadow-lg">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">U</div>
             </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
