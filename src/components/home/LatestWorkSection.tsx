"use client";

import Image from "next/image";
import { FC } from "react";

interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

const workItems: WorkItem[] = [
  {
    id: 1,
    title: "SOFA",
    category: "Design",
    image: "/media/home/latest-work-section/work-sofa.png",
  },
  {
    id: 2,
    title: "KeyBoard",
    category: "Branding",
    image: "/media/home/latest-work-section/work-keyboard.png",
  },
  {
    id: 3,
    title: "Work Media",
    category: "Illustration",
    image: "/media/home/latest-work-section/work-media.png",
  },
];

const LatestWorkSection: FC = () => {
  return (
    <section className="theme-dark py-20 bg-[#28293E]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <p className="h5 mb-2">Portfolio</p>
            <h2 className="h2">Latest Work</h2>
          </div>
          <button className="button-secondary">Explore More</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workItems.map((item) => (
            <div
              key={item.id}
              className="relative group overflow-hidden rounded-md border border-[#3A3C56]"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={448}
                height={576}
                className="w-full  object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4">
                <span className="label bg-white text-[#391400] px-3 py-1 rounded-full inline-block mb-2">
                  {item.category}
                </span>
                <h4 className="h4 text-white">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestWorkSection;
