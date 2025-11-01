export default function Header() {
  return (
    <header className="bg-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">NxtRole.AI</h1>

        {/* Nav links */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#home" className="hover:text-emerald-300 transition">Home</a>
          <a href="#features" className="hover:text-emerald-300 transition">Features</a>
          <a href="#about" className="hover:text-emerald-300 transition">About</a>
          <a href="#contact" className="hover:text-emerald-300 transition">Contact</a>
        </nav>

        {/* Button */}
        <button className="hidden md:block px-4 py-2 border border-slate-300 rounded hover:bg-emerald-600 hover:border-emerald-600 transition">
          Get Started
        </button>
      </div>
    </header>
  );
}
