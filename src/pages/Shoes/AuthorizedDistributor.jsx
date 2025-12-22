import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import shoe from "/src/assets/red-shoe.png";
import EnquiryPopup from "../../forms/EnquiryPopup";

// 🔥 CUSTOM BOUNCE ANIMATION (inside same file)
const customAnimation = `
@keyframes smoothBounce {
  0%, 100% { 
    transform: translateY(0); 
  }
  50% { 
    transform: translateY(-18px);   /* bounce height */
  }
}

.smooth-bounce {
  animation: smoothBounce 5s ease-in-out infinite;  /* speed & smoothness */
}
`;

// inject style into DOM
if (typeof document !== "undefined") {
  const styleTag = document.createElement("style");
  styleTag.innerHTML = customAnimation;
  document.head.appendChild(styleTag);
}

const AuthorizedDistributor = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section
      className="relative overflow-hidden py-12 px-4 sm:px-6 md:px-12 lg:px-16"
      style={{
        background: "linear-gradient(135deg, #f1f5ff 0%, #ffffff 40%, #f5ead3 100%)",
      }}
    >
      {/* Decorative Blue Glow */}
      <div className="absolute -top-10 -left-16 w-80 h-80 bg-[#2563eb]/15 blur-3xl rounded-full"></div>

      {/* Gold Glow */}
      <div className="absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-[#c9a759]/20 blur-3xl rounded-full"></div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">

        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 text-center md:text-left" data-aos="fade-right">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight font-poppins">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#c9a759] bg-clip-text 
            text-transparent">As Authorized <br className="hidden md:block" /> Distributors</span>
          </h2>

          <p className="text-gray-700 mt-4 text-sm sm:text-base md:text-lg leading-relaxed font-inter max-w-2xl mx-auto md:mx-0">
            We ensure that every pair is crafted for all-day wear — cushioned insoles,
            reinforced stitching, breathable uppers, and long-lasting soles for daily
            student use.
          </p>

          <button
            onClick={() => setIsPopupOpen(true)}
            className="mt-8 bg-[#2563EB] text-white text-base md:text-lg font-semibold cursor-pointer
            px-8 py-3 rounded-full shadow-xl hover:bg-[#1d4ed8] transition-all duration-300 transform hover:scale-105"
          >
            Get an Offer
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-1/2 relative flex justify-center items-center mt-10 md:mt-0" data-aos="fade-left">

          {/* Diagonal Shadow Behind Shoe */}
          <div
            className="absolute inset-0 -z-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(13deg, rgba(0,0,0,0.15), rgba(0,0,0,0.03))",
              filter: "blur(38px)",
              transform: "rotate(-8deg) scale(1.15)",
              borderRadius: "50px",
            }}
          ></div>

          {/* Shoe Image */}
          <img
            src={shoe}
            alt="School Shoe"
            className="
              relative z-10 w-[80%] md:w-[90%] object-contain drop-shadow-2xl
              mix-blend-multiply transition-transform duration-700 hover:scale-105
              smooth-bounce
            "
          />
        </div>

      </div>

      <EnquiryPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        defaultCategory="Institutional Shoes"
      />
    </section>
  );
};

export default AuthorizedDistributor;
