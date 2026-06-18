import aboutImage from "../assets/about-img.png";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-20 lg:py-28"
    >
      {/* Decorative Background */}
      <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
      <div className="absolute bottom-20 right-10 h-40 w-40 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 lg:px-16 xl:px-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          
          {/* Image Section */}
          <div
            className="relative flex justify-center"
            data-aos="fade-right"
          >
            {/* Decorative Shape */}
            <div className="absolute -left-6 top-10 h-48 w-48 rounded-full bg-blue-100"></div>
            <div className="absolute -right-6 bottom-10 h-32 w-32 rounded-full bg-indigo-100"></div>

            {/* Image Card */}
            <div className="relative z-10 overflow-hidden rounded-3xl bg-white p-4 shadow-2xl">
              <img
                src={aboutImage}
                alt="About Us"
                className="w-full max-w-md rounded-2xl object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Content Section */}
          <div
            className="text-center lg:text-left"
            data-aos="fade-left"
          >
            <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              About Us
            </span>

            <h2 className="mb-6 text-4xl font-bold leading-tight text-[#0A1A44] md:text-5xl">
              Building Excellence
              <br />
              Through Innovation
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              We are dedicated to delivering high-quality solutions that help
              businesses grow and succeed. Our team combines creativity,
              technology, and expertise to create exceptional experiences for
              our clients and customers.
            </p>

            {/* Features */}
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-md">
                <h4 className="font-semibold text-[#0A1A44]">
                  ✓ Professional Team
                </h4>
              </div>

              <div className="rounded-xl bg-white p-4 shadow-md">
                <h4 className="font-semibold text-[#0A1A44]">
                  ✓ Quality Services
                </h4>
              </div>

              <div className="rounded-xl bg-white p-4 shadow-md">
                <h4 className="font-semibold text-[#0A1A44]">
                  ✓ Modern Solutions
                </h4>
              </div>

              <div className="rounded-xl bg-white p-4 shadow-md">
                <h4 className="font-semibold text-[#0A1A44]">
                  ✓ Customer Focused
                </h4>
              </div>
            </div>

            <button
              data-aos="fade-up"
              data-aos-delay="100"
              className="group rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-blue-300"
            >
              Learn More
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;