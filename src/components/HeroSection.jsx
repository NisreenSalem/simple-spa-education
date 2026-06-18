import { useState, useEffect } from "react";
import heroImage from "../assets/hero-image.jpg";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRightIcon,
  HomeIcon,
  MenuIcon,
  XIcon,
} from "lucide-react";

const HeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  const navItems = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Pricing", href: "#pricing" },
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#whyus" },
  ];

  const stats = [
    { number: "10K+", label: "Students" },
    { number: "500+", label: "Courses" },
    { number: "98%", label: "Success Rate" },
     { number: "77", label: "Tutors" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden px-4  ">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat "
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="w-full py-5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-4 shadow-lg">
              {/* Logo */}
              <div
                className="flex items-center space-x-3"
                data-aos="fade-right"
              >
                <div className="p-2 bg-blue-600 rounded-xl shadow-lg">
                  <HomeIcon className="w-6 h-6 text-white" />
                </div>

                <span className="text-2xl font-bold text-white tracking-wide">
                  SchoOnline
                </span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item, index) => (
                  <a
                    key={item.name}
                    href={item.href}
                    data-aos="fade-down"
                    data-aos-delay={100 + index * 100}
                    className="relative text-white/90 font-medium transition duration-300 hover:text-white after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-blue-400 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.name}
                  </a>
                ))}

                <button
                  data-aos="fade-left"
                  data-aos-delay="700"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-blue-500/40 transition-all duration-300"
                >
                  Get Started
                </button>
              </div>

              {/* Mobile Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition"
              >
                {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
              <div
                data-aos="zoom-in-down"
                className="md:hidden mt-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex flex-col items-center space-y-5">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-white/90 hover:text-blue-400 text-lg font-medium transition duration-300"
                    >
                      {item.name}
                    </a>
                  ))}

                  <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:scale-105 transition duration-300">
                    Get Started
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Hero */}
        <section className="flex-1 flex items-center justify-center px-6">
          <div
            className="max-w-5xl mx-auto text-center"
            data-aos="zoom-out"
          >
            <span
              data-aos="zoom-in"
              data-aos-delay="100"
              className="inline-block px-4 py-2 mb-6 text-sm font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full backdrop-blur-sm"
            >
              🎓 Empowering Future Leaders
            </span>

            <h1
              data-aos="fade-up"
              data-aos-delay="300"
              className="animate-float text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              Your Dream
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Education Starts Here
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="500"
              className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed mb-10"
            >
              Discover a world of knowledge, innovation, and opportunities.
              Join thousands of students who are transforming their future
              through high-quality education and expert guidance.
            </p>

            <div
              data-aos="fade-up"
              data-aos-delay="700"
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="group flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-xl hover:scale-105 hover:shadow-blue-500/40 transition-all duration-300">
                Start Learning
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <button className="px-8 py-4 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md text-white font-semibold hover:bg-white/20 hover:scale-105 transition-all duration-300">
                Explore Courses
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mt-8 mb-6" >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  data-aos="flip-up"
                  data-aos-delay={index * 200}
                  className="text-center px-4 py-2 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/15 hover:-translate-y-2 transition-all duration-500"
                >
                  <h3 className="text-2xl font-bold text-white">
                    {stat.number}
                  </h3>

                  <p className="text-gray-300 mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;