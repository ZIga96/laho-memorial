// ShipMemorial.jsx
// Memorial spletna stran za ladjo "LaHo (LastHope)" — single-file React komponenta.
// Navodila:
// 1) Shrani kot ShipMemorial.jsx v svoj React projekt (npr. create-react-app ali Vite).
// 2) Tailwind CSS mora biti konfiguriran v projektu (kode uporablja Tailwind razrede).
// 3) Zamenjaj placeholder slike v /public/images z dejanskimi slikami (lahko jih dodaš kasneje).
// 4) Deploy: priporočam Vercel (najlažje z GitHub integracijo).

import React from "react";

export default function ShipMemorial({
  ship = {
    name: "LaHo (LastHope)",
    years: "1903 – 13.11 (razrez)",
    type: "Potniška ladja",
    built: "Nizozemska, 1903",
    summary:
      "LaHo (LastHope) je potniška ladja, zgrajena na Nizozemskem leta 1903. Po drugi svetovni vojni je bila dodeljena nemškemu ribiču, kasneje pa je po osamosvojitvi Slovenije plula po slovenskem morju. Ladja predstavlja del pomorske zgodovine regije in spomin na obdobja preobrazb in lastništva.",
    heroImage: "/images/laho-hero.jpg",
    timeline: [
      { year: "1903", text: "Zgrajena na Nizozemskem." },
      { year: "1945–1950", text: "Po drugi svetovni vojni posredovana nemškemu ribiču." },
      { year: "1991+", text: "Po osamosvojitvi Slovenije plula po slovenskem morju." },
      { year: "13.11", text: "Ladja razrezana (umaknjena iz službe)." },
    ],
    crew: [
      { name: "Viko", role: "Član posadke" },
      { name: "Uroš", role: "Član posadke" },
      { name: "Gvido", role: "Član posadke" },
    ],
    plaqueText:
      "V spomin LaHo (LastHope) — ladji, ki je preplula stoletja in pomagala pisati zgodovino ob slovenski obali. V spomin posadki in vsem, ki so s to ladjo delili potovanje.",
  },
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-r from-sky-700 to-cyan-600 text-white">
        <div className="max-w-5xl mx-auto p-6 flex items-center gap-4">
          <img
            src={ship.heroImage}
            alt={ship.name}
            className="w-20 h-20 object-cover rounded-lg shadow-md"
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/160x160?text=LaHo";
            }}
          />
          <div>
            <h1 className="text-2xl font-semibold">{ship.name}</h1>
            <p className="text-sm opacity-90">{ship.type} • {ship.years}</p>
            <p className="mt-2 text-sm max-w-xl">{ship.summary}</p>
          </div>
          <div className="ml-auto">
            <a
              href="#donate"
              className="inline-block bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm">
              Podpri spomin
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-8 md:grid-cols-3">
        {/* Left column: Timeline + Gallery */}
        <section className="md:col-span-2 space-y-6">
          <article className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Zgodovina</h2>
            <p className="mb-4">{ship.summary}</p>

            <ol className="border-l-2 border-slate-200 pl-4 space-y-4">
              {ship.timeline.map((t, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-6 top-0 w-3 h-3 rounded-full bg-sky-600 ring-2 ring-white"></span>
                  <div className="text-sm font-medium">{t.year}</div>
                  <div className="text-sm opacity-90">{t.text}</div>
                </li>
              ))}
            </ol>
          </article>

          <article className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Galerija</h2>
            <p className="text-sm mb-3">Slike lahko naložiš v mapo <code>/public/images</code> in jih nadomestiš s trenutnimi placeholderji.</p>
            <div className="grid grid-cols-2 gap-3">
              <img
                src="/images/laho-1.jpg"
                alt="LaHo"
                className="rounded-lg object-cover h-40 w-full"
                onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/640x400?text=LaHo+1")}
              />
              <img
                src="/images/laho-2.jpg"
                alt="LaHo"
                className="rounded-lg object-cover h-40 w-full"
                onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/640x400?text=LaHo+2")}
              />
              <img
                src="/images/laho-3.jpg"
                alt="LaHo"
                className="rounded-lg object-cover h-40 w-full"
                onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/640x400?text=LaHo+3")}
              />
              <div className="rounded-lg border-dashed border-2 border-slate-200 flex items-center justify-center h-40">
                <button className="text-sm underline">Naloži več fotografij</button>
              </div>
            </div>
          </article>

          <article className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Posadka in spominske plošče</h2>
            <p className="mb-3">{ship.plaqueText}</p>
            <ul className="space-y-2">
              {ship.crew.map((c, i) => (
                <li key={i} className="p-3 bg-slate-50 rounded">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-sm opacity-80">{c.role}</div>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* Right column: Map, Donate, Contact */}
        <aside className="space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Spletni memorial</h3>
            <p className="text-sm">Ta memorial je oblikovan kot spletna stran (digitalni spomenik). Če želiš kasneje fizični spomenik, predlagam pristanišče Koper kot možno mesto zaradi simbolike slovenske obale.</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Interaktivni zemljevid (privzeto: Koper)</h3>
            <div className="aspect-[4/3] rounded overflow-hidden border">
              {/* OpenStreetMap embed centered on Koper, Slovenia */}
              <iframe
                title="map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=13.7200%2C45.5400%2C13.7700%2C45.5700&layer=mapnik"
                className="w-full h-full"
              />
            </div>
            <p className="text-xs mt-2">Zamenjaj koordinate, če želiš drugo lokacijo.</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm" id="donate">
            <h3 className="text-lg font-semibold mb-2">Podpri spomin</h3>
            <p className="text-sm mb-3">Za zdaj je obrazec simboličen (frontend). Če želiš resne donacije, lahko povežemo Stripe ali PayPal.</p>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Ime"
                className="w-full p-2 border rounded"
              />
              <input
                type="email"
                placeholder="E-pošta"
                className="w-full p-2 border rounded"
              />
              <select className="w-full p-2 border rounded">
                <option>10 €</option>
                <option>25 €</option>
                <option>50 €</option>
                <option>Drugo...</option>
              </select>
              <button type="button" className="w-full py-2 rounded bg-sky-600 text-white">Doniraj (simbolično)</button>
            </form>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Kontakt</h3>
            <p className="text-sm">Za dodatne informacije ali arhive pošljite e-pošto:</p>
            <a href="mailto:kontakt@lahomemorial.si" className="text-sm underline block mt-2">kontakt@lahomemorial.si</a>
          </div>
        </aside>
      </main>

      <footer className="bg-white border-t mt-8">
        <div className="max-w-5xl mx-auto p-6 text-sm text-slate-600">
          © {new Date().getFullYear()} LaHo (LastHope) — spletni memorial. Ustvarjeno za ohranitev pomorske zgodovine.
        </div>
      </footer>
    </div>
  );
}
