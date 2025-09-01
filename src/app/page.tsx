export const dynamic = "force-dynamic"; // ensures fresh SSR data

export default async function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/horoscopes`, { cache: "no-store" });
  const horoscopes: any[] = await res.json();

  return (
    <div className="p-10 min-h-screen bg-gradient-to-r from-purple-900 via-indigo-900 to-black">
      <h1 className="text-5xl font-extrabold text-center text-white drop-shadow-lg mb-10">
        🌌 Daily Horoscope
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {horoscopes.map((item: any, index: number) => (
          <div
            key={index}
            className="relative bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600 rounded-2xl shadow-2xl p-6 text-white transform transition duration-500 hover:scale-105 hover:rotate-1 hover:shadow-purple-900/70"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-white/10 rounded-2xl blur-2xl opacity-20"></div>

            <h2 className="text-2xl font-bold mb-2 tracking-wide text-yellow-300">
              ♈ {item.sign}
            </h2>
            <p className="text-sm opacity-80 mb-3">{item.date}</p>
            <p className="text-lg leading-relaxed">{item.horoscope}</p>

            {/* Decorative bottom border */}
            <div className="mt-4 w-16 h-1 bg-yellow-400 rounded-full"></div>

            {/* Button */}
            <div className="mt-6">
              <button className="px-4 py-2 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition duration-300">
                🔮 See More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
