const benefits = [
  "Ubicación estratégica",
  "Diseño moderno",
  "Documentación certificada",
  "Seguridad",
  "Alta valorización",
  "Opciones en acabados",
];

export default function BenefitsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#419d98]">
            Beneficios
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-[#02373b] md:text-5xl">
            Condes te ofrece lo mejor
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item}
              className="rounded-[22px] bg-[#02373b] p-8 text-center font-bold text-white shadow-lg"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}