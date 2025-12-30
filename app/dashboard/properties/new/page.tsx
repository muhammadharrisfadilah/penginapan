// app/dashboard/properties/new/page.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Upload, 
  X, 
  Plus,
  Loader2
} from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

const propertySchema = z.object({
  property_type: z.enum(['kosan', 'villa', 'kontrakan', 'ruko']),
  name: z.string().min(5, 'Nama minimal 5 karakter').max(200),
  description: z.string().min(20, 'Deskripsi minimal 20 karakter'),
  
  // Rental periods
  rental_periods: z.array(z.enum(['harian', 'mingguan', 'bulanan', 'tahunan'])).min(1),
  
  // Prices (conditional based on rental periods)
  price_harian: z.number().optional(),
  price_mingguan: z.number().optional(),
  price_bulanan: z.number().optional(),
  price_tahunan: z.number().optional(),
  
  // Location
  address: z.string().min(10, 'Alamat minimal 10 karakter'),
  city: z.string().min(3, 'Kota minimal 3 karakter'),
  province: z.string().min(3, 'Provinsi minimal 3 karakter'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  
  // Contact
  whatsapp_number: z.string().regex(/^[0-9+\s]+$/, 'Nomor WhatsApp tidak valid'),
  
  // Facilities
  facilities: z.array(z.string()).default([]),
  
  // Specifications
  bedrooms: z.number().min(1).default(1),
  bathrooms: z.number().min(1).default(1),
  area_sqm: z.number().optional(),
  max_occupancy: z.number().optional(),
});

type PropertyFormData = z.infer<typeof propertySchema>;

// Available facilities
const FACILITIES = [
  'WiFi',
  'AC',
  'Parkir',
  'Laundry',
  'Dapur',
  'TV',
  'Kulkas',
  'Kamar Mandi Dalam',
  'Kamar Mandi Luar',
  'Listrik',
  'Air PDAM',
  'Air Sumur',
  'Keamanan 24 Jam',
  'CCTV',
  'Taman',
  'Kolam Renang',
  'Gym',
  'Ruang Tamu',
];

export default function NewPropertyPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      property_type: 'kosan',
      rental_periods: ['bulanan'],
      facilities: [],
      bedrooms: 1,
      bathrooms: 1,
    },
  });

  const selectedType = watch('property_type');
  const selectedPeriods = watch('rental_periods');

  // Handle photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newPhotos = [...photos, ...files].slice(0, 10); // Max 10 photos
    
    setPhotos(newPhotos);
    
    // Create preview URLs
    const newPreviews = newPhotos.map(file => URL.createObjectURL(file));
    setPhotoPreviews(newPreviews);
  };

  const removePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    setPhotos(newPhotos);
    
    const newPreviews = photoPreviews.filter((_, i) => i !== index);
    setPhotoPreviews(newPreviews);
  };

  // Submit handler
  const onSubmit = async (data: PropertyFormData) => {
    if (!session?.user) {
      alert('Silakan login terlebih dahulu');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 1. Upload photos to Cloudinary
      const photoUrls = await Promise.all(
        photos.map(async (file) => {
          const formData = new FormData();
          formData.append('file', file);
          formData.append('upload_preset', 'penginapan_preset');
          
          const response = await fetch(
            `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
              method: 'POST',
              body: formData,
            }
          );
          
          const result = await response.json();
          return result.secure_url;
        })
      );

      // 2. Create property in database
      const propertyData = {
        ...data,
        user_id: session.user.id,
        property_photos: photoUrls.map((url, index) => ({
          url,
          is_primary: index === 0,
          order_index: index,
        })),
      };

      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyData),
      });

      if (response.ok) {
        const result = await response.json();
        router.push(`/dashboard/properties/${result.id}/edit?success=true`);
      } else {
        throw new Error('Failed to create property');
      }
    } catch (error) {
      console.error('Error creating property:', error);
      alert('Gagal membuat properti. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tambah Properti Baru
          </h1>
          <p className="text-gray-600">
            Isi informasi properti Anda dengan lengkap untuk menarik lebih banyak calon penyewa.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Step 1: Basic Information */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">1. Informasi Dasar</h2>
            
            <div className="space-y-4">
              {/* Property Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipe Properti *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['kosan', 'villa', 'kontrakan', 'ruko'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setValue('property_type', type as any)}
                      className={`p-4 border rounded-lg text-center transition-colors ${
                        selectedType === type
                          ? 'border-primary-600 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="text-2xl mb-2">
                        {type === 'kosan' && '🏠'}
                        {type === 'villa' && '🏖️'}
                        {type === 'kontrakan' && '🏘️'}
                        {type === 'ruko' && '🏢'}
                      </div>
                      <div className="font-medium capitalize">{type}</div>
                    </button>
                  ))}
                </div>
                {errors.property_type && (
                  <p className="mt-1 text-sm text-red-600">{errors.property_type.message}</p>
                )}
              </div>

              {/* Property Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Properti *
                </label>
                <input
                  type="text"
                  {...register('name')}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Contoh: Kosan Nyaman Dekat Kampus UI"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deskripsi *
                </label>
                <textarea
                  {...register('description')}
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Deskripsikan properti Anda secara detail..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Step 2: Pricing */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">2. Harga Sewa</h2>
            
            <div className="space-y-4">
              {/* Rental Periods */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Periode Sewa Tersedia *
                </label>
                <div className="flex flex-wrap gap-3">
                  {['harian', 'mingguan', 'bulanan', 'tahunan'].map((period) => {
                    const label = {
                      harian: 'Harian',
                      mingguan: 'Mingguan',
                      bulanan: 'Bulanan',
                      tahunan: 'Tahunan',
                    }[period];
                    
                    return (
                      <button
                        key={period}
                        type="button"
                        onClick={() => {
                          const current = selectedPeriods || [];
                          if (current.includes(period as any)) {
                            setValue('rental_periods', current.filter(p => p !== period));
                          } else {
                            setValue('rental_periods', [...current, period as any]);
                          }
                        }}
                        className={`px-4 py-2 border rounded-lg transition-colors ${
                          selectedPeriods?.includes(period as any)
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                {errors.rental_periods && (
                  <p className="mt-1 text-sm text-red-600">{errors.rental_periods.message}</p>
                )}
              </div>

              {/* Price Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedPeriods?.includes('harian') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Harga Harian (Rp)
                    </label>
                    <input
                      type="number"
                      {...register('price_harian', { valueAsNumber: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Contoh: 150000"
                    />
                  </div>
                )}
                
                {selectedPeriods?.includes('mingguan') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Harga Mingguan (Rp)
                    </label>
                    <input
                      type="number"
                      {...register('price_mingguan', { valueAsNumber: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Contoh: 1000000"
                    />
                  </div>
                )}
                
                {selectedPeriods?.includes('bulanan') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Harga Bulanan (Rp)
                    </label>
                    <input
                      type="number"
                      {...register('price_bulanan', { valueAsNumber: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Contoh: 2000000"
                    />
                  </div>
                )}
                
                {selectedPeriods?.includes('tahunan') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Harga Tahunan (Rp)
                    </label>
                    <input
                      type="number"
                      {...register('price_tahunan', { valueAsNumber: true })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Contoh: 22000000"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 3: Location */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">3. Lokasi</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alamat Lengkap *
                </label>
                <input
                  type="text"
                  {...register('address')}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Contoh: Jl. Merdeka No. 123, RT 01/RW 02"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kota *
                  </label>
                  <input
                    type="text"
                    {...register('city')}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Contoh: Jakarta Selatan"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Provinsi *
                  </label>
                  <input
                    type="text"
                    {...register('province')}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Contoh: DKI Jakarta"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: Photos */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">4. Foto Properti</h2>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  id="photos"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <label htmlFor="photos" className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                  <div className="text-lg font-medium text-gray-700 mb-2">
                    Upload Foto Properti
                  </div>
                  <p className="text-gray-500 mb-4">
                    Upload minimal 3 foto. Maksimal 10 foto.
                  </p>
                  <button
                    type="button"
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                  >
                    Pilih File
                  </button>
                </label>
              </div>

              {/* Photo Previews */}
              {photoPreviews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {photoPreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      {index === 0 && (
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-primary-600 text-white text-xs rounded">
                          Foto Utama
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Step 5: Specifications & Facilities */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">5. Spesifikasi & Fasilitas</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kamar Tidur
                  </label>
                  <input
                    type="number"
                    {...register('bedrooms', { valueAsNumber: true })}
                    min="1"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kamar Mandi
                  </label>
                  <input
                    type="number"
                    {...register('bathrooms', { valueAsNumber: true })}
                    min="1"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Luas (m²)
                  </label>
                  <input
                    type="number"
                    {...register('area_sqm', { valueAsNumber: true })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maks. Penghuni
                  </label>
                  <input
                    type="number"
                    {...register('max_occupancy', { valueAsNumber: true })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Facilities */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fasilitas
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {FACILITIES.map((facility) => {
                    const facilities = watch('facilities') || [];
                    const isSelected = facilities.includes(facility);
                    
                    return (
                      <button
                        key={facility}
                        type="button"
                        onClick={() => {
                          const current = facilities;
                          if (isSelected) {
                            setValue('facilities', current.filter(f => f !== facility));
                          } else {
                            setValue('facilities', [...current, facility]);
                          }
                        }}
                        className={`p-3 border rounded-lg text-left transition-colors ${
                          isSelected
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {facility}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Step 6: Contact Information */}
          <div className="bg-white rounded-xl border p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">6. Informasi Kontak</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor WhatsApp *
              </label>
              <input
                type="text"
                {...register('whatsapp_number')}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Contoh: +6281234567890"
              />
              <p className="mt-1 text-sm text-gray-500">
                Nomor ini akan ditampilkan di halaman properti untuk dihubungi calon penyewa.
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="sticky bottom-0 bg-white border-t py-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-3 border rounded-lg hover:bg-gray-50"
              >
                Batal
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Publikasikan Properti
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}