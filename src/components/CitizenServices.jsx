import { motion } from "framer-motion";
import {
  Landmark,
  GraduationCap,
  Wheat,
  BadgeCheck,
  HeartPulse,
  Briefcase,
} from "lucide-react";

function CitizenServices({ language }) {
  const services =
    language === "en"
      ? [
          {
            title: "Farmer Assistance",
            icon: Wheat,
            desc: "Access subsidies, irrigation support and farming resources.",
          },
          {
            title: "Education Programs",
            icon: GraduationCap,
            desc: "Scholarships, digital learning and skill development.",
          },
          {
            title: "Digital Identity",
            icon: BadgeCheck,
            desc: "Citizen verification and online government services.",
          },
          {
            title: "Healthcare Services",
            icon: HeartPulse,
            desc: "Village health camps and medical support programs.",
          },
          {
            title: "Employment Support",
            icon: Briefcase,
            desc: "Job opportunities and rural entrepreneurship schemes.",
          },
          {
            title: "Panchayat Services",
            icon: Landmark,
            desc: "Transparent governance and local administration access.",
          },
        ]
      : [
          {
            title: "किसान सहायता",
            icon: Wheat,
            desc: "सब्सिडी, सिंचाई सहायता और कृषि संसाधन।",
          },
          {
            title: "शिक्षा कार्यक्रम",
            icon: GraduationCap,
            desc: "छात्रवृत्ति, डिजिटल शिक्षा और कौशल विकास।",
          },
          {
            title: "डिजिटल पहचान",
            icon: BadgeCheck,
            desc: "नागरिक सत्यापन और ऑनलाइन सरकारी सेवाएँ।",
          },
          {
            title: "स्वास्थ्य सेवाएँ",
            icon: HeartPulse,
            desc: "ग्राम स्वास्थ्य शिविर और चिकित्सा सहायता।",
          },
          {
            title: "रोजगार सहायता",
            icon: Briefcase,
            desc: "रोजगार और ग्रामीण उद्यमिता योजनाएँ।",
          },
          {
            title: "पंचायत सेवाएँ",
            icon: Landmark,
            desc: "पारदर्शी शासन और स्थानीय प्रशासन।",
          },
        ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full">
            {language === "en"
              ? "Citizen Services"
              : "नागरिक सेवाएँ"}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            {language === "en"
              ? "Government Schemes & Services"
              : "सरकारी योजनाएँ एवं सेवाएँ"}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="p-8 rounded-3xl bg-slate-50 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-5">
                  <Icon
                    className="text-green-600"
                    size={30}
                  />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default CitizenServices;