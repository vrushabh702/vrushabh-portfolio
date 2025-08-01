// components/ProfessionalWeb.tsx
import Image from "next/image"
import type { FC } from "react"

interface StatCardProps {
  value: string
  label: string
}

const StatCard: FC<StatCardProps> = ({ value, label }) => (
  <div className="flex flex-col items-center flex-1 py-6 theme-light card border">
    <span className="text-4xl font-extrabold text-[#EF6D58]">{value}</span>
    <span className="text-small mt-2">{label}</span>
  </div>
)

const ProfessionalWeb: FC = () => (
  <section className="theme-light min-h-screen flex flex-col items-center py-10 ">
    {/* Hero Image */}
    <div
      className="
        relative 
        w-full 
        sm:w-[90%] 
        md:w-[720px] 
        lg:w-[960px] 
        xl:w-[1170px]
        aspect-[1170/656] 
        mx-auto 
        rounded-lg 
        overflow-hidden 
        shadow-lg
      "
    >
      <Image
        src="/media/about/profesisonal/profilePageImage.png"
        alt="Professional Web Designer"
        fill
        className="object-cover"
        priority
        sizes="(max-width: 640px) 100vw,
           (max-width: 768px) 90vw,
           (max-width: 1024px) 720px,
           (max-width: 1280px) 960px,
           1170px"
      />
    </div>

    {/* Content Section */}
    <div className="max-w-[684px] w-full mt-12 flex flex-col items-start">
      <span className="h5 mb-2">Gabriel Pires</span>
      <h1 className="h1 mb-6">Professional Web Designer</h1>
      <p className="text-small mb-2">
        Ability to put themselves in the merchant’s shoes. It is meant to
        partner on the long run, and work as an extension of the merchant’s
        team.
      </p>
      <p className="text-small">
        A digital agency is a business you hire to outsource your digital
        marketing efforts, instead of handling in-house. They can provide your
        business with a variety of digital solutions to promote your product or
        service online and help you.
      </p>
    </div>

    {/* Stats Section */}
    <div className="w-full max-w-[1172px] flex flex-col md:flex-row mt-12 justify-between shadow-md">
      <StatCard value="42+" label="Years of experience" />
      <StatCard value="73+" label="Projects Done" />
    </div>
  </section>
)

export default ProfessionalWeb
