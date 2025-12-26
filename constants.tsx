
import React from 'react';
import { BookOpen, CheckCircle, Target, Users, Star, Award, Laptop, ShieldCheck } from 'lucide-react';
import { Course, Testimonial, FAQItemData } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'WordPress Web Design & eCommerce',
    category: 'Batch 01',
    image: 'https://picsum.photos/seed/wp/600/400',
    instructor: 'Bondhon Shile'
  },
  {
    id: '2',
    title: 'Fiverr Crash Course',
    category: 'Freelancing',
    image: 'https://picsum.photos/seed/fiverr/600/400',
    instructor: 'Bondhon Shile'
  },
  {
    id: '3',
    title: 'Upwork Crash Course',
    category: 'Freelancing',
    image: 'https://picsum.photos/seed/upwork/600/400',
    instructor: 'Bondhon Shile'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'MD NAIM',
    course: 'WordPress Web Design',
    text: 'আইটি ঘর ইনস্টিটিউট থেকে কাজ শিখে আমি এখন মার্কেটপ্লেসে কাজ করছি। তাদের শেখানোর পদ্ধতি অসাধারণ!',
    rating: 5,
    avatar: 'https://picsum.photos/seed/u1/100/100'
  },
  {
    id: '2',
    name: 'BOBITA',
    course: 'WordPress Web Design',
    text: 'অল্প সময়ের মধ্যে অনেক কিছু শিখতে পেরেছি। ধন্যবাদ আইটি ঘর ইনস্টিটিউট।',
    rating: 5,
    avatar: 'https://picsum.photos/seed/u2/100/100'
  },
  {
    id: '3',
    name: 'MD ABU ANAS',
    course: 'Upwork Mastery',
    text: 'মেন্টর সাপোর্ট অনেক ভালো। যেকোনো সমস্যায় সাহায্য পাওয়া যায়।',
    rating: 5,
    avatar: 'https://picsum.photos/seed/u3/100/100'
  }
];

export const FAQS: FAQItemData[] = [
  {
    id: 'f1',
    question: 'একটি কোর্স সম্পন্ন করতে সর্বোচ্চ কত সময় লাগে?',
    answer: 'সাধারণত কোর্সের মডিউল অনুযায়ী ৪-৬ মাস সময় লাগতে পারে।'
  },
  {
    id: 'f2',
    question: 'কোর্সে কি লাইভ ক্লাস থাকবে?',
    answer: 'হ্যাঁ, প্রতিটি কোর্সেই নির্দিষ্ট সময় অনুযায়ী লাইভ ক্লাসের ব্যবস্থা রয়েছে।'
  },
  {
    id: 'f3',
    question: 'কোর্স শেষে কি সার্টিফিকেট দেওয়া হবে?',
    answer: 'হ্যাঁ, সফলভাবে কোর্স সম্পন্ন করার পর আমরা প্রফেশনাল সার্টিফিকেট প্রদান করি।'
  }
];

export const FEATURES = [
  {
    icon: <Award className="w-8 h-8 text-yellow-500" />,
    title: 'হাই কোয়ালিটি কোর্স',
    desc: 'আমাদের প্রতিটি কোর্স তৈরি হয়েছে অভিজ্ঞদের নিবিড় তত্ত্বাবধানে।'
  },
  {
    icon: <Users className="w-8 h-8 text-blue-500" />,
    title: 'সেরা প্রশিক্ষক',
    desc: 'মার্কেটপ্লেসে সফল অভিজ্ঞ মেন্টরদের মাধ্যমে ক্লাস পরিচালনা করা হয়।'
  },
  {
    icon: <Laptop className="w-8 h-8 text-orange-500" />,
    title: 'ইন্টারেক্টিভ লার্নিং',
    desc: 'লাইভ প্রজেক্ট এবং অ্যাসাইনমেন্টের মাধ্যমে শেখার সুযোগ।'
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
    title: 'সার্টিফিকেশন',
    desc: 'সফলভাবে সম্পন্ন করার পর প্রফেশনাল মানের সার্টিফিকেট।'
  }
];
