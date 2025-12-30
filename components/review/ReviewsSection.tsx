interface ReviewsSectionProps {
  propertyId: string;
}

export default function ReviewsSection({ propertyId }: ReviewsSectionProps) {
  return (
    <div className="bg-white rounded-xl border p-6">
      <h3 className="text-xl font-bold mb-4">Reviews</h3>
      <p className="text-gray-600">Fitur reviews akan datang segera!</p>
    </div>
  );
}