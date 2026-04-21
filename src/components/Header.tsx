import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#02373b]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-condes.png"
            alt="Condes Corporación"
            width={56}
            height={56}
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden gap-8 text-sm font-medium text-white md:flex">
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a
          href="#contacto"
          className="rounded-full bg-[#eb8a24] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
        >
          Agenda una asesoría
        </a>
      </div>
    </header>
  );
}