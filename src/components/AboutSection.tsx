import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-[28px]">
          <Image
            src="/images/equipo.jpg"
            alt="Equipo Condes"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#419d98]">
            Nuestro equipo
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-[#02373b] md:text-5xl">
            Profesionales comprometidos con tu inversión
          </h2>
          <p className="mt-6 max-w-xl text-slate-600">
            Contamos con un equipo de ingenieros, arquitectos y asesores enfocados
            en brindarte proyectos inmobiliarios seguros, eficientes y de alta calidad.
          </p>

          <a
            href="#contacto"
            className="mt-8 inline-flex rounded-full bg-[#419d98] px-6 py-3 font-bold text-white transition hover:opacity-90"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}