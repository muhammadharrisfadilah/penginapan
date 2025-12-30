// app/dashboard/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useQuery } from '@tanstack/react-query';
import { 
  Package, 
  Eye, 
  MessageSquare, 
  Star,
  TrendingUp,
  PlusCircle
} from 'lucide-react';
import Link from 'next/link';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const fetchDashboardStats = async () => {
  const response = await fetch('/api/dashboard/stats');
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: fetchDashboardStats,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Selamat datang, {session?.user?.name}!
          </h1>
          <p className="text-gray-600">
            Kelola properti Anda, pantau performa, dan berinteraksi dengan calon penyewa.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/dashboard/properties/new"
            className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 rounded-xl hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center gap-4">
              <PlusCircle className="w-12 h-12" />
              <div>
                <h3 className="text-xl font-bold">Post Properti Baru</h3>
                <p className="text-primary-100">Tambahkan listing properti Anda</p>
              </div>
            </div>
          </Link>
          
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <TrendingUp className="w-12 h-12 text-green-600" />
              <div>
                <h3 className="text-xl font-bold">Analytics</h3>
                <p className="text-gray-600">Lihat performa properti</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center gap-4">
              <MessageSquare className="w-12 h-12 text-blue-600" />
              <div>
                <h3 className="text-xl font-bold">Pesan</h3>
                <p className="text-gray-600">Kelola percakapan</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold">{stats?.totalProperties || 0}</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Total Properti</h3>
            <p className="text-sm text-gray-600">Properti aktif Anda</p>
          </div>
          
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold">{stats?.totalViews || 0}</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Total Dilihat</h3>
            <p className="text-sm text-gray-600">Keseluruhan dilihat</p>
          </div>
          
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <MessageSquare className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-2xl font-bold">{stats?.totalInquiries || 0}</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Pertanyaan</h3>
            <p className="text-sm text-gray-600">Pertanyaan dari calon penyewa</p>
          </div>
          
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold">{stats?.averageRating || '0.0'}</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Rating Rata-rata</h3>
            <p className="text-sm text-gray-600">Rating dari penyewa</p>
          </div>
        </div>

        {/* Recent Properties */}
        <div className="bg-white border rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Properti Terbaru</h2>
            <Link
              href="/dashboard/properties"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Lihat Semua →
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Nama Properti</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Tipe</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Dilihat</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentProperties?.map((property: any) => (
                  <tr key={property.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="font-medium">{property.name}</div>
                      <div className="text-sm text-gray-600">{property.city}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {property.property_type}
                      </span>
                    </td>
                    <td className="py-3 px-4">{property.views_count}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        property.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {property.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        href={`/dashboard/properties/${property.id}/edit`}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}