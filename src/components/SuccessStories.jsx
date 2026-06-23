import { motion } from "framer-motion";

function SuccessStories({ language }) {
  const stories =
    language === "en"
      ? [
          {
            title: "Farmer Empowerment",
            description:
              "Access to modern farming techniques increased crop productivity and farmer income.",
            icon: "🌾",
          },
          {
            title: "Digital Education",
            description:
              "Students gained access to online learning and digital classrooms.",
            icon: "🎓",
          },
          {
            title: "Smart Governance",
            description:
              "Village citizens can access government services more transparently.",
            icon: "🏛️",
          },
        ]
      : [
          {
            title: "किसान सशक्तिकरण",
            description:
              "आधुनिक कृषि तकनीकों से उत्पादन और आय में वृद्धि हुई।",
            icon: "🌾",
          },
          {
            title: "डिजिटल शिक्षा",
            description:
              "छात्रों को ऑनलाइन शिक्षा और डिजिटल कक्षाओं का लाभ मिला।",
            icon: "🎓",
          },
          {
            title: "स्मार्ट शासन",
            description:
              "नागरिक अब सरकारी सेवाओं का अधिक पारदर्शी तरीके से लाभ ले सकते हैं।",
            icon: "🏛️",
          },
        ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-medium">
            {language === "en"
              ? "Success Stories"
              : "सफलता की कहानियां"}
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            {language === "en"
              ? "Real Impact, Real People"
              : "वास्तविक प्रभाव, वास्तविक लोग"}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-gradient-to-br from-green-50 to-white rounded-3xl p-8 shadow-lg"
            >
              <div className="text-5xl mb-6">
                {story.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4 text-slate-900">
                {story.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {story.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SuccessStories;