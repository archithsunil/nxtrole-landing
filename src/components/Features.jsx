const features = [
  { icon: "💼", title: "Career Recommendations", desc: "Find job roles and career matches." },
  { icon: "📘", title: "Course Recommendations", desc: "Get courses tailored to your goals." },
  { icon: "🔍", title: "Skill Gap Analysis", desc: "Identify skill gaps and focus efforts." },
  { icon: "🧭", title: "Personalized Roadmap", desc: "Step-by-step roadmap for success." },
];

export default function Features() {
  return (
    <section id="features" className="py-8">
      <h3 className="text-2xl font-bold mb-6 text-slate-900">Features</h3>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map((f, idx) => (
          <div key={idx} className="flex items-start space-x-4 bg-white p-5 rounded-lg card-shadow hover:scale-[1.02] transition">
            <div className="w-12 h-12 rounded-full icon-bg flex items-center justify-center text-xl">{f.icon}</div>
            <div>
              <h4 className="font-semibold text-slate-900">{f.title}</h4>
              <p className="text-slate-600 text-sm">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
