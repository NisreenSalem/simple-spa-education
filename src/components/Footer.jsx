import {
  Mail,
  Phone,
  MapPin,
  
} from "lucide-react";

import footerImg from "../assets/footer-img.webp";

const Footer = () => {
  return (
    <footer
      className="relative bg-cover bg-center text-white overflow-hidden"
      style={{ backgroundImage: `url(${footerImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0A1A44]/90"></div>

      <div className="relative z-10 container mx-auto px-6 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* About */}
          <div data-aos="fade-up">
            <h3 className="text-3xl font-bold mb-5">
              Scho<span className="text-blue-400">Online</span>
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6">
              Empowering students through quality education, innovative
              learning methods, and a supportive environment that
              inspires academic excellence and personal growth.
            </p>

           
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h4 className="text-xl font-semibold mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#pricing"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Pricing
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-xl font-semibold mb-5">
              Our Services
            </h4>

            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-blue-400 transition cursor-pointer">
                Quality Education
              </li>

              <li className="hover:text-blue-400 transition cursor-pointer">
                Online Learning
              </li>

              <li className="hover:text-blue-400 transition cursor-pointer">
                Expert Teachers
              </li>

              <li className="hover:text-blue-400 transition cursor-pointer">
                Student Support
              </li>

              <li className="hover:text-blue-400 transition cursor-pointer">
                Career Guidance
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h4 className="text-xl font-semibold mb-5">
              Contact Us
            </h4>

            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin
                  className="text-blue-400 mt-1"
                  size={18}
                />
                <span>Cairo, Egypt</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  className="text-blue-400"
                  size={18}
                />
                <span>+20 100 000 0000</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail
                  className="text-blue-400"
                  size={18}
                />
                <span>info@schoonline.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} SchoOnline. All rights
            reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>

            <a href="#" className="hover:text-white transition">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;