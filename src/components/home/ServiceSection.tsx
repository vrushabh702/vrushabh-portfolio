"use client";

import React, { FC, JSX } from "react";
import { FaTv, FaBriefcase } from "react-icons/fa";

interface ServiceItem {
  title: string;
  description: string;
  icon: JSX.Element;
}

const services: ServiceItem[] = [
  {
    title: "Design",
    description:
      "Agency is a business you hire to outsource your digital marketing efforts, instead of handling in-house.",
    icon: <FaTv className="text-white w-5 h-5" />,
  },
  {
    title: "Development",
    description:
      "Hire to outsource your digital marketing efforts, instead of handling in-house can provide your business.",
    icon: <FaBriefcase className="text-white w-5 h-5" />,
  },
];

const ServiceSection: React.FC = () => {
  return (
    <section className="theme-light py-20 ">
      <div className="container mx-auto px-4 text-center">
        <p className="h5 mb-2">Service</p>
        <h2 className="h2 mb-12">
          How I Can Help <br /> You With
        </h2>

        <div className="grid md:grid-cols-2  max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-[#F3D1BF] p-10 gap-4   text-left flex flex-col justify-between"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#EF6D58] rounded-full flex items-center justify-center shadow-md">
                  {service.icon}
                </div>
                <h4 className="h4">{service.title}</h4>
              </div>
              <p className="text-small mb-6">{service.description}</p>
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 bg-white shadow-md rounded-full flex items-center justify-center text-[#EF6D58] text-xl">
                  +
                </div>
                <span className="text text-sm font-semibold">Learn More</span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-small mt-10">
          Want more service?{" "}
          <span className="font-semibold underline cursor-pointer">
            Explore Now
          </span>
        </p>
      </div>
    </section>
  );
};

export default ServiceSection;
