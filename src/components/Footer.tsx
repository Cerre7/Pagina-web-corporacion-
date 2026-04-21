export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1a3b3d] py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm">© 2026 Condes Corporación</p>

        <div className="flex gap-5 text-sm">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}