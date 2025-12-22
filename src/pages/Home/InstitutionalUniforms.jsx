// InstitutionalUniforms.jsx
import React, { useState, useEffect, useRef } from "react";
import { ShoppingBag, Palette, Users, ArrowRight, ChevronRight, ChevronLeft, ChevronLeftIcon } from "lucide-react";

/* ------------------------------------------
   BLOB TIMELINE DATA
------------------------------------------- */
const STEPS = [
  "Understanding Your Vision",
  "Discovery & Specification",
  "Design Development",
  "Design Of Prototype",
  "Refinement & Enhancement",
  "Prototype Finalisation",
  "Production & Delivery",
];

/* ------------------------------------------
   BLOB TIMELINE COMPONENT
------------------------------------------- */
const BlobTimeline = React.memo(() => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % STEPS.length),
      2000
    );
    return () => clearInterval(id);
  }, []);

  const isLeft = (i) => i % 2 === 0;

  return (
    <div className="w-full flex justify-center py-10 px-4" data-aos="fade-up">
      <div
        className="
          relative text-white flex items-center justify-center
          w-[360px] min-h-[540px] p-12
          shadow-2xl
        "
        style={{
          background:
            "linear-gradient(135deg, #0A4D9B 0%, #165DC0 60%, #F2C55B 100%)",
          borderRadius:
            "1% 61% 10% 61% / 10% 45% 10% 45%",
          filter: "drop-shadow(20px 15px 0px #ccbfb7)",
        }}
      >
        {/* Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-14 bottom-14 w-1 bg-white/40" />

        {/* Steps */}
        <div className="relative z-10 w-full">
          <div className="flex flex-col justify-between h-full">
            {STEPS.map((label, idx) => {
              const activeDot = idx === active;
              return (
                <div
                  key={idx}
                  className="relative flex items-center min-h-[56px]"
                >
                  {/* LEFT LABEL */}
                  {isLeft(idx) ? (
                    <div
                      className="pr-4 w-1/2 text-right cursor-pointer"
                      onClick={() => setActive(idx)}
                    >
                      <p
                        className={`text-sm font-medium leading-tight ${activeDot ? "text-[#F4C16C]" : "text-white/80"
                          }`}
                      >
                        {label.split(" ").map((w, i) => (
                          <span key={i} className="block">
                            {w}
                          </span>
                        ))}
                      </p>
                    </div>
                  ) : (
                    <div className="w-1/2" />
                  )}

                  {/* DOT */}
                  <div className="flex items-center justify-center w-14 h-14">
                    <span
                      onClick={() => setActive(idx)}
                      className={`transition-all rounded-full border-[3px] cursor-pointer ${activeDot
                          ? "bg-[#F4C16C] border-[#F4C16C]"
                          : "border-white/70 bg-transparent"
                        }`}
                      style={{ width: 20, height: 20 }}
                    />
                  </div>

                  {/* RIGHT LABEL */}
                  {!isLeft(idx) ? (
                    <div
                      className="pl-4 w-1/2 cursor-pointer text-left"
                      onClick={() => setActive(idx)}
                    >
                      <p
                        className={`text-sm font-medium leading-tight ${activeDot ? "text-[#F4C16C]" : "text-white/80"
                          }`}
                      >
                        {label.split(" ").map((w, i) => (
                          <span key={i} className="block">
                            {w}
                          </span>
                        ))}
                      </p>
                    </div>
                  ) : (
                    <div className="w-1/2" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

/* ------------------------------------------
   LEFT SIDE TAB CONTENT
------------------------------------------- */
const TABS = [
  {
    id: 1,
    title: "Comprehensive Product Line",
    icon: ShoppingBag,
    content:
      "We supply T-shirts, shirts, pants, skirts, tights, socks, shoes, school bags, caps, fabrics, and corporate gift articles — all customizable to your institution’s needs.",
  },
  {
    id: 2,
    title: "One-Stop Uniform Solution",
    icon: Users,
    content:
      "From nursery to senior levels, our uniform system covers daily wear, winter wear, and accessories, ensuring comfort and durability across all grades.",
  },
  {
    id: 3,
    title: "Custom Branding & Bulk Orders",
    icon: Palette,
    content:
      "All items can be branded with logos, colors, and labels. Seamless fulfillment for large-scale institutional orders through BulkBridge.co.in.",
  },
];

/* ------------------------------------------
   MAIN COMPONENT (EXPORT)
------------------------------------------- */
const InstitutionalUniforms = () => {
  const [activeTab, setActiveTab] = useState(1);
  const tabsRef = useRef(null);

  const scroll = (offset) =>
    tabsRef.current?.scrollBy({ left: offset, behavior: "smooth" });

  return (
    <div className="py-12 px-4 sm:px-8 flex items-center justify-center bg-white">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 p-6 sm:p-8">
          <h1
            className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-poppins"
            data-aos="fade-right"
          >
            Bulk Bridge –{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] to-[#c9a759]">
              School & Institutional
            </span>{" "}
            Uniforms
          </h1>

          <p className="text-lg text-gray-600 mt-2" data-aos="fade-right">
            Complete uniform solutions with customized branding.
          </p>

          {/* TABS */}
          <div className="relative mt-8">
            <button
              onClick={() => scroll(-150)}
              className="lg:hidden absolute -left-7 top-1/2 -translate-y-1/2 bg-gray-50 shadow p-1 rounded-full"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>

            <div
              ref={tabsRef}
              className="flex gap-3 border-b pb-3 text-sm overflow-hidden"
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-4 py-2 font-semibold rounded-t-lg whitespace-nowrap ${activeTab === t.id
                      ? "bg-[#2563EB] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                  {t.title}
                </button>
              ))}
            </div>

            <button
              onClick={() => scroll(150)}
              className="lg:hidden absolute -right-7 top-1/2 -translate-y-1/2 bg-gray-50 shadow p-1 rounded-full"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* TAB CONTENT */}
          <div className="mt-6 bg-white p-6 rounded-xl border shadow">
            {TABS.map(
              (t) =>
                activeTab === t.id && (
                  <div key={t.id}>
                    <div className="flex items-center mb-3">
                      <t.icon className="w-6 h-6 text-blue-600 mr-3" />
                      <h2 className="text-xl font-bold text-blue-700">
                        {t.title}
                      </h2>
                    </div>
                    <p className="text-gray-700">{t.content}</p>
                  </div>
                )
            )}
          </div>

          {/* CTA */}
          <button
            className="mt-8 px-8 py-3 bg-black text-white rounded-full font-bold shadow-lg hover:bg-black/90 flex items-center gap-3"
          >
            Your Trusted Partner in Bulk Uniform Supply & Custom Apparel
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* RIGHT TIMELINE */}
        <div className="lg:col-span-1 flex items-start justify-center">
          <BlobTimeline />
        </div>
      </div>
    </div>
  );
};

export default InstitutionalUniforms;
