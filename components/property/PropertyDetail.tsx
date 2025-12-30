'use client';

import { useState } from 'react';
import Image from 'next/image';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  Users, 
  Share2,
  Heart
} from 'lucide-react';
import PropertyTypeBadge from './PropertyTypeBadge';
import PricingDisplay from './PricingDisplay';

interface PropertyDetailProps {
  property: any;
}

export default function PropertyDetail({ property }: PropertyDetailProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const photos = property.property_photos || [];

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      {/* Image Gallery */}
      <div className="relative h-96 bg-gray-100">
        {photos.length > 0 ? (
          <>
            <Image
              src={photos[activeImage].url}
              alt={property.name}
              fill
              className="object-cover"
              priority
            />
            
            {/* Image Navigation */}
            {photos.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {photos.map((_: any, index: number) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === activeImage 
                        ? 'bg-white' 
                        : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-gray-400">Tidak ada foto</span>
          </div>
        )}
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4">
          <PropertyTypeBadge type={property.property_type} />
        </div>
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
          >
            <Heart 
              className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
          
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl font-bold text-gray-900">{property.name}</h1>
            <div className="text-right">
              <PricingDisplay
                price_harian={property.price_harian}
                price_mingguan={property.price_mingguan}
                price_bulanan={property.price_bulanan}
                price_tahunan={property.price_tahunan}
                rental_periods={property.rental_periods}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-gray-600">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{property.address}, {property.city}, {property.province}</span>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Bed className="w-5 h-5 text-gray-600" />
              <span className="font-semibold">{property.bedrooms}</span>
            </div>
            <span className="text-sm text-gray-600">Kamar Tidur</span>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Bath className="w-5 h-5 text-gray-600" />
              <span className="font-semibold">{property.bathrooms}</span>
            </div>
            <span className="text-sm text-gray-600">Kamar Mandi</span>
          </div>
          
          {property.area_sqm && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Maximize className="w-5 h-5 text-gray-600" />
                <span className="font-semibold">{property.area_sqm}</span>
              </div>
              <span className="text-sm text-gray-600">m²</span>
            </div>
          )}
          
          {property.max_occupancy && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Users className="w-5 h-5 text-gray-600" />
                <span className="font-semibold">{property.max_occupancy}</span>
              </div>
              <span className="text-sm text-gray-600">Maks. Penghuni</span>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Deskripsi</h2>
          <p className="text-gray-700 whitespace-pre-line">
            {property.description || 'Tidak ada deskripsi tersedia.'}
          </p>
        </div>

        {/* Facilities */}
        {property.facilities?.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Fasilitas</h2>
            <div className="flex flex-wrap gap-3">
              {property.facilities.map((facility: string, index: number) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg"
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}