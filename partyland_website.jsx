import { motion } from "framer-motion";
import { Balloon, Castle, Phone, Sparkles, Star, Truck } from "lucide-react";

export default function PartyLandWebsite() {
  const services = [
    {
      title: "Najam napuhanaca",
      text: "Sigurni, čisti i atraktivni napuhanci za dječje rođendane, dvorišta, vrtove i privatne proslave.",
      icon: Castle,
      color: "from-orange-400 to-yellow-300",
    },
    {
      title: "Dostava na lokaciju",
      text: "Napuhanac dovozimo na adresu, postavljamo ga i prije početka ukratko objasnimo pravila korištenja.",
      icon: Truck,
      color: "from-blue-400 to-cyan-300",
    },
    {
      title: "Montaža i preuzimanje",
      text: "Ne vučeš, ne nosiš i ne petljaš se s opremom. Mi postavimo, a nakon proslave sve pokupimo.",
      icon: Sparkles,
      color: "from-pink-400 to-fuchsia-300",
    },
  ];

  const packages = [
    {
      name: "Basic Najam",
      price: "od 90 €",
      features: ["1 napuhanac", "Dostava i montaža", "Do 4 sata najma"],
      badge: "Za manji rođendan",
    },
    {
      name: "Party Najam",
      price: "od 130 €",
      features: ["Veći napuhanac", "Dostava i montaža", "Do 6 sati najma", "Upute za sigurno korištenje"],
      featured: true,
      badge: "Najtraženije",
    },
    {
      name: "Cjelodnevni Najam",
      price: "od 180 €",
      features: ["Premium napuhanac", "Cjelodnevni najam", "Dostava i montaža", "Preuzimanje nakon proslave"],
      badge: "Najviše zabave",
    },
  ];

  const gallery = [
    "Napuhanac za dvorišni rođendan",
    "Šareni napuhanac za djecu",
    "Rođendan na otvorenom",
    "Postavljanje na lokaciji",
    "Najam za privatne proslave",
    "PartyLand zabava",
  ];

  const highlights = [
    { name: "Sigurno za djecu", emoji: "✅" },
    { name: "Brza dostava", emoji: "🚚" },
    { name: "Čista oprema", emoji: "✨" },
    { name: "Lako rezerviranje", emoji: "📲" },
    { name: "Rođendani u dvorištu", emoji: "🎉" },
    { name: "Pula i okolica", emoji: "📍" },
  ];

  const floating = [
    "top-20 left-[5%]",
    "top-32 right-[8%]",
    "bottom-20 left-[12%]",
    "bottom-10 right-[18%]",
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-amber-50 via-sky-50 to-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            
            <div>
              <div className="text-2xl font-black tracking-tight">
                <span className="text-orange-500">Party</span>
                <span className="text-blue-600">Land</span>
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                Najam napuhanaca
              </div>
            </div>
          </div>

          <nav className="hidden gap-6 md:flex">
            <a href="#usluge" className="text-sm font-semibold text-slate-700 transition hover:text-orange-500">Usluge</a>
            <a href="#prednosti" className="text-sm font-semibold text-slate-700 transition hover:text-pink-500">Prednosti</a>
            <a href="#paketi" className="text-sm font-semibold text-slate-700 transition hover:text-blue-500">Paketi</a>
            <a href="#galerija" className="text-sm font-semibold text-slate-700 transition hover:text-violet-500">Galerija</a>
            <a href="#kontakt" className="text-sm font-semibold text-slate-700 transition hover:text-orange-500">Kontakt</a>
          </nav>

          <a
            href="#kontakt"
            className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5"
          >
            Rezerviraj termin
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_32%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.12),_transparent_25%)]" />

          {floating.map((position, index) => (
            <motion.div
              key={position}
              className={`absolute ${position} hidden rounded-full bg-white/70 p-3 shadow-lg md:block`}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3 + index, repeat: Infinity, ease: "easeInOut" }}
            >
              {index % 2 === 0 ? <Balloon className="h-6 w-6 text-orange-400" /> : <Star className="h-6 w-6 text-blue-500" />}
            </motion.div>
          ))}

          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-5 inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-600 shadow-sm">
                Najam napuhanaca za dječje rođendane • Dostava • Montaža
              </div>
              <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight md:text-6xl">
                Napuhanac koji običan rođendan pretvara u <span className="text-orange-500">party</span>, a tebi štedi živce i vrijeme.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                PartyLand se za početak bavi isključivo najmom napuhanaca za dječje rođendane. Ti rezerviraš termin, a mi dovezemo, postavimo i pokupimo opremu.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#kontakt"
                  className="rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-orange-200 transition hover:-translate-y-0.5"
                >
                  Pošalji upit
                </a>
                <a
                  href="#paketi"
                  className="rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-900 transition hover:border-slate-900"
                >
                  Pogledaj pakete
                </a>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                {[
                  ["1", "fokus usluga"],
                  ["Brzo", "postavljanje opreme"],
                  ["Čisto", "i sigurno"],
                ].map(([number, label]) => (
                  <div key={label} className="rounded-[1.5rem] border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                    <div className="text-2xl font-black text-slate-900">{number}</div>
                    <div className="mt-1 text-sm text-slate-600">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="rounded-[2.2rem] border border-white/60 bg-white p-4 shadow-2xl shadow-slate-200">
                <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-orange-500 via-pink-500 to-blue-600 p-8 text-white">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" />
                  <div className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-yellow-300/20" />
                  <div className="text-sm font-bold uppercase tracking-[0.3em] text-white/80">PartyLand</div>
                  <div className="mt-4 text-4xl font-black leading-tight">Najam napuhanaca za dječje rođendane bez kompliciranja.</div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {[
                      ["🏰", "Napuhanci", "Čisti i sigurni"],
                      ["🚚", "Dostava", "Dolazak na adresu"],
                      ["🛠️", "Montaža", "Brzo postavljanje"],
                      ["🎉", "Rođendan", "Više zabave za djecu"],
                    ].map(([emoji, title, text]) => (
                      <div key={title} className="rounded-[1.5rem] bg-white/15 p-5 backdrop-blur">
                        <div className="text-3xl">{emoji}</div>
                        <div className="mt-3 font-bold">{title}</div>
                        <div className="text-sm text-white/80">{text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-6">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              "🎈 Šareno i veselo",
              "🧒 Napravljeno za djecu",
              "🚚 Dostava i montaža",
              "💬 Jednostavno rezerviranje",
            ].map((item) => (
              <div key={item} className="rounded-[1.6rem] border border-slate-200 bg-white px-5 py-4 text-sm font-bold text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="usluge" className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <div className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">Usluge</div>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Jedna jasna usluga: najam napuhanaca za dječje rođendane.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Nema filozofije, nema glume event agencije. PartyLand za početak radi ono što roditeljima najviše treba — kvalitetan napuhanac, dostavu i montažu.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`inline-flex rounded-2xl bg-gradient-to-br ${service.color} p-4 text-white shadow-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="prednosti" className="bg-white/70 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="text-sm font-bold uppercase tracking-[0.3em] text-pink-500">Prednosti</div>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Zašto roditelji uzimaju napuhanac za rođendan.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Djeca se izmore, zabave i ne vise cijelo vrijeme po odraslima. A to je već pola pobjede.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {highlights.map((item) => (
                <div key={item.name} className="rounded-[1.8rem] border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="text-4xl">{item.emoji}</div>
                  <div className="mt-4 text-lg font-black">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="paketi" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">Paketi</div>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Jednostavni paketi najma bez skrivene gnjavaže.</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Cijene kasnije prilagodiš stvarnom modelu, ali ovakav prikaz odmah ljudima pokazuje što dobivaju.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`rounded-[2rem] border p-8 shadow-2xl ${
                    pkg.featured
                      ? "border-orange-400 bg-white text-slate-900"
                      : "border-white/10 bg-white/5 backdrop-blur"
                  }`}
                >
                  <div className={`mb-5 inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] ${pkg.featured ? "bg-orange-500 text-white" : "bg-white/10 text-white"}`}>
                    {pkg.badge}
                  </div>
                  <h3 className="text-2xl font-black">{pkg.name}</h3>
                  <div className={`mt-4 text-5xl font-black ${pkg.featured ? "text-orange-500" : "text-white"}`}>
                    {pkg.price}
                  </div>
                  <div className={`mt-2 text-sm ${pkg.featured ? "text-slate-500" : "text-slate-300"}`}>
                    prilagodljivo prema lokaciji i trajanju
                  </div>

                  <div className="mt-8 space-y-4">
                    {pkg.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className={`flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold ${pkg.featured ? "bg-orange-100 text-orange-600" : "bg-white/10 text-white"}`}>
                          ✓
                        </div>
                        <span className={pkg.featured ? "text-slate-700" : "text-slate-100"}>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#kontakt"
                    className={`mt-8 inline-block rounded-full px-5 py-3 text-sm font-bold transition ${
                      pkg.featured
                        ? "bg-slate-900 text-white hover:-translate-y-0.5"
                        : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    Zatraži ponudu
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="galerija" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">Galerija</div>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Pogledaj kako izgleda zabava s PartyLand napuhancem.</h2>
            </div>
            <div className="text-sm font-semibold text-slate-500">Ubaci kasnije prave fotke napuhanaca i sajt će odmah izgledati puno ozbiljnije.</div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {gallery.map((item, index) => (
              <div key={item} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                <div className={`flex h-64 items-end bg-gradient-to-br p-6 ${[
                  "from-green-300 to-green-500",
                  "from-pink-300 to-fuchsia-500",
                  "from-yellow-300 to-orange-400",
                  "from-sky-300 to-blue-500",
                  "from-violet-300 to-purple-500",
                  "from-emerald-300 to-teal-500",
                ][index]}`}>
                  <div className="rounded-2xl bg-white/85 px-4 py-3 text-sm font-bold text-slate-900 shadow-lg backdrop-blur">
                    {item}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black">{item}</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    Prostor za pravu fotografiju napuhanca, lokaciju postavljanja ili kratak opis najma.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-gradient-to-r from-orange-500 via-pink-500 to-blue-600 p-10 text-white shadow-2xl shadow-orange-200 md:p-14">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-bold uppercase tracking-[0.3em] text-white/80">Zašto PartyLand</div>
                <h2 className="mt-3 text-4xl font-black tracking-tight">Jer roditelji žele jednostavno rješenje, a djeca žele skakati dok ne crknu od sreće.</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Brza komunikacija",
                  "Profesionalan dojam",
                  "Sigurna oprema",
                  "Dostava i postavljanje",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-white/15 p-5 font-bold backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" className="mx-auto max-w-7xl px-6 pb-24">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
              <div className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">Kontakt</div>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Pošalji upit za termin.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                Pošalji upit za najam, a odgovor može ići preko poziva ili WhatsAppa, bez nepotrebnog natezanja.
              </p>

              <form className="mt-8 grid gap-5 md:grid-cols-2">
                <input className="rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500" placeholder="Ime i prezime" />
                <input className="rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500" placeholder="Telefon" />
                <input className="rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500 md:col-span-2" placeholder="Email" />
                <input className="rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500" placeholder="Datum rođendana" />
                <input className="rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500" placeholder="Lokacija" />
                <textarea className="min-h-[150px] rounded-[1.4rem] border border-slate-300 px-5 py-4 outline-none transition focus:border-orange-500 md:col-span-2" placeholder="Napiši što trebaš: datum, lokacija, broj djece i koliko dugo želiš najam..." />
                <button className="rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 md:col-span-2">
                  Pošalji upit
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <div className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600">Info</div>
                <div className="mt-5 space-y-5">
                  <div>
                    <div className="text-sm font-semibold text-slate-500">Telefon</div>
                    <div className="mt-1 text-xl font-black">+385 99 123 4567</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500">Email</div>
                    <div className="mt-1 text-xl font-black">info@partyland.hr</div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-500">Lokacija</div>
                    <div className="mt-1 text-xl font-black">Pula i okolica</div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-xl">
                <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
                  <Phone className="h-4 w-4" /> Brza rezervacija
                </div>
                <h3 className="mt-3 text-2xl font-black">WhatsApp upit</h3>
                <p className="mt-3 leading-7 text-slate-300">
                  Dodaj direktan link za WhatsApp i upiti će dolaziti puno brže nego preko klasičnih poruka i natezanja.
                </p>
                <a href="#" className="mt-6 inline-block rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5">
                  Otvori WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-black text-slate-900">PartyLand</span> — Najam napuhanaca za dječje rođendane
          </div>
          <div>© 2026 PartyLand. Sva prava pridržana.</div>
        </div>
      </footer>
    </div>
  );
}
