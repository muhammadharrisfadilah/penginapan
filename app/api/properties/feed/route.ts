import { NextRequest, NextResponse } from 'next/server';

// Sample data for development
const sampleProperties = [
  {
    id: '1',
    name: 'Kosan Nyaman Depok',
    property_type: 'kosan' as const,
    price_bulanan: 1500000,
    price_harian: 150000,
    price_mingguan: 900000,
    rental_periods: ['harian', 'mingguan', 'bulanan'],
    city: 'Depok',
    province: 'Jawa Barat',
    bedrooms: 1,
    bathrooms: 1,
    area_sqm: 20,
    average_rating: 4.5,
    review_count: 10,
    property_photos: [
      { url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&auto=format&fit=crop', is_primary: true }
    ],
    facilities: ['wifi', 'ac', 'parkir'],
    views_count: 120,
    users: { name: 'John Doe', avatar_url: 'https://i.pravatar.cc/150?img=1' }
  },
  {
    id: '2',
    name: 'Villa Mewah Puncak',
    property_type: 'villa' as const,
    price_harian: 2500000,
    price_mingguan: 15000000,
    rental_periods: ['harian', 'mingguan'],
    city: 'Bogor',
    province: 'Jawa Barat',
    bedrooms: 3,
    bathrooms: 2,
    area_sqm: 200,
    average_rating: 4.8,
    review_count: 15,
    property_photos: [
      { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop', is_primary: true }
    ],
    facilities: ['kolam renang', 'ac', 'parkir', 'tv'],
    views_count: 200,
    users: { name: 'Jane Smith', avatar_url: 'https://i.pravatar.cc/150?img=2' }
  },
  {
    id: '3',
    name: 'Kontrakan Jakarta Selatan',
    property_type: 'kontrakan' as const,
    price_bulanan: 3000000,
    price_tahunan: 33000000,
    rental_periods: ['bulanan', 'tahunan'],
    city: 'Jakarta Selatan',
    province: 'DKI Jakarta',
    bedrooms: 2,
    bathrooms: 1,
    area_sqm: 60,
    average_rating: 4.2,
    review_count: 8,
    property_photos: [
      { url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop', is_primary: true }
    ],
    facilities: ['parkir', 'keamanan', 'listrik'],
    views_count: 80,
    users: { name: 'Budi Santoso', avatar_url: 'https://i.pravatar.cc/150?img=3' }
  },
  {
    id: '4',
    name: 'Ruko Strategis Jakarta Pusat',
    property_type: 'ruko' as const,
    price_bulanan: 10000000,
    price_tahunan: 110000000,
    rental_periods: ['bulanan', 'tahunan'],
    city: 'Jakarta Pusat',
    province: 'DKI Jakarta',
    bedrooms: 0,
    bathrooms: 1,
    area_sqm: 120,
    average_rating: 4.7,
    review_count: 5,
    property_photos: [
      { url: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=800&auto=format&fit=crop', is_primary: true }
    ],
    facilities: ['parkir', 'listrik', 'ac'],
    views_count: 150,
    users: { name: 'Sari Dewi', avatar_url: 'https://i.pravatar.cc/150?img=4' }
  }
];

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = 20;
    const tab = searchParams.get('tab') || 'terbaru';

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Return sample data
    return NextResponse.json({
      data: sampleProperties,
      page,
      limit,
      total: sampleProperties.length,
      totalPages: 1,
    });
  } catch (error) {
    console.error('Error in feed API:', error);
    
    // Fallback to sample data even on error
    return NextResponse.json({
      data: sampleProperties,
      page: 1,
      limit: 20,
      total: sampleProperties.length,
      totalPages: 1,
    });
  }
}