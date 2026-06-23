import { motion } from "framer-motion";
import {
  GraduationCap,
  Wheat,
  Landmark,
  Road,
  BadgeCheck,
} from "lucide-react";

import { content } from "../data/translations";

function DevelopmentPillars({ language }) {
  const t = content[language];

  const pillars = [
    {
      title: t.agricultureTitle,
      icon: Wheat,
      description: t.agricultureDesc,
    },
    {
      title: t.educationTitle,
      icon: GraduationCap,
      description: t.educationDesc,
    },
    {
      title: t.roadTitle,
      icon: Road,
      description: t.roadDesc,
    },
    {
      title: t.governanceTitle,
      icon: Landmark,
      description: t.governanceDesc,
    },
    {
      title: t.identityTitle,
      icon: BadgeCheck,
      description: t.identityDesc,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
            {t.pillarsBadge}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6 text-slate-900">
            {t.pillarsHeading}
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            {t.pillarsDescription}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-gray-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                  <Icon
                    className="text-green-600"
                    size={28}
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {pillar.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default DevelopmentPillars;