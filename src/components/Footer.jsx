function Footer({ language }) {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">
              {language === "en"
                ? "Suryodaya Gram Vikas"
                : "सूर्योदय ग्राम विकास"}
            </h3>

            <p className="text-gray-400">
              {language === "en"
                ? "Empowering rural communities through technology and development."
                : "प्रौद्योगिकी और विकास के माध्यम से ग्रामीण समुदायों को सशक्त बनाना।"}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              {language === "en"
                ? "Services"
                : "सेवाएं"}
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>Agriculture</li>
              <li>Education</li>
              <li>Infrastructure</li>
              <li>Governance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              {language === "en"
                ? "Contact"
                : "संपर्क"}
            </h4>

            <ul className="space-y-2 text-gray-400">
              <li>support@suryodaya.org</li>
              <li>+91 9876543210</li>
              <li>India</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-gray-500">
          © 2026 Suryodaya Gram Vikas
        </div>

      </div>
    </footer>
  );
}

export default Footer;