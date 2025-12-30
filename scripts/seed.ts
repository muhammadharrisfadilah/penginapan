// scripts/seed.ts
import { supabaseAdmin } from '@/lib/db/supabase';

async function seedDatabase() {
  console.log('🌱 Seeding database...');

  // Insert sample users
  const { data: users } = await supabaseAdmin
    .from('users')
    .insert([
      {
        google_id: '123456789',
        email: 'owner@example.com',
        name: 'John Doe',
        avatar_url: 'https://i.pravatar.cc/150?img=1',
        phone_number: '+6281234567890',
        total_listings: 2,
      },
      {
        google_id: '987654321',
        email: 'renter@example.com',
        name: 'Jane Smith',
        avatar_url: 'https://i.pravatar.cc/150?img=2',
        phone_number: '+6289876543210',
        total_listings: 0,
      },
    ])
    .select();

  console.log('✅ Users created:', users?.length);

  // Insert sample properties
  const sampleProperties = [
    {
      user_id: users?.[0].id,
      property_type: 'kosan',
      name: 'Kosan Nyaman Dekat Kampus UI',
      description: 'Kosan strategis dekat kampus UI, fasilitas lengkap, kamar mandi dalam, AC, WiFi cepat, parkir luas.',
      rental_periods: ['harian', 'mingguan', 'bulanan'],
      price_harian: 150000,
      price_mingguan: 900000,
      price_bulanan: 2000000,
      address: 'Jl. Margonda Raya No. 123',
      city: 'Depok',
      province: 'Jawa Barat',
      whatsapp_number: '+6281234567890',
      facilities: ['wifi', 'ac', 'parkir', 'kamar_mandi_dalam', 'laundry', 'dapur'],
      bedrooms: 1,
      bathrooms: 1,
      area_sqm: 20,
      max_occupancy: 2,
    },
    {
      user_id: users?.[0].id,
      property_type: 'villa',
      name: 'Villa Mewah di Puncak',
      description: 'Villa dengan pemandangan indah, 3 kamar tidur, kolam renang pribadi, cocok untuk staycation keluarga.',
      rental_periods: ['harian', 'mingguan'],
      price_harian: 2500000,
      price_mingguan: 15000000,
      address: 'Jl. Raya Puncak No. 456',
      city: 'Bogor',
      province: 'Jawa Barat',
      whatsapp_number: '+6281234567890',
      facilities: ['ac', 'parkir', 'kolam_renang', 'tv', 'kulkas', 'dapur', 'taman'],
      bedrooms: 3,
      bathrooms: 3,
      area_sqm: 200,
      max_occupancy: 8,
    },
    {
      user_id: users?.[0].id,
      property_type: 'kontrakan',
      name: 'Rumah Kontrakan 2 Lantai',
      description: 'Rumah kontrakan siap huni, 2 lantai, 3 kamar tidur, dekat dengan pusat perbelanjaan dan sekolah.',
      rental_periods: ['bulanan', 'tahunan'],
      price_bulanan: 4500000,
      price_tahunan: 50000000,
      address: 'Jl. Sudirman No. 789',
      city: 'Jakarta Selatan',
      province: 'DKI Jakarta',
      whatsapp_number: '+6281234567890',
      facilities: ['parkir', 'keamanan', 'listrik', 'air_pdam', 'ruang_tamu'],
      bedrooms: 3,
      bathrooms: 2,
      area_sqm: 120,
      max_occupancy: 5,
    },
    {
      user_id: users?.[0].id,
      property_type: 'ruko',
      name: 'Ruko Strategis di Pusat Kota',
      description: 'Ruko 2 lantai cocok untuk usaha, lokasi strategis di jalan utama, akses mudah, parkir luas.',
      rental_periods: ['bulanan', 'tahunan'],
      price_bulanan: 10000000,
      price_tahunan: 110000000,
      address: 'Jl. Gajah Mada No. 101',
      city: 'Jakarta Pusat',
      province: 'DKI Jakarta',
      whatsapp_number: '+6281234567890',
      facilities: ['parkir', 'listrik', 'ac', 'keamanan', 'cctv'],
      bedrooms: 2,
      bathrooms: 2,
      area_sqm: 150,
      max_occupancy: 10,
    },
  ];

  const { data: properties } = await supabaseAdmin
    .from('properties')
    .insert(sampleProperties)
    .select();

  console.log('✅ Properties created:', properties?.length);

  // Insert property photos
  const propertyPhotos = [
    {
      property_id: properties?.[0].id,
      url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&auto=format&fit=crop',
      is_primary: true,
    },
    {
      property_id: properties?.[1].id,
      url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w-800&auto=format&fit=crop',
      is_primary: true,
    },
    {
      property_id: properties?.[2].id,
      url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop',
      is_primary: true,
    },
    {
      property_id: properties?.[3].id,
      url: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=800&auto=format&fit=crop',
      is_primary: true,
    },
  ];

  await supabaseAdmin
    .from('property_photos')
    .insert(propertyPhotos);

  console.log('✅ Property photos created');

  // Insert sample reviews
  await supabaseAdmin
    .from('reviews')
    .insert([
      {
        property_id: properties?.[0].id,
        user_id: users?.[1].id,
        rating_overall: 5,
        rating_cleanliness: 5,
        rating_location: 4,
        rating_facilities: 5,
        rating_value: 5,
        title: 'Tempat yang nyaman!',
        content: 'Kosan sangat bersih dan nyaman, pemiliknya ramah, lokasi strategis.',
        rental_period: 'bulanan',
        stay_duration: '6 bulan',
      },
    ]);

  console.log('✅ Reviews created');

  console.log('🎉 Database seeding completed!');
}

seedDatabase().catch(console.error);