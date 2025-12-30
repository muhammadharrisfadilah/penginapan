export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="text-xl font-bold">
                Penginapan<span className="text-primary-400">TerUpdate</span>
              </span>
            </div>
            <p className="text-gray-400">
              Platform pencarian penginapan terlengkap di Indonesia.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Kategori</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/category/kosan" className="hover:text-white">Kosan</a></li>
              <li><a href="/category/villa" className="hover:text-white">Villa</a></li>
              <li><a href="/category/kontrakan" className="hover:text-white">Kontrakan</a></li>
              <li><a href="/category/ruko" className="hover:text-white">Ruko/Kios</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-white">Tentang Kami</a></li>
              <li><a href="/contact" className="hover:text-white">Kontak</a></li>
              <li><a href="/careers" className="hover:text-white">Karir</a></li>
              <li><a href="/blog" className="hover:text-white">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/privacy" className="hover:text-white">Kebijakan Privasi</a></li>
              <li><a href="/terms" className="hover:text-white">Syarat & Ketentuan</a></li>
              <li><a href="/help" className="hover:text-white">Bantuan</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} PenginapanTerUpdate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}