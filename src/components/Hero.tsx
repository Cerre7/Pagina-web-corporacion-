export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(rgba(2,55,59,.58), rgba(2,55,59,.68)), url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2">
        <div className="flex flex-col justify-center text-white">
          <span className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#b8dedd]">
            Condes Corporación
          </span>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
            Encuentra tu hogar ideal en Arequipa
          </h1>

          <p className="mt-6 max-w-xl text-base text-white/90 md:text-lg">
            Proyectos inmobiliarios modernos con excelente ubicación,
            diseño funcional y alta valorización.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#proyectos"
              className="rounded-full bg-[#419d98] px-6 py-3 font-bold text-white transition hover:opacity-90"
            >
              Ver proyectos
            </a>

            <a
              href="https://wa.me/51900000000"
              className="rounded-full border border-white px-6 py-3 font-bold text-white transition hover:bg-white hover:text-[#02373b]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-2xl md:p-8">
          <h2 className="text-2xl font-extrabold text-[#02373b]">
            ¿Quieres más información?
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Déjanos tus datos y un asesor te contactará.
          </p>

          <form className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Nombre y apellido"
              className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-[#419d98]"
            />

            <input
              type="tel"
              placeholder="Teléfono"
              className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-[#419d98]"
            />

            <select className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-[#419d98]">
              <option>Proyecto de interés</option>
              <option>Condes Residencial</option>
              <option>Jardines del Sol</option>
              <option>Altara Residencial</option>
            </select>

            <button
              type="submit"
              className="w-full rounded-full bg-[#419d98] px-6 py-3 font-bold text-white transition hover:opacity-90"
            >
              Quiero información
            </button>
          </form>
        </div>
      </div>
    </section>  
  );
}