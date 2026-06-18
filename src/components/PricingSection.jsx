import pricingImage from "../assets/pricing.jpg";

const PricingSection = () => {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for beginners",
    },
    {
      name: "Standard",
      price: "$19.99",
      description: "Most popular choice",
      popular: true,
    },
    {
      name: "Premium",
      price: "$49.99",
      description: "For growing businesses",
    },
    {
      name: "Enterprise",
      price: "$99.99",
      description: "Advanced solutions",
    },
  ];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <div
            className="relative flex justify-center"
            data-aos="fade-right"
          >
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-600 rounded-3xl"></div>

            <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl">
              <img
                src={pricingImage}
                alt="Pricing"
                className="w-full max-w-lg rounded-2xl object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Content Section */}
          <div
            className="text-center lg:text-left"
            data-aos="fade-left"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold mb-4">
              Pricing Plans
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0A1A44] mb-4">
              Choose Your Plan
            </h2>

            <p className="text-gray-600 text-lg mb-8">
              Flexible pricing options designed to fit your needs.
            </p>

            {/* 2x2 Pricing Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    plan.popular
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white border-gray-200"
                  }`}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {plan.popular && (
                    <span className="absolute -top-2 right-3 bg-yellow-400 text-black text-[10px] font-bold px-2 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}

                  <h3 className="text-lg font-bold mb-2">
                    {plan.name}
                  </h3>

                  <p className="text-2xl font-bold mb-2">
                    {plan.price}
                  </p>

                  <p
                    className={`text-sm mb-4 ${
                      plan.popular
                        ? "text-blue-100"
                        : "text-gray-500"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <button
                    className={`w-full py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      plan.popular
                        ? "bg-white text-blue-600 hover:bg-gray-100"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>
              ))}
            </div>

            <button
              className="mt-8 px-8 py-3 bg-[#0A1A44] text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              View All Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;