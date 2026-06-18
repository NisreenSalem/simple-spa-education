import React from "react";
import { Clock, Gauge, RotateCcw, Phone } from "lucide-react";

const WhyUs = () => {
  const items = [
    {
      icon: <RotateCcw />,
      title: "Vision School",
      description:
        "Empowering students with innovative learning experiences and future-ready skills.",
    },
    {
      icon: <Clock />,
      title: "Quality Education",
      description:
        "Providing a strong academic foundation through modern teaching methods.",
    },
    {
      icon: <Gauge />,
      title: "High Performance",
      description:
        "Helping students achieve excellence through personalized guidance and support.",
    },
    {
      icon: <Phone />,
      title: "Parent Support",
      description:
        "Maintaining strong communication between teachers, students, and parents.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 lg:py-28"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        {/* Section Header */}
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          data-aos="fade-up"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold mb-4">
            Why Choose Us
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0A1A44] mb-6">
            Excellence In Education
          </h2>

          <p className="text-gray-600 text-lg">
            We provide students with a supportive environment, innovative
            learning methods, and opportunities to grow academically and
            personally.
          </p>
        </div>

        {/* Cards */}
        <div className="container max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group bg-white/80 backdrop-blur-sm border border-gray-100 rounded-3xl p-6 lg:p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shrink-0">
                  {React.cloneElement(item.icon, {
                    size: 30,
                    strokeWidth: 2,
                  })}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-[#0A1A44] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className="text-center mt-16"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-blue-300 transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;