import Link from 'next/link';

const categories = [
  {
    id: 'kosan',
    name: 'Kosan',
    icon: '🏠',
    description: 'Kamar kos dengan fasilitas bersama',
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 'villa',
    name: 'Villa',
    icon: '🏖️',
    description: 'Rumah liburan dengan fasilitas lengkap',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    id: 'kontrakan',
    name: 'Kontrakan',
    icon: '🏘️',
    description: 'Rumah kontrakan untuk keluarga',
    color: 'from-amber-500 to-amber-600',
  },
  {
    id: 'ruko',
    name: 'Ruko/Kios',
    icon: '🏢',
    description: 'Rumah toko atau kios usaha',
    color: 'from-purple-500 to-purple-600',
  },
];

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/category/${category.id}`}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br hover:shadow-xl transition-shadow duration-300"
        >
          <div className={`bg-gradient-to-br ${category.color} p-8 text-white`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{category.icon}</span>
              <span className="text-sm font-medium opacity-90">→</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{category.name}</h3>
            <p className="text-sm opacity-90">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}