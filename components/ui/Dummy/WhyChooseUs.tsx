"use client"

import { ShieldCheck, Users, Search, RefreshCw } from "lucide-react"

const features = [
  {
    icon: <ShieldCheck size={22} />,
    title: "Trusted Solutions",
    description:
      "We deliver secure and scalable digital products that businesses can rely on."
  },
  {
    icon: <Users size={22} />,
    title: "Expert Team",
    description:
      "Our experienced developers and designers build high-quality applications."
  },
  {
    icon: <Search size={22} />,
    title: "Smart Strategy",
    description:
      "We analyze your business needs and craft the best technology solutions."
  },
  {
    icon: <RefreshCw size={22} />,
    title: "Continuous Support",
    description:
      "From development to deployment and maintenance, we support you fully."
  }
]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-background">

      <div className="site-container">

        {/* Section Heading */}
        <div className="max-w-2xl mb-16">

          <h2 className="heading-2 mb-4">
            Why Choose <span className="finelabs-gradient-text">finelabs</span>
          </h2>

          <p className="body-text text-muted-foreground">
            We combine technology, innovation, and expertise to deliver
            powerful digital solutions that help businesses grow faster.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="
              bg-card
              border border-border
              rounded-[var(--radius)]
              p-6
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-xl
              "
            >

              {/* Icon */}
              <div
                className="
                w-10 h-10
                flex items-center justify-center
                rounded-md
                finelabs-gradient
                text-white
                mb-5
                "
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="heading-3 mb-3">
                {item.title}
                {item.title}
              </h3>

              {/* Description */}
              <p className="body-text text-muted-foreground">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}