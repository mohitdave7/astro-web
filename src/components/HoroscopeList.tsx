import MintWidget from './MintWidget'; // client component

type H = { id: string; sign: string; title: string; summary: string };

export default function HoroscopeList({ horoscopes }: { horoscopes: H[] }) {
  return (
    <>
      {horoscopes.map(h => (
        <article key={h.id} className="p-4 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-black shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-yellow-300">{h.sign}</h2>
              <h3 className="text-lg text-white mt-1">{h.title}</h3>
            </div>
          </div>
          <p className="mt-3 text-gray-300">{h.summary}</p>
          <MintWidget sign={h.sign} />
        </article>
      ))}
    </>
  );
}
