"use client"

import React from "react"

interface ServicesSectionProps {}

const ServicesSection: React.FC<ServicesSectionProps> = () => {
  return (
    <section className="theme-dark min-h-[40vh] flex flex-col">
      {/* Navbar */}

      {/* Hero Content */}
      <div className="flex flex-col items-center justify-center text-center flex-1 px-4">
        <h1 className="h1 mb-4">Services of Mine</h1>
        <p className="text-gray max-w-xl">
          Agency provides a full service range including technical skills,
          design, <br />
          business understanding.
        </p>
      </div>
    </section>
  )
}

export default ServicesSection
