interface FacilityBadgeProps {
  facility: string;
}

export default function FacilityBadge({ facility }: FacilityBadgeProps) {
  return (
    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg">
      {facility}
    </span>
  );
}