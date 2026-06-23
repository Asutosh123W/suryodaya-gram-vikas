import { motion } from "framer-motion";

import agriculture from "../assets/agriculture.png";
import education from "../assets/education.png";
import infrastructure from "../assets/infrastructure.png";
import governance from "../assets/governance.png";

const galleryImages = [
  {
    image: agriculture,
    titleEn: "Smart Agriculture",
    titleHi: "स्मार्ट कृषि",
  },
  {
    image: education,
    titleEn: "Digital Education",
    titleHi: "डिजिटल शिक्षा",
  },
  {
    image: infrastructure,
    titleEn: "Rural Infrastructure",
    titleHi: "ग्रामीण आधारभूत संरचना",
  },
  {
    image: governance,
    titleEn: "Village Governance",
    titleHi: "ग्राम शासन",
  },
];

function Gallery({ language }) {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
            {language === "en"
              ? "Transformation Gallery"
              : "परिवर्तन गैलरी"}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-slate-900">
            {language === "en"
              ? "Building Better Communities"
              : "बेहतर समुदायों का निर्माण"}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {galleryImages.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.03,
              }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-3xl shadow-xl"
            >
              <img
                src={item.image}
                alt=""
                className="h-[400px] w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                <h3 className="text-white text-2xl font-bold p-6">
                  {language === "en"
                    ? item.titleEn
                    : item.titleHi}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;