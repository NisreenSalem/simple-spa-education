import educationImage from "../assets/education-image.jpg";

const Education = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-16 lg:py-24">
      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-indigo-300/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
          
          {/* Content Section */}
          <div
            className="max-w-xl text-center lg:text-left"
            data-aos="fade-right"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-medium text-sm mb-6">
              🎓 University School Presentation
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900 mb-6">
              Build Your Future Through{" "}
              <span className="text-blue-600">Quality Education</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Discover innovative learning experiences, expert instructors,
              and a vibrant academic environment designed to help students
              achieve their goals and unlock their full potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1">
                Learn More
              </button>

              <button className="px-8 py-4 bg-white text-gray-700 rounded-full font-semibold border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300">
                Explore Courses
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div
            className="relative flex items-center justify-center"
            data-aos="fade-left"
          >
            {/* Decorative Circle */}
            <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl" />

            {/* Main Image */}
            <img
              src={educationImage}
              alt="Education"
              className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 lg:w-[460px] lg:h-[460px] object-cover rounded-full border-8 border-white shadow-2xl transition-transform duration-500 hover:scale-105"
            />

            {/* Top Stat Card */}
            <div className="absolute animate-[float_4s_ease-in-out_infinite] top-8 -right-4 sm:right-0 z-20 bg-white p-4 rounded-2xl shadow-xl backdrop-blur-md">
              <div className="text-2xl font-bold text-blue-600">100+</div>
              <div className="text-sm text-gray-500">Courses</div>
            </div>

            {/* Bottom Left Stat Card */}
            <div className="absolute animate-[float_4s_ease-in-out_infinite] bottom-8 -left-4 sm:left-0 z-20 bg-white p-4 rounded-2xl shadow-xl backdrop-blur-md">
              <div className="text-2xl font-bold text-blue-600">5K+</div>
              <div className="text-sm text-gray-500">Students</div>
            </div>

            {/* Floating Card */}
            <div className="hidden md:block absolute animate-[float_4s_ease-in-out_infinite] top-1/2 -left-16 z-20 bg-white px-5 py-4 rounded-2xl shadow-xl">
              <p className="text-sm text-gray-500">Success Rate</p>
              <h3 className="text-xl font-bold text-blue-600">98%</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;