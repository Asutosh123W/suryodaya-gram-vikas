import { motion } from "framer-motion";
import villageLeader from "../assets/rural_img.png";
import { content } from "../data/translations";

function Hero({ language }) {
  const t = content[language];

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-100 text-green-700 font-medium mb-6">
              {t.heroBadge}
            </span>

            <h1 className="text-4xl md:text-7xl font-extrabold leading-tight text-slate-900">
              {t.heroTitle1}
              <br />
              <span className="text-green-600">
                {t.heroTitle2}
              </span>
              <br />
              {t.heroTitle3}
            </h1>

            <p className="mt-8 text-lg text-gray-600 max-w-xl leading-relaxed">
              {t.heroDescription}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                {t.heroBtn1}
              </button>

              <button className="border border-gray-300 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all duration-300">
                {t.heroBtn2}
              </button>
            </div>

            <div className="flex gap-10 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-green-600">
                  150+
                </h3>
                <p className="text-gray-500">
                  {t.villagesConnected}
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-green-600">
                  25K+
                </h3>
                <p className="text-gray-500">
                  {t.citizensEmpowered}
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={villageLeader}
              alt="Rural Development Leader"
              className="rounded-3xl shadow-2xl h-[600px] w-full object-cover"
            />

            <div className="absolute -left-6 top-12 bg-white p-5 rounded-2xl shadow-xl">
              <h3 className="font-bold text-green-700 text-3xl">
                150+
              </h3>
              <p className="text-gray-500">
                {t.villagesConnected}
              </p>
            </div>

            <div className="absolute -right-6 bottom-12 bg-white p-5 rounded-2xl shadow-xl">
              <h3 className="font-bold text-green-700 text-3xl">
                25K+
              </h3>
              <p className="text-gray-500">
                {t.citizensEmpowered}
              </p>
            </div>

            <div className="absolute right-12 top-12 bg-green-600 text-white px-5 py-3 rounded-xl shadow-xl">
              <p className="font-semibold">
                {t.governance}
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;