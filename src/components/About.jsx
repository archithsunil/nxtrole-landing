export default function About() {
  return (
    <section id="about" className="py-10">
      <h3 className="text-2xl font-bold mb-4 text-slate-900">About Us</h3>
      <p className="text-slate-700 max-w-3xl leading-relaxed">
        NxtRole AI empowers students and professionals by providing AI-driven, data-backed
        career recommendations and personalized learning roadmaps. We match your skills with
        emerging roles, suggest tailored courses, and provide actionable plans for growth.
      </p>

      <div className="mt-6">
        <a
          href="https://nxtrole.in"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center space-x-2 text-emerald-700 hover:text-emerald-900"
        >
          <span className="w-7 h-7 rounded-full icon-bg flex items-center justify-center font-semibold">in</span>
          <span>https://nxtrole.in</span>
        </a>
      </div>
    </section>
  );
}
