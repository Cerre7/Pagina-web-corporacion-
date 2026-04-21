export default function ContactSection() {
  return (
    <section id="contacto" className="bg-[#02373b] py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#b8dedd]">
            Contacto
          </span>

          <h2 className="mt-3 text-4xl font-extrabold md:text-5xl">
            Conoce nuestro proyecto
          </h2>

          <div className="mt-8 space-y-3 text-white/90">
            <p>Av. Villa Hermosa 520, Cerro Colorado, Arequipa</p>
            <p>+51 944 573 912</p>
            <p>Lun - Vie: 9:00 a.m. - 6:00 p.m.</p>
            <p>Sáb: 9:00 a.m. - 1:00 p.m.</p>
          </div>
        </div>

        <div className="flex min-h-[320px] items-center justify-center rounded-[28px] bg-white/10 p-6 text-white/70">
          Aquí irá el mapa o iframe de Google Maps
        </div>
      </div>
    </section>
  );
}