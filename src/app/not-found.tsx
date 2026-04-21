import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#419d98]">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#02373b]">
          Página no encontrada
        </h1>
        <p className="mt-4 text-slate-600">
          La ruta que buscas no existe o fue movida.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[#02373b] px-6 py-3 font-bold text-white transition hover:opacity-90"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}