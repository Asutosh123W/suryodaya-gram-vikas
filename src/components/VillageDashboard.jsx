import { motion } from "framer-motion";
import {
  Wheat,
  School,
  Road,
  BadgeCheck,
  HeartPulse,
  Landmark,
} from "lucide-react";

function VillageDashboard({ language }) {
  const data =
    language === "en"
      ? [
          {
            title: "Agriculture Projects",
            value: "125+",
            icon: Wheat,
          },
          {
            title: "Schools Upgraded",
            value: "48",
            icon: School,
          },
          {
            title: "Roads Constructed",
            value: "320 KM",
            icon: Road,
          },
          {
            title: "Digital IDs Issued",
            value: "25K+",
            icon: BadgeCheck,
          },
          {
            title: "Health Camps",
            value: "180+",
            icon: HeartPulse,
          },
          {
            title: "Panchayat Services",
            value: "90+",
            icon: Landmark,
          },
        ]
      : [
          {
            title: "कृषि परियोजनाएँ",
            value: "125+",
            icon: Wheat,
          },
          {
            title: "उन्नत विद्यालय",
            value: "48",
            icon: School,
          },
          {
            title: "निर्मित सड़कें",
            value: "320 KM",
            icon: Road,
          },
          {
            title: "जारी डिजिटल पहचान",
            value: "25K+",
            icon: BadgeCheck,
          },
          {
            title: "स्वास्थ्य शिविर",
            value: "180+",
            icon: HeartPulse,
          },
          {
            title: "पंचायत सेवाएँ",
            value: "90+",
            icon: Landmark,
          },
        ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
            {language === "en"
              ? "Development Dashboard"
              : "विकास डैशबोर्ड"}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-slate-900">
            {language === "en"
              ? "Village Progress Overview"
              : "ग्राम विकास की झलक"}
          </h2>

          <p className="text-gray-600 mt-4">
            {language === "en"
              ? "Tracking development initiatives across agriculture, education, governance and digital services."
              : "कृषि, शिक्षा, शासन और डिजिटल सेवाओं में विकास की प्रगति।"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {data.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all"
              >
                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-gray-500 mb-2">
                      {item.title}
                    </p>

                    <h3 className="text-4xl font-bold text-green-600">
                      {item.value}
                    </h3>
                  </div>

                  <div className="bg-green-100 p-4 rounded-2xl">
                    <Icon
                      size={30}
                      className="text-green-600"
                    />
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default VillageDashboard;