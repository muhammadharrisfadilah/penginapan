'use client';

import { useState } from 'react';
import FeedTabs from '@/components/feed/FeedTabs';
import FeedList from '@/components/feed/FeedList';
import CategoryGrid from '@/components/home/CategoryGrid';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'terbaru' | 'terpopuler' | 'terdekat'>('terbaru');
  const [filters, setFilters] = useState({});

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Temukan <span className="text-primary-600">Penginapan Terbaik</span> di Indonesia
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Sewa kosan, villa, kontrakan, dan ruko dengan harga terjangkau. 
          Cari properti impianmu dengan mudah.
        </p>
      </div>

      {/* Category Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Jelajahi Berdasarkan Kategori
        </h2>
        <CategoryGrid />
      </div>

      {/* Main Feed */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {activeTab === 'terbaru' && 'Properti Terbaru'}
            {activeTab === 'terpopuler' && 'Paling Populer'}
            {activeTab === 'terdekat' && 'Di Sekitar Anda'}
          </h2>
        </div>

        {/* Feed Tabs */}
        <div className="mb-6">
          <FeedTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Feed List */}
        <FeedList tab={activeTab} filters={filters} />
      </div>
    </div>
  );
}