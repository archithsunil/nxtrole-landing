import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <Header />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />
        <hr className="separator my-10" />
        <Features />
        <hr className="separator my-10" />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
