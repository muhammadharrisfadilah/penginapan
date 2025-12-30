interface SimilarPropertiesProps {
  propertyId: string;
}

export default function SimilarProperties({ propertyId }: SimilarPropertiesProps) {
  return (
    <div className="bg-white rounded-xl border p-4">
      <p className="text-gray-600">Properti serupa akan ditampilkan di sini.</p>
    </div>
  );
}