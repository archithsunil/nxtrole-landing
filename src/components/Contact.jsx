export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-white text-center flex flex-col items-center"
    >
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Contact Us</h2>

      <form className="w-full max-w-md space-y-4 px-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Message"
          className="w-full border border-gray-300 rounded-lg p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>

        <button
          type="button"
          className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
