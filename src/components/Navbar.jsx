import { Menu } from "lucide-react";
import { content } from "../data/translations";

function Navbar({ language, setLanguage }) {
  const t = content[language];

  return (
    <nav className="w-full border-b border-gray-200 bg-white/90 backdrop-blur-sm sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div>
          <h1 className="text-lg md:text-2xl font-bold text-green-700">
            {t.brand}
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <a href="#">{t.navHome}</a>
          <a href="#">{t.navServices}</a>
          <a href="#">{t.navDevelopment}</a>
          <a href="#">{t.navContact}</a>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">

          {/* Language Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1">

            <button
              onClick={() => setLanguage("en")}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                language === "en"
                  ? "bg-green-600 text-white"
                  : "text-gray-600"
              }`}
            >
              EN
            </button>

            <button
              onClick={() => setLanguage("hi")}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                language === "hi"
                  ? "bg-green-600 text-white"
                  : "text-gray-600"
              }`}
            >
              हिन्दी
            </button>

          </div>

          <button className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition">
            {t.explore}
          </button>

        </div>

        {/* Mobile Right Section */}
<div className="flex md:hidden items-center gap-3">

  {/* Language Toggle */}
  <div className="flex bg-gray-100 rounded-lg p-1">

    <button
      onClick={() => setLanguage("en")}
      className={`px-2 py-1 text-xs rounded-md ${
        language === "en"
          ? "bg-green-600 text-white"
          : "text-gray-600"
      }`}
    >
      EN
    </button>

    <button
      onClick={() => setLanguage("hi")}
      className={`px-2 py-1 text-xs rounded-md ${
        language === "hi"
          ? "bg-green-600 text-white"
          : "text-gray-600"
      }`}
    >
      हिं
    </button>

  </div>

  <button>
    <Menu size={26} />
  </button>

</div>

      </div>
    </nav>
  );
}

export default Navbar;