import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getPropertyById, trackPropertyView } from '@/lib/db/queries';
import PropertyDetail from '@/components/property/PropertyDetail';
import SimilarProperties from '@/components/property/SimilarProperties';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const { data: property } = await getPropertyById(id);
  
  if (!property) {
    return {
      title: 'Properti Tidak Ditemukan',
    };
  }

  return {
    title: `${property.name} - Sewa ${property.property_type} di ${property.city}`,
    description: property.description?.substring(0, 160) || '',
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const { data: property, error } = await getPropertyById(id);

  if (error || !property) {
    notFound();
  }

  // Track view (server-side)
  await trackPropertyView(id);

  return (
    <div className="container mx-auto px-4 py-8">
      <PropertyDetail property={property} />
      
      <div className="mt-8">
        <SimilarProperties propertyId={property.id} />
      </div>
    </div>
  );
}