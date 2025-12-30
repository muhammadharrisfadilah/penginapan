// components/property/PropertyTypeBadge.tsx
interface PropertyTypeBadgeProps {
  type: 'kosan' | 'villa' | 'kontrakan' | 'ruko';
}

const TYPE_CONFIG = {
  kosan: {
    label: 'Kosan',
    icon: '🏠',
    color: 'bg-blue-100 text-blue-800',
  },
  villa: {
    label: 'Villa',
    icon: '🏖️',
    color: 'bg-emerald-100 text-emerald-800',
  },
  kontrakan: {
    label: 'Kontrakan',
    icon: '🏘️',
    color: 'bg-amber-100 text-amber-800',
  },
  ruko: {
    label: 'Ruko/Kios',
    icon: '🏢',
    color: 'bg-purple-100 text-purple-800',
  },
};

export default function PropertyTypeBadge({ type }: PropertyTypeBadgeProps) {
  const config = TYPE_CONFIG[type];
  
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium ${config.color}`}>
      <span>{config.icon}</span>
      <span className="text-sm">{config.label}</span>
    </div>
  );
}