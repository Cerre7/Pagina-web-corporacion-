import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

export default function ProjectsSection() {
  return (
    <section id="proyectos" className="bg-[#f5f7f7] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#419d98]">
            Nuestros proyectos
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-[#02373b] md:text-5xl">
            Escoge tu mejor opción
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-[24px] bg-white shadow-lg"
            >
              <div className="relative h-64">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#02373b]">
                  {project.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {project.location}
                </p>

                <div className="mt-5 space-y-2 text-sm text-slate-700">
                  <p>Casas desde {project.houseFrom}</p>
                  <p>Departamentos desde {project.apartmentFrom}</p>
                </div>

                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {project.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>

                <Link
                  href={`/proyectos/${project.slug}`}
                  className="mt-6 inline-flex rounded-full bg-[#419d98] px-5 py-3 font-bold text-white transition hover:opacity-90"
                >
                  Ver proyecto
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}