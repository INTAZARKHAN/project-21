export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Welcome, I am <span className="text-blue-600">Intazar Khan</span>
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          This is a professional Next.js 15 website structure recommended for
          multinational companies and freelancing platforms.
        </p>
        <a
          href="/services"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Explore Services
        </a>
      </div>

      {/* Right Side Image */}
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Hero"
          className="rounded-xl shadow-lg w-96"
        />
      </div>
    </section>
  );
}
