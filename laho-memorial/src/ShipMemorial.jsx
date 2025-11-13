import React from "react";
import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* Simple Leaflet marker icon fix for Vite build */
import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

export default function ShipMemorial() {
  const ship = {
    name: "LaHo - LastHope",
    years: "1903 – 13.11 (razrez)",
    type: "Potniška ladja",
    built: "Nizozemska, 1903",
    summary:
      "LaHo (LastHope) je potniška ladja, zgrajena na Nizozemskem leta 1903. Po drugi svetovni vojni je bila dana nemškemu ribiču, kasneje pa je po osamosvojitvi Slovenije plula po slovenskem morju. Ladja predstavlja del pomorske zgodovine regije in spomin na obdobja preobrazb in lastništva.",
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
  };

  const route = [
    [45.5481, 13.7302], // Koper
    [45.5285, 13.5681], // Piran
    [45.5145, 13.5936], // Portorož
    [45.5481, 13.7302], // nazaj v Koper
  ];

  const placeNames = ["Koper", "Piran", "Portorož", "Koper"];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-r from-sky-800 to-cyan-600 text-white">
        <div className="max-w-5xl mx-auto p-6 flex items-center gap-4">
          <div className="w-20 h-20 bg-white/10 rounded-lg shadow-md flex items-center justify-center text-xl font-semibold">
            LaHo
          </div>
          <div>
            <h1 className="text-2xl font-semibold">Vrh glave</h1>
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
        {/* Left column */}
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

            <div className="mt-6">
              <h3 className="font-semibold mb-2">Pot LaHo po slovenskem morju</h3>
              <MapContainer center={[45.534, 13.64]} zoom={11} className="h-96 w-full rounded-2xl my-6 shadow-lg">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Polyline positions={route} />
                {route.map((pos, i) => (
                  <Marker key={i} position={pos}>
                    <Popup>{placeNames[i]}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </article>

          <article className="bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-semibold mb-3">Galerija</h2>
            <p className="text-sm mb-3">Galerija je trenutno prazna — slike lahko dodaš v mapo <code>/public/images</code>.</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border-dashed border-2 border-slate-200 flex items-center justify-center h-40">
                <button className="text-sm underline">Dodaj sliko</button>
              </div>
              <div className="rounded-lg border-dashed border-2 border-slate-200 flex items-center justify-center h-40">
                <button className="text-sm underline">Dodaj sliko</button>
              </div>
              <div className="rounded-lg border-dashed border-2 border-slate-200 flex items-center justify-center h-40">
                <button className="text-sm underline">Dodaj sliko</button>
              </div>
              <div className="rounded-lg border-dashed border-2 border-slate-200 flex items-center justify-center h-40">
                <button className="text-sm underline">Dodaj sliko</button>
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

        {/* Right column */}
        <aside className="space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Spletni memorial</h3>
            <p className="text-sm">Digitalni spomenik za LaHo — primeren kraj za deljenje zgodb, arhivov in fotografij.</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-2">Interaktivni zemljevid</h3>
            <div className="aspect-[4/3] rounded overflow-hidden border">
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
              <button type="button" className="w-full py-2 rounded bg-sky-700 text-white">Doniraj (simbolično)</button>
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
