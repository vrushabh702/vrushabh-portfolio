"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

interface HeroContent {
  id: number;
  name: string;
  title: string;
  description: string;
  buttonText: string;
  imageUrl: string;
  avatarUrl: string;
}

const heroData: HeroContent = {
  id: 1,
  name: "Gabriel Pires",
  title: "The Simple,\nClean Design",
  description:
    "Agency provides a full service range including technical skills, design, business understanding.",
  buttonText: "See my work",
  imageUrl: "/hero/illustration.svg", // Replace with actual path
  avatarUrl: "/hero/avatar.png", // Replace with actual path
};

const HeroSection: React.FC = () => {
  return (
    <section className="theme-dark relative w-full min-h-screen flex items-center justify-center px-4 md:px-20 py-20">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Text Content */}
        <div className="space-y-6">
          <p className="h5">{heroData.name.toUpperCase()}</p>
          <h1 className="h1 whitespace-pre-line">{heroData.title}</h1>
          <p className="text-gray max-w-xl">{heroData.description}</p>
          <button className="button-primary">{heroData.buttonText}</button>
        </div>

        {/* Right Image Content */}
        <div className="relative w-full flex justify-center items-center">
          <div className="absolute -top-8 -left-8">
            <Image
              src="/hero/star-icon.svg"
              alt="Icon"
              width={60}
              height={60}
              className="animate-pulse"
            />
          </div>
          <div className="relative bg-[#FFDC60] rounded-[80px] overflow-hidden shadow-xl p-4 z-10">
            <Image
              src={heroData.avatarUrl}
              alt="Profile"
              width={320}
              height={320}
              className="rounded-[80px] object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 bg-white rounded-xl p-3 shadow-md flex items-center gap-2 z-20"
          >
            <div className="w-3 h-3 rounded-full bg-[#EF6D58]" />
            <div className="h-4 w-24 bg-gray-300 rounded" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
