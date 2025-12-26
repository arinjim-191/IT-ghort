
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2 relative">
          <div className="w-full aspect-square max-w-[500px] mx-auto relative">
            <div className="absolute inset-0 border-[16px] border-primary/5 rounded-full"></div>
            <div className="absolute inset-8 border-[2px] border-primary/20 rounded-full border-dashed animate-spin-slow"></div>
            <div className="absolute inset-16 overflow-hidden rounded-full border-4 border-white shadow-2xl">
              <img 
                src="https://picsum.photos/seed/team/800/800" 
                alt="Our Team" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">আমাদের স্বপ্ন</h2>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              বাংলাদেশের তরুণ সমাজকে দক্ষ করে গড়ে তোলার লক্ষ্য নিয়ে আইটি ঘর ইনস্টিটিউট যাত্রা শুরু করেছে। বর্তমান যুগে কেবল সার্টিফিকেটের চেয়ে স্কিলকে বেশি গুরুত্ব দেওয়া হচ্ছে, অথচ আমরা এখনো অনেক পিছিয়ে এই বড় কারণ হলো সঠিক গাইডলাইন ও মানসম্মত রিসোর্সের অভাব।
            </p>
            <p>
              আমরা সেই অভাব পূরণে পেশাদার প্রশিক্ষক, প্র্যাকটিক্যাল কোর্স এবং ক্যারিয়ার ফোকাসড দিকনির্দেশনা দিচ্ছি। আমাদের লক্ষ্য, বাংলাদেশ এমন একটি শিক্ষা ব্যবস্থা তৈরি করা যেখানে শিক্ষার্থীরা নিজের আগ্রহ অনুযায়ী স্কিল শিখে এক্সপার্ট হয়ে উঠবে এবং সেই স্কিলকে কাজে লাগিয়ে নিজের ক্যারিয়ার গড়তে পারবে। আমরা বিশ্বাস করি—প্রতিটি শিক্ষার্থীই একেকটি সম্ভাবনার নাম। তাদের দক্ষ হওয়াই সফলতার মূল মন্ত্র।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
