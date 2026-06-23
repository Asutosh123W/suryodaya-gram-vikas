import { motion } from "framer-motion";

function CTA({ language }) {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto bg-gradient-to-r from-green-600 to-green-800 rounded-[40px] p-12 md:p-20 text-center text-white"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          {language === "en"
            ? "Join The Journey"
            : "परिवर्तन की यात्रा में शामिल हों"}
        </h2>

        <p className="text-lg md:text-xl max-w-3xl mx-auto text-green-100">
          {language === "en"
            ? "Together we can build digitally empowered villages with better education, agriculture, governance and opportunities."
            : "आइए मिलकर बेहतर शिक्षा, कृषि, शासन और अवसरों के साथ डिजिटल रूप से सशक्त गांवों का निर्माण करें।"}
        </p>

        <button className="mt-10 bg-white text-green-700 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition">
          {language === "en"
            ? "Get Started"
            : "शुरू करें"}
        </button>
      </motion.div>
    </section>
  );
}

export default CTA;