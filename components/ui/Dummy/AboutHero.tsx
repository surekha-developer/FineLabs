

"use client";

import Link from "next/link";

const AboutHero = () => {
  return (
    <section className="w-full relative overflow-hidden">

      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1B0F2A] via-[#2A1B3D] to-[#3B244F]" />

      {/* Content Wrapper */}
      <div className="relative z-10 w-[90%] xl:w-[80%] mx-auto pt-28 pb-16">

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE */}
          <div>
            {/* Breadcrumb */}
            <p className="text-gray-400 text-sm mb-6">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>{" "}
              / About
            </p>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[#FF6B8B] to-[#FFC48C] bg-clip-text text-transparent">
                Driven by Innovation.
              </span>
              <br />
              <span className="text-white">
                Defined by Excellence.
              </span>
            </h1>
          </div>

          {/* RIGHT SIDE TEXT */}
          <div className="lg:pt-16">
            <div className="w-20 h-[2px] bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed">
              At <span className="text-white font-semibold">Finelabs IT Solutions</span>, 
              we specialize in delivering scalable, secure, and future-ready 
              digital solutions. From enterprise software development to cloud 
              transformation and digital strategy, we empower organizations 
              to thrive in an ever-evolving digital world.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
};

export default AboutHero;