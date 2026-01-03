interface BadgeProps {
  type: 'New' | 'Sale';
}

export default function Badge({ type }: BadgeProps) {
  const bgColor = type === 'New' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  return (
    <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-full ${bgColor}`}>
      {type}
    </span>
  );
}