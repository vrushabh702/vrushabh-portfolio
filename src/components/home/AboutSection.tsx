"use client";

import React, { JSX } from "react";
import Image from "next/image";

type Stats = {
  icon: JSX.Element;
  value: string;
  label: string;
};

const stats: Stats[] = [
  {
    icon: (
      <svg
        className="w-6 h-6 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10m-12 8h14a2 2 0 002-2v-5H4v5a2 2 0 002 2z"
        />
      </svg>
    ),
    value: "42%",
    label: "Years of experience",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17v-6a3 3 0 013-3h0a3 3 0 013 3v6m-6 0h6m-6 0a3 3 0 01-3-3m12 0a3 3 0 01-3 3"
        />
      </svg>
    ),
    value: "73+",
    label: "Projects Done",
  },
];

const HeroSection: React.FC = () => {
  return (
    <section className="theme-light px-6 py-16 md:px-16 lg:flex lg:items-center lg:justify-between lg:gap-10">
      <div className="flex justify-between items-stretch">
        <div className="left-section">
          <Image
            src="/media/home/about/about-home.png"
            alt="Icon"
            width={470}
            height={570}
            className="animate-pulse"
          />
        </div>
        <div className="right-section">
          <h5 className="theme-light h5"></h5>
          <h2 className="theme-light h2"></h2>
          <p className="theme-light text-big"></p>
          <button className="theme-light button-secondary"></button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
