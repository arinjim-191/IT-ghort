
import React from 'react';
import { Play } from 'lucide-react';

const videos = [
  { id: 1, title: 'WordPress দিয়ে ওয়েবসাইট...', thumb: 'https://picsum.photos/seed/v1/400/250' },
  { id: 2, title: 'Fiverr Gig SEO...', thumb: 'https://picsum.photos/seed/v2/400/250' },
  { id: 3, title: 'WordPress Mastery Part 2...', thumb: 'https://picsum.photos/seed/v3/400/250' }
];

const VideoGallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">আমাদের আইটি ঘর ইনস্টিটিউট এর ভিডিও</h2>
        <div className="w-20 h-1 bg-primary mx-auto mb-12 rounded-full"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((v) => (
            <div key={v.id} className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg">
              <img src={v.thumb} alt={v.title} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                 <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform">
                   <Play className="w-6 h-6 fill-current" />
                 </div>
                 <h3 className="text-white font-bold px-4">{v.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
