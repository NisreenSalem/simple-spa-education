import services from "../assets/services.jpg";

const Services = () => {
  const serviceList = [
    {
      title: "Quality Education",
      description:
        "Providing a strong academic foundation with modern teaching methods.",
    },
    {
      title: "Expert Teachers",
      description:
        "Highly qualified and experienced educators dedicated to student success.",
    },
    {
      title: "Creative Activities",
      description:
        "Sports, arts, and extracurricular programs that inspire creativity.",
    },
    {
      title: "Safe Environment",
      description:
        "A secure and supportive atmosphere for learning and personal growth.",
    },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20"
    >
      {/* Background Decorations */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

      {/* Hero Image */}
      <div
        className="relative h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-b-[40px]"
        data-aos="fade-up"
      >
        <img
          src={services}
          alt="Services"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1A44]/80 via-[#0A1A44]/60 to-transparent"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 lg:px-16">
            <div className="max-w-xl text-white">
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-semibold mb-4">
                Our Services
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                Excellence In
                <br />
                Modern Education
              </h1>

              <p className="text-gray-200 text-lg">
                Empowering students through innovative learning,
                expert teachers, and a supportive environment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-16 mt-20">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold mb-4">
            What We Offer
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0A1A44] mb-4">
            Special Services
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            We provide a complete educational experience that focuses
            on academic excellence, creativity, and personal growth.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {serviceList.map((service, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5 group-hover:bg-blue-600 transition-all duration-300">
                <span className="text-2xl group-hover:text-white">
                  📚
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#0A1A44] mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-16 text-center"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-blue-300 transition-all duration-300">
            Explore More Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;