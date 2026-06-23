import { motion } from "framer-motion";
import { content } from "../data/translations";

function ImpactMetrics({ language }) {
  const t = content[language];

  const stats = [
    {
      number: "150+",
      label:
        language === "en"
          ? "Villages Connected"
          : "जुड़े हुए गांव",
    },
    {
      number: "25K+",
      label:
        language === "en"
          ? "Citizens Empowered"
          : "सशक्त नागरिक",
    },
    {
      number: "500+",
      label:
        language === "en"
          ? "Schools Digitized"
          : "डिजिटाइज्ड विद्यालय",
    },
    {
      number: "100%",
      label:
        language === "en"
          ? "Mobile Accessible"
          : "मोबाइल अनुकूल",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
            {language === "en"
              ? "Impact & Reach"
              : "प्रभाव एवं पहुंच"}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-slate-900">
            {language === "en"
              ? "Creating Measurable Change"
              : "मापनीय परिवर्तन की दिशा में"}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
              }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <h3 className="text-5xl font-bold text-green-600">
                {item.number}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ImpactMetrics;