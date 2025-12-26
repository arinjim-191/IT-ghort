
import React from 'react';
import { FEATURES } from '../constants';
import { Play } from 'lucide-react';

const FeaturesGrid: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col gap-4 border border-gray-100">
                <div className="mb-2">{feature.icon}</div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Text Content */}
          <div className="lg:w-1/3">
             <div className="sticky top-32">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">কেন আইটি ঘর ইনস্টিটিউট কে আপনার লার্নিং প্ল্যাটফর্ম হিসেবে বেছে নিবেন ?</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  আইটি ঘর ইনস্টিটিউট একটি অনলাইন শিক্ষামূলক প্ল্যাটফর্ম যা দক্ষতা উন্নয়ন, ফ্রিল্যান্সিং এবং ক্যারিয়ার গড়ার মাধ্যমে নিজেকে তৈরি করে। আমাদের লক্ষ্য একটি নির্ভরযোগ্য এবং কার্যকর শিক্ষাব্যবস্থা তৈরি করা যা দক্ষ এবং সুশৃঙ্খল যুব সমাজ গড়ে তুলবে এবং তারা আমাদের বাংলাদেশের অর্থনীতিতে গুরুত্বপূর্ণ অবদান রাখবে।
                </p>
                <button className="border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all">
                  চলুন শিখা শুরু করি
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
