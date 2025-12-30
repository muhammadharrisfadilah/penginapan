'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari kosan, villa, kontrakan, atau ruko..."
        className="w-full px-4 py-3 pl-12 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-primary-500 focus:bg-white transition-colors"
      />
      <button
        type="submit"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"
      >
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
}