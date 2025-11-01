export default function Hero() {
  return (
    <section id="home" className="pt-10 pb-12">
      <div className="grid md:grid-cols-3 gap-8 items-center">
        {/* Left: image */}
        <div className="md:col-span-1 flex justify-center md:justify-start">
          <div className="w-44 h-44 rounded-full bg-gradient-to-tr from-emerald-200 to-sky-200 flex items-center justify-center card-shadow">
            {/* SVG person */}
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" className="text-slate-700">
              <circle cx="12" cy="8" r="3.5" fill="#FBBF24"/>
              <path d="M4 20c0-3.3137 2.6863-6 6-6h4c3.3137 0 6 2.6863 6 6" fill="#60A5FA"/>
            </svg>
          </div>
        </div>

        {/* Right: text */}
        <div className="md:col-span-2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 animate-glow">
            AI – Career Guidance & Roadmap Generator
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl">
            AI-powered platform that helps students and professionals find the right
            career path, discover job roles, and learn skills to grow. Build personalized
            roadmaps and bridge skill gaps.
          </p>

          <div className="mt-6">
            <button className="px-6 py-2 bg-emerald-800 text-white rounded shadow hover:bg-emerald-700 transition">
              Explore Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
