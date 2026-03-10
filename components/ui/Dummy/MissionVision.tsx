// "use client";

// import { useMissionStore } from "@/store/missionStore";
// import { ArrowRight } from "lucide-react";
// import React from "react";

// const missionQuotes = [
//   "At Finelabs, our mission is to deliver innovative, reliable, and scalable digital solutions that empower businesses to thrive in the digital era. We combine cutting-edge technologies with deep industry expertise to create web, mobile, and enterprise applications that generate measurable value.",
// ];

// const visionQuotes = [
//   "Our vision is to become a trusted global technology partner, transforming ideas into impactful digital experiences. We aim to push the boundaries of innovation and help businesses achieve sustainable growth through smart, future-ready solutions.",
// ];

// export default function MissionVision() {
//   const { quoteIndex } = useMissionStore();

//   return (
//     <section className="w-full bg-background section-padding pt-12">
//       <div className="container-custom">

//         {/* Top Heading */}
//         <div className="text-center max-w-4xl mx-auto mb-6">
//           <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
//             Finelabs Foundation
//           </p>

//           <h2 className="group flex items-center justify-center gap-4 font-bold leading-tight mb-4">

//             <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
//               Our Purpose
//             </span>

//             <ArrowRight
//               size={30}
//               strokeWidth={1.8}
//               className="text-[#FD6585] transition-transform duration-300 group-hover:translate-x-1"
//             />

//             <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
//               Our Direction
//             </span>

//           </h2>

//           <p className="text-muted-foreground">
//             Driven by innovation. Guided by vision.
//           </p>
//         </div>

//         {/* Gradient Divider */}
//         <div className="mx-auto w-24 h-[2px] bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] mb-10"></div>

//         {/* Mission & Vision Grid */}
//         <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

//           {/* Mission */}
//           <div className="text-center md:text-left">
//             <h3 className="mb-5">
//               <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
//                 Our Mission
//               </span>
//             </h3>

//             <p className="text-muted-foreground">
//               {missionQuotes[quoteIndex]}
//             </p>
//           </div>

//           {/* Vision */}
//           <div className="text-center md:text-left">
//             <h3 className="mb-5">
//               <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
//                 Our Vision
//               </span>
//             </h3>

//             <p className="text-muted-foreground">
//               {visionQuotes[quoteIndex]}
//             </p>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }

//.......

"use client";

import { useMissionStore } from "@/store/missionStore";
import { ArrowRight } from "lucide-react";
import React from "react";

const missionQuotes = [
  "At Finelabs, our mission is to deliver innovative, reliable, and scalable digital solutions that empower businesses to thrive in the digital era. We combine cutting-edge technologies with deep industry expertise to create web, mobile, and enterprise applications that generate measurable value.",
];

const visionQuotes = [
  "Our vision is to become a trusted global technology partner, transforming ideas into impactful digital experiences. We aim to push the boundaries of innovation and help businesses achieve sustainable growth through smart, future-ready solutions.",
];

export default function MissionVision() {
  const { quoteIndex } = useMissionStore();

  return (
    <section className="w-full bg-background">
      <div className="site-container">

        {/* Top Heading */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
            Finelabs Foundation
          </p>

          <h2 className="group flex items-center justify-center gap-4 font-bold leading-tight mb-4">

            <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
              Our Purpose
            </span>

            <ArrowRight
              size={30}
              strokeWidth={1.8}
              className="text-[#FD6585] transition-transform duration-300 group-hover:translate-x-1"
            />

            <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
              Our Direction
            </span>

          </h2>

          <p className="text-muted-foreground">
            Driven by innovation. Guided by vision.
          </p>
        </div>

        {/* Divider */}
        <div className="mx-auto w-24 h-[2px] bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] mb-16"></div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Mission */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold mb-5">
              <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
                Our Mission
              </span>
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              {missionQuotes[quoteIndex]}
            </p>
          </div>

          {/* Vision */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold mb-5">
              <span className="bg-gradient-to-r from-[#FD6585] to-[#FFD3A5] bg-clip-text text-transparent">
                Our Vision
              </span>
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              {visionQuotes[quoteIndex]}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}